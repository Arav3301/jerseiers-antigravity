import { EffectComposer, Bloom, Noise, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { Vector2 } from 'three';

export default function PostProcessing() {
  return (
    <EffectComposer>
      {/* Subtle bloom on crimson rim light */}
      <Bloom
        luminanceThreshold={0.6}
        intensity={0.4}
        radius={0.7}
        mipmapBlur
      />

      {/* Film grain — cinematic feel */}
      <Noise
        premultiply
        blendFunction={BlendFunction.ADD}
        opacity={0.04}
      />

      {/* Vignette — darkens edges, pulls focus to center */}
      <Vignette
        darkness={0.5}
        offset={0.4}
        blendFunction={BlendFunction.NORMAL}
      />

      {/* Chromatic aberration — high-end lens distortion */}
      <ChromaticAberration
        offset={new Vector2(0.0008, 0.0008)}
        blendFunction={BlendFunction.NORMAL}
      />
    </EffectComposer>
  );
}
