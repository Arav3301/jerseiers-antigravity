// Vertex shader for the fabric noise material
export const fabricVertexShader = /* glsl */`
  uniform float uTime;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  varying vec3 vTangent;
  varying vec3 vBitangent;

  attribute vec4 tangent;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);

    // TBN matrix components
    vec3 T = normalize(normalMatrix * tangent.xyz);
    vec3 N = vNormal;
    T = normalize(T - dot(T, N) * N);
    vec3 B = cross(N, T) * tangent.w;
    vTangent = T;
    vBitangent = B;

    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

// Fragment shader with fBm fabric noise, PBR-inspired Blinn-Phong
export const fabricFragmentShader = /* glsl */`
  uniform float uTime;
  uniform float uOpacity;
  uniform sampler2D uTextureFront;
  uniform sampler2D uTextureBack;
  uniform sampler2D uNormalMap;
  uniform sampler2D uRoughnessMap;
  uniform float uNoiseStrength;

  uniform vec3 uAmbientLightColor;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  varying vec3 vTangent;
  varying vec3 vBitangent;

  // ─── HASH & NOISE FUNCTIONS ─────────────────────────────────────
  vec2 hash22(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)),
             dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f); 

    float a = dot(hash22(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0));
    float b = dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
    float c = dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
    float d = dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fBm(vec2 p) {
    float value     = 0.0;
    float amplitude = 0.5;
    float lacunarity = 2.0;
    float gain       = 0.5;
    for (int i = 0; i < 6; i++) {
      value     += amplitude * noise(p);
      p         *= lacunarity;
      amplitude *= gain;
    }
    return value;
  }

  void main() {
    // ─── Front/Back Switching Logic ─────────────────────────────
    // Cylindrical UVs wrap 0-1. 
    // Usually, 0.25 to 0.75 is the front face on a cylinder wrap.
    vec4 diffuse;
    if (vUv.x > 0.25 && vUv.x < 0.75) {
        // Map [0.25, 0.75] -> [0, 1]
        vec2 frontUv = vec2((vUv.x - 0.25) * 2.0, vUv.y);
        diffuse = texture2D(uTextureFront, frontUv);
    } else {
        // Map [0.75, 1.0] and [0.0, 0.25] -> [0, 1]
        float backX = vUv.x > 0.75 ? (vUv.x - 0.75) : (vUv.x + 0.25);
        vec2 backUv = vec2(backX * 2.0, vUv.y);
        diffuse = texture2D(uTextureBack, backUv);
    }

    // ─── fBm microfiber noise ───────────────────────────────────
    float fbmVal = fBm(vUv * 12.0 + uTime * 0.05);
    diffuse.rgb += fbmVal * uNoiseStrength;

    // ─── Normal mapping via TBN ─────────────────────────────────
    vec3 normalSample = texture2D(uNormalMap, vUv).xyz * 2.0 - 1.0;
    mat3 TBN = mat3(vTangent, vBitangent, vNormal);
    vec3 N = normalize(TBN * normalSample);

    // ─── Roughness map ───────────────────────────────────────────
    float roughness = texture2D(uRoughnessMap, vUv).r;

    // ─── View & light directions ────────────────────────────────
    vec3 V = normalize(cameraPosition - vWorldPosition);

    // Key light: warm white from top-right
    vec3 L1 = normalize(vec3(6.0, 10.0, 6.0) - vWorldPosition);
    float diff1 = max(dot(N, L1), 0.0);
    vec3 H1 = normalize(L1 + V);
    float spec1 = pow(max(dot(N, H1), 0.0), mix(4.0, 64.0, 1.0 - roughness));

    // Fill light: cool blue from left
    vec3 L2 = normalize(vec3(-6.0, 3.0, 4.0) - vWorldPosition);
    float diff2 = max(dot(N, L2), 0.0) * 0.7;

    // Rim light: crimson from back
    float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);

    // ─── Combine lighting ───────────────────────────────────────
    vec3 keyColor  = vec3(1.0, 0.96, 0.88) * 1.5;
    vec3 fillColor = vec3(0.78, 0.85, 1.0)  * 0.4;
    vec3 rimColor  = vec3(0.86, 0.07, 0.23) * 1.2;

    vec3 ambient  = uAmbientLightColor * 0.1 * diffuse.rgb;
    vec3 lighting = ambient
                  + diffuse.rgb * keyColor  * diff1
                  + diffuse.rgb * fillColor * diff2
                  + rimColor * rim * (1.0 - roughness) * 0.5;

    vec3 specular = keyColor * spec1 * (1.0 - roughness) * 0.3;
    vec3 finalColor = lighting + specular;

    // Tone mapping
    finalColor = finalColor / (finalColor + vec3(1.0));
    finalColor = pow(finalColor, vec3(1.0 / 2.2));

    gl_FragColor = vec4(finalColor, uOpacity);
  }
`;
