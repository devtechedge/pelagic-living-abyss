 "use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { seededRandom, range } from "@/lib/seeded";

export function Siphonophore({ seed, bio, onSelect }: { seed: string; bio: number; onSelect: (id: string) => void }) {
  const group = useRef<THREE.Group>(null);
  const segments = 18;
  const mats = useMemo(() => Array.from({ length: segments }, (_, i) => new THREE.MeshStandardMaterial({
    color: "#9a8cff",
    emissive: "#7a6cff",
    emissiveIntensity: 0.8,
    transparent: true,
    opacity: 0.35,
    roughness: 0.3,
  })), []);
  const offsets = useMemo(() => {
    const rand = seededRandom(seed + "-siph");
    return Array.from({ length: segments }, () => range(rand, 0, Math.PI * 2));
  }, [seed]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.position.y = 1.5 + Math.sin(t * 0.2) * 0.6;
      group.current.position.x = 4 + Math.sin(t * 0.08) * 1.5;
      group.current.rotation.y = Math.sin(t * 0.05) * 0.2;
    }
    mats.forEach((m, i) => { m.emissiveIntensity = (0.6 + Math.sin(t * 1.2 + i * 0.5) * 0.4) * bio; });
    if (group.current) {
      group.current.children.forEach((child, i) => {
        child.position.x = Math.sin(t * 0.5 + offsets[i]) * (0.08 + i * 0.01);
        child.position.z = Math.cos(t * 0.4 + offsets[i]) * (0.08 + i * 0.01);
      });
    }
  });

  return (
    <group ref={group} position={[4, 1.5, -5]} onClick={(e) => { e.stopPropagation(); onSelect("siphonophore"); }}>
      {Array.from({ length: segments }, (_, i) => (
        <mesh key={i} position={[0, -i * 0.32, 0]} material={mats[i]}>
          <sphereGeometry args={[0.12 + (i % 3) * 0.03, 12, 12]} />
        </mesh>
      ))}
      <pointLight intensity={1.2 * bio} distance={5} color="#9485ff" />
    </group>
  );
}
