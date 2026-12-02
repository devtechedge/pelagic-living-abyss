 "use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Drone({ onSelect }: { onSelect: (id: string) => void }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!ref.current) return;
    ref.current.position.x = -3.5 + Math.sin(t * 0.35) * 0.8;
    ref.current.position.y = -1.2 + Math.sin(t * 0.6) * 0.2;
    ref.current.position.z = 2.5 + Math.cos(t * 0.28) * 0.7;
    ref.current.rotation.y = t * 0.25;
  });
  return (
    <group ref={ref} position={[-3.5, -1.2, 2.5]} onClick={(e) => { e.stopPropagation(); onSelect("drone"); }}>
      <mesh castShadow>
        <boxGeometry args={[0.45, 0.18, 0.35]} />
        <meshStandardMaterial color="#3a5565" roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0.22]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial color="#aeeaff" emissive="#7fd8ff" emissiveIntensity={1.5} toneMapped={false} />
      </mesh>
      {[[0.22,0,0.18],[-0.22,0,0.18],[0.22,0,-0.18],[-0.22,0,-0.18]].map((p,i)=>(
        <mesh key={i} position={p as [number,number,number]} rotation={[Math.PI/2,0,0]}>
          <torusGeometry args={[0.07, 0.015, 8, 16]} />
          <meshStandardMaterial color="#607888" roughness={0.4} metalness={0.7} />
        </mesh>
      ))}
      <spotLight position={[0, -0.05, 0.25]} angle={0.5} penumbra={0.8} intensity={6} distance={6} color="#bfefff" />
    </group>
  );
}
