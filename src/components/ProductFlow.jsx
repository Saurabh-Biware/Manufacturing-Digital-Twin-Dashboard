import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Product lifecycle component - shows products moving through manufacturing stages
export const ProductFlow = ({ status }) => {
  const productsRef = useRef([]);
  
  // Define the manufacturing flow path
  const flowPath = useMemo(() => [
    // Stage 1: CNC Machine 1 (M1)
    { x: -4, z: -4, stage: 'cnc', duration: 3 },
    // Move to Assembly
    { x: -3, z: -3, stage: 'transit', duration: 1 },
    { x: -2, z: -2, stage: 'transit', duration: 1 },
    { x: -1, z: -1, stage: 'transit', duration: 1 },
    // Stage 2: Assembly Station 1 (M4)
    { x: 0, z: -4, stage: 'assembly', duration: 3 },
    // Move to Quality Check
    { x: 0, z: -2, stage: 'transit', duration: 1 },
    { x: 0, z: 0, stage: 'transit', duration: 1 },
    { x: 0, z: 2, stage: 'transit', duration: 1 },
    // Stage 3: Quality Check (M6)
    { x: 0, z: 4, stage: 'quality', duration: 2 },
    // Move to Packaging
    { x: 1, z: 4, stage: 'transit', duration: 1 },
    { x: 2, z: 4, stage: 'transit', duration: 1 },
    { x: 3, z: 2, stage: 'transit', duration: 1 },
    // Stage 4: Packaging (M7)
    { x: 4, z: -4, stage: 'packaging', duration: 3 },
    // Move to shipping dock
    { x: 5, z: -3, stage: 'transit', duration: 0.5 },
    { x: 6, z: -2, stage: 'transit', duration: 0.5 },
    { x: 6.5, z: 0, stage: 'transit', duration: 0.5 },
    // Loading dock
    { x: 7, z: 2, stage: 'shipping', duration: 2 },
    // Loaded into truck
    { x: 7, z: 3, stage: 'loaded', duration: 1 },
    // Exit
    { x: 8, z: 4, stage: 'exit', duration: 1 }
  ], []);
  
  // Calculate total cycle time
  const totalDuration = useMemo(() => 
    flowPath.reduce((sum, point) => sum + point.duration, 0), 
    [flowPath]
  );
  
  useFrame((state) => {
    if (status === 'paused') return;
    
    const time = state.clock.elapsedTime;
    
    // Create 3 products in the pipeline with staggered timing
    for (let i = 0; i < 3; i++) {
      const productTime = (time + i * (totalDuration / 3)) % totalDuration;
      
      if (!productsRef.current[i]) {
        productsRef.current[i] = { mesh: null, currentStage: 0 };
      }
      
      // Find current position in flow
      let accumulatedTime = 0;
      let currentStageIndex = 0;
      
      for (let j = 0; j < flowPath.length; j++) {
        if (productTime < accumulatedTime + flowPath[j].duration) {
          currentStageIndex = j;
          break;
        }
        accumulatedTime += flowPath[j].duration;
      }
      
      const currentStage = flowPath[currentStageIndex];
      const nextStage = flowPath[currentStageIndex + 1];
      
      if (nextStage) {
        // Interpolate position between current and next stage
        const stageProgress = (productTime - accumulatedTime) / currentStage.duration;
        const x = THREE.MathUtils.lerp(currentStage.x, nextStage.x, stageProgress);
        const z = THREE.MathUtils.lerp(currentStage.z, nextStage.z, stageProgress);
        
        // Update product position
        if (productsRef.current[i].mesh) {
          productsRef.current[i].mesh.position.set(x, 0.4, z);
          productsRef.current[i].mesh.visible = currentStage.stage !== 'exit';
          
          // Rotate product slightly while moving
          if (currentStage.stage === 'transit' || currentStage.stage === 'conveyor') {
            productsRef.current[i].mesh.rotation.y += 0.02;
          }
        }
      }
    }
  });
  
  return (
    <group>
      {/* Product 1 */}
      <mesh ref={(el) => { if (el) productsRef.current[0] = { ...productsRef.current[0], mesh: el }; }} castShadow>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial color="#fbbf24" metalness={0.3} roughness={0.7} />
      </mesh>
      
      {/* Product 2 */}
      <mesh ref={(el) => { if (el) productsRef.current[1] = { ...productsRef.current[1], mesh: el }; }} castShadow>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial color="#fbbf24" metalness={0.3} roughness={0.7} />
      </mesh>
      
      {/* Product 3 */}
      <mesh ref={(el) => { if (el) productsRef.current[2] = { ...productsRef.current[2], mesh: el }; }} castShadow>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial color="#fbbf24" metalness={0.3} roughness={0.7} />
      </mesh>
      
      {/* Flow path visualization (optional - can be toggled) */}
      {flowPath.map((point, i) => (
        point.stage === 'transit' || point.stage === 'conveyor' ? (
          <mesh key={i} position={[point.x, 0.02, point.z]}>
            <cylinderGeometry args={[0.05, 0.05, 0.02]} />
            <meshStandardMaterial 
              color="#4a9eff" 
              emissive="#4a9eff" 
              emissiveIntensity={0.2}
              transparent
              opacity={0.3}
            />
          </mesh>
        ) : null
      ))}
    </group>
  );
};
