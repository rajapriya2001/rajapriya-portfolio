import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

/**
 * Lightweight floating particle field with delicate violet & electric blue nodes.
 */
const ParticleField: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 380;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#8b5cf6'),
      new THREE.Color('#6366f1'),
      new THREE.Color('#3b82f6'),
      new THREE.Color('#a78bfa'),
      new THREE.Color('#60a5fa'),
    ];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2.6;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame(({ clock, pointer }) => {
    if (!pointsRef.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.015 + pointer.x * 0.055;
    pointsRef.current.rotation.x = Math.sin(t * 0.05) * 0.035 + pointer.y * 0.035;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.044}
        vertexColors
        transparent
        opacity={0.72}
        depthWrite={false}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

/**
 * Subtle neural-constellation filaments evoking AI intelligence in deep space.
 */
const NeuralConstellation: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);

  const { nodePositions, linePositions } = useMemo(() => {
    const nodes: THREE.Vector3[] = [];
    const nodeCount = 26;
    for (let i = 0; i < nodeCount; i++) {
      // Arrange nodes in a wide outer ellipse so the portrait center stays pristine
      const angle = (i / nodeCount) * Math.PI * 2;
      const radiusX = 4.2 + (i % 3) * 0.95 + (Math.random() - 0.5) * 0.5;
      const radiusY = 2.4 + (i % 2) * 0.85 + (Math.random() - 0.5) * 0.6;
      const z = -2.4 + (Math.random() - 0.5) * 2.2;
      nodes.push(new THREE.Vector3(Math.cos(angle) * radiusX, Math.sin(angle) * radiusY, z));
    }

    const posArr = new Float32Array(nodes.length * 3);
    nodes.forEach((n, i) => {
      posArr[i * 3] = n.x;
      posArr[i * 3 + 1] = n.y;
      posArr[i * 3 + 2] = n.z;
    });

    const segs: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const d = nodes[i].distanceTo(nodes[j]);
        if (d < 2.65) {
          segs.push(
            nodes[i].x,
            nodes[i].y,
            nodes[i].z,
            nodes[j].x,
            nodes[j].y,
            nodes[j].z
          );
        }
      }
    }

    return {
      nodePositions: posArr,
      linePositions: new Float32Array(segs),
    };
  }, []);

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.z = Math.sin(t * 0.08) * 0.04;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      pointer.x * 0.1,
      0.025
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -pointer.y * 0.06,
      0.025
    );
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodePositions.length / 3}
            array={nodePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.095}
          color="#a78bfa"
          transparent
          opacity={0.78}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#6366f1"
          transparent
          opacity={0.18}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
};

/**
 * Refined glass-like 3D halos and peripheral geometric accents framing the portrait.
 */
