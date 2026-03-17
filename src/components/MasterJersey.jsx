import { useRef, useMemo, useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { fabricVertexShader, fabricFragmentShader } from '../shaders/fabricShader';

// NOTE: Since we are using a placeholder until we drop the real .glb into /models/jersey.glb,
// we will construct a procedural geometry (a curved plane resembling a torso) to apply the shaders to.
export default function MasterJersey({ textureURL, backTextureURL, isCustomizing = false, customCanvasRef = null, opacity = 1 }) {
  const meshRef = useRef(null);
  const materialRef = useRef(null);
  const extraMaterials = useRef([]); // To handle model meshes
  const { gl } = useThree();

  // 1. Textures & PBR Maps
  const fallbackTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#8080ff';
    ctx.fillRect(0, 0, 16, 16);
    return new THREE.CanvasTexture(canvas);
  }, []);

  // 2. Non-suspenseful Model Loading
  const [model, setModel] = useState(null);
  useEffect(() => {
    const loader = new GLTFLoader();
    loader.load('/models/jersey.glb', (gltf) => {
      setModel(gltf);
    }, undefined, () => {
      // Quietly fail if model doesn't exist
    });
  }, []);

  const [diffuseMap, setDiffuse] = useState(fallbackTexture);
  const [backDiffuseMap, setBackDiffuse] = useState(fallbackTexture);
  
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    if (textureURL) {
      loader.load(textureURL, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = gl.capabilities.getMaxAnisotropy();
        setDiffuse(tex);
      }, undefined, () => setDiffuse(fallbackTexture));
    }
    if (backTextureURL) {
      loader.load(backTextureURL, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = gl.capabilities.getMaxAnisotropy();
        setBackDiffuse(tex);
      }, undefined, () => setBackDiffuse(fallbackTexture));
    }
  }, [textureURL, backTextureURL, gl.capabilities, fallbackTexture]);

  // 3. Custom Shader Material setup
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: opacity },
      uTextureFront: { value: diffuseMap },
      uTextureBack: { value: backDiffuseMap },
      uNormalMap: { value: fallbackTexture }, 
      uRoughnessMap: { value: fallbackTexture },
      uNoiseStrength: { value: 0.05 },
      uAmbientLightColor: { value: new THREE.Color(0xffffff) },
    }),
    [diffuseMap, backDiffuseMap, fallbackTexture, opacity]
  );

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTextureBack.value = (isCustomizing && customCanvasRef?.current) 
        ? new THREE.CanvasTexture(customCanvasRef.current) 
        : backDiffuseMap;
      materialRef.current.uniforms.uTextureFront.value = diffuseMap;
      materialRef.current.uniforms.uOpacity.value = opacity;
    }
    extraMaterials.current.forEach(mat => {
      if (mat) {
        mat.uniforms.uOpacity.value = opacity;
        mat.uniforms.uTextureFront.value = diffuseMap;
        mat.uniforms.uTextureBack.value = backDiffuseMap;
      }
    });
  }, [diffuseMap, backDiffuseMap, isCustomizing, customCanvasRef, opacity]);

  // 4. Animation & Scroll Rotation
  const targetRotation = useRef(0);
  const currentRotation = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      targetRotation.current = (window.scrollY / 2000) * Math.PI * 2;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += 0.005;
    }
    extraMaterials.current.forEach(mat => {
      if (mat) mat.uniforms.uTime.value += 0.005;
    });
    if (meshRef.current) {
      currentRotation.current = THREE.MathUtils.lerp(currentRotation.current, targetRotation.current, 0.1);
      meshRef.current.rotation.y = currentRotation.current + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  // 5. Placeholder Geometry (Refined)
  const placeholderGeometry = useMemo(() => {
    const geo = new THREE.CylinderGeometry(1, 1.1, 2.5, 32, 32, true);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      pos.setZ(i, z * 0.4); 
      if (Math.abs(y) < 0.5) {
         pos.setX(i, x * 0.9);
      }
      if (y < -0.8) {
        pos.setY(i, y - Math.cos(x) * 0.2);
      }
    }
    geo.computeVertexNormals();
    geo.computeTangents();
    return geo;
  }, []);

  return (
    <group ref={meshRef}>
      {model ? (
        // Render slots from the real 3D model if it exists
        model.scene.children.map((child, index) => {
          if (child.isMesh) {
            return (
              <mesh key={index} geometry={child.geometry} castShadow receiveShadow>
                <shaderMaterial
                  ref={el => (extraMaterials.current[index] = el)}
                  vertexShader={fabricVertexShader}
                  fragmentShader={fabricFragmentShader}
                  uniforms={uniforms}
                  transparent={true}
                />
              </mesh>
            );
          }
          return null;
        })
      ) : (
        // Fallback to procedural placeholder
        <mesh geometry={placeholderGeometry} castShadow receiveShadow>
          <shaderMaterial
            ref={materialRef}
            vertexShader={fabricVertexShader}
            fragmentShader={fabricFragmentShader}
            uniforms={uniforms}
            transparent={true}
          />
        </mesh>
      )}
    </group>
  );
}
