 "use client";
import { useMemo } from "react";
import * as THREE from "three";

export function TrenchWall({ onSelect }: { onSelect: (id: string) => void }) {
  const geom = useMemo(() => {
    const g = new THREE.BoxGeometry(8, 14, 40, 6, 10, 16);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      pos.setX(i, x + Math.sin(y * 0.4 + z * 0.2) * 0.6 + Math.cos(z * 0.5) * 0.3);
      pos.setZ(i, z + Math.sin(y * 0.3) * 0.4);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <group position={[-22, -1, -8]} rotation={[0, 0.25, 0]} onClick={(e) => { e.stopPropagation(); onSelect("trench-wall"); }}>
      <mesh geometry={geom} castShadow receiveShadow>
        <meshStandardMaterial color="#101f28" roughness={0.96} metalness={0.04} flatShading />
      </mesh>
    </group>
  );
}
