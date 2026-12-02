 "use client";
import { useMemo } from "react";
import { seededRandom, range } from "@/lib/seeded";

export function CoralGarden({ seed, bio, onSelect }: { seed: string; bio: number; onSelect: (id: string) => void }) {
  const items = useMemo(() => {
    const rand = seededRandom(seed + "-coral");
    return Array.from({ length: 24 }, (_, i) => {
      const x = range(rand, -18, 18);
      const z = range(rand, -18, 10);
      const y = -5.0 + Math.sin(x * 0.055) * 1.1 + Math.cos(z * 0.045) * 0.9;
      const kind = i % 3;
      return { id:i, pos:[x,y,z] as [number,number,number], s: range(rand,0.2,0.6), kind, color: kind===0?"#5ad1c2":kind===1?"#7b8cff":"#d88fb0" };
    }).filter(it => Math.abs(it.pos[0]+7)>4 || Math.abs(it.pos[2])>4);
  }, [seed]);
  return (
    <group onClick={(e)=>{e.stopPropagation(); onSelect("coral-garden");}}>
      {items.map((it) => (
        <group key={it.id} position={it.pos}>
          {it.kind === 0 ? (
            <mesh position={[0,it.s*0.5,0]} castShadow>
              <coneGeometry args={[it.s*0.5, it.s, 6]} />
              <meshStandardMaterial color={it.color} emissive={it.color} emissiveIntensity={0.2*bio} roughness={0.85} />
            </mesh>
          ) : it.kind === 1 ? (
            <mesh position={[0,it.s*0.25,0]} castShadow>
              <dodecahedronGeometry args={[it.s*0.45, 0]} />
              <meshStandardMaterial color={it.color} emissive={it.color} emissiveIntensity={0.15*bio} roughness={0.9} />
            </mesh>
          ) : (
            <group>
              {[0,1,2].map(j=>(
                <mesh key={j} position={[ (j-1)*it.s*0.25, it.s*0.4, 0]} rotation={[0,0,(j-1)*0.3]} castShadow>
                  <cylinderGeometry args={[it.s*0.05, it.s*0.08, it.s*0.8, 6]} />
                  <meshStandardMaterial color={it.color} emissive={it.color} emissiveIntensity={0.2*bio} roughness={0.8} />
                </mesh>
              ))}
            </group>
          )}
        </group>
      ))}
    </group>
  );
}
