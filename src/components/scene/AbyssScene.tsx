"use client";

import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { CAMERA_PRESETS } from "@/lib/config";
import { useAppStore } from "@/lib/store";
import { seededRandom, range } from "@/lib/seeded";

function Seabed() {
  const geom = useMemo(() => {
    const g = new THREE.PlaneGeometry(140, 140, 128, 128);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const r = Math.sqrt(x * x + z * z);
      let y = Math.sin(x * 0.08) * 0.8 + Math.cos(z * 0.06) * 0.7;
      y += Math.sin(x * 0.23 + z * 0.17) * 0.25;
      y += Math.cos(r * 0.12) * 0.4;
      const trench = Math.exp(-Math.pow((x + 10) / 18, 2)) * -3.2;
      const ventMound = Math.exp(-Math.pow((x - 7) / 6, 2) - Math.pow((z + 2) / 6, 2)) * 1.4;
      pos.setY(i, y + trench + ventMound - 4.5);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <mesh geometry={geom} receiveShadow>
      <meshStandardMaterial color="#0b1a22" roughness={0.95} metalness={0.05} />
    </mesh>
  );
}

function RockField({ seed }: { seed: string }) {
  const rocks = useMemo(() => {
    const rand = seededRandom(seed + "-rocks");
    return Array.from({ length: 90 }, (_, i) => {
      const x = range(rand, -45, 45);
      const z = range(rand, -45, 35);
      const s = range(rand, 0.2, 1.8);
      const yBase = -4.2 + Math.sin(x * 0.08) * 0.8 + Math.cos(z * 0.06) * 0.7 + Math.cos(Math.sqrt(x * x + z * z) * 0.12) * 0.4;
      return {
        id: i,
        pos: [x, yBase + s * 0.25, z] as [number, number, number],
        scale: [s * range(rand, 0.7, 1.4), s * range(rand, 0.5, 1.2), s * range(rand, 0.7, 1.3)] as [number, number, number],
        rot: [rand() * 0.4, rand() * Math.PI * 2, rand() * 0.4] as [number, number, number],
      };
    }).filter((r) => Math.abs(r.pos[0] + 6) > 3 || Math.abs(r.pos[2]) > 3);
  }, [seed]);

  return (
    <group>
      {rocks.map((r) => (
        <mesh key={r.id} position={r.pos} rotation={r.rot} scale={r.scale} castShadow receiveShadow>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#162730" roughness={0.92} metalness={0.08} flatShading />
        </mesh>
      ))}
    </group>
  );
}

function Station() {
  return (
    <group position={[-6, -2.2, 0]}>
      <mesh castShadow receiveShadow position={[0, 0.5, 0]}>
        <cylinderGeometry args={[1.8, 2.1, 1.2, 8]} />
        <meshStandardMaterial color="#253845" roughness={0.55} metalness={0.45} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 1.5, 0]}>
        <boxGeometry args={[3.6, 0.8, 2.6]} />
        <meshStandardMaterial color="#2c4250" roughness={0.5} metalness={0.5} />
      </mesh>
      <mesh position={[2.4, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.55, 0.55, 2.4, 12]} />
        <meshStandardMaterial color="#314b59" roughness={0.45} metalness={0.55} />
      </mesh>
      <mesh position={[0, 1.5, 1.31]}>
        <boxGeometry args={[0.9, 0.45, 0.05]} />
        <meshStandardMaterial color="#9fdfff" emissive="#6ccfff" emissiveIntensity={1.8} toneMapped={false} />
      </mesh>
      <pointLight position={[1.5, 2.2, 1.5]} intensity={8} distance={12} color="#ffbe6a" />
      <pointLight position={[-1.5, 2.2, 1.5]} intensity={6} distance={10} color="#ffbe6a" />
    </group>
  );
}

function Submersible() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.y = -0.8 + Math.sin(t * 0.4) * 0.15;
    ref.current.rotation.z = Math.sin(t * 0.25) * 0.03;
    ref.current.rotation.x = Math.sin(t * 0.18) * 0.02;
  });
  return (
    <group ref={ref} position={[0, -0.8, 6]} rotation={[0, Math.PI * 0.1, 0]}>
      <mesh castShadow receiveShadow>
        <capsuleGeometry args={[0.55, 1.8, 6, 12]} />
        <meshStandardMaterial color="#d7b15a" roughness={0.35} metalness={0.7} />
      </mesh>
      <mesh position={[0, 0.15, 0.95]}>
        <sphereGeometry args={[0.42, 24, 24, 0, Math.PI]} />
        <meshStandardMaterial color="#b9eaff" emissive="#7fd8ff" emissiveIntensity={0.4} roughness={0.05} metalness={0.1} transparent opacity={0.55} />
      </mesh>
      <mesh position={[0, -0.1, -1.15]} castShadow>
        <cylinderGeometry args={[0.18, 0.22, 0.5, 10]} />
        <meshStandardMaterial color="#2a3b47" roughness={0.5} metalness={0.6} />
      </mesh>
      <spotLight position={[0, -0.2, 1.3]} angle={0.45} penumbra={0.6} intensity={30} distance={18} color="#bfefff" castShadow />
    </group>
  );
}

