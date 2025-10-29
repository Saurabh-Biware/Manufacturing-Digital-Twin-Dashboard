import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';

// CNC Machine Model - Industrial milling machine
export const CNCMachine = ({ position, status, data, onClick }) => {
  const spindleRef = useRef();
  const glowRef = useRef();
  const baseColor = status === 'critical' ? '#ef4444' : status === 'warning' ? '#f59e0b' : status === 'paused' ? '#6b7280' : '#10b981';
  
  useFrame((state) => {
    if (spindleRef.current && status !== 'paused') {
      spindleRef.current.rotation.y += 0.1;
    }
    if (glowRef.current && status !== 'paused') {
      glowRef.current.material.emissiveIntensity = 0.3 + Math.sin(state.clock.elapsedTime * 3) * 0.2;
    }
  });
  
  return (
    <group position={position} onClick={onClick}>
      {/* Machine base */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[1.2, 0.4, 1.2]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.3} />
      </mesh>
      
      {/* Main body */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[0.9, 1, 0.9]} />
        <meshStandardMaterial color="#3a3a3a" metalness={0.7} roughness={0.4} />
      </mesh>
      
      {/* Status indicator panel */}
      <mesh position={[0.46, 0.9, 0]} castShadow>
        <boxGeometry args={[0.02, 0.3, 0.4]} />
        <meshStandardMaterial color={baseColor} emissive={baseColor} emissiveIntensity={0.5} />
      </mesh>
      
      {/* Rotating spindle */}
      <group ref={spindleRef} position={[0, 1.3, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.5]} />
          <meshStandardMaterial color="#888" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.3, 0]} ref={glowRef}>
          <cylinderGeometry args={[0.12, 0.08, 0.1]} />
          <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.3} metalness={0.5} />
        </mesh>
      </group>
      
      {/* Control panel */}
      <mesh position={[0, 0.5, 0.46]} castShadow>
        <boxGeometry args={[0.4, 0.3, 0.02]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.3} roughness={0.7} />
      </mesh>
    </group>
  );
};

// Robotic Arm Model - 6-axis industrial robot
export const RoboticArm = ({ position, status, data, onClick }) => {
  const baseRotRef = useRef();
  const armRef = useRef();
  const gripperRef = useRef();
  const baseColor = status === 'critical' ? '#ef4444' : status === 'warning' ? '#f59e0b' : status === 'paused' ? '#6b7280' : '#3b82f6';
  
  useFrame((state) => {
    if (baseRotRef.current && status !== 'paused') {
      baseRotRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.6;
    }
    if (armRef.current && status !== 'paused') {
      armRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.8 + 1) * 0.3;
    }
    if (gripperRef.current && status !== 'paused') {
      const grip = Math.sin(state.clock.elapsedTime * 2) * 0.05;
      gripperRef.current.children[0].position.x = -0.08 + grip;
      gripperRef.current.children[1].position.x = 0.08 - grip;
    }
  });
  
  return (
    <group position={position} onClick={onClick}>
      {/* Base platform */}
      <mesh position={[0, 0.15, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.6, 0.3]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.3} />
      </mesh>
      
      {/* Status ring */}
      <mesh position={[0, 0.31, 0]}>
        <torusGeometry args={[0.52, 0.03, 16, 32]} />
        <meshStandardMaterial color={baseColor} emissive={baseColor} emissiveIntensity={0.6} />
      </mesh>
      
      {/* Rotating base */}
      <group ref={baseRotRef} position={[0, 0.4, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.35, 0.35, 0.4]} />
          <meshStandardMaterial color="#4a4a4a" metalness={0.7} roughness={0.3} />
        </mesh>
        
        {/* Lower arm */}
        <group ref={armRef} position={[0, 0.5, 0]}>
          <mesh position={[0, 0.3, 0]} castShadow>
            <boxGeometry args={[0.18, 0.6, 0.18]} />
            <meshStandardMaterial color={baseColor} metalness={0.6} roughness={0.4} />
          </mesh>
          
          {/* Upper arm */}
          <mesh position={[0, 0.6, 0.25]} castShadow>
            <boxGeometry args={[0.15, 0.15, 0.5]} />
            <meshStandardMaterial color={baseColor} metalness={0.6} roughness={0.4} />
          </mesh>
          
          {/* Gripper */}
          <group ref={gripperRef} position={[0, 0.6, 0.5]}>
            <mesh position={[-0.08, 0, 0]} castShadow>
              <boxGeometry args={[0.06, 0.15, 0.08]} />
              <meshStandardMaterial color="#888" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0.08, 0, 0]} castShadow>
              <boxGeometry args={[0.06, 0.15, 0.08]} />
              <meshStandardMaterial color="#888" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
};

