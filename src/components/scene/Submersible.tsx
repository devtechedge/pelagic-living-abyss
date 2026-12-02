 "use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Submersible({ onSelect }: { onSelect: (id: string) => void }) {
  const ref = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.SpotLight>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ref.current) {
      ref.current.position.y = -0.7 + Math.sin(t * 0.38) * 0.18;
      ref.current.position.x = 0.5 + Math.sin(t * 0.12) * 0.35;
      ref.current.rotation.z = Math.sin(t * 0.22) * 0.035;
      ref.current.rotation.x = Math.sin(t * 0.16) * 0.02;
      ref.current.rotation.y = Math.PI * 0.08 + Math.sin(t * 0.1) * 0.05;
    }
    if (lightRef.current) {
      lightRef.current.intensity = 28 + Math.sin(t * 0.7) * 2;
    }
  });
  return (
    <group ref={ref} position={[0.5, -0.7, 6]} onClick={(e) => { e.stopPropagation(); onSelect("submersible"); }}>
      {/* Hull */}
      <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.62, 2.0, 8, 16]} />
        <meshStandardMaterial color="#d2ad58" roughness={0.32} metalness={0.72} />
      </mesh>
      {/* Viewport */}
      <mesh position={[0, 0.12, 1.05]}>
        <sphereGeometry args={[0.46, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshPhysicalMaterial color="#bfeeff" emissive="#7fd8ff" emissiveIntensity={0.35} roughness={0.02} metalness={0} transparent opacity={0.45} clearcoat={1} />
      </mesh>
      {/* Top fin */}
      <mesh castShadow position={[0, 0.55, -0.2]}>
        <boxGeometry args={[0.08, 0.35, 0.9]} />
        <meshStandardMaterial color="#2f4553" roughness={0.5} metalness={0.6} />
      </mesh>
      {/* Thrusters */}
      {[[-0.55, -0.1, -1.1], [0.55, -0.1, -1.1], [-0.75, -0.15, 0.2], [0.75, -0.15, 0.2]].map((p, i) => (
        <mesh key={i} castShadow position={p as [number,number,number]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.14, 0.16, 0.32, 12]} />
          <meshStandardMaterial color="#304756" roughness={0.45} metalness={0.65} />
        </mesh>
      ))}
      {/* Manipulator arms */}
      <mesh castShadow position={[-0.35, -0.45, 0.9]} rotation={[0.5, 0.2, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.9, 8]} />
        <meshStandardMaterial color="#506878" roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh castShadow position={[0.35, -0.45, 0.9]} rotation={[0.5, -0.2, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.9, 8]} />
        <meshStandardMaterial color="#506878" roughness={0.4} metalness={0.7} />
      </mesh>
      {/* Headlights */}
      <spotLight ref={lightRef} position={[0, -0.15, 1.35]} angle={0.42} penumbra={0.7} intensity={28} distance={22} color="#c9efff" castShadow />
      <pointLight position={[0.4, 0.1, 0.8]} intensity={1.5} distance={3} color="#9edfff" />
    </group>
  );
}
