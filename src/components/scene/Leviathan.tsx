 "use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Leviathan({ onSelect }: { onSelect: (id: string) => void }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.x = -30 + Math.sin(t * 0.03) * 8;
    ref.current.position.y = 2 + Math.sin(t * 0.05) * 0.6;
  });
  return (
    <group ref={ref} position={[-30, 2, -55]} onClick={(e) => { e.stopPropagation(); onSelect("leviathan"); }}>
      <mesh scale={[5.5, 1.2, 1.4]}>
        <sphereGeometry args={[1, 20, 16]} />
        <meshStandardMaterial color="#071725" emissive="#0d2d45" emissiveIntensity={0.3} roughness={0.9} />
      </mesh>
      <mesh position={[-5.5, 0, 0]} rotation={[0, 0, 0.2]} scale={[2.2, 0.6, 0.8]}>
        <coneGeometry args={[1, 2.5, 10]} />
        <meshStandardMaterial color="#071725" emissive="#0d2d45" emissiveIntensity={0.2} roughness={0.9} />
      </mesh>
      <mesh position={[5.8, 0.1, 0]} rotation={[0, 0, -0.1]} scale={[1.8, 0.8, 0.9]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#071725" emissive="#0d2d45" emissiveIntensity={0.2} roughness={0.9} />
      </mesh>
      <pointLight intensity={0.6} distance={20} color="#1b5570" />
    </group>
  );
}