// Assembly Station Model - Workbench with tools
export const AssemblyStation = ({ position, status, data, onClick }) => {
  const baseColor = status === 'critical' ? '#ef4444' : status === 'warning' ? '#f59e0b' : status === 'paused' ? '#6b7280' : '#8b5cf6';
  const lightRef = useRef();
  
  useFrame((state) => {
    if (lightRef.current && status !== 'paused') {
      lightRef.current.material.emissiveIntensity = 0.4 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });
  
  return (
    <group position={position} onClick={onClick}>
      {/* Base frame */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <boxGeometry args={[1.1, 0.5, 1.1]} />
        <meshStandardMaterial color="#3a3a3a" metalness={0.6} roughness={0.5} />
      </mesh>
      
      {/* Work surface */}
      <mesh position={[0, 0.52, 0]} castShadow>
        <boxGeometry args={[1.0, 0.04, 1.0]} />
        <meshStandardMaterial color="#5a5a5a" metalness={0.3} roughness={0.7} />
      </mesh>
      
      {/* Tool rack */}
      <mesh position={[0, 0.9, -0.45]} castShadow>
        <boxGeometry args={[0.8, 0.7, 0.1]} />
        <meshStandardMaterial color={baseColor} metalness={0.5} roughness={0.5} />
      </mesh>
      
      {/* Status light */}
      <mesh ref={lightRef} position={[0, 1.3, -0.4]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color={baseColor} emissive={baseColor} emissiveIntensity={0.4} />
      </mesh>
      
      {/* Work piece */}
      <mesh position={[0, 0.6, 0]} castShadow>
        <boxGeometry args={[0.3, 0.15, 0.3]} />
        <meshStandardMaterial color="#fbbf24" metalness={0.4} roughness={0.6} />
      </mesh>
    </group>
  );
};

// Quality Check Station Model - Inspection scanner
export const QualityStation = ({ position, status, data, onClick }) => {
  const scannerRef = useRef();
  const laserRef = useRef();
  const baseColor = status === 'critical' ? '#ef4444' : status === 'warning' ? '#f59e0b' : status === 'paused' ? '#6b7280' : '#06b6d4';
  
  useFrame((state) => {
    if (scannerRef.current && status !== 'paused') {
      scannerRef.current.position.y = 0.9 + Math.sin(state.clock.elapsedTime * 1.5) * 0.15;
    }
    if (laserRef.current && status !== 'paused') {
      laserRef.current.material.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 4) * 0.2;
    }
  });
  
  return (
    <group position={position} onClick={onClick}>
      {/* Base unit */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[0.9, 0.6, 0.9]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.7} roughness={0.4} />
      </mesh>
      
      {/* Inspection platform */}
      <mesh position={[0, 0.62, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.04]} />
        <meshStandardMaterial color="#4a4a4a" metalness={0.5} roughness={0.5} />
      </mesh>
      
      {/* Support pillars */}
      <mesh position={[-0.3, 0.8, -0.3]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.4]} />
        <meshStandardMaterial color={baseColor} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0.3, 0.8, -0.3]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.4]} />
        <meshStandardMaterial color={baseColor} metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Scanner head */}
      <mesh ref={scannerRef} position={[0, 0.9, 0]} castShadow>
        <boxGeometry args={[0.7, 0.12, 0.5]} />
        <meshStandardMaterial color={baseColor} metalness={0.6} roughness={0.3} />
      </mesh>
      
      {/* Scanning laser beam */}
      <mesh ref={laserRef} position={[0, 0.75, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.3]} />
        <meshStandardMaterial 
          color="#00ff00" 
          emissive="#00ff00" 
          emissiveIntensity={0.8}
          transparent
          opacity={0.3}
        />
      </mesh>
      
      {/* Display screen */}
      <mesh position={[0, 0.45, 0.46]} castShadow>
        <boxGeometry args={[0.4, 0.3, 0.02]} />
        <meshStandardMaterial color="#1a1a1a" emissive={baseColor} emissiveIntensity={0.2} />
      </mesh>
    </group>
  );
};

