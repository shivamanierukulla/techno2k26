import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Text } from '@react-three/drei';
import * as THREE from 'three';

const SUN_PARTICLE_COUNT = 200;

export default function Sun({ onClick }) {
  const sunRef = useRef();
  const glowRef = useRef();
  const particlesRef = useRef();
  const outerGlowRef = useRef();

  // Sun surface particles
  const particleData = useMemo(() => {
    const positions = new Float32Array(SUN_PARTICLE_COUNT * 3);
    const velocities = [];

    for (let i = 0; i < SUN_PARTICLE_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.8 + Math.random() * 0.8;

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      velocities.push({
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.02,
        z: (Math.random() - 0.5) * 0.02,
        life: Math.random() * 100,
      });
    }

    return { positions, velocities };
  }, []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    // Sun pulse
    if (sunRef.current) {
      const pulse = 1 + Math.sin(time * 0.8) * 0.03;
      sunRef.current.scale.setScalar(pulse);
      sunRef.current.material.emissiveIntensity = 0.8 + Math.sin(time * 1.2) * 0.2;
    }

    // Outer glow pulse
    if (glowRef.current) {
      const glowPulse = 1 + Math.sin(time * 0.5) * 0.08;
      glowRef.current.scale.setScalar(glowPulse);
      glowRef.current.material.opacity = 0.15 + Math.sin(time * 0.7) * 0.05;
    }

    // Outer halo
    if (outerGlowRef.current) {
      outerGlowRef.current.material.opacity = 0.06 + Math.sin(time * 0.3) * 0.02;
      outerGlowRef.current.rotation.z += 0.001;
    }

    // Particles emanating outward
    if (particlesRef.current) {
      const posAttr = particlesRef.current.geometry.getAttribute('position');
      for (let i = 0; i < SUN_PARTICLE_COUNT; i++) {
        const vel = particleData.velocities[i];
        posAttr.array[i * 3] += vel.x;
        posAttr.array[i * 3 + 1] += vel.y;
        posAttr.array[i * 3 + 2] += vel.z;

        vel.life -= 1;
        if (vel.life <= 0) {
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          const r = 1.8;
          posAttr.array[i * 3] = r * Math.sin(phi) * Math.cos(theta);
          posAttr.array[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
          posAttr.array[i * 3 + 2] = r * Math.cos(phi);
          vel.life = 50 + Math.random() * 50;
        }
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group onClick={onClick}>
      {/* Core Sun sphere */}
      <mesh ref={sunRef}>
        <sphereGeometry args={[1.6, 64, 64]} />
        <meshStandardMaterial
          color="#F4C542"
          emissive="#F4A020"
          emissiveIntensity={0.8}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Inner glow */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[2.0, 32, 32]} />
        <meshBasicMaterial
          color="#F4C542"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Outer halo */}
      <mesh ref={outerGlowRef}>
        <sphereGeometry args={[2.8, 32, 32]} />
        <meshBasicMaterial
          color="#FFD700"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Emanating particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={SUN_PARTICLE_COUNT}
            array={particleData.positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#FFD700"
          size={0.06}
          transparent
          opacity={0.7}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      {/* Point light from the sun */}
      <pointLight color="#F4C542" intensity={3} distance={50} decay={2} />
      <pointLight color="#FFA500" intensity={1.5} distance={80} decay={2} />
    </group>
  );
}
