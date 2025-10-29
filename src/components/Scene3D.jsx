import { OrbitControls } from '@react-three/drei';
import { Canvas, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import useDataStore from '../store/dataStore';
import { getColorFromValue } from '../utils/dataGenerator';
import { ManufacturingModel } from './ManufacturingModels';
import { ProductFlow } from './ProductFlow';
import { FactoryWorkers } from './WorkerModels';
import { ShippingArea } from './ShippingDock';

// Individual bar component with hover and click interaction
const Bar = ({ position, value, id, label, onHover, onClick }) => {
  const meshRef = useRef();
  const targetHeight = useRef(value);
  
  useEffect(() => {
    if (meshRef.current) {
      gsap.to(meshRef.current.scale, {
        y: value,
        duration: 0.5,
        ease: 'power2.out'
      });
      targetHeight.current = value;
    }
  }, [value]);
  
  const color = useMemo(() => getColorFromValue(value), [value]);
  
  return (
    <mesh
      ref={meshRef}
      position={[position[0], value / 2, position[2]]}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        onHover({ label, value, show: true, x: e.clientX, y: e.clientY });
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default';
        onHover({ show: false });
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick && onClick({ label, value, position, id });
      }}
    >
      <boxGeometry args={[0.8, 1, 0.8]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
};

// Instanced bars for better performance
const InstancedBars = ({ data, onHover }) => {
  const meshRef = useRef();
  const count = data.length;
  
  const colorArray = useMemo(() => {
    const colors = new Float32Array(count * 3);
    data.forEach((point, i) => {
      const color = new THREE.Color(getColorFromValue(point.value));
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    });
    return colors;
  }, [data, count]);
  
  useEffect(() => {
    if (!meshRef.current) return;
    
    const dummy = new THREE.Object3D();
    data.forEach((point, i) => {
      dummy.position.set(point.x, point.value / 2, point.z);
      dummy.scale.set(1, point.value, 1);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
    
    // Animate with GSAP
    gsap.to(meshRef.current.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 0.3,
      ease: 'power2.out'
    });
  }, [data]);
  
  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <boxGeometry args={[0.8, 1, 0.8]}>
        <instancedBufferAttribute
          attach="attributes-color"
          args={[colorArray, 3]}
        />
      </boxGeometry>
      <meshStandardMaterial vertexColors />
    </instancedMesh>
  );
};

// Grid helper with factory floor appearance
const GridHelper = () => (
  <>
    <gridHelper args={[24, 24, '#444', '#222']} position={[0, 0.01, 0]} />
    
    {/* Factory floor */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[24, 24]} />
      <meshStandardMaterial 
        color="#1a1a1a" 
        metalness={0.2} 
        roughness={0.8}
      />
    </mesh>
    
    {/* Safety lines */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
      <ringGeometry args={[11.8, 12, 4]} />
      <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.2} />
    </mesh>
    
    {/* Production flow arrows on floor */}
    <group position={[0, 0.03, 0]}>
      {/* CNC to Assembly arrow */}
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 4]} position={[-2, 0, -3]}>
        <planeGeometry args={[0.3, 1.5]} />
        <meshStandardMaterial 
          color="#4a9eff" 
          emissive="#4a9eff" 
          emissiveIntensity={0.3}
          transparent
          opacity={0.4}
        />
      </mesh>
      
      {/* Assembly to Quality arrow */}
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0, 0, 0]}>
        <planeGeometry args={[0.3, 3]} />
        <meshStandardMaterial 
          color="#4a9eff" 
          emissive="#4a9eff" 
          emissiveIntensity={0.3}
          transparent
          opacity={0.4}
        />
      </mesh>
      
      {/* Quality to Packaging arrow */}
      <mesh rotation={[-Math.PI / 2, 0, -Math.PI / 4]} position={[2, 0, 2]}>
        <planeGeometry args={[0.3, 2.5]} />
        <meshStandardMaterial 
          color="#4a9eff" 
          emissive="#4a9eff" 
          emissiveIntensity={0.3}
          transparent
          opacity={0.4}
        />
      </mesh>
    </group>
  </>
);

// Main scene component
const Scene = ({ onHover, onBarClick }) => {
  const { data, currentFrame, getFilteredData } = useDataStore();
  const currentData = getFilteredData() || [];
  const { camera } = useThree();
  
  return (
    <>
      {/* Enhanced lighting for industrial look */}
      <ambientLight intensity={0.4} />
      <directionalLight 
        position={[15, 20, 10]} 
        intensity={1.5} 
        castShadow 
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
      />
      <pointLight position={[-10, 8, -8]} intensity={0.6} color="#4a9eff" />
      <pointLight position={[10, 8, 8]} intensity={0.6} color="#ff9a4a" />
      <spotLight position={[0, 25, 0]} intensity={0.8} angle={0.5} penumbra={1} castShadow />
      <hemisphereLight intensity={0.3} groundColor="#080820" />
      
      {/* Shipping and loading dock */}
      <ShippingArea />
      
      {/* Factory workers */}
      <FactoryWorkers />
      
      {/* Product lifecycle flow */}
      <ProductFlow status={currentData[0]?.status || 'normal'} />
      
      {/* Render manufacturing equipment */}
      {currentData.map((point) => (
        <group
          key={point.id}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
            onHover && onHover({
              ...point,
              show: true,
              x: e.clientX,
              y: e.clientY
            });
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'default';
            onHover && onHover({ show: false });
          }}
          onClick={(e) => {
            e.stopPropagation();
            onBarClick && onBarClick(point);
          }}
        >
          <ManufacturingModel
            type={point.type || 'cnc'}
            position={[point.x, 0, point.z]}
            status={point.status || 'normal'}
            data={point}
          />
        </group>
      ))}
      
      <GridHelper />
      
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={8}
        maxDistance={50}
        maxPolarAngle={Math.PI / 2.2}
        touches={{
          ONE: THREE.TOUCH.ROTATE,
          TWO: THREE.TOUCH.DOLLY_PAN
        }}
      />
    </>
  );
};

// Main 3D canvas wrapper with touch support
const Scene3D = ({ onHover, onBarClick }) => {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  return (
    <Canvas
      camera={{ position: [15, 15, 15], fov: 50 }}
      gl={{ antialias: true, alpha: false }}
      dpr={[1, 2]}
      touch-action="none"
      style={{ background: '#0a0a0a' }}
    >
      <Scene onHover={onHover} onBarClick={onBarClick} />
    </Canvas>
  );
};

export default Scene3D;