// Packaging Unit Model - Automated packaging machine
export const PackagingUnit = ({ position, status, data, onClick }) => {
  const baseColor = status === 'critical' ? '#ef4444' : status === 'warning' ? '#f59e0b' : status === 'paused' ? '#6b7280' : '#ec4899';
  const sealerRef = useRef();
  const boxRef = useRef();
  
  useFrame((state) => {
    if (sealerRef.current && status !== 'paused') {
      sealerRef.current.position.y = 1.1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
    if (boxRef.current && status !== 'paused') {
      const cycle = (state.clock.elapsedTime * 0.5) % 2;
      boxRef.current.visible = cycle < 1;
    }
  });
  
  return (
    <group position={position} onClick={onClick}>
      {/* Main body */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[1.0, 1.0, 0.8]} />
        <meshStandardMaterial color="#3a3a3a" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Packaging chute */}
      <mesh position={[0, 0.3, 0.5]} castShadow>
        <boxGeometry args={[0.4, 0.6, 0.2]} />
        <meshStandardMaterial color={baseColor} metalness={0.5} roughness={0.5} />
      </mesh>
      
      {/* Heat sealer arm */}
      <mesh ref={sealerRef} position={[0, 1.1, 0]} castShadow>
        <boxGeometry args={[0.6, 0.08, 0.5]} />
        <meshStandardMaterial color="#888" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Status indicator */}
      <mesh position={[0, 1.05, -0.41]}>
        <boxGeometry args={[0.3, 0.15, 0.02]} />
        <meshStandardMaterial color={baseColor} emissive={baseColor} emissiveIntensity={0.5} />
      </mesh>
      
      {/* Box being packaged */}
      <mesh ref={boxRef} position={[0, 0.15, 0.6]} castShadow>
        <boxGeometry args={[0.25, 0.25, 0.25]} />
        <meshStandardMaterial color="#8b4513" metalness={0.1} roughness={0.9} />
      </mesh>
      
      {/* Rollers */}
      <mesh position={[-0.3, 0.05, 0.5]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.6]} />
        <meshStandardMaterial color="#666" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.3, 0.05, 0.5]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.6]} />
        <meshStandardMaterial color="#666" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
};

// Conveyor Belt Segment Model
export const ConveyorSegment = ({ position, status, data, onClick }) => {
  const beltRef = useRef();
  const rollersRef = useRef([]);
  const color = status === 'slow' ? '#f59e0b' : '#64748b';
  
  useFrame((state) => {
    // Animate belt texture movement
    if (beltRef.current && status !== 'slow') {
      beltRef.current.material.map && (beltRef.current.material.map.offset.y = (state.clock.elapsedTime * 0.2) % 1);
    }
    
    // Rotate rollers
    rollersRef.current.forEach(roller => {
      if (roller && status !== 'slow') {
        roller.rotation.x += 0.05;
      }
    });
  });
  
  return (
    <group position={position} onClick={onClick}>
      {/* Conveyor frame */}
      <mesh position={[0, 0.08, 0]} castShadow>
        <boxGeometry args={[0.7, 0.16, 0.7]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.6} roughness={0.5} />
      </mesh>
      
      {/* Belt surface */}
      <mesh ref={beltRef} position={[0, 0.17, 0]} receiveShadow>
        <boxGeometry args={[0.6, 0.02, 0.6]} />
        <meshStandardMaterial 
          color="#1a1a1a" 
          metalness={0.1} 
          roughness={0.9}
        />
      </mesh>
      
      {/* Side rails */}
      <mesh position={[-0.32, 0.2, 0]} castShadow>
        <boxGeometry args={[0.04, 0.08, 0.6]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[0.32, 0.2, 0]} castShadow>
        <boxGeometry args={[0.04, 0.08, 0.6]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.5} />
      </mesh>
      
      {/* Rollers */}
      <mesh ref={(el) => rollersRef.current[0] = el} position={[0, 0.05, -0.25]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.65]} />
        <meshStandardMaterial color="#666" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh ref={(el) => rollersRef.current[1] = el} position={[0, 0.05, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.65]} />
        <meshStandardMaterial color="#666" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
};

// Model selector based on type
export const ManufacturingModel = ({ type, position, status, data, onClick }) => {
  const props = { position, status, data, onClick };
  
  switch (type) {
    case 'cnc':
      return <CNCMachine {...props} />;
    case 'robot':
      return <RoboticArm {...props} />;
    case 'assembly':
      return <AssemblyStation {...props} />;
    case 'quality':
      return <QualityStation {...props} />;
    case 'packaging':
      return <PackagingUnit {...props} />;
    case 'conveyor':
      return <ConveyorSegment {...props} />;
    default:
      return <CNCMachine {...props} />;
  }
};
