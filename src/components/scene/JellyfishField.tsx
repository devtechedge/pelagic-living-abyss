 "use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { seededRandom, range } from "@/lib/seeded";

export function JellyfishField({ seed, density, bio, onSelect }: { seed: string; density: number; bio: number; onSelect: (id: string) => void }) {
  const refs = useRef<THREE.Group[]>([]);
  const data = useMemo(() => {
    const rand = seededRandom(seed + "-jelly-v2");
    return Array.from({ length: 24 }, () => ({
      base: [range(rand, -22, 22), range(rand, -2.5, 5.5), range(rand, -20, 12)] as [number, number, number],
      phase: rand() * Math.PI * 2,
      speed: range(rand, 0.18, 0.55),
      scale: range(rand, 0.16, 0.42),
      drift: range(rand, 0.3, 0.9),
    }));
  }, [seed]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const visible = Math.floor(data.length * density);
    data.forEach((d, i) => {
      const g = refs.current[i];
      if (!g) return;
      g.visible = i < visible;
      if (!g.visible) return;
      g.position.set(d.base[0] + Math.sin(t * 0.12 + d.phase) * d.drift, d.base[1] + Math.sin(t * d.speed + d.phase) * 0.55, d.base[2] + Math.cos(t * 0.1 + d.phase) * d.drift);
      const pulse = 1 + Math.sin(t * 1.5 + d.phase) * 0.08;
      g.scale.setScalar(d.scale * pulse);
    });
  });

  return (
    <group onClick={(e) => { e.stopPropagation(); onSelect("jellyfish"); }}>
      {data.map((d, i) => (
        <group key={i} ref={(el) => { if (el) refs.current[i] = el; }} position={d.base}>
          <mesh>
            <sphereGeometry args={[1, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
            <meshStandardMaterial color="#74dce8" emissive="#3ad0d8" emissiveIntensity={1.2 * bio} transparent opacity={0.38} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.45, 0]}>
            <coneGeometry args={[0.35, 0.9, 8, 1, true]} />
            <meshStandardMaterial color="#6bcfd8" emissive="#38c4cc" emissiveIntensity={0.6 * bio} transparent opacity={0.18} side={THREE.DoubleSide} />
          </mesh>
          <pointLight intensity={0.7 * bio} distance={3} color="#62e0d8" />
        </group>
      ))}
    </group>
  );
}
