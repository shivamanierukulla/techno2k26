import { useRef, useState, useCallback, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import StarField from './StarField';
import Nebula from './Nebula';
import Sun from './Sun';
import Planet from './Planet';
import OrbitLine from './OrbitLine';
import { planetConfigs } from '../../data/eventsData';

export default function SolarSystem({ events = [], onEventSelect, selectedEvent }) {
  const controlsRef = useRef();
  const [speedMultiplier, setSpeedMultiplier] = useState(1);

  const handlePlanetClick = useCallback((event) => {
    setSpeedMultiplier(0.3); // Slow down on selection
    onEventSelect?.(event);
  }, [onEventSelect]);

  const handleSunClick = useCallback(() => {
    setSpeedMultiplier(1);
    onEventSelect?.(null);
  }, [onEventSelect]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
      <Canvas
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
        style={{ background: '#050505' }}
      >
        <PerspectiveCamera makeDefault position={[0, 12, 28]} fov={60} />
        
        <Suspense fallback={null}>
          {/* Ambient lighting */}
          <ambientLight intensity={0.15} />
          
          {/* Star field background */}
          <StarField />
          
          {/* Nebula clouds */}
          <Nebula />
          
          {/* Central Sun */}
          <Sun onClick={handleSunClick} />
          
          {/* Orbit lines */}
          {events.map((event) => {
            const config = planetConfigs[event.planet];
            if (!config || config.isMoon) return null;
            return (
              <OrbitLine
                key={`orbit-${event._id}`}
                radius={config.orbitRadius}
                color={config.color}
                opacity={selectedEvent?._id === event._id ? 0.35 : 0.1}
              />
            );
          })}
          
          {/* Planets */}
          {events.map((event) => {
            const config = planetConfigs[event.planet];
            if (!config) return null;
            return (
              <Planet
                key={event._id}
                config={config}
                event={event}
                onClick={handlePlanetClick}
                isSelected={selectedEvent?._id === event._id}
                globalSpeedMultiplier={speedMultiplier}
              />
            );
          })}
          
          {/* Post-processing effects */}
          <EffectComposer>
            <Bloom
              intensity={0.8}
              luminanceThreshold={0.3}
              luminanceSmoothing={0.9}
              mipmapBlur
            />
          </EffectComposer>
        </Suspense>

        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.05}
          minDistance={5}
          maxDistance={60}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 6}
          autoRotate
          autoRotateSpeed={0.15}
          enablePan={true}
          panSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
