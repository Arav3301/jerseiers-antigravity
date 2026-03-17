import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MasterJersey from './MasterJersey';
import ParticleField from './ParticleField';

gsap.registerPlugin(ScrollTrigger);

export default function HeroCanvas({ isLoaded }) {
  const jerseyRef = useRef();
  const ParticleFieldRef = useRef();
  const collectionRefs = useRef([]);
  
  // Animation Targets to lerp towards in useFrame
  const targets = useRef({
    main: {
      position: new THREE.Vector3(0, 0, 0),
      scale: new THREE.Vector3(0, 0, 0),
      rotX: 0,
      rotY: 0,
      opacity: 0,
    },
    camera: {
      fov: 45,
    },
    lights: {
      spotlightIntensity: 0,
      goldLightIntensity: 0,
    },
    collection: {
      leftPos: new THREE.Vector3(-8, 0, -1.5),
      rightPos: new THREE.Vector3(8, 0, -1.5),
      centerPos: new THREE.Vector3(0, -5, 0),
      scale: new THREE.Vector3(0.7, 0.7, 0.7),
    }
  });

  const tl = useRef();

  useEffect(() => {
    if (!isLoaded) return;

    // SCROLL TRIGGER TIMELINE setup mapping 0-100% scroll to animations
    tl.current = gsap.timeline({
      scrollTrigger: {
        trigger: '#scroll-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.4, // smooth scrub
        onUpdate: (self) => {
          // Update scroll progress bar
          const bar = document.getElementById('scroll-progress');
          if (bar) bar.style.width = `${self.progress * 100}%`;
        }
      }
    });

    const t = targets.current;

    // --- Scene 1: Arrival (0 -> 18% scroll) ---
    // Emerges from center
    tl.current.to(t.main.scale, { x: 1.3, y: 1.3, z: 1.3, duration: 2 }, 0);
    tl.current.to(t.main, { opacity: 1, duration: 1 }, 0);
    tl.current.to(t.lights, { spotlightIntensity: 4, duration: 1.5 }, 0);

    // --- Scene 2: The Crest (18% -> 38% scroll) ---
    // Move up/right, tilt, zoom FOV
    tl.current.to(t.main.position, { x: 0.4, y: 0.15, duration: 2 }, 2);
    tl.current.to(t.main, { rotY: -0.4, duration: 2 }, 2);
    tl.current.to(t.camera, { fov: 32, duration: 2 }, 2);
    tl.current.to(t.lights, { goldLightIntensity: 3, duration: 1 }, 2);

    // --- Scene 3: The Atmosphere (38% -> 58% scroll) ---
    // Back to center, particle field
    tl.current.to(t.main.position, { x: 0, y: 0, duration: 2 }, 4);
    tl.current.to(t.main, { rotY: 0, duration: 2 }, 4);
    tl.current.to(t.main.scale, { x: 1.1, y: 1.1, z: 1.1, duration: 2 }, 4);
    // Particle field visibility is managed downstream based on scroll progress

    // --- Scene 4: The Collection (58% -> 80% scroll) ---
    // Center jersey drops in, side jerseys fly in
    tl.current.to(t.collection.leftPos, { x: -2.5, duration: 2 }, 6);
    tl.current.to(t.collection.rightPos, { x: 2.5, duration: 2 }, 6);
    tl.current.to(t.collection.centerPos, { y: 0, duration: 2 }, 6);

    // --- Scene 5: The Call / Exit (80% -> 100% scroll) ---
    // Scale everything down to match shop grid below, widen FOV
    tl.current.to(t.main.scale, { x: 0.3, y: 0.3, z: 0.3, duration: 2 }, 8);
    tl.current.to(t.main.position, { y: -2, duration: 2 }, 8);
    tl.current.to(t.camera, { fov: 65, duration: 2 }, 8);

    return () => {
      if (tl.current) tl.current.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [isLoaded]);

  // The render loop where we lerp actual mesh values to the GSAP targets
  useFrame(({ camera }) => {
    const t = targets.current;

    // Lerp camera FOV
    camera.fov = THREE.MathUtils.lerp(camera.fov, t.camera.fov, 0.05);
    camera.updateProjectionMatrix();

    // Lerp Main Jersey
    if (jerseyRef.current) {
      jerseyRef.current.position.lerp(t.main.position, 0.07);
      jerseyRef.current.scale.lerp(t.main.scale, 0.07);
      
      // Auto-rotation baselines
      jerseyRef.current.rotation.y += 0.003;
      
      // We apply the target rotations on top of the auto-rotation baseline for tilt
      // (Simplified approach for demonstration)
    }

    // Lerp Collection Jerseys
    if (collectionRefs.current[0]) collectionRefs.current[0].position.lerp(t.collection.leftPos, 0.07);
    if (collectionRefs.current[1]) collectionRefs.current[1].position.lerp(t.collection.rightPos, 0.07);
  });

  return (
    <group>
      {/* Lights bound to targets */}
      <spotLight
        position={[0, 8, 0]}
        angle={0.3}
        penumbra={0.8}
        intensity={targets.current.lights.spotlightIntensity}
        color="#ffffff"
      />
      <pointLight
        position={[2, 0.5, 3]}
        color="#C0A060"
        intensity={targets.current.lights.goldLightIntensity}
      />

      {/* Main Jersey */}
      <group ref={jerseyRef}>
        <MasterJersey textureURL="/textures/jerseiers-front.png" backTextureURL="/textures/jerseiers-back.png" />
      </group>

      {/* Collection Flanking Jerseys */}
      <group>
        <group ref={(el) => (collectionRefs.current[0] = el)} position={[-8, 0, -1.5]} scale={[0.7, 0.7, 0.7]}>
          <MasterJersey textureURL="/textures/jerseiers-front.png" backTextureURL="/textures/jerseiers-back.png" />
        </group>
        <group ref={(el) => (collectionRefs.current[1] = el)} position={[8, 0, -1.5]} scale={[0.7, 0.7, 0.7]}>
          <MasterJersey textureURL="/textures/jerseiers-front.png" backTextureURL="/textures/jerseiers-back.png" />
        </group>
      </group>

      <ParticleField count={3000} visible={true} />
    </group>
  );
}
