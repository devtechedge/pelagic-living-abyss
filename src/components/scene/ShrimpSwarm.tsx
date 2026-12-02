 "use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { seededRandom, range } from "@/lib/seeded";

export function ShrimpSwarm({ seed, density, onSelect }: { seed: string; density: number; onSelect: (id: string) => void }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const items = useMemo(() => {
    const rand = seededRandom(seed + "-shrimp");
    return Array.from({ length: 60 }, () => ({
      base: [range(rand, 4, 12), range(rand, -3.2, -1.5), range(rand, -7, 2)] as [number,number,number],
      phase: rand()*Math.PI*2, speed: range(rand,0.6,1.4), s: range(rand,0.03,0.06)
    }));
  }, [seed]);
  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    const n = Math.floor(items.length * density);
    mesh.current.count = n;
    for (let i=0;i<n;i++){ const it=items[i];
      dummy.position.set(it.base[0]+Math.sin(t*it.speed+it.phase)*0.6, it.base[1]+Math.sin(t*it.speed*1.3+it.phase)*0.15, it.base[2]+Math.cos(t*it.speed+it.phase)*0.6);
      dummy.rotation.set(0, t*it.speed+it.phase, 0);
      dummy.scale.setScalar(it.s);
      dummy.updateMatrix(); mesh.current.setMatrixAt(i,dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, 60]} onClick={(e)=>{e.stopPropagation(); onSelect("shrimp");}}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshStandardMaterial color="#ffd9b0" emissive="#ff9955" emissiveIntensity={0.4} roughness={0.5} />
    </instancedMesh>
  );
}
