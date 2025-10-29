import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Simple human worker model
export const Worker = ({ position, rotation = [0, 0, 0], activity = 'standing', color = '#2563eb' }) => {
  const bodyRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const headRef = useRef();
  
  useFrame((state) => {
    if (activity === 'working' && bodyRef.current) {
      // Slight body movement while working
      bodyRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
    
    if (activity === 'working') {
      // Arm movements
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 2) * 0.3 - 0.3;
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 2 + Math.PI) * 0.3 - 0.3;
      }
    }
    
    if (activity === 'inspecting' && headRef.current) {
      // Head looking down at work
      headRef.current.rotation.x = -0.3 + Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });
  
  return (
    <group position={position} rotation={rotation}>
      {/* Legs */}
      <mesh position={[-0.08, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.05, 0.5]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0.08, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.05, 0.5]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      
      {/* Body */}
      <mesh ref={bodyRef} position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[0.3, 0.5, 0.2]} />
        <meshStandardMaterial color={color} />
      </mesh>
      
      {/* Left arm */}
      <group ref={leftArmRef} position={[-0.2, 0.8, 0]}>
        <mesh position={[0, -0.15, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.3]} />
          <meshStandardMaterial color={color} />
        </mesh>
        <mesh position={[0, -0.35, 0]} castShadow>
          <cylinderGeometry args={[0.035, 0.035, 0.25]} />
          <meshStandardMaterial color="#d4a574" />
        </mesh>
      </group>
      
      {/* Right arm */}
      <group ref={rightArmRef} position={[0.2, 0.8, 0]}>
        <mesh position={[0, -0.15, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.3]} />
          <meshStandardMaterial color={color} />
        </mesh>
        <mesh position={[0, -0.35, 0]} castShadow>
          <cylinderGeometry args={[0.035, 0.035, 0.25]} />
          <meshStandardMaterial color="#d4a574" />
        </mesh>
      </group>
      
      {/* Head */}
      <mesh ref={headRef} position={[0, 1.05, 0]} castShadow>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#d4a574" />
      </mesh>
      
      {/* Safety helmet */}
      <mesh position={[0, 1.15, 0]} castShadow>
        <sphereGeometry args={[0.13, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#fbbf24" metalness={0.3} roughness={0.7} />
      </mesh>
      
      {/* Safety vest indicator */}
      <mesh position={[0, 0.75, 0.11]} castShadow>
        <boxGeometry args={[0.25, 0.15, 0.02]} />
        <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.2} />
      </mesh>
    </group>
  );
};

// Walking supervisor that patrols the factory
const WalkingSupervisor = () => {
  const groupRef = useRef();
  
  const walkPath = useMemo(() => [
    { x: -3, z: -3 },
    { x: -3, z: 3 },
    { x: 3, z: 3 },
    { x: 3, z: -3 }
  ], []);
  
  useFrame((state) => {
    if (!groupRef.current) return;
    
    const time = state.clock.elapsedTime * 0.3;
    const pathLength = walkPath.length;
    const segment = Math.floor(time % pathLength);
    const nextSegment = (segment + 1) % pathLength;
    const progress = (time % pathLength) - segment;
    
    const current = walkPath[segment];
    const next = walkPath[nextSegment];
    
    // Interpolate position
    groupRef.current.position.x = THREE.MathUtils.lerp(current.x, next.x, progress);
    groupRef.current.position.z = THREE.MathUtils.lerp(current.z, next.z, progress);
    
    // Face direction of movement
    const angle = Math.atan2(next.z - current.z, next.x - current.x);
    groupRef.current.rotation.y = angle - Math.PI / 2;
  });
  
  return (
    <group ref={groupRef}>
      <Worker 
        position={[0, 0, 0]} 
        activity="working"
        color="#10b981"
      />
    </group>
  );
};

// Factory workers positioned at stations
export const FactoryWorkers = () => {
  return (
    <group>
      {/* CNC Machine Operator */}
      <Worker 
        position={[-4.6, 0, -4]} 
        rotation={[0, Math.PI / 4, 0]}
        activity="working"
        color="#2563eb"
      />
      
      {/* Assembly Worker 1 */}
      <Worker 
        position={[-0.6, 0, -4]} 
        rotation={[0, Math.PI / 2, 0]}
        activity="working"
        color="#8b5cf6"
      />
      
      {/* Assembly Worker 2 */}
      <Worker 
        position={[0.6, 0, 0]} 
        rotation={[0, -Math.PI / 2, 0]}
        activity="working"
        color="#8b5cf6"
      />
      
      {/* Quality Inspector */}
      <Worker 
        position={[-0.5, 0, 4]} 
        rotation={[0, Math.PI / 4, 0]}
        activity="inspecting"
        color="#06b6d4"
      />
      
      {/* Packaging Operator */}
      <Worker 
        position={[4.6, 0, -4]} 
        rotation={[0, -Math.PI / 2, 0]}
        activity="working"
        color="#ec4899"
      />
      
      {/* Walking supervisor - moves around factory */}
      <WalkingSupervisor />
    </group>
  );
};
