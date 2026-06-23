import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 500;

export default function Nebula() {
  const particlesRef = useRef();

  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Nebula cloud shape - concentrated in bands
      const angle = Math.random() * Math.PI * 2;
      const radius = 30 + Math.random() * 80;
      const spread = (Math.random() - 0.5) * 20;

      positions[i * 3] = radius * Math.cos(angle) + (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = spread + (Math.random() - 0.5) * 15;
      positions[i * 3 + 2] = radius * Math.sin(angle) + (Math.random() - 0.5) * 30;

      // Purple/blue/gold nebula colors
      const colorType = Math.random();
      if (colorType < 0.35) {
        // Deep purple
        colors[i * 3] = 0.4 + Math.random() * 0.2;
        colors[i * 3 + 1] = 0.1 + Math.random() * 0.1;
        colors[i * 3 + 2] = 0.6 + Math.random() * 0.3;
      } else if (colorType < 0.65) {
        // Electric blue
        colors[i * 3] = 0.1 + Math.random() * 0.2;
        colors[i * 3 + 1] = 0.3 + Math.random() * 0.3;
        colors[i * 3 + 2] = 0.7 + Math.random() * 0.3;
      } else {
        // Cosmic gold
        colors[i * 3] = 0.9 + Math.random() * 0.1;
        colors[i * 3 + 1] = 0.7 + Math.random() * 0.2;
        colors[i * 3 + 2] = 0.2 + Math.random() * 0.1;
      }

      sizes[i] = 0.5 + Math.random() * 2;
    }

    return { positions, colors, sizes };
  }, []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    particlesRef.current.rotation.y += 0.00008;
    
    // Gentle pulsing
    const time = state.clock.elapsedTime;
    particlesRef.current.material.opacity = 0.08 + Math.sin(time * 0.3) * 0.02;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={PARTICLE_COUNT}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={PARTICLE_COUNT}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        size={1.5}
        sizeAttenuation
        transparent
        opacity={0.1}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
