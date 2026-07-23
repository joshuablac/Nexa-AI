'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles, Float, Line } from '@react-three/drei';
import { Suspense, useEffect, useRef, useMemo, useState } from 'react';
import * as THREE from 'three';

// Interactive Cosmic Starfield & Nebula Particle System
function SpaceBackground({ scrollY }: { scrollY: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 1000;

  // Generate 3D star coordinates & colors
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const colorPalette = [
      new THREE.Color('#38bdf8'),
      new THREE.Color('#8b5cf6'),
      new THREE.Color('#c084fc'),
      new THREE.Color('#ffffff'),
      new THREE.Color('#06b6d4'),
    ];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 35;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 35;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40 - 5;

      const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      // Rotation driven by scroll and time
      pointsRef.current.rotation.y += delta * 0.03;
      pointsRef.current.rotation.x = scrollY * 0.0004;

      // Accelerate star field depth zoom as user scrolls (warp-speed feel)
      const positionsArr = pointsRef.current.geometry.attributes.position
        .array as Float32Array;
      const speed = 0.05 + scrollY * 0.0005;

      for (let i = 0; i < count; i++) {
        positionsArr[i * 3 + 2] += speed;
        if (positionsArr[i * 3 + 2] > 15) {
          positionsArr[i * 3 + 2] = -30;
        }
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach='attributes-position' args={[positions, 3]} />
        <bufferAttribute attach='attributes-color' args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.95}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Sharplink-Inspired Interactive Exploded Core with Scroll Transformations
function ExplodedHardwareCore({ scrollY }: { scrollY: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const plateTopRef = useRef<THREE.Group>(null);
  const plateBottomRef = useRef<THREE.Group>(null);
  const plateLeftRef = useRef<THREE.Group>(null);
  const plateRightRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  const mousePos = useRef({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const { viewport } = useThree();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };
    window.addEventListener('pointermove', handleMouseMove);
    return () => window.removeEventListener('pointermove', handleMouseMove);
  }, []);

  // Materials
  const metallicMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: '#181824',
      metalness: 0.88,
      roughness: 0.15,
    });
  }, []);

  const glassPanelMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: '#0f172a',
      metalness: 0.25,
      roughness: 0.08,
      transmission: 0.88,
      opacity: 0.92,
      transparent: true,
      reflectivity: 0.95,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
    });
  }, []);

  const coreEmissiveMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: '#38bdf8',
      emissive: '#0284c7',
      emissiveIntensity: 0.9,
      metalness: 0.5,
      roughness: 0.2,
    });
  }, []);

  useFrame((state, delta) => {
    const { x, y } = mousePos.current;
    const scrollFactor = Math.min(1.5, scrollY / 600); // 0 at top, 1 as you scroll down

    // Rotation: combined scroll + mouse parallax
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (0.15 + (hovered ? 0.3 : 0));
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        y * 0.4 + scrollFactor * 0.8,
        0.05,
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -x * 0.25 + scrollFactor * 0.4,
        0.05,
      );

      // Shift 3D position down as user scrolls through sections
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        x * 0.8,
        0.05,
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        y * 0.4 - scrollFactor * 1.5,
        0.05,
      );
    }

    // Core pulsing & scaling on click/scroll
    if (coreRef.current) {
      const pulseSpeed = clicked ? 4 : 1.5;
      const pulseScale =
        (clicked ? 1.2 : 1) +
        Math.sin(state.clock.elapsedTime * pulseSpeed) * 0.06;
      coreRef.current.scale.setScalar(pulseScale);
      coreRef.current.rotation.y -= delta * 0.4;
    }

    // Sharplink-style exploded plates distance expands with scroll progress!
    const baseExplode = 0.15 + Math.sin(state.clock.elapsedTime * 0.8) * 0.06;
    const scrollExplode = scrollFactor * 1.2; // Plates disperse outward on scroll!

    if (plateTopRef.current) {
      plateTopRef.current.position.y = THREE.MathUtils.lerp(
        plateTopRef.current.position.y,
        1.4 + baseExplode + scrollExplode + y * 0.25,
        0.06,
      );
    }
    if (plateBottomRef.current) {
      plateBottomRef.current.position.y = THREE.MathUtils.lerp(
        plateBottomRef.current.position.y,
        -1.4 - baseExplode - scrollExplode - y * 0.25,
        0.06,
      );
    }
    if (plateLeftRef.current) {
      plateLeftRef.current.position.x = THREE.MathUtils.lerp(
        plateLeftRef.current.position.x,
        -1.8 - baseExplode - scrollExplode - x * 0.3,
        0.06,
      );
    }
    if (plateRightRef.current) {
      plateRightRef.current.position.x = THREE.MathUtils.lerp(
        plateRightRef.current.position.x,
        1.8 + baseExplode + scrollExplode + x * 0.3,
        0.06,
      );
    }

    // Dynamic point light tracking mouse
    if (lightRef.current) {
      lightRef.current.position.x = THREE.MathUtils.lerp(
        lightRef.current.position.x,
        x * 7,
        0.06,
      );
      lightRef.current.position.y = THREE.MathUtils.lerp(
        lightRef.current.position.y,
        y * 7,
        0.06,
      );
    }

    // Dynamic Camera zoom with scroll depth
    const targetCamZ = 6.5 - scrollFactor * 1.8;
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetCamZ,
      0.05,
    );
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      x * 0.4,
      0.05,
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      y * 0.25,
      0.05,
    );
    state.camera.lookAt(0, -scrollFactor * 0.8, 0);
  });

  return (
    <>
      <pointLight
        ref={lightRef}
        position={[0, 0, 4]}
        intensity={4.5}
        color='#38bdf8'
        distance={20}
      />

      <group
        ref={groupRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => setClicked(!clicked)}
      >
        {/* Central Core */}
        <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.9}>
          <group>
            <mesh ref={coreRef} material={coreEmissiveMaterial}>
              <boxGeometry args={[1.2, 1.2, 1.2]} />
            </mesh>

            {/* Inner Wireframe Shell */}
            <mesh>
              <boxGeometry args={[1.45, 1.45, 1.45]} />
              <meshBasicMaterial
                color='#22d3ee'
                transparent
                opacity={0.4}
                wireframe
              />
            </mesh>

            {/* Orbiting Tech Rings */}
            <mesh rotation={[Math.PI / 4, Math.PI / 6, 0]}>
              <torusGeometry args={[1.75, 0.008, 16, 100]} />
              <meshBasicMaterial color='#67e8f9' transparent opacity={0.85} />
            </mesh>
            <mesh rotation={[-Math.PI / 3, Math.PI / 4, 0]}>
              <torusGeometry args={[2.05, 0.006, 16, 100]} />
              <meshBasicMaterial color='#a78bfa' transparent opacity={0.8} />
            </mesh>
          </group>
        </Float>

        {/* Sharplink-Style Exploded Top Chassis Panel */}
        <group ref={plateTopRef} position={[0, 1.4, 0]}>
          <mesh material={glassPanelMaterial}>
            <boxGeometry args={[2.4, 0.12, 1.8]} />
          </mesh>
          <mesh material={metallicMaterial} position={[0, 0.08, 0]}>
            <boxGeometry args={[2.2, 0.04, 1.6]} />
          </mesh>
          <Line
            points={[
              [0, 0, 0],
              [0, -1.2, 0],
            ]}
            color='#38bdf8'
            lineWidth={1}
            dashed
            dashScale={12}
            dashSize={0.2}
            gapSize={0.1}
            opacity={0.6}
            transparent
          />
        </group>

        {/* Exploded Bottom Chassis Panel */}
        <group ref={plateBottomRef} position={[0, -1.4, 0]}>
          <mesh material={glassPanelMaterial}>
            <boxGeometry args={[2.4, 0.12, 1.8]} />
          </mesh>
          <mesh material={metallicMaterial} position={[0, -0.08, 0]}>
            <boxGeometry args={[2.2, 0.04, 1.6]} />
          </mesh>
          <Line
            points={[
              [0, 0, 0],
              [0, 1.2, 0],
            ]}
            color='#38bdf8'
            lineWidth={1}
            dashed
            dashScale={12}
            dashSize={0.2}
            gapSize={0.1}
            opacity={0.6}
            transparent
          />
        </group>

        {/* Exploded Left Modular Plate */}
        <group ref={plateLeftRef} position={[-1.8, 0, 0]}>
          <mesh material={metallicMaterial} rotation={[0, 0, Math.PI / 6]}>
            <cylinderGeometry args={[0.9, 0.9, 0.1, 6]} />
          </mesh>
          <Line
            points={[
              [0, 0, 0],
              [1.5, 0, 0],
            ]}
            color='#8b5cf6'
            lineWidth={1}
            dashed
            dashScale={10}
            dashSize={0.2}
            gapSize={0.1}
            opacity={0.5}
            transparent
          />
        </group>

        {/* Exploded Right Modular Plate */}
        <group ref={plateRightRef} position={[1.8, 0, 0]}>
          <mesh material={metallicMaterial} rotation={[0, 0, -Math.PI / 6]}>
            <cylinderGeometry args={[0.9, 0.9, 0.1, 6]} />
          </mesh>
          <Line
            points={[
              [0, 0, 0],
              [-1.5, 0, 0],
            ]}
            color='#8b5cf6'
            lineWidth={1}
            dashed
            dashScale={10}
            dashSize={0.2}
            gapSize={0.1}
            opacity={0.5}
            transparent
          />
        </group>

        {/* Floating Blueprint Crosshair Node Reticles */}
        <group position={[1.4, 1.2, 0.5]}>
          <mesh>
            <ringGeometry args={[0.18, 0.22, 32]} />
            <meshBasicMaterial
              color='#38bdf8'
              transparent
              opacity={0.7}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>

        <group position={[-1.4, -1.2, -0.5]}>
          <mesh>
            <ringGeometry args={[0.18, 0.22, 32]} />
            <meshBasicMaterial
              color='#a78bfa'
              transparent
              opacity={0.7}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>

        <Sparkles
          count={120}
          scale={10}
          size={2.2}
          speed={0.4}
          color='#38bdf8'
          opacity={0.7}
        />
      </group>
    </>
  );
}

export default function HeroScene() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6.5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className='!absolute inset-0 w-full h-full'
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      {/* Deep Space Ambient Lights */}
      <ambientLight intensity={0.45} />
      <directionalLight
        position={[10, 10, 10]}
        intensity={1.2}
        color='#f8fafc'
      />
      <directionalLight
        position={[-10, -10, -10]}
        intensity={0.6}
        color='#38bdf8'
      />
      <pointLight position={[5, 4, 3]} intensity={1.5} color='#8b5cf6' />
      <pointLight position={[-5, -4, -3]} intensity={1.2} color='#06b6d4' />

      <Suspense fallback={null}>
        <SpaceBackground scrollY={scrollY} />
        <ExplodedHardwareCore scrollY={scrollY} />
      </Suspense>
    </Canvas>
  );
}
