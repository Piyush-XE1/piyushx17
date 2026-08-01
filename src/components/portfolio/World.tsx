import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, DepthOfField, Noise, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/* shared scroll + pointer state                                       */
/* ------------------------------------------------------------------ */

function useEnv() {
  return useMemo(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = typeof window !== "undefined" && window.innerWidth < 820;
    return { reduced, small };
  }, []);
}

function scrollProgress() {
  if (typeof window === "undefined") return 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / max));
}

/* ------------------------------------------------------------------ */
/* LAYER 1 — infinite stars                                            */
/* ------------------------------------------------------------------ */

const starVert = /* glsl */ `
uniform float uTime;
uniform float uSize;
attribute float aSeed;
varying float vTw;
void main(){
  vec3 p = position;
  p.z = mod(p.z + uTime * 0.9 + 60.0, 120.0) - 60.0;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vTw = 0.45 + 0.55 * sin(uTime * (0.6 + aSeed) + aSeed * 40.0);
  gl_PointSize = uSize * (aSeed * 1.6 + 0.5) * (24.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;

const starFrag = /* glsl */ `
varying float vTw;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.0, d) * vTw;
  gl_FragColor = vec4(vec3(0.86, 0.92, 1.0), a * 0.42);
}
`;

function Starfield({ count, reduced }: { count: number; reduced: boolean }) {
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uSize: { value: 2.4 } }),
    [],
  );

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = (Math.random() - 0.5) * 90;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 120;
      seed[i] = Math.random();
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    return g;
  }, [count]);

  useFrame((_, dt) => {
    if (!reduced) uniforms.uTime.value += dt;
  });

  return (
    <points geometry={geo} frustumCulled={false}>
      <shaderMaterial
        vertexShader={starVert}
        fragmentShader={starFrag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/* LAYER 4 — animated ground grid                                      */
/* ------------------------------------------------------------------ */

const gridVert = /* glsl */ `
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const gridFrag = /* glsl */ `
uniform float uTime;
uniform vec2 uPointer;
uniform vec3 uColA;
uniform vec3 uColB;
varying vec2 vUv;

float lines(float coord, float w){
  float g = abs(fract(coord) - 0.5) / max(w, 1e-4);
  return 1.0 - clamp(g, 0.0, 1.0);
}

void main(){
  vec2 uv = vUv * 2.0 - 1.0;
  vec2 g = vec2(uv.x * 26.0, uv.y * 26.0 - uTime * 0.55);

  float w = 0.035;
  float l = max(lines(g.x, w), lines(g.y, w));

  // distance falloff + pointer-driven ripple
  float radial = length(uv);
  float ripple = 0.5 + 0.5 * sin(radial * 9.0 - uTime * 1.2 + length(uPointer) * 2.0);
  float pointer = smoothstep(0.9, 0.0, distance(uv, uPointer));

  float fade = smoothstep(1.05, 0.15, radial);
  vec3 col = mix(uColA, uColB, ripple * 0.6 + pointer * 0.5);
  float a = l * fade * (0.018 + pointer * 0.07 + ripple * 0.012);

  gl_FragColor = vec4(col, a * 0.18);
}
`;

