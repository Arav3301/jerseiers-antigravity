import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ParticleField({ count = 3000, visible = true }) {
  const pointsRef = useRef(null);
  const timeRef = useRef(0);

  const { positions, opacities } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const opacities = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Uniform distribution in sphere using spherical coordinates
      const r = 8 * Math.cbrt(Math.random()); // cbrt for uniform volume
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta); // x
      positions[i * 3 + 1] = r * Math.cos(phi);                   // y
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta); // z

      opacities[i] = Math.random();
    }
    return { positions, opacities };
  }, [count]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  useFrame((_, delta) => {
    if (!pointsRef.current || !visible) return;
    timeRef.current += delta;

    // Slow cosmic drift
    pointsRef.current.rotation.y += 0.0008;
    pointsRef.current.rotation.x += 0.0003;

    // Flicker some particles by updating opacity attribute
    const geo = pointsRef.current.geometry;
    // opacity flickering done via material emissive — we do it via color instead
    // for performance, we skip per-vertex flicker and use a global pulse
  });

  return (
    <points ref={pointsRef} geometry={geometry} visible={visible}>
      <pointsMaterial
        size={0.025}
        color="#DC143C"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
