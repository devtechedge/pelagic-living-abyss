 "use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { seededRandom, range } from "@/lib/seeded";

export function FishSchool({ seed, density }: { seed: string; density: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const fish = useMemo(() => {
    const rand = seededRandom(seed + "-fish");
    return Array.from({ length: 80 }, () => ({
      offset: [range(rand, -8, 8), range(rand, -2, 3), range(rand, -12, 4)] as [number, number, number],
      phase: rand() * Math.PI * 2,
      speed: range(rand, 0.4, 0.9),
      scale: range(rand, 0.06, 0.12),
    }));
  }, [seed]);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    const visible = Math.floor(fish.length * density);
    mesh.current.count = visible;
    for (let i = 0; i < visible; i++) {
      const f = fish[i];
      const x = f.offset[0] + Math.sin(t * f.speed + f.phase) * 2.2;
      const y = f.offset[1] + Math.sin(t * f.speed * 0.7 + f.phase) * 0.4;
      const z = f.offset[2] + Math.cos(t * f.speed * 0.8 + f.phase) * 1.5;
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, Math.sin(t * f.speed + f.phase) * 0.8 + Math.PI / 2, 0);
      dummy.scale.setScalar(f.scale);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, 80]}>
      <coneGeometry args={[0.5, 1.6, 5]} />
      <meshStandardMaterial color="#8ec5d6" emissive="#2a6a7a" emissiveIntensity={0.35} roughness={0.5} metalness={0.2} />
    </instancedMesh>
  );
}
