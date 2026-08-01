import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Sparkles } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

const vertexShader = /* glsl */ `
uniform float uTime;
uniform vec2 uPointer;
uniform float uAmp;

varying vec3 vNormalW;
varying vec3 vPosW;
varying float vDisp;

// classic simplex-ish 3D noise (Ashima)
vec3 mod289(vec3 x){return x - floor(x * (1.0/289.0)) * 289.0;}
vec4 mod289(vec4 x){return x - floor(x * (1.0/289.0)) * 289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}

float field(vec3 p){
  float n = snoise(p * 0.85 + vec3(0.0, uTime * 0.16, uTime * 0.09));
  n += 0.5 * snoise(p * 1.9 - vec3(uTime * 0.11, 0.0, 0.0));
  return n;
}

void main(){
  vec3 pos = position;
  vec3 nrm = normalize(normal);

  // pointer pulls the molten surface toward the cursor
  float pull = smoothstep(1.0, 0.0, distance(nrm.xy, uPointer * 1.15));

  float d = field(pos + vec3(uPointer * 0.6, 0.0)) * uAmp;
  d += pull * 0.28 * uAmp;

  vec3 displaced = pos + nrm * d;

  // finite-difference normal so lighting follows the morph
  float eps = 0.08;
  vec3 tx = normalize(cross(nrm, vec3(0.0, 1.0, 0.0)) + 1e-5);
  vec3 ty = normalize(cross(nrm, tx));
  vec3 px = pos + tx * eps;
  vec3 py = pos + ty * eps;
  px += normalize(px) * field(px + vec3(uPointer * 0.6, 0.0)) * uAmp;
  py += normalize(py) * field(py + vec3(uPointer * 0.6, 0.0)) * uAmp;
  vec3 newNormal = normalize(cross(px - displaced, py - displaced));
  if (dot(newNormal, nrm) < 0.0) newNormal = -newNormal;

  vDisp = d;
  vNormalW = normalize(normalMatrix * newNormal);
  vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
  vPosW = mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`;

const fragmentShader = /* glsl */ `
uniform vec3 uGold;
uniform vec3 uEmerald;
uniform vec3 uDeep;
uniform float uOpacity;

varying vec3 vNormalW;
varying vec3 vPosW;
varying float vDisp;

void main(){
  vec3 n = normalize(vNormalW);
  vec3 v = normalize(-vPosW);

  float fres = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.4);
  vec3 keyDir = normalize(vec3(0.5, 0.8, 0.6));
  float key = clamp(dot(n, keyDir), 0.0, 1.0);
  float rim = clamp(dot(n, normalize(vec3(-0.7, -0.2, 0.4))), 0.0, 1.0);

  // molten gold banding follows the displacement
  float band = 0.5 + 0.5 * sin(vDisp * 7.0 + key * 3.0);

  vec3 col = mix(uDeep, uEmerald, rim * 0.85);
  col = mix(col, uGold, pow(key, 1.6) * 0.85 + band * 0.18);
  col += uGold * fres * 0.55;

  gl_FragColor = vec4(col, uOpacity);
}
`;

function Ribbon({ reduced, compact }: { reduced: boolean; compact: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  const pointer = useRef(new THREE.Vector2());

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2() },
      uAmp: { value: 0.34 },
      uGold: { value: new THREE.Color("#d8ae5a") },
      uEmerald: { value: new THREE.Color("#1c6b52") },
      uDeep: { value: new THREE.Color("#06231b") },
      uOpacity: { value: 0.72 },
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!reduced) uniforms.uTime.value += delta;
    pointer.current.lerp(state.pointer, 0.05);
    uniforms.uPointer.value.copy(pointer.current);

    if (mesh.current) {
      if (!reduced) mesh.current.rotation.y += delta * 0.05;
      mesh.current.rotation.x = THREE.MathUtils.lerp(
        mesh.current.rotation.x,
        pointer.current.y * 0.18,
        0.04,
      );
      mesh.current.rotation.z = THREE.MathUtils.lerp(
        mesh.current.rotation.z,
        -pointer.current.x * 0.14,
        0.04,
      );
    }
  });

  const seg = compact ? 96 : 168;

  return (
    <mesh ref={mesh} position={compact ? [1.15, 2.5, -1.8] : [1.9, 0.3, -2.4]} scale={compact ? 0.55 : 1.05}>
      <sphereGeometry args={[1.35, seg, seg]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}

function ScrollDrift() {
  const { camera } = useThree();
  useFrame(() => {
    const y = typeof window === "undefined" ? 0 : window.scrollY;
    const progress = Math.min(y / 1600, 1);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 7 + progress * 2.2, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, progress * 0.9, 0.05);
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
      dpr={[1, compact ? 1.4 : 1.9]}
      camera={{ position: [0, 0, 7], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["#04140f"]} />
      <fog attach="fog" args={["#04140f", 4, 13]} />

      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 4]} intensity={1.4} color="#ffe6ac" />
      <pointLight position={[-5, -2, -4]} intensity={9} color="#1f8f6d" />

      <Suspense fallback={null}>
        <Ribbon reduced={reduced} compact={compact} />
        <Sparkles
          count={compact ? 40 : 110}
          scale={[13, 9, 8]}
          size={1.6}
          speed={reduced ? 0 : 0.22}
          color="#e3c37a"
          opacity={0.4}
        />
        <Environment preset="night" />
      </Suspense>

      {!reduced && <ScrollDrift />}

      <EffectComposer>
        <Bloom intensity={0.5} luminanceThreshold={0.45} luminanceSmoothing={0.6} mipmapBlur />
        <Vignette eskil={false} offset={0.22} darkness={0.9} />
      </EffectComposer>
    </Canvas>
  );
}
