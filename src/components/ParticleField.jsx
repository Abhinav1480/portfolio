import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ── Floating particles with constellation lines ── */
const Particles = ({ count = 600 }) => {
  const meshRef = useRef();
  const linesRef = useRef();
  const mouseRef = useRef({ x: 0, y: 0 });

  const { viewport } = useThree();

  // Generate random positions & velocities
  const { positions, velocities, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const neonBlue = new THREE.Color('#00f0ff');
    const neonPurple = new THREE.Color('#8a2be2');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3]     = (Math.random() - 0.5) * 20;
      pos[i3 + 1] = (Math.random() - 0.5) * 20;
      pos[i3 + 2] = (Math.random() - 0.5) * 10;

      vel[i3]     = (Math.random() - 0.5) * 0.005;
      vel[i3 + 1] = (Math.random() - 0.5) * 0.005;
      vel[i3 + 2] = (Math.random() - 0.5) * 0.003;

      const mixFactor = Math.random();
      const color = neonBlue.clone().lerp(neonPurple, mixFactor);
      col[i3]     = color.r;
      col[i3 + 1] = color.g;
      col[i3 + 2] = color.b;
    }
    return { positions: pos, velocities: vel, colors: col };
  }, [count]);

  // Track mouse
  useEffect(() => {
    const handler = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  // Line geometry buffer (max connections)
  const maxLines = 800;
  const linePositions = useMemo(() => new Float32Array(maxLines * 6), [maxLines]);
  const lineColors = useMemo(() => new Float32Array(maxLines * 6), [maxLines]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const posAttr = meshRef.current.geometry.attributes.position;
    const arr = posAttr.array;

    const mx = mouseRef.current.x * 2;
    const my = mouseRef.current.y * 2;

    // Animate particles
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3]     += velocities[i3]     + mx * 0.0003;
      arr[i3 + 1] += velocities[i3 + 1] + my * 0.0003;
      arr[i3 + 2] += velocities[i3 + 2];

      // Wrap around boundaries
      if (arr[i3] > 10)      arr[i3] = -10;
      if (arr[i3] < -10)     arr[i3] = 10;
      if (arr[i3 + 1] > 10)  arr[i3 + 1] = -10;
      if (arr[i3 + 1] < -10) arr[i3 + 1] = 10;
      if (arr[i3 + 2] > 5)   arr[i3 + 2] = -5;
      if (arr[i3 + 2] < -5)  arr[i3 + 2] = 5;
    }
    posAttr.needsUpdate = true;

    // Build constellation lines
    let lineIndex = 0;
    const connectionDist = 2.0;
    const connectionDistSq = connectionDist * connectionDist;

    for (let i = 0; i < count && lineIndex < maxLines; i++) {
      for (let j = i + 1; j < count && lineIndex < maxLines; j++) {
        const i3 = i * 3;
        const j3 = j * 3;
        const dx = arr[i3] - arr[j3];
        const dy = arr[i3 + 1] - arr[j3 + 1];
        const dz = arr[i3 + 2] - arr[j3 + 2];
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < connectionDistSq) {
          const li = lineIndex * 6;
          linePositions[li]     = arr[i3];
          linePositions[li + 1] = arr[i3 + 1];
          linePositions[li + 2] = arr[i3 + 2];
          linePositions[li + 3] = arr[j3];
          linePositions[li + 4] = arr[j3 + 1];
          linePositions[li + 5] = arr[j3 + 2];

          const alpha = 1 - distSq / connectionDistSq;
          lineColors[li]     = 0 * alpha;
          lineColors[li + 1] = 0.94 * alpha;
          lineColors[li + 2] = 1 * alpha;
          lineColors[li + 3] = 0.54 * alpha;
          lineColors[li + 4] = 0.17 * alpha;
          lineColors[li + 5] = 0.89 * alpha;

          lineIndex++;
        }
      }
    }

    // Zero out unused lines
    for (let i = lineIndex * 6; i < maxLines * 6; i++) {
      linePositions[i] = 0;
    }

    if (linesRef.current) {
      linesRef.current.geometry.attributes.position.needsUpdate = true;
      linesRef.current.geometry.attributes.color.needsUpdate = true;
      linesRef.current.geometry.setDrawRange(0, lineIndex * 2);
    }
  });

  return (
    <>
      <points ref={meshRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={count}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={maxLines * 2}
            array={linePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={maxLines * 2}
            array={lineColors}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </>
  );
};

/* ── Main export ── */
const ParticleField = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Particles count={500} />
      </Canvas>
    </div>
  );
};

export default ParticleField;
