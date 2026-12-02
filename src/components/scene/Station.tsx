 "use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Station({ onSelect }: { onSelect: (id: string) => void }) {
  const beacon = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (beacon.current) {
      const mat = beacon.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.6 + Math.sin(state.clock.elapsedTime * 1.5) * 0.6;
    }
  });
  return (
    <group position={[-7, -2.0, 0]} onClick={(e) => { e.stopPropagation(); onSelect("station"); }}>
      {/* Base platform */}
      <mesh receiveShadow castShadow position={[0, -0.4, 0]}>
        <cylinderGeometry args={[3.2, 3.6, 0.6, 12]} />
        <meshStandardMaterial color="#243845" roughness={0.7} metalness={0.35} />
      </mesh>
      {/* Main module */}
      <mesh castShadow receiveShadow position={[0, 0.7, 0]}>
        <boxGeometry args={[4.2, 1.4, 3.0]} />
        <meshStandardMaterial color="#2c4250" roughness={0.5} metalness={0.5} />
      </mesh>
      {/* Dome module */}
      <mesh castShadow receiveShadow position={[2.3, 0.65, 0]}>
        <cylinderGeometry args={[0.85, 0.95, 1.5, 16]} />
        <meshStandardMaterial color="#314b59" roughness={0.45} metalness={0.55} />
      </mesh>
      <mesh castShadow position={[2.3, 1.55, 0]}>
        <sphereGeometry args={[0.85, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#3a5666" roughness={0.35} metalness={0.55} />
      </mesh>
      {/* Connector */}
      <mesh castShadow receiveShadow position={[1.35, 0.55, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.45, 0.45, 1.2, 12]} />
        <meshStandardMaterial color="#344f5d" roughness={0.5} metalness={0.5} />
      </mesh>
      {/* Antenna */}
      <mesh castShadow position={[-1.2, 2.2, -0.8]}>
        <cylinderGeometry args={[0.04, 0.06, 2.4, 8]} />
        <meshStandardMaterial color="#6b8090" roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh ref={beacon} position={[-1.2, 3.45, -0.8]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color="#ff6b4a" emissive="#ff4a2a" emissiveIntensity={1.8} toneMapped={false} />
      </mesh>
      {/* Windows */}
      {[-1.2, -0.4, 0.4, 1.2].map((x, i) => (
        <mesh key={i} position={[x, 0.85, 1.51]}>
          <boxGeometry args={[0.45, 0.3, 0.04]} />
          <meshStandardMaterial color="#bfefff" emissive="#78d7ff" emissiveIntensity={1.4} toneMapped={false} />
        </mesh>
      ))}
      <mesh position={[2.3, 0.9, 0.86]}>
        <circleGeometry args={[0.28, 20]} />
        <meshStandardMaterial color="#bfefff" emissive="#78d7ff" emissiveIntensity={1.2} toneMapped={false} />
      </mesh>
      {/* Docking arm */}
      <mesh castShadow position={[3.4, 0.2, 0.8]} rotation={[0.2, 0.4, 0.8]}>
        <boxGeometry args={[1.6, 0.12, 0.12]} />
        <meshStandardMaterial color="#4a6070" roughness={0.45} metalness={0.65} />
      </mesh>
      {/* Legs */}
      {[[-1.4, -1.6], [1.4, -1.6], [-1.4, 1.6], [1.4, 1.6]].map(([x, z], i) => (
        <mesh key={i} castShadow position={[x, -0.95, z]} rotation={[x > 0 ? 0.15 : -0.15, 0, z > 0 ? -0.15 : 0.15]}>
          <cylinderGeometry args={[0.08, 0.12, 1.2, 8]} />
          <meshStandardMaterial color="#3a5060" roughness={0.6} metalness={0.5} />
        </mesh>
      ))}
      {/* Exterior lights */}
      <pointLight position={[2.5, 1.8, 2.2]} intensity={10} distance={14} color="#ffbf6e" />
      <pointLight position={[-2.0, 1.5, 2.0]} intensity={7} distance={11} color="#ffbf6e" />
      <pointLight position={[0, -0.2, 3.0]} intensity={4} distance={8} color="#ffd89a" />
    </group>
  );
}
