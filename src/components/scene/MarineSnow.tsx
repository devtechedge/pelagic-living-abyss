 "use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { seededRandom, range } from "@/lib/seeded";

export function MarineSnow({ seed, density, visibility }: { seed: string; density: number; visibility: number }) {
  const count = Math.floor(450 * density * visibility);
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const rand = seededRandom(seed + "-snow");
    const arr = new Float32Array(700 * 3);
    for (let i = 0; i < 700; i++) {
      arr[i * 3] = range(rand, -35, 35);
      arr[i * 3 + 1] = range(rand, -6, 14);
      arr[i * 3 + 2] = range(rand, -35, 25);
    }
    return arr;
  }, [seed]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const pos = ref.current.geometry.attributes.position;
    const draw = Math.min(count, 700);
    for (let i = 0; i < draw; i++) {
      let y = pos.getY(i) - delta * (0.15 + (i % 5) * 0.02);
      let x = pos.getX(i) + Math.sin(y * 0.3 + i) * delta * 0.05;
      if (y < -7) { y = 14; x = (Math.random() - 0.5) * 70; }
      pos.setXYZ(i, x, y, pos.getZ(i));
    }
    pos.needsUpdate = true;
    ref.current.geometry.setDrawRange(0, draw);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#a9d7ea" size={0.045} transparent opacity={0.35} sizeAttenuation depthWrite={false} />
    </points>
  );
}
