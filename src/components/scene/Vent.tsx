 "use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { seededRandom, range } from "@/lib/seeded";

export function Vent({ seed, onSelect }: { seed: string; onSelect: (id: string) => void }) {
  const plume = useRef<THREE.Points>(null);
  const glow = useRef<THREE.PointLight>(null);
  const count = 320;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const rand = seededRandom(seed + "-vent-plume");
    for (let i = 0; i < count; i++) {
      arr[i * 3] = range(rand, -0.35, 0.35);
      arr[i * 3 + 1] = range(rand, 0, 6);
      arr[i * 3 + 2] = range(rand, -0.35, 0.35);
    }
    return arr;
  }, [seed]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (plume.current) {
      const pos = plume.current.geometry.attributes.position;
      for (let i = 0; i < count; i++) {
        let y = pos.getY(i) + delta * (0.9 + (i % 9) * 0.07);
        let x = pos.getX(i) + Math.sin(y * 1.3 + i * 0.2) * delta * 0.12;
        let z = pos.getZ(i) + Math.cos(y * 1.1 + i * 0.3) * delta * 0.12;
        if (y > 6.5) { y = Math.random() * 0.4; x = (Math.random() - 0.5) * 0.45; z = (Math.random() - 0.5) * 0.45; }
        pos.setXYZ(i, x, y, z);
      }
      pos.needsUpdate = true;
    }
    if (glow.current) glow.current.intensity = 14 + Math.sin(t * 2.2) * 2.5;
  });

  return (
    <group position={[8, -3.2, -3]} onClick={(e) => { e.stopPropagation(); onSelect("vent"); }}>
      {/* Chimney stack */}
      <mesh castShadow receiveShadow position={[0, 0.9, 0]}>
        <coneGeometry args={[1.5, 3.0, 10]} />
        <meshStandardMaterial color="#1c2a2f" roughness={0.96} metalness={0.08} flatShading />
      </mesh>
      <mesh castShadow receiveShadow position={[0.6, 0.5, 0.4]}>
        <coneGeometry args={[0.7, 1.8, 8]} />
        <meshStandardMaterial color="#202f34" roughness={0.95} metalness={0.08} flatShading />
      </mesh>
      <mesh position={[0, 2.5, 0]}>
        <cylinderGeometry args={[0.22, 0.42, 0.7, 10]} />
        <meshStandardMaterial color="#28353a" roughness={0.8} metalness={0.15} />
      </mesh>
      {/* Vent mouth glow */}
      <mesh position={[0, 2.82, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.05, 0.22, 20]} />
        <meshBasicMaterial color="#7feaff" transparent opacity={0.9} toneMapped={false} />
      </mesh>
      <pointLight ref={glow} position={[0, 2.7, 0]} intensity={14} distance={10} color="#55d4ff" />
      <pointLight position={[0, 1.5, 0]} intensity={4} distance={5} color="#ff8a3c" />
      {/* Plume */}
      <points ref={plume} position={[0, 2.85, 0]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#72deff" size={0.075} transparent opacity={0.42} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      {/* Tube worm clusters near vent */}
      <group onClick={(e) => { e.stopPropagation(); onSelect("tube-worms"); }}>
        {Array.from({ length: 18 }, (_, i) => {
          const a = (i / 18) * Math.PI * 2;
          const r = 1.1 + (i % 3) * 0.25;
          return (
            <mesh key={i} position={[Math.cos(a) * r, 0.35 + (i % 4) * 0.08, Math.sin(a) * r]} castShadow>
              <cylinderGeometry args={[0.02, 0.03, 0.5 + (i % 5) * 0.08, 6]} />
              <meshStandardMaterial color="#d8d0c0" roughness={0.75} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
