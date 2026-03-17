import { useRef } from 'react';
import { Environment, ContactShadows } from '@react-three/drei';

export default function Lights() {
  return (
    <>
      {/* Ambient — almost black, forces 3-point system to do all work */}
      <ambientLight intensity={0.15} />

      {/* Key light — warm white, top-right-front, hard shadows */}
      <directionalLight
        color="#FFF5E0"
        intensity={2.8}
        position={[6, 10, 6]}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={50}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-bias={-0.001}
      />

      {/* Fill light — cool blue-white, left, no shadows */}
      <directionalLight
        color="#C8D8FF"
        intensity={0.7}
        position={[-6, 3, 4]}
      />

      {/* Rim / Kicker — CRIMSON, from behind/below — glowing red halo on jersey edges */}
      <directionalLight
        color="#DC143C"
        intensity={2.2}
        position={[0, -4, -7]}
      />

      {/* HDRI Environment for badge reflections */}
      <Environment preset="studio" />

      {/* Contact shadows for ground presence */}
      <ContactShadows
        position={[0, -2.0, 0]}
        opacity={0.65}
        scale={8}
        blur={2.8}
        far={4}
        color="#000"
      />
    </>
  );
}
