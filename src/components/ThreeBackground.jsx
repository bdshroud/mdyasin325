import { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

const THEME_PALETTES = {
  'neon-growth': {
    primary: '#84cc16',
    secondary: '#06b6d4',
    emissive: '#10b981',
    base: '#0b1912',
  },
  'aurora-velvet': {
    primary: '#8b5cf6',
    secondary: '#06b6d4',
    emissive: '#a855f7',
    base: '#1e1b4b',
  },
  'crimson-bold': {
    primary: '#ef4444',
    secondary: '#f97316',
    emissive: '#dc2626',
    base: '#1f0b0e',
  },
  'mono-studio': {
    primary: '#f43f5e',
    secondary: '#38bdf8',
    emissive: '#e11d48',
    base: '#18181b',
  },
  'editorial-ivory': {
    primary: '#ef4444',
    secondary: '#6366f1',
    emissive: '#dc2626',
    base: '#1e1b4b',
  },
};

function LiquidRibbon({ palette, isLight }) {
  const ribbonRef = useRef(null);

  useFrame((state) => {
    if (!ribbonRef.current) return;
    const t = state.clock.getElapsedTime();
    ribbonRef.current.rotation.x = t * 0.16;
    ribbonRef.current.rotation.y = t * 0.22;
    ribbonRef.current.position.y = Math.sin(t * 0.65) * 0.24;
  });

  return (
    <group position={[3.1, 0.2, -1.6]}>
      <mesh ref={ribbonRef}>
        <torusKnotGeometry args={[1.35, 0.34, 128, 32, 2, 3]} />
        <meshPhysicalMaterial
          color={isLight ? '#312e81' : palette.base}
          emissive={palette.emissive}
          emissiveIntensity={isLight ? 0.25 : 0.42}
          roughness={0.14}
          metalness={0.86}
          clearcoat={1}
          clearcoatRoughness={0.1}
          reflectivity={0.95}
          transparent={isLight}
          opacity={isLight ? 0.65 : 1}
        />
      </mesh>
      <pointLight color={palette.primary} intensity={3.2} distance={6} />
      <pointLight color={palette.secondary} intensity={2.4} distance={7} />
    </group>
  );
}

function FloatingPrisms({ palette, isLight }) {
  const opacity = isLight ? 0.55 : 0.95;

  return (
    <>
      {/* Top Left Octahedron */}
      <Float speed={1.5} rotationIntensity={1.5} floatIntensity={1.8} position={[-4.4, 2.2, -2]}>
        <mesh>
          <octahedronGeometry args={[0.68, 0]} />
          <meshPhysicalMaterial
            color="#0f172a"
            emissive={palette.secondary}
            emissiveIntensity={0.35}
            roughness={0.12}
            metalness={0.9}
            clearcoat={1}
            transparent={isLight}
            opacity={opacity}
          />
        </mesh>
      </Float>

      {/* Bottom Left Icosahedron */}
      <Float speed={2} rotationIntensity={1.8} floatIntensity={1.5} position={[-3.7, -2.0, -1.8]}>
        <mesh>
          <icosahedronGeometry args={[0.58, 0]} />
          <meshPhysicalMaterial
            color="#18181b"
            emissive={palette.primary}
            emissiveIntensity={0.38}
            roughness={0.2}
            metalness={0.82}
            clearcoat={1}
            transparent={isLight}
            opacity={opacity}
          />
        </mesh>
      </Float>

      {/* Top Right Tetrahedron */}
      <Float speed={1.8} rotationIntensity={1.2} floatIntensity={2} position={[4.6, 2.4, -3]}>
        <mesh>
          <tetrahedronGeometry args={[0.78, 0]} />
          <meshPhysicalMaterial
            color="#09090b"
            emissive={palette.emissive}
            emissiveIntensity={0.35}
            roughness={0.12}
            metalness={0.9}
            transparent={isLight}
            opacity={opacity}
          />
        </mesh>
      </Float>

      {/* Mid Left Distort Sphere */}
      <Float speed={2.5} rotationIntensity={1} floatIntensity={2} position={[-4.9, 0, -3]}>
        <mesh>
          <sphereGeometry args={[0.48, 32, 32]} />
          <MeshDistortMaterial
            color={palette.base}
            emissive={palette.primary}
            emissiveIntensity={0.45}
            roughness={0.2}
            metalness={0.8}
            distort={0.32}
            speed={1.6}
            transparent={isLight}
            opacity={opacity}
          />
        </mesh>
      </Float>
    </>
  );
}

function InteractiveScene({ palette, isLight }) {
  const sceneRef = useRef(null);
  const lightRef = useRef(null);

  useFrame((state) => {
    if (!sceneRef.current) return;
    const { x, y } = state.pointer;
    sceneRef.current.rotation.y = THREE.MathUtils.lerp(sceneRef.current.rotation.y, x * 0.2, 0.045);
    sceneRef.current.rotation.x = THREE.MathUtils.lerp(sceneRef.current.rotation.x, -y * 0.14, 0.045);

    if (lightRef.current) {
      lightRef.current.position.x = THREE.MathUtils.lerp(lightRef.current.position.x, x * 4.2, 0.08);
      lightRef.current.position.y = THREE.MathUtils.lerp(lightRef.current.position.y, y * 4.2, 0.08);
    }
  });

  return (
    <group ref={sceneRef}>
      <LiquidRibbon palette={palette} isLight={isLight} />
      <FloatingPrisms palette={palette} isLight={isLight} />
      <pointLight ref={lightRef} position={[0, 0, 3]} intensity={1.8} color={palette.primary} distance={9} />
    </group>
  );
}

export default function ThreeBackground() {
  const { theme, currentMeta } = useTheme();
  const [webglOk, setWebglOk] = useState(true);

  const palette = useMemo(() => THEME_PALETTES[theme] || THEME_PALETTES['neon-growth'], [theme]);

  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl') || c.getContext('experimental-webgl');
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }
  }, []);

  if (!webglOk) return null;

  return (
    <div
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
      style={{ opacity: currentMeta.isDark ? 0.85 : 0.42 }}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 1.5]}
        style={{ background: 'transparent' }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', () => setWebglOk(false));
        }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[10, 10, 5]} intensity={1.1} color="#ffffff" />
        <pointLight position={[-8, -8, -2]} intensity={0.9} color={palette.secondary} />
        <InteractiveScene palette={palette} isLight={!currentMeta.isDark} />
      </Canvas>
    </div>
  );
}
