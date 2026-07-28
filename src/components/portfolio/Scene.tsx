import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Sparkles } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

function Monolith() {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y += delta * 0.14;
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        state.pointer.y * 0.28,
        0.04,
      );
      group.current.rotation.z = THREE.MathUtils.lerp(
        group.current.rotation.z,
        -state.pointer.x * 0.2,
        0.04,
      );
      group.current.position.y = Math.sin(t * 0.5) * 0.12;
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.4;
      inner.current.rotation.x += delta * 0.15;
    }
  });

  return (
    <group ref={group} position={[1.75, 0.15, 0]} scale={0.72}>
      <mesh castShadow>
        <icosahedronGeometry args={[1.55, 0]} />
        <meshPhysicalMaterial
          color="#1c6b52"
          roughness={0.06}
          metalness={0.2}
          transmission={0.92}
          thickness={2.4}
          ior={1.6}
          clearcoat={1}
          clearcoatRoughness={0.05}
          flatShading
        />
      </mesh>

      <mesh ref={inner} scale={0.72}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#d8ae5a"
          metalness={1}
          roughness={0.18}
          emissive="#7a5a1c"
          emissiveIntensity={0.35}
          flatShading
        />
      </mesh>

      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.35, 0.012, 8, 160]} />
        <meshBasicMaterial color="#e3c37a" transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[Math.PI / 1.7, 0.6, 0.4]}>
        <torusGeometry args={[2.75, 0.008, 8, 160]} />
        <meshBasicMaterial color="#8fd6bb" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

function ScrollDrift() {
  const { camera } = useThree();
  useFrame(() => {
    const y = typeof window === "undefined" ? 0 : window.scrollY;
    const progress = Math.min(y / 1400, 1);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 7 + progress * 2.6, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, progress * 1.1, 0.06);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene() {
  const reduced = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  const compact = useMemo(() => typeof window !== "undefined" && window.innerWidth < 768, []);

  return (
    <Canvas
      dpr={[1, compact ? 1.5 : 2]}
      camera={{ position: [0, 0, 7], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["#04140f"]} />
      <fog attach="fog" args={["#04140f", 6, 16]} />

      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 4]} intensity={2.1} color="#ffe6ac" />
      <pointLight position={[-5, -2, -4]} intensity={12} color="#1f8f6d" />

      <Suspense fallback={null}>
        <Float speed={reduced ? 0 : 1.1} rotationIntensity={0.2} floatIntensity={0.5}>
          <Monolith />
        </Float>
        <Sparkles
          count={compact ? 60 : 160}
          scale={[12, 8, 8]}
          size={2.2}
          speed={reduced ? 0 : 0.3}
          color="#e3c37a"
          opacity={0.7}
        />
        <Environment preset="night" />
      </Suspense>

      {!reduced && <ScrollDrift />}

      <EffectComposer>
        <Bloom intensity={0.85} luminanceThreshold={0.35} luminanceSmoothing={0.5} mipmapBlur />
        <Vignette eskil={false} offset={0.25} darkness={0.85} />
      </EffectComposer>
    </Canvas>
  );
}