const GlassArtifacts: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const pulseRingRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock, pointer }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.15,
        0.03
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.08,
        0.03
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.11;
      ringRef.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.28) * 0.08;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = -t * 0.07;
      outerRingRef.current.rotation.y = Math.cos(t * 0.2) * 0.12;
    }
    if (pulseRingRef.current) {
      const s = 1 + Math.sin(t * 0.9) * 0.035;
      pulseRingRef.current.scale.set(s, s, 1);
      pulseRingRef.current.rotation.z = t * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Breathing halo ring immediately behind the portrait aura */}
      <mesh ref={pulseRingRef} position={[0, 0.1, -2.5]}>
        <torusGeometry args={[2.15, 0.008, 12, 120]} />
        <meshStandardMaterial
          color="#a78bfa"
          emissive="#8b5cf6"
          emissiveIntensity={1.9}
          transparent
          opacity={0.32}
        />
      </mesh>

      {/* Tilted luminous orbital rings */}
      <mesh ref={ringRef} position={[0, -0.08, -2.7]} scale={[1.18, 1.18, 1]}>
        <torusGeometry args={[2.75, 0.011, 16, 128]} />
        <meshStandardMaterial
          color="#818cf8"
          emissive="#6366f1"
          emissiveIntensity={1.65}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.4}
        />
      </mesh>

      <mesh ref={outerRingRef} position={[0, 0.08, -3.3]} rotation={[1.16, 0.38, 0]}>
        <torusGeometry args={[3.65, 0.008, 16, 140]} />
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#3b82f6"
          emissiveIntensity={1.25}
          transparent
          opacity={0.24}
        />
      </mesh>

      {/* Peripheral floating glass-like octahedron (upper-left) */}
      <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.68} floatIntensity={0.58}>
        <mesh position={[-5.1, 1.85, -1.8]} rotation={[0.4, 0.8, 0.2]}>
          <octahedronGeometry args={[0.4, 0]} />
          <meshPhysicalMaterial
            color="#a78bfa"
            emissive="#6366f1"
            emissiveIntensity={0.32}
            roughness={0.08}
            metalness={0.12}
            transmission={0.74}
            thickness={0.75}
            transparent
            opacity={0.58}
          />
        </mesh>
      </Float>

      {/* Peripheral glass icosahedron wireframe (lower-right) */}
      <Float speed={reducedMotion ? 0 : 1.25} rotationIntensity={0.6} floatIntensity={0.52}>
        <mesh position={[5.25, -1.15, -2.2]} rotation={[0.2, 0.5, 0.7]}>
          <icosahedronGeometry args={[0.56, 0]} />
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#3b82f6"
            emissiveIntensity={0.65}
            wireframe
            transparent
            opacity={0.34}
          />
        </mesh>
      </Float>

      {/* Subtle crystalline prism (upper-right) */}
      <Float speed={reducedMotion ? 0 : 1.8} rotationIntensity={0.85} floatIntensity={0.46}>
        <mesh position={[4.5, 2.2, -2.4]} rotation={[0.7, 0.3, 0.5]}>
          <dodecahedronGeometry args={[0.26, 0]} />
          <meshPhysicalMaterial
            color="#c084fc"
            emissive="#8b5cf6"
            emissiveIntensity={0.45}
            roughness={0.1}
            metalness={0.16}
            transparent
            opacity={0.52}
          />
        </mesh>
      </Float>

      {/* Floating glass sphere (lower-left) */}
      <Float speed={reducedMotion ? 0 : 1.4} rotationIntensity={0.35} floatIntensity={0.55}>
        <mesh position={[-4.65, -1.75, -2.0]}>
          <sphereGeometry args={[0.21, 32, 32]} />
          <meshPhysicalMaterial
            color="#60a5fa"
            emissive="#6366f1"
            emissiveIntensity={0.48}
            roughness={0.08}
            metalness={0.22}
            transparent
            opacity={0.6}
          />
        </mesh>
      </Float>
    </group>
  );
};

const SceneLights: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(({ pointer }) => {
    if (!lightRef.current || reducedMotion) return;
    lightRef.current.position.x = THREE.MathUtils.lerp(
      lightRef.current.position.x,
      pointer.x * 4.5,
      0.05
    );
    lightRef.current.position.y = THREE.MathUtils.lerp(
      lightRef.current.position.y,
      pointer.y * 3.0,
      0.05
    );
  });

  return (
    <>
      <ambientLight intensity={0.36} />
      <pointLight position={[-3.5, 2, 2]} intensity={1.85} color="#8b5cf6" />
      <pointLight position={[3.5, -1, 2]} intensity={1.65} color="#3b82f6" />
      <pointLight
        ref={lightRef}
        position={[0, 0, 3]}
        intensity={2.25}
        color="#818cf8"
        distance={14}
      />
    </>
  );
};

export const HeroScene3D: React.FC = () => {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqMobile = window.matchMedia('(max-width: 767px)');

    setReducedMotion(mqMotion.matches);
    setIsMobile(mqMobile.matches);

    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const onMobile = (e: MediaQueryListEvent) => setIsMobile(e.matches);

    mqMotion.addEventListener('change', onMotion);
    mqMobile.addEventListener('change', onMobile);
    return () => {
      mqMotion.removeEventListener('change', onMotion);
      mqMobile.removeEventListener('change', onMobile);
    };
  }, []);

  // Skip heavy WebGL canvas on phones to keep mobile scrolling silky 60fps
  if (isMobile) {
    return null;
  }

  return (
    <WebGLErrorBoundary>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-95"
      >
        <Canvas
          camera={{ position: [0, 0, 6.2], fov: 46 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <SceneLights reducedMotion={reducedMotion} />
          <ParticleField reducedMotion={reducedMotion} />
          <NeuralConstellation reducedMotion={reducedMotion} />
          <GlassArtifacts reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
