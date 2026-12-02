 "use client";
import { useMemo } from "react";
import * as THREE from "three";
import { seededRandom, range } from "@/lib/seeded";

export function RockFormations({ seed }: { seed: string }) {
  const { rocks, pillars } = useMemo(() => {
    const rand = seededRandom(seed + "-rocks-v2");
    const rocks = Array.from({ length: 140 }, (_, i) => {
      const x = range(rand, -55, 55);
      const z = range(rand, -55, 35);
      const s = range(rand, 0.25, 2.4);
      const trench = Math.exp(-Math.pow((x + 14) / 22, 2)) * -4.8;
      const yBase = -4.8 + Math.sin(x * 0.055) * 1.1 + Math.cos(z * 0.045) * 0.9 + trench;
      return {
        id: i,
        pos: [x, yBase + s * 0.28, z] as [number, number, number],
        scale: [s * range(rand, 0.6, 1.5), s * range(rand, 0.45, 1.3), s * range(rand, 0.6, 1.4)] as [number, number, number],
        rot: [range(rand, -0.5, 0.5), rand() * Math.PI * 2, range(rand, -0.5, 0.5)] as [number, number, number],
        color: rand() > 0.5 ? "#162833" : "#1a2d36",
      };
    }).filter((r) => {
      const dx = r.pos[0] + 7; const dz = r.pos[2];
      const nearStation = dx * dx + dz * dz < 36;
      const nearVent = Math.pow(r.pos[0] - 8, 2) + Math.pow(r.pos[2] + 3, 2) < 16;
      return !nearStation && !nearVent;
    });
    const pillars = Array.from({ length: 12 }, (_, i) => {
      const x = range(rand, -35, 20);
      const z = range(rand, -45, -10);
      const h = range(rand, 2.5, 7);
      const yBase = -5.2 + Math.sin(x * 0.055) * 1.1 + Math.cos(z * 0.045) * 0.9;
      return { id: `p${i}`, pos: [x, yBase + h / 2, z] as [number, number, number], h, r: range(rand, 0.4, 1.1), rot: range(rand, -0.2, 0.2) };
    });
    return { rocks, pillars };
  }, [seed]);

  return (
    <group>
      {rocks.map((r) => (
        <mesh key={r.id} position={r.pos} rotation={r.rot} scale={r.scale} castShadow receiveShadow>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={r.color} roughness={0.94} metalness={0.06} flatShading />
        </mesh>
      ))}
      {pillars.map((p) => (
        <mesh key={p.id} position={p.pos} rotation={[p.rot, 0, p.rot * 0.5]} castShadow receiveShadow>
          <cylinderGeometry args={[p.r * 0.7, p.r, p.h, 7]} />
          <meshStandardMaterial color="#13242d" roughness={0.92} metalness={0.05} flatShading />
        </mesh>
      ))}
    </group>
  );
}
