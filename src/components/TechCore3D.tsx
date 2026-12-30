import { Component, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext";

interface PolyhedronAssemblyProps {
  isHighlighted: boolean;
  reducedMotion: boolean;
  isNight: boolean;
}

function PolyhedronAssembly({
  isHighlighted,
  reducedMotion,
  isNight,
}: PolyhedronAssemblyProps) {
  const outerCubeRef = useRef<THREE.Group>(null);
  const midOctaRef = useRef<THREE.Group>(null);
  const innerFrameRef = useRef<THREE.Group>(null);
  const goldenCoreRef = useRef<THREE.Group>(null);
  const coreMaterialRef = useRef<THREE.MeshStandardMaterial>(null);
  const orbitPointsRef = useRef<THREE.Points>(null);

  // Precompute 3D orbiting golden micro-particles
  const orbitPositions = useMemo(() => {
    const count = 30;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.68 + (i % 5) * 0.14;
      const theta = (i / count) * Math.PI * 2 * 2.4;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi);
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (!reducedMotion) {
      if (outerCubeRef.current) {
        outerCubeRef.current.rotation.x += dt * 0.13;
        outerCubeRef.current.rotation.y += dt * 0.21;
        outerCubeRef.current.rotation.z += dt * 0.05;
      }

      if (midOctaRef.current) {
        midOctaRef.current.rotation.x -= dt * 0.19;
        midOctaRef.current.rotation.y += dt * 0.27;
        midOctaRef.current.rotation.z += dt * 0.1;
      }

      if (innerFrameRef.current) {
        innerFrameRef.current.rotation.x += dt * 0.26;
        innerFrameRef.current.rotation.y -= dt * 0.23;
        innerFrameRef.current.rotation.z += dt * 0.12;
      }

      if (goldenCoreRef.current) {
        const speedBoost = isHighlighted ? 1.45 : 1;
        goldenCoreRef.current.rotation.x += dt * 0.38 * speedBoost;
        goldenCoreRef.current.rotation.y += dt * 0.5 * speedBoost;
        goldenCoreRef.current.rotation.z += dt * 0.16 * speedBoost;
        goldenCoreRef.current.position.y = Math.sin(t * 1.5) * 0.045;
      }

      if (orbitPointsRef.current) {
        orbitPointsRef.current.rotation.y += dt * 0.09;
        orbitPointsRef.current.rotation.x = Math.sin(t * 0.3) * 0.18;
      }
    }

    if (coreMaterialRef.current) {
      const baseEmissive = isNight ? 0.42 : 0.32;
      const activeEmissive = isNight ? 0.72 : 0.56;
      const targetEmissive = isHighlighted ? activeEmissive : baseEmissive;
      coreMaterialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        coreMaterialRef.current.emissiveIntensity,
        targetEmissive,
        0.08
      );
    }

    if (goldenCoreRef.current) {
      const targetScale = isHighlighted ? 1.08 : 1;
      const s = THREE.MathUtils.lerp(
        goldenCoreRef.current.scale.x,
        targetScale,
        0.08
      );
      goldenCoreRef.current.scale.setScalar(s);
    }
  });

  // Theme-adaptive wireframe & glass shades so 3D geometry has high contrast on both dark navy and white/light-gray
  const outerGlassColor = isNight ? "#A9C0E2" : "#7B90AE";
  const outerGlassOpacity = isNight ? 0.11 : 0.09;
  const outerEdgeColor = isNight ? "#DCE6F5" : "#5D6E86";

  const octaEdgeColor = isNight ? "#CFA452" : "#B07C1A";
  const innerTesseractEdge = isNight ? "#E8C987" : "#9E6D12";

  const coreBaseGold = isNight ? "#E7BA5A" : "#DDA938";
  const coreEmissiveGold = isNight ? "#BE8120" : "#A66E10";
  const coreEdgeHighlight = isNight ? "#FFF3C8" : "#8A5A0A";
  const particleGold = isNight ? "#E8C987" : "#B67F18";

  return (
    <group rotation={[0.32, -0.52, 0.08]}>
      {/* Internal Warm Golden Core Light */}
      <pointLight
        position={[0, 0, 0]}
        color="#F6CB6D"
        intensity={isHighlighted ? 3.8 : 2.9}
        distance={6}
        decay={1.6}
      />

      {/* LAYER 4 (CENTER): Solid Metallic Golden Cube */}
      <group ref={goldenCoreRef}>
        <RoundedBox args={[0.78, 0.78, 0.78]} radius={0.045} smoothness={4}>
          <meshStandardMaterial
            ref={coreMaterialRef}
            color={coreBaseGold}
            emissive={coreEmissiveGold}
            emissiveIntensity={isNight ? 0.42 : 0.32}
            metalness={0.82}
            roughness={0.2}
          />
          <Edges threshold={15} color={coreEdgeHighlight} />
        </RoundedBox>
      </group>

      {/* LAYER 3: Tilted Intersecting Inner Wireframe Cube */}
      <group
        ref={innerFrameRef}
        rotation={[Math.PI / 4, Math.PI / 6, Math.PI / 4]}
      >
        <mesh>
          <boxGeometry args={[1.34, 1.34, 1.34]} />
          <meshPhysicalMaterial
            color="#E8C987"
            transparent
            opacity={isNight ? 0.04 : 0.055}
            roughness={0.15}
            metalness={0.1}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
          <Edges threshold={15} color={innerTesseractEdge} />
        </mesh>
      </group>

      {/* LAYER 2: Intersecting Transparent Golden Octahedron Polyhedron */}
      <group ref={midOctaRef} rotation={[0.2, 0.4, 0.1]}>
        <mesh>
          <octahedronGeometry args={[1.76, 0]} />
          <meshPhysicalMaterial
            color="#E8C987"
            transparent
            opacity={isNight ? 0.045 : 0.06}
            roughness={0.12}
            metalness={0.2}
            clearcoat={1}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
          <Edges threshold={8} color={octaEdgeColor} />
        </mesh>
      </group>

      {/* LAYER 1 (OUTER): Transparent Glass Polyhedron Cube */}
      <group ref={outerCubeRef}>
        <mesh>
          <boxGeometry args={[2.12, 2.12, 2.12]} />
          <meshPhysicalMaterial
            color={outerGlassColor}
            transparent
            opacity={outerGlassOpacity}
            roughness={0.07}
            metalness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            reflectivity={0.95}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
          <Edges threshold={15} color={outerEdgeColor} />
        </mesh>
      </group>

      {/* LAYER 5: 3D Orbiting Micro-Particles */}
      <points ref={orbitPointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={orbitPositions.length / 3}
            array={orbitPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.048}
          color={particleGold}
          transparent
          opacity={isNight ? 0.82 : 0.78}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

function Css3DFallback() {
  return (
    <div className="relative flex h-56 w-56 items-center justify-center">
      <div className="h-36 w-36 animate-spin rounded-xl border border-[#C89638]/50 bg-white/10 backdrop-blur-sm [animation-duration:24s]" />
      <div className="absolute h-16 w-16 animate-pulse rounded-lg border border-[#FFF2C6] bg-gradient-to-br from-[#F3D58A] to-[#B98025] shadow-[0_0_30px_rgba(212,162,62,0.45)]" />
    </div>
  );
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <Css3DFallback />;
    }
    return this.props.children;
  }
}

