 "use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { seededRandom, range } from "@/lib/seeded";

export function Bubbles({ seed }: { seed: string }) {
  const ref = useRef<THREE.Points>(null);
  const count = 120;
  const positions = useMemo(() => {
    const rand = seededRandom(seed + "-bubbles");
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i*3] = 8 + range(rand, -1.2, 1.2);
      arr[i*3+1] = range(rand, -3, 4);
      arr[i*3+2] = -3 + range(rand, -1.2, 1.2);
    }
    return arr;
  }, [seed]);
  useFrame((_, delta) => {
    if (!ref.current) return;
    const pos = ref.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      let y = pos.getY(i) + delta * (0.4 + (i % 6) * 0.05);
      let x = pos.getX(i) + Math.sin(y * 2 + i) * delta * 0.05;
      if (y > 5) { y = -3.2; x = 8 + (Math.random() - 0.5) * 2; }
      pos.setXYZ(i, x, y, pos.getZ(i));
    }
    pos.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial color="#bfefff" size={0.04} transparent opacity={0.35} sizeAttenuation depthWrite={false} />
    </points>
  );
}
