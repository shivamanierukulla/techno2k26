import { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

export default function Planet({ 
  config, 
  event, 
  onClick, 
  isSelected,
  globalSpeedMultiplier = 1 
}) {
  const groupRef = useRef();
  const meshRef = useRef();
  const glowRef = useRef();
  const ringRef = useRef();
  const [hovered, setHovered] = useState(false);
  const initialAngle = useMemo(() => Math.random() * Math.PI * 2, []);

  const {
    color,
    emissive,
    size,
    orbitRadius,
    orbitSpeed,
    rotationSpeed,
    tilt,
    hasRing,
    ringColor,
  } = config;

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    // Orbital motion
    const angle = initialAngle + time * orbitSpeed * 0.15 * globalSpeedMultiplier;
    const x = orbitRadius * Math.cos(angle);
    const z = orbitRadius * Math.sin(angle);

    if (groupRef.current) {
      groupRef.current.position.x = x;
      groupRef.current.position.z = z;
      groupRef.current.position.y = Math.sin(angle * 2) * 0.3; // slight bobbing
    }

    // Self rotation
    if (meshRef.current) {
      meshRef.current.rotation.y += rotationSpeed;

      // Hover effects
      const targetScale = hovered ? 1.3 : 1;
      const currentScale = meshRef.current.scale.x;
      meshRef.current.scale.setScalar(
        THREE.MathUtils.lerp(currentScale, targetScale, 0.1)
      );
    }

    // Glow on hover
    if (glowRef.current) {
      const targetOpacity = hovered ? 0.3 : 0.08;
      glowRef.current.material.opacity = THREE.MathUtils.lerp(
        glowRef.current.material.opacity,
        targetOpacity,
        0.1
      );
    }
  });

  return (
    <group ref={groupRef} rotation={[tilt, 0, 0]}>
      {/* Planet sphere */}
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onClick?.(event);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          document.body.style.cursor = 'default';
        }}
      >
        <sphereGeometry args={[size, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={hovered ? 0.6 : 0.2}
          roughness={0.6}
          metalness={0.3}
        />
      </mesh>

      {/* Glow sphere */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[size * 1.4, 16, 16]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.08}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Ring (Saturn, Uranus) */}
      {hasRing && (
        <mesh ref={ringRef} rotation={[Math.PI / 2.5, 0, 0]}>
          <ringGeometry args={[size * 1.4, size * 2, 64]} />
          <meshBasicMaterial
            color={ringColor || color}
            transparent
            opacity={0.4}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Label */}
      {(hovered || isSelected) && (
        <Html
          position={[0, size + 0.6, 0]}
          center
          distanceFactor={8}
          style={{ pointerEvents: 'none' }}
        >
          <div
            style={{
              background: 'rgba(0, 0, 0, 0.85)',
              border: '1px solid rgba(244, 197, 66, 0.6)',
              borderRadius: '8px',
              padding: '6px 14px',
              color: '#F4C542',
              fontFamily: "'Orbitron', sans-serif",
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '1.5px',
              whiteSpace: 'nowrap',
              textTransform: 'uppercase',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 0 15px rgba(244, 197, 66, 0.3)',
            }}
          >
            {event?.title || 'Unknown'}
          </div>
        </Html>
      )}
    </group>
  );
}