function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

interface TechCore3DProps {
  isHighlighted: boolean;
}

export default function TechCore3D({ isHighlighted }: TechCore3DProps) {
  const { isNight } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    setWebglReady(isWebGLAvailable());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "200px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex h-[300px] w-full max-w-[360px] items-center justify-center sm:h-[360px] lg:h-[430px]"
      aria-label="Interactive 3D rotating transparent polyhedron with a golden core cube"
      role="img"
    >
      {/* Theme-Adaptive Radial Golden Aura Behind the 3D Core */}
      <div
        aria-hidden="true"
        style={{
          background: isHighlighted
            ? "var(--tech-core-halo-active)"
            : "var(--tech-core-halo)",
        }}
        className="pointer-events-none absolute h-64 w-64 rounded-full blur-xl transition-all duration-500 sm:h-72 sm:w-72"
      />

      {webglReady ? (
        <CanvasErrorBoundary>
          <Canvas
            frameloop={inView && !reducedMotion ? "always" : "demand"}
            dpr={[1, 1.75]}
            camera={{ position: [0, 0, 5.4], fov: 38 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            className="h-full w-full"
          >
            <ambientLight intensity={isNight ? 0.65 : 1.05} />
            <directionalLight
              position={[-5, 6, 6]}
              intensity={isNight ? 1.45 : 1.85}
              color={isNight ? "#E4EEFF" : "#FFFFFF"}
            />
            <directionalLight
              position={[5, -4, 4]}
              intensity={isNight ? 1.2 : 1.4}
              color="#E8C987"
            />
            <directionalLight
              position={[0, 4, -5]}
              intensity={isNight ? 0.7 : 0.9}
              color={isNight ? "#9DB6DC" : "#C8D6EA"}
            />

            <PolyhedronAssembly
              isHighlighted={isHighlighted}
              reducedMotion={reducedMotion}
              isNight={isNight}
            />
          </Canvas>
        </CanvasErrorBoundary>
      ) : (
        <Css3DFallback />
      )}
    </div>
  );
}
