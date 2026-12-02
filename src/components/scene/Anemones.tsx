 "use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { seededRandom, range } from "@/lib/seeded";

export function Anemones({ seed, bio }: { seed: string; bio: number }) {
  const refs = useRef<THREE.Group[]>([]);
  const items = useMemo(() => {
    const rand = seededRandom(seed + "-anemones");
    return Array.from({ length: 28 }, (_, i) => {
      const x = range(rand, -20, 20);
      const z = range(rand, -20, 12);
      const y = -5.0 + Math.sin(x * 0.055) * 1.1 + Math.cos(z * 0.045) * 0.9;
      return { id:i, pos:[x,y,z] as [number,number,number], s: range(rand,0.12,0.32), phase: rand()*Math.PI*2, color: rand()>0.5?"#7a5cff":"#45c4b0" };
    }).filter(it => Math.abs(it.pos[0]-8)>4 || Math.abs(it.pos[2]+3)>4);
  }, [seed]);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    items.forEach((it,i)=>{
      const g=refs.current[i]; if(!g) return;
      g.rotation.x = Math.sin(t*0.8+it.phase)*0.12;
      g.rotation.z = Math.cos(t*0.6+it.phase)*0.12;
    });
  });
  return (
    <group>
      {items.map((it,i)=>(
        <group key={it.id} ref={(el)=>{if(el) refs.current[i]=el;}} position={it.pos}>
          <mesh position={[0,it.s*0.5,0]}>
            <cylinderGeometry args={[it.s*0.3,it.s*0.5,it.s,8]} />
            <meshStandardMaterial color={it.color} emissive={it.color} emissiveIntensity={0.35*bio} roughness={0.7} />
          </mesh>
          {Array.from({length:6},(_,j)=>{
            const a=(j/6)*Math.PI*2;
            return <mesh key={j} position={[Math.cos(a)*it.s*0.4,it.s*0.9,Math.sin(a)*it.s*0.4]} rotation={[0.5, a, 0]}>
              <cylinderGeometry args={[it.s*0.04,it.s*0.02,it.s*0.9,5]} />
              <meshStandardMaterial color={it.color} emissive={it.color} emissiveIntensity={0.5*bio} roughness={0.6} />
            </mesh>
          })}
        </group>
      ))}
    </group>
  );
}
