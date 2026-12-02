 "use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { seededRandom, range } from "@/lib/seeded";

export function Flora({ seed }: { seed: string }) {
  const refs = useRef<THREE.Group[]>([]);
  const items = useMemo(() => {
    const rand = seededRandom(seed + "-flora");
    return Array.from({ length: 40 }, (_, i) => {
      const x = range(rand, -25, 25);
      const z = range(rand, -25, 15);
      const y = -5.0 + Math.sin(x * 0.055) * 1.1 + Math.cos(z * 0.045) * 0.9;
      return { id: i, pos: [x, y, z] as [number,number,number], h: range(rand, 0.4, 1.4), phase: rand() * Math.PI * 2, c: rand() > 0.5 ? "#1d6b5e" : "#2a5e72" };
    }).filter((it) => Math.abs(it.pos[0] - 8) > 3 || Math.abs(it.pos[2] + 3) > 3);
  }, [seed]);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    items.forEach((it, i) => {
      const g = refs.current[i];
      if (!g) return;
      g.rotation.z = Math.sin(t * 0.7 + it.phase) * 0.08;
      g.rotation.x = Math.cos(t * 0.5 + it.phase) * 0.05;
    });
  });
  return (
    <group>
      {items.map((it, i) => (
        <group key={it.id} ref={(el) => { if (el) refs.current[i] = el; }} position={it.pos}>
          <mesh position={[0, it.h / 2, 0]}>
            <cylinderGeometry args={[0.02, 0.04, it.h, 6]} />
            <meshStandardMaterial color={it.c} roughness={0.8} />
          </mesh>
          <mesh position={[0, it.h, 0]}>
            <sphereGeometry args={[0.08 + it.h * 0.08, 8, 8]} />
            <meshStandardMaterial color={it.c} emissive={it.c} emissiveIntensity={0.25} roughness={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
