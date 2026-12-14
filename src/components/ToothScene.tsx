"use client";

import { useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles, Float, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

/* ── helpers ─────────────────────────────────────────────── */
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Crown of a molar: a sphere reshaped with 4 cusps, a central fissure and a narrowing neck. */
function makeCrownGeometry() {
  const g = new THREE.SphereGeometry(1, 160, 120);
  const p = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    let { x, y, z } = v;
    const theta = Math.atan2(z, x);
    const r = Math.sqrt(x * x + z * z);
    if (y >= 0) {
      const w = smooth(0.45, 1, y);
      const cusps = 0.08 * (Math.cos(2 * theta) + 1) * 0.5 + 0.05 * Math.cos(4 * theta);
      let ny = y * 0.8 + w * (cusps - 0.05);
      ny -= w * 0.17 * Math.exp(-Math.pow(r / 0.3, 2));
      const bulge = 1.05 - 0.07 * y;
      x *= bulge;
      z *= bulge * 0.9;
      y = ny;
    } else {
      const t = -y;
      const s = 1.05 * (1 - 0.22 * smooth(0, 1, t));
      x *= s;
      z *= s * 0.9;
      y = y * 0.75;
    }
    p.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals();
  return g;
}

/** One tapered root (lathe profile), joined under the crown. */
function makeRootGeometry() {
  const pts = [
    [0.001, -2.0], [0.07, -1.96], [0.14, -1.8], [0.22, -1.45], [0.3, -0.95],
    [0.36, -0.45], [0.4, 0], [0.4, 0.25],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(pts, 64);
  g.scale(1, 1, 0.82);
  g.computeVertexNormals();
  return g;
}

/** Blotchy yellow/brown texture used as the "plaque & stain" layer. */
function makePlaqueTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  ctx.clearRect(0, 0, 512, 512);
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 140; i++) {
    const x = rand() * 512;
    // more plaque near the gum line (middle of the UV map)
    const y = 150 + rand() * 330;
    const rad = 18 + rand() * 60;
    const grd = ctx.createRadialGradient(x, y, 0, x, y, rad);
    const tone = rand() > 0.5 ? "196,160,70" : "150,112,52";
    grd.addColorStop(0, `rgba(${tone},${0.35 + rand() * 0.3})`);
    grd.addColorStop(1, `rgba(${tone},0)`);
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

const STAIN = new THREE.Color("#dccb98");
const WHITE = new THREE.Color("#ffffff");

function Tooth({ progress }: { progress: MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const plaqueMat = useRef<THREE.MeshStandardMaterial>(null);
  const ring = useRef<THREE.Mesh>(null);
  const ringMat = useRef<THREE.MeshBasicMaterial>(null);
  const bubbles = useRef<THREE.Group>(null);
  const smoothP = useRef(0);
  const { viewport } = useThree();

  const crown = useMemo(makeCrownGeometry, []);
  const root = useMemo(makeRootGeometry, []);
  const plaqueTex = useMemo(makePlaqueTexture, []);
  const isMobile = viewport.width < 6;
  const toothMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: STAIN.clone(),
        roughness: 0.6,
        clearcoat: 0,
        clearcoatRoughness: 0.08,
        sheenColor: new THREE.Color("#d9f6ff"),
        ior: 1.6,
      }),
    []
  );

  useFrame((state, dt) => {
    // ease toward the scroll position for buttery motion
    smoothP.current += (progress.current - smoothP.current) * Math.min(1, dt * 4);
    const p = smoothP.current;
    const t = state.clock.getElapsedTime();

    const scan = smooth(0.18, 0.42, p); // step 1
    const scale = smooth(0.44, 0.68, p); // step 2 — plaque removed
    const polish = smooth(0.68, 0.86, p); // step 3 — whitening & gloss
    const finale = smooth(0.86, 1, p); // step 4

    if (group.current) {
      const baseX = isMobile ? 0 : Math.min(1.9, viewport.width * 0.2);
      group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, baseX, 0.08);
      group.current.position.y = (isMobile ? 1.2 : 0) + finale * 0.15;
      group.current.rotation.y = t * 0.25 + p * Math.PI * 4 + polish * Math.PI * 2;
      group.current.rotation.z = Math.sin(p * Math.PI) * 0.25;
      group.current.rotation.x = 0.18 - finale * 0.18;
      const s = (isMobile ? 0.52 : 1) * (1 + finale * 0.18);
      group.current.scale.setScalar(s);
    }

    toothMat.color.copy(STAIN).lerp(WHITE, clamp01(scale * 0.45 + polish * 0.55));
    toothMat.roughness = 0.6 - polish * 0.48;
    toothMat.clearcoat = polish;
    toothMat.sheen = polish * 0.6;
    if (plaqueMat.current) plaqueMat.current.opacity = 1 - scale;

    if (ring.current && ringMat.current) {
      // scanner ring sweeps top → roots → top during the check-up
      const sweep = Math.sin(scan * Math.PI * 2 - Math.PI / 2) * -1;
      ring.current.position.y = sweep * 1.4 - 0.25;
      ringMat.current.opacity = Math.sin(scan * Math.PI) * 0.9;
      ring.current.rotation.z = t * 0.6;
    }

    if (bubbles.current) {
      const on = Math.sin(clamp01((p - 0.42) / 0.3) * Math.PI);
      bubbles.current.children.forEach((b, i) => {
        const k = (t * 0.6 + i * 0.137) % 1;
        b.position.set(Math.cos(i * 2.4) * (1.1 + k * 0.4), -1.2 + k * 3, Math.sin(i * 2.4) * (1.1 + k * 0.4));
        b.scale.setScalar(on * (0.05 + (i % 3) * 0.025) * (1 - k * 0.5));
      });
    }
  });

  return (
    <group ref={group}>
      <group position={[0, 0.55, 0]}>
        <mesh geometry={crown} castShadow material={toothMat} />
        <mesh geometry={root} position={[-0.36, -0.45, 0]} rotation={[0, 0, -0.16]} material={toothMat} />
        <mesh geometry={root} position={[0.36, -0.45, 0]} rotation={[0, 0, 0.16]} material={toothMat} />
        {/* plaque / stain layer on the crown */}
        <mesh geometry={crown} scale={1.012}>
          <meshStandardMaterial ref={plaqueMat} map={plaqueTex} transparent depthWrite={false} roughness={0.95} />
        </mesh>
      </group>
      {/* scanning ring */}
      <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.35, 0.012, 16, 120]} />
        <meshBasicMaterial ref={ringMat} color="#2dd4bf" transparent opacity={0} toneMapped={false} />
      </mesh>
      {/* cleaning bubbles */}
      <group ref={bubbles}>
        {Array.from({ length: 22 }).map((_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshPhysicalMaterial color="#bff7ff" transmission={0.9} roughness={0} thickness={0.2} transparent opacity={0.7} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function FinalSparkles({ progress }: { progress: MutableRefObject<number> }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (ref.current) {
      const s = smooth(0.8, 0.95, progress.current);
      ref.current.scale.setScalar(Math.max(0.001, s));
    }
  });
  return (
    <group ref={ref}>
      <Sparkles count={70} scale={[6, 5, 4]} size={5} speed={0.5} color="#ffffff" />
      <Sparkles count={40} scale={[4, 4, 3]} size={3} speed={0.3} color="#2dd4bf" />
    </group>
  );
}

export default function ToothScene({ progress }: { progress: MutableRefObject<number> }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.4, 7], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <directionalLight position={[-5, -2, -3]} intensity={0.6} color="#7dd3fc" />
      <pointLight position={[0, -3, 3]} intensity={2} color="#2dd4bf" distance={10} />

      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.35}>
        <Tooth progress={progress} />
      </Float>
      <FinalSparkles progress={progress} />
      <ContactShadows position={[0, -2.3, 0]} opacity={0.35} scale={10} blur={2.8} far={4} color="#001018" />

      {/* studio reflections built in code — no external HDR download */}
      <Environment resolution={256}>
        <Lightformer intensity={2.2} position={[0, 4, -6]} scale={[10, 3, 1]} />
        <Lightformer intensity={1.4} position={[-6, 1, 1]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} color="#a5f3fc" />
        <Lightformer intensity={1.4} position={[6, 0, 1]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer intensity={0.8} position={[0, -5, 2]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} color="#2dd4bf" />
      </Environment>
    </Canvas>
  );
}