function Grid({ reduced }: { reduced: boolean }) {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2() },
      uColA: { value: new THREE.Color("#2563eb") },
      uColB: { value: new THREE.Color("#2b4f8f") },
    }),
    [],
  );
  const smoothed = useRef(new THREE.Vector2());

  useFrame((state, dt) => {
    if (!reduced) uniforms.uTime.value += dt;
    smoothed.current.lerp(state.pointer, 0.05);
    uniforms.uPointer.value.copy(smoothed.current);
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.2, -6]}>
      <planeGeometry args={[80, 80]} />
      <shaderMaterial
        vertexShader={gridVert}
        fragmentShader={gridFrag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* LAYER 5 — moving light beams                                        */
/* ------------------------------------------------------------------ */

function Beams({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const beams = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        x: -14 + i * 7 + Math.random() * 2,
        z: -18 - i * 3,
        rot: (Math.random() - 0.5) * 0.5,
        speed: 0.12 + Math.random() * 0.12,
        color: i % 3 === 0 ? "#7c3aed" : i % 3 === 1 ? "#2563eb" : "#06b6d4",
        phase: Math.random() * 10,
      })),
    [],
  );

  useFrame((state) => {
    if (reduced || !group.current) return;
    const t = state.clock.elapsedTime;
    group.current.children.forEach((child, i) => {
      const b = beams[i];
      child.position.y = Math.sin(t * b.speed + b.phase) * 5;
      const m = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      m.opacity = 0.012 + 0.016 * (0.5 + 0.5 * Math.sin(t * b.speed * 1.7 + b.phase));
    });
  });

  return (
    <group ref={group}>
      {beams.map((b, i) => (
        <mesh key={i} position={[b.x, 0, b.z]} rotation={[0, 0, b.rot]}>
          <planeGeometry args={[1.1, 46]} />
          <meshBasicMaterial
            color={b.color}
            transparent
            opacity={0.02}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* HERO OBJECT — "Cortex": atom / galaxy / neural network fusion       */
/* ------------------------------------------------------------------ */

const cortexVert = /* glsl */ `
uniform float uTime;
uniform vec2 uPointer;
uniform float uPulse;
attribute float aSeed;
attribute float aRadius;
varying float vGlow;
varying float vRadius;

void main(){
  vec3 p = position;

  // orbital swirl: inner points rotate faster (differential rotation)
  float ang = uTime * (0.30 / (aRadius * 0.65 + 0.35));
  float c = cos(ang), s = sin(ang);
  p.xz = mat2(c, -s, s, c) * p.xz;

  // synaptic breathing + pointer attraction
  float breathe = sin(uTime * 1.1 + aSeed * 12.0) * 0.06;
  vec3 dir = normalize(p + 1e-4);
  p += dir * breathe * (1.0 + uPulse);
  p.xy += uPointer * 0.42 * (0.35 + aRadius * 0.5);

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float flick = 0.55 + 0.45 * sin(uTime * 2.2 + aSeed * 30.0);
  vGlow = flick;
  vRadius = aRadius;
  gl_PointSize = (0.4 + aSeed * 1.0) * flick * (70.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;

const cortexFrag = /* glsl */ `
uniform vec3 uBlue;
uniform vec3 uViolet;
uniform vec3 uCyan;
varying float vGlow;
varying float vRadius;

void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float core = smoothstep(0.5, 0.0, d);
  vec3 col = mix(uViolet, uBlue, clamp(vRadius, 0.0, 1.0));
  col = mix(col, uCyan, pow(clamp(1.0 - vRadius, 0.0, 1.0), 2.0) * 0.8);
  gl_FragColor = vec4(col * (0.22 + vGlow * 0.30), core * (0.014 + vGlow * 0.022));
}
`;

function buildCortex(count: number) {
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  const radius = new Float32Array(count);
  const arms = 3;

  for (let i = 0; i < count; i += 1) {
    const t = i / count;
    const isCore = t < 0.22;
    let x: number, y: number, z: number, r: number;

    if (isCore) {
      // dense neural core — a jittered shell cluster (the "brain")
      const u = Math.random() * Math.PI * 2;
      const v = Math.acos(2 * Math.random() - 1);
      r = 0.35 + Math.random() * 0.45;
      x = r * Math.sin(v) * Math.cos(u);
      y = r * Math.cos(v) * 0.75;
      z = r * Math.sin(v) * Math.sin(u);
    } else {
      // galactic arms — logarithmic spirals with vertical falloff
      const arm = i % arms;
      const d = Math.pow(Math.random(), 0.65);
      r = 0.8 + d * 2.5;
      const angle = (arm / arms) * Math.PI * 2 + d * 3.1 + (Math.random() - 0.5) * 0.28;
      const spread = 0.16 + d * 0.3;
      x = Math.cos(angle) * r + (Math.random() - 0.5) * spread;
      z = Math.sin(angle) * r + (Math.random() - 0.5) * spread;
      y = (Math.random() - 0.5) * (0.5 - d * 0.28) * 1.5;
    }

    pos[i * 3] = x;
    pos[i * 3 + 1] = y;
    pos[i * 3 + 2] = z;
    seed[i] = Math.random();
    radius[i] = Math.min(1, r / 3.3);
  }
  return { pos, seed, radius };
}

function synapses(pos: Float32Array, links: number) {
  const count = pos.length / 3;
  const out: number[] = [];
  for (let k = 0; k < links; k += 1) {
    const a = Math.floor(Math.random() * count);
    let best = -1;
    let bestD = Infinity;
    for (let s = 0; s < 12; s += 1) {
      const b = Math.floor(Math.random() * count);
      if (b === a) continue;
      const dx = pos[a * 3] - pos[b * 3];
      const dy = pos[a * 3 + 1] - pos[b * 3 + 1];
      const dz = pos[a * 3 + 2] - pos[b * 3 + 2];
      const d = dx * dx + dy * dy + dz * dz;
      if (d < bestD) {
        bestD = d;
        best = b;
      }
    }
    if (best < 0 || bestD > 0.5) continue;
    out.push(pos[a * 3], pos[a * 3 + 1], pos[a * 3 + 2]);
    out.push(pos[best * 3], pos[best * 3 + 1], pos[best * 3 + 2]);
  }
  return new Float32Array(out);
}

function Cortex({ reduced, small }: { reduced: boolean; small: boolean }) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const pointer = useRef(new THREE.Vector2());

  const count = small ? 9000 : 26000;
  const { pos, seed, radius } = useMemo(() => buildCortex(count), [count]);

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    g.setAttribute("aRadius", new THREE.BufferAttribute(radius, 1));
    return g;
  }, [pos, seed, radius]);

  const linkGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute(
      "position",
      new THREE.BufferAttribute(synapses(pos, small ? 260 : 700), 3),
    );
    return g;
  }, [pos, small]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2() },
      uPulse: { value: 0 },
      uBlue: { value: new THREE.Color("#2563eb") },
      uViolet: { value: new THREE.Color("#7c3aed") },
      uCyan: { value: new THREE.Color("#06b6d4") },
    }),
    [],
  );

  const rings = useMemo(
    () => [
      { rot: [0.4, 0.2, 0.7], r: 3.25, color: "#2563eb" },
      { rot: [-1.1, 0.6, -0.4], r: 3.6, color: "#7c3aed" },
      { rot: [0.9, -0.8, 0.15], r: 2.95, color: "#06b6d4" },
    ],
    [],
  );

  useFrame((state, dt) => {
    if (!reduced) uniforms.uTime.value += dt;
    pointer.current.lerp(state.pointer, 0.045);
    uniforms.uPointer.value.copy(pointer.current);
    uniforms.uPulse.value = pointer.current.length();

    const p = scrollProgress();
    if (group.current) {
      // drifts out of the way and recedes as the visitor travels deeper
      group.current.position.x = THREE.MathUtils.lerp(
        group.current.position.x,
        (small ? 0 : 3.15) + p * (small ? 0.6 : 2.4),
        0.06,
      );
      group.current.position.y = THREE.MathUtils.lerp(
        group.current.position.y,
        (small ? 2.1 : 0.2) + p * 3.4,
        0.06,
      );
      group.current.position.z = THREE.MathUtils.lerp(
        group.current.position.z,
        -4.5 - p * 9,
        0.06,
      );
      group.current.rotation.z = THREE.MathUtils.lerp(
        group.current.rotation.z,
        pointer.current.x * 0.16 + p * 0.6,
        0.04,
      );
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        0.75 + pointer.current.y * 0.14 - p * 0.5,
        0.04,
      );
    }
    if (inner.current && !reduced) inner.current.rotation.y += dt * 0.06;
  });

  const scale = small ? 0.55 : 0.8;

  return (
    <group ref={group} position={[small ? 0 : 3.15, small ? 2.1 : 0.2, -4.5]} scale={scale}>
      <group ref={inner}>
        <points geometry={geo} frustumCulled={false}>
          <shaderMaterial
            vertexShader={cortexVert}
            fragmentShader={cortexFrag}
            uniforms={uniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        <lineSegments geometry={linkGeo} frustumCulled={false}>
          <lineBasicMaterial
            color="#4b6bd8"
            transparent
            opacity={0.07}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </lineSegments>

        {rings.map((r, i) => (
          <mesh key={i} rotation={r.rot as [number, number, number]}>
            <torusGeometry args={[r.r, 0.006, 3, 200]} />
            <meshBasicMaterial
              color={r.color}
              transparent
              opacity={0.18}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* camera rig — scroll travels through the world                       */
/* ------------------------------------------------------------------ */

function Rig({ reduced }: { reduced: boolean }) {
  const { camera } = useThree();
  const pointer = useRef(new THREE.Vector2());

  useFrame((state) => {
    const p = reduced ? 0 : scrollProgress();
    pointer.current.lerp(state.pointer, 0.04);

    const targetZ = 8 - p * 3.2;
    const targetY = -p * 1.4 + pointer.current.y * 0.25;
    const targetX = pointer.current.x * 0.55 + Math.sin(p * Math.PI * 2) * 0.9;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);
    camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, -pointer.current.x * 0.02, 0.04);
    camera.lookAt(0, targetY * 0.4, -3);
  });

  return null;
}

/* ------------------------------------------------------------------ */

export default function World() {
  const { reduced, small } = useEnv();

  return (
    <Canvas
      dpr={[1, small ? 1.4 : 1.8]}
      camera={{ position: [0, 0, 8], fov: 46 }}
      gl={{ antialias: !small, alpha: false, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#020202"]} />
      <fog attach="fog" args={["#020202", 9, 34]} />
      <ambientLight intensity={0.2} />

      <Suspense fallback={null}>
        <Starfield count={small ? 1400 : 4200} reduced={reduced} />
        <Grid reduced={reduced} />
        <Beams reduced={reduced} />
        <Cortex reduced={reduced} small={small} />
      </Suspense>

      <Rig reduced={reduced} />

      <EffectComposer enableNormalPass={false}>
        <DepthOfField focusDistance={0.02} focalLength={0.24} bokehScale={small ? 1.2 : 2.2} />
        <Bloom intensity={0.16} luminanceThreshold={0.8} luminanceSmoothing={0.35} mipmapBlur />
        
        <Noise opacity={0.035} />
        <Vignette eskil={false} offset={0.24} darkness={1.05} />
      </EffectComposer>
    </Canvas>
  );
}
