"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * The DataSafeguard 3D security scene: an encrypted data core inside protection rings,
 * fronted by an extruded shield, with a sparse network of nodes and drifting particles.
 * Entrance sequence (seconds): particles 0–1.2 → core/shield 0.4–1.6 → network 1.0–2.2.
 * Variants tune composition so the scene isn't identical everywhere it appears.
 */
export type SceneVariant = "home" | "security" | "flow";
const BRAND = { sky: "#2DD4BF", teal: "#16B89A", indigo: "#818CF8", blue: "#1577C8" };
const ease = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);

function useShieldGeometry() {
  return useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 1.25);
    s.bezierCurveTo(0.55, 1.05, 0.95, 1.0, 1.05, 0.95);
    s.lineTo(1.05, 0.1);
    s.bezierCurveTo(1.05, -0.75, 0.5, -1.2, 0, -1.45);
    s.bezierCurveTo(-0.5, -1.2, -1.05, -0.75, -1.05, 0.1);
    s.lineTo(-1.05, 0.95);
    s.bezierCurveTo(-0.95, 1.0, -0.55, 1.05, 0, 1.25);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 32 });
    g.center();
    return g;
  }, []);
}

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const p = new Float32Array(count * 3);
    let seed = 1337;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646; // deterministic, render-pure
    for (let i = 0; i < count; i++) {
      const r = 3 + rnd() * 5, th = rnd() * Math.PI * 2, ph = Math.acos(2 * rnd() - 1);
      p.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th) * 0.6, r * Math.cos(ph) - 1.5], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    return g;
  }, [count]);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.rotation.y = t * 0.02;
    (ref.current.material as THREE.PointsMaterial).opacity = 0.55 * ease(t / 1.2);
  });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.025} color={BRAND.sky} transparent opacity={0} depthWrite={false} sizeAttenuation />
    </points>
  );
}

function Network({ nodes }: { nodes: number }) {
  const group = useRef<THREE.Group>(null);
  const { points, lines } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < nodes; i++) {
      const y = 1 - (i / (nodes - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
      pts.push(new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r).multiplyScalar(2.35));
    }
    const seg: number[] = [];
    pts.forEach((a, i) => pts.forEach((b, j) => { if (j > i && a.distanceTo(b) < 1.45) seg.push(a.x, a.y, a.z, b.x, b.y, b.z); }));
    const lg = new THREE.BufferGeometry();
    lg.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
    return { points: pts, lines: lg };
  }, [nodes]);
  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.elapsedTime, k = ease((t - 1.0) / 1.2);
    group.current.rotation.y = t * 0.06;
    group.current.scale.setScalar(0.85 + 0.15 * k);
    group.current.children.forEach((c) => {
      const m = (c as THREE.Mesh | THREE.LineSegments).material as THREE.Material & { opacity: number };
      m.opacity = (c.type === "LineSegments" ? 0.22 : 0.9) * k;
    });
  });
  return (
    <group ref={group}>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color={BRAND.teal} transparent opacity={0} />
      </lineSegments>
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.035, 10, 10]} />
          <meshBasicMaterial color={i % 3 ? BRAND.sky : BRAND.teal} transparent opacity={0} />
        </mesh>
      ))}
    </group>
  );
}

function Core({ variant }: { variant: SceneVariant }) {
  const root = useRef<THREE.Group>(null);
  const shield = useRef<THREE.Mesh>(null);
  const rings = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const shieldGeo = useShieldGeometry();
  const { pointer } = useThree();
  const target = useRef(new THREE.Vector2());

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime, k = ease((t - 0.4) / 1.2);
    target.current.lerp(new THREE.Vector2(pointer.x, pointer.y), Math.min(1, dt * 3));
    if (root.current) {
      root.current.scale.setScalar(0.6 + 0.4 * k);
      root.current.rotation.y = target.current.x * 0.35;
      root.current.rotation.x = -target.current.y * 0.2;
      root.current.position.y = Math.sin(t * 0.8) * 0.06;
    }
    if (rings.current) rings.current.children.forEach((r, i) => { r.rotation.z = t * (0.12 + i * 0.05) * (i % 2 ? -1 : 1); });
    if (core.current) { core.current.rotation.y = t * 0.3; core.current.rotation.x = t * 0.18; }
    if (shield.current) (shield.current.material as THREE.MeshPhysicalMaterial).opacity = 0.62 * k;
  });

  const showShield = variant !== "flow";
  return (
    <group ref={root}>
      {/* Encrypted data core */}
      <mesh ref={core}>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial color={BRAND.sky} emissive={BRAND.blue} emissiveIntensity={0.6} wireframe />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.38, 32, 32]} />
        <meshStandardMaterial color={BRAND.teal} emissive={BRAND.teal} emissiveIntensity={0.9} roughness={0.2} />
      </mesh>
      {/* Protection rings */}
      <group ref={rings}>
        {[1.15, 1.45, 1.78].map((r, i) => (
          <mesh key={r} rotation={[Math.PI / 2 + i * 0.5, i * 0.6, 0]}>
            <torusGeometry args={[r, 0.012, 12, 160]} />
            <meshStandardMaterial color={i === 1 ? BRAND.teal : BRAND.indigo} emissive={i === 1 ? BRAND.teal : BRAND.sky} emissiveIntensity={0.7} transparent opacity={0.75} />
          </mesh>
        ))}
      </group>
      {/* Shield in front of the core */}
      {showShield && (
        <mesh ref={shield} geometry={shieldGeo} position={[0, 0, variant === "security" ? 1.0 : 1.35]} scale={variant === "security" ? 1.05 : 0.8}>
          <meshPhysicalMaterial color="#0f2742" metalness={0.6} roughness={0.25} transmission={0.4} thickness={0.5} clearcoat={1} transparent opacity={0} emissive={BRAND.blue} emissiveIntensity={0.25} />
        </mesh>
      )}
    </group>
  );
}

/** Calls onReady once real frames have been drawn, so the poster is only hidden after a successful render. */
function ReadySignal({ onReady }: { onReady?: () => void }) {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 2) onReady?.();
  });
  return null;
}

export default function SecurityScene({ variant = "home", lite = false, onReady, onLost }: { variant?: SceneVariant; lite?: boolean; onReady?: () => void; onLost?: () => void }) {
  return (
    <Canvas
      dpr={[1, lite ? 1.25 : 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: !lite, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", () => onLost?.(), { once: true })}
      aria-hidden="true"
    >
      <ReadySignal onReady={onReady} />
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 5]} intensity={40} color={BRAND.sky} />
      <pointLight position={[-4, -2, 3]} intensity={25} color={BRAND.teal} />
      <directionalLight position={[0, 5, 5]} intensity={0.8} />
      <Particles count={lite ? 220 : 650} />
      <Network nodes={lite ? 22 : 40} />
      <Core variant={variant} />
    </Canvas>
  );
}
