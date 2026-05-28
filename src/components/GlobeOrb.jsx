import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// ── Orbiting Lines Component ──
const OrbitRings = () => {
  const ringsRef = useRef();

  useFrame((state) => {
    if (!ringsRef.current) return;
    const kids = ringsRef.current.children;
    if (kids[0]) kids[0].rotation.z = state.clock.elapsedTime * 0.15;
    if (kids[1]) kids[1].rotation.x = state.clock.elapsedTime * -0.2;
    if (kids[2]) kids[2].rotation.y = state.clock.elapsedTime * 0.18;
  });

  // Helper to generate circle vertices
  const createRingGeometry = (radius, segments = 64) => {
    const points = [];
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(theta) * radius, Math.sin(theta) * radius, 0));
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  };

  const ringGeometries = useMemo(() => [
    createRingGeometry(2.1),
    createRingGeometry(2.4),
    createRingGeometry(2.7)
  ], []);

  return (
    <group ref={ringsRef}>
      {/* Ring 1 - inclined X */}
      <line geometry={ringGeometries[0]}>
        <lineBasicMaterial color="#00f0ff" transparent opacity={0.3} />
      </line>
      {/* Ring 2 - inclined Y */}
      <line geometry={ringGeometries[1]} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <lineBasicMaterial color="#8a2be2" transparent opacity={0.25} />
      </line>
      {/* Ring 3 - inclined Z */}
      <line geometry={ringGeometries[2]} rotation={[Math.PI / -4, Math.PI / 3, Math.PI / 6]}>
        <lineBasicMaterial color="#ff007f" transparent opacity={0.2} />
      </line>
    </group>
  );
};

// ── Central Glowing Core & Wireframe Globe ──
const GlobeCore = () => {
  const outerSphereRef = useRef();
  const pointCloudRef = useRef();
  const innerCoreRef = useRef();

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    // Slow rotation
    if (outerSphereRef.current) {
      outerSphereRef.current.rotation.y = time * 0.08;
      outerSphereRef.current.rotation.x = time * 0.05;
    }
    
    if (pointCloudRef.current) {
      pointCloudRef.current.rotation.y = time * -0.12;
    }

    // Dynamic pulse of the inner core scale
    if (innerCoreRef.current) {
      const pulse = 1.0 + Math.sin(time * 3) * 0.08;
      innerCoreRef.current.scale.set(pulse, pulse, pulse);
      innerCoreRef.current.rotation.z = time * 0.2;
    }
  });

  // Point cloud vertices distribution
  const pointsCount = 400;
  const pointsPositions = useMemo(() => {
    const pos = new Float32Array(pointsCount * 3);
    const radius = 1.6;
    for (let i = 0; i < pointsCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, []);

  return (
    <group>
      {/* 1. Outer Wireframe Globe */}
      <mesh ref={outerSphereRef}>
        <sphereGeometry args={[1.8, 20, 20]} />
        <meshBasicMaterial
          color="#00f0ff"
          wireframe
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* 2. Point Cloud Sphere Surface */}
      <points ref={pointCloudRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={pointsCount}
            array={pointsPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#8a2be2"
          transparent
          opacity={0.8}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* 3. Glowing Inner Solid Core */}
      <mesh ref={innerCoreRef}>
        <icosahedronGeometry args={[0.7, 2]} />
        <meshBasicMaterial
          color="#00f0ff"
          wireframe
          transparent
          opacity={0.4}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
};

// ── Main Component Export ──
const GlobeOrb = () => {
  return (
    <div className="globe-canvas-wrapper" style={{ width: '100%', height: '100%', minHeight: '350px', position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        
        <GlobeCore />
        <OrbitRings />

        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={0.8}
        />
      </Canvas>
      
      {/* Ambient background glow circle directly in 3D center */}
      <div className="globe-ambient-glow"></div>
    </div>
  );
};

export default GlobeOrb;