function Vent() {
  const plumeRef = useRef<THREE.Points>(null);
  const count = 250;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const rand = seededRandom("vent-plume");
    for (let i = 0; i < count; i++) {
      arr[i * 3] = range(rand, -0.3, 0.3);
      arr[i * 3 + 1] = range(rand, 0, 5);
      arr[i * 3 + 2] = range(rand, -0.3, 0.3);
    }
    return arr;
  }, []);
  useFrame((_, delta) => {
    if (!plumeRef.current) return;
    const pos = plumeRef.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      let y = pos.getY(i) + delta * (0.8 + (i % 7) * 0.08);
      let x = pos.getX(i) + Math.sin(y * 1.5 + i) * delta * 0.08;
      let z = pos.getZ(i) + Math.cos(y * 1.2 + i * 0.5) * delta * 0.08;
      if (y > 5.5) { y = 0; x = (Math.random() - 0.5) * 0.5; z = (Math.random() - 0.5) * 0.5; }
      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
  });
  return (
    <group position={[7, -3.5, -2]}>
      <mesh castShadow receiveShadow position={[0, 0.6, 0]}>
        <coneGeometry args={[1.2, 2.2, 8]} />
        <meshStandardMaterial color="#1d2b2f" roughness={0.95} metalness={0.1} flatShading />
      </mesh>
      <mesh position={[0, 1.7, 0]}>
        <cylinderGeometry args={[0.18, 0.35, 0.6, 8]} />
        <meshStandardMaterial color="#2a3438" roughness={0.8} />
      </mesh>
      <pointLight position={[0, 1.6, 0]} intensity={12} distance={8} color="#58d6ff" />
      <points ref={plumeRef} position={[0, 1.8, 0]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#6fdcff" size={0.07} transparent opacity={0.45} sizeAttenuation depthWrite={false} />
      </points>
    </group>
  );
}

function Jellyfish({ seed, count = 16 }: { seed: string; count?: number }) {
  const refs = useRef<THREE.Group[]>([]);
  const data = useMemo(() => {
    const rand = seededRandom(seed + "-jelly");
    return Array.from({ length: count }, () => ({
      base: [range(rand, -18, 18), range(rand, -2.5, 4.5), range(rand, -18, 10)] as [number, number, number],
      phase: rand() * Math.PI * 2,
      speed: range(rand, 0.2, 0.6),
      scale: range(rand, 0.18, 0.45),
    }));
  }, [seed, count]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    data.forEach((d, i) => {
      const g = refs.current[i];
      if (!g) return;
      g.position.set(d.base[0] + Math.sin(t * 0.15 + d.phase) * 0.6, d.base[1] + Math.sin(t * d.speed + d.phase) * 0.5, d.base[2] + Math.cos(t * 0.12 + d.phase) * 0.6);
      const pulse = 1 + Math.sin(t * 1.6 + d.phase) * 0.08;
      g.scale.setScalar(d.scale * pulse);
    });
  });

  return (
    <group>
      {data.map((d, i) => (
        <group key={i} ref={(el) => { if (el) refs.current[i] = el; }} position={d.base}>
          <mesh>
            <sphereGeometry args={[1, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
            <meshStandardMaterial color="#73d7e8" emissive="#3ad0d8" emissiveIntensity={1.5} transparent opacity={0.42} roughness={0.2} />
          </mesh>
          <pointLight intensity={0.8} distance={3} color="#62e0d8" />
        </group>
      ))}
    </group>
  );
}

function CameraRig() {
  const controls = useRef<any>(null);
  const preset = useAppStore((s) => s.preset);
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 0));
  const desiredPos = useRef(new THREE.Vector3(0, 7, 22));
  const desiredTarget = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    const p = CAMERA_PRESETS.find((x) => x.id === preset) ?? CAMERA_PRESETS[0];
    desiredPos.current.set(...p.position);
    desiredTarget.current.set(...p.target);
  }, [preset]);

  useFrame((_, delta) => {
    const d = Math.min(delta * 2.2, 1);
    camera.position.lerp(desiredPos.current, d);
    target.current.lerp(desiredTarget.current, d);
    if (controls.current) {
      controls.current.target.copy(target.current);
      controls.current.update();
    }
  });

  return <OrbitControls ref={controls} enableDamping dampingFactor={0.08} maxPolarAngle={Math.PI * 0.49} minDistance={4} maxDistance={55} makeDefault />;
}

export function AbyssScene() {
  const seed = useAppStore((s) => s.seed);
  const bioluminescence = useAppStore((s) => s.bioluminescence);
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 7, 22]} fov={45} near={0.1} far={220} />
      <CameraRig />
      <ambientLight intensity={0.2 + bioluminescence * 0.05} color="#7ec8e3" />
      <hemisphereLight args={["#4aa8c4", "#02070c", 0.45]} />
      <directionalLight position={[-12, 18, 10]} intensity={1.2} color="#9fdfff" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <pointLight position={[0, 8, 0]} intensity={0.5} distance={60} color="#6ac6ff" />

      <Seabed />
      <RockField seed={seed} />
      <Station />
      <Submersible />
      <Vent />
      <Jellyfish seed={seed} count={18} />

      <mesh position={[0, 18, -30]} rotation={[0, 0, 0]}>
        <planeGeometry args={[180, 60]} />
        <meshBasicMaterial color="#041523" transparent opacity={0.35} />
      </mesh>
    </>
  );
}
