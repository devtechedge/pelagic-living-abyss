 "use client";
import { useMemo } from "react";
import * as THREE from "three";

export function Seabed() {
  const geom = useMemo(() => {
    const g = new THREE.PlaneGeometry(180, 180, 160, 160);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const r = Math.sqrt(x * x + z * z);
      let y = Math.sin(x * 0.055) * 1.1 + Math.cos(z * 0.045) * 0.9;
      y += Math.sin(x * 0.18 + z * 0.14) * 0.35;
      y += Math.cos(r * 0.09) * 0.45;
      y += Math.sin(x * 0.32 - z * 0.27) * 0.12;
      const trench = Math.exp(-Math.pow((x + 14) / 22, 2)) * -4.8;
      const trench2 = Math.exp(-Math.pow((x + 4) / 30, 2) - Math.pow((z + 18) / 40, 2)) * -2.2;
      const ventMound = Math.exp(-Math.pow((x - 8) / 5.5, 2) - Math.pow((z + 3) / 5.5, 2)) * 1.8;
      const ridge = Math.exp(-Math.pow((z + 28) / 14, 2)) * 1.4;
      pos.setY(i, y + trench + trench2 + ventMound + ridge - 5.2);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <mesh geometry={geom} receiveShadow>
      <meshStandardMaterial color="#0a1820" roughness={0.96} metalness={0.04} />
    </mesh>
  );
}
