import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

// Delivery Truck Model
export const DeliveryTruck = ({ position, rotation = [0, 0, 0] }) => {
  const wheelsRef = useRef([]);
  
  useFrame((state) => {
    // Rotate wheels
    wheelsRef.current.forEach(wheel => {
      if (wheel) wheel.rotation.x += 0.05;
    });
  });
  
  return (
    <group position={position} rotation={rotation}>
      {/* Truck cabin */}
      <mesh position={[0, 0.4, 0.8]} castShadow>
        <boxGeometry args={[1.2, 0.8, 0.8]} />
        <meshStandardMaterial color="#2563eb" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Windshield */}
      <mesh position={[0, 0.6, 1.15]} castShadow>
        <boxGeometry args={[1.0, 0.4, 0.1]} />
        <meshStandardMaterial color="#4a9eff" transparent opacity={0.6} />
      </mesh>
      
      {/* Cargo container */}
      <mesh position={[0, 0.6, -0.5]} castShadow>
        <boxGeometry args={[1.2, 1.2, 2.0]} />
        <meshStandardMaterial color="#f5f5f5" metalness={0.3} roughness={0.7} />
      </mesh>
      
      {/* Container door lines */}
      <mesh position={[0, 0.6, -1.51]} castShadow>
        <boxGeometry args={[1.15, 1.15, 0.02]} />
        <meshStandardMaterial color="#e0e0e0" />
      </mesh>
      
      {/* Wheels */}
      <mesh ref={(el) => wheelsRef.current[0] = el} position={[-0.5, 0.15, 0.6]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.2]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh ref={(el) => wheelsRef.current[1] = el} position={[0.5, 0.15, 0.6]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.2]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh ref={(el) => wheelsRef.current[2] = el} position={[-0.5, 0.15, -1.0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.2]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh ref={(el) => wheelsRef.current[3] = el} position={[0.5, 0.15, -1.0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.2]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      
      {/* Headlights */}
      <mesh position={[-0.4, 0.3, 1.21]}>
        <circleGeometry args={[0.08, 16]} />
        <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.4, 0.3, 1.21]}>
        <circleGeometry args={[0.08, 16]} />
        <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
};

// Loading Dock Platform
export const LoadingDock = ({ position }) => {
  return (
    <group position={position}>
      {/* Dock platform */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[3, 0.6, 2]} />
        <meshStandardMaterial color="#3a3a3a" metalness={0.5} roughness={0.6} />
      </mesh>
      
      {/* Ramp */}
      <mesh position={[0, 0.15, 1.2]} rotation={[-Math.PI / 8, 0, 0]} castShadow>
        <boxGeometry args={[2.5, 0.1, 0.8]} />
        <meshStandardMaterial color="#4a4a4a" metalness={0.4} roughness={0.7} />
      </mesh>
      
      {/* Safety barriers */}
      <mesh position={[-1.5, 0.8, 0]} castShadow>
        <boxGeometry args={[0.1, 1.0, 2]} />
        <meshStandardMaterial color="#fbbf24" />
      </mesh>
      <mesh position={[1.5, 0.8, 0]} castShadow>
        <boxGeometry args={[0.1, 1.0, 2]} />
        <meshStandardMaterial color="#fbbf24" />
      </mesh>
      
      {/* Overhead shelter */}
      <mesh position={[0, 2.0, 0]} castShadow>
        <boxGeometry args={[3.2, 0.1, 2.2]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Support pillars */}
      <mesh position={[-1.4, 1.0, -0.9]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 2]} />
        <meshStandardMaterial color="#666" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[1.4, 1.0, -0.9]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 2]} />
        <meshStandardMaterial color="#666" metalness={0.7} roughness={0.3} />
      </mesh>
      
      {/* Loading sign */}
      <mesh position={[0, 1.5, -1.1]} castShadow>
        <boxGeometry args={[1.5, 0.4, 0.05]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
};

// Shipping area with trucks and dock
export const ShippingArea = () => {
  return (
    <group>
      {/* Loading Dock */}
      <LoadingDock position={[7, 0, 0]} />
      
      {/* Parked Trucks */}
      <DeliveryTruck position={[7, 0, 3]} rotation={[0, Math.PI, 0]} />
      <DeliveryTruck position={[7, 0, -3]} rotation={[0, Math.PI, 0]} />
      
      {/* Shipping containers on ground */}
      <mesh position={[9, 0.6, 6]} castShadow>
        <boxGeometry args={[1.2, 1.2, 2.4]} />
        <meshStandardMaterial color="#ef4444" metalness={0.4} roughness={0.6} />
      </mesh>
      <mesh position={[9, 0.6, 8.5]} castShadow>
        <boxGeometry args={[1.2, 1.2, 2.4]} />
        <meshStandardMaterial color="#3b82f6" metalness={0.4} roughness={0.6} />
      </mesh>
      
      {/* Shipping zone marking on floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[7.5, 0.02, 0]}>
        <planeGeometry args={[6, 12]} />
        <meshStandardMaterial 
          color="#fbbf24" 
          transparent 
          opacity={0.2}
        />
      </mesh>
    </group>
  );
};
