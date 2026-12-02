"use client";

import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { CAMERA_PRESETS } from "@/lib/config";
import { useAppStore } from "@/lib/store";
import { Seabed } from "./Seabed";
import { RockFormations } from "./RockFormations";
import { Station } from "./Station";
import { Submersible } from "./Submersible";
import { Vent } from "./Vent";
import { Drone } from "./Drone";
import { MarineSnow } from "./MarineSnow";
import { JellyfishField } from "./JellyfishField";
import { FishSchool } from "./FishSchool";
import { Siphonophore } from "./Siphonophore";
import { Leviathan } from "./Leviathan";
import { Flora } from "./Flora";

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
    const d = Math.min(delta * 2.0, 1);
    camera.position.lerp(desiredPos.current, d);
    target.current.lerp(desiredTarget.current, d);
    if (controls.current) {
      controls.current.target.copy(target.current);
      controls.current.update();
    }
  });

  return <OrbitControls ref={controls} enableDamping dampingFactor={0.08} maxPolarAngle={Math.PI * 0.495} minDistance={3} maxDistance={60} makeDefault />;
}

function SonarRing() {
  const sonarAt = useAppStore((s) => s.sonarPulseAt);
  const ref = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (!ref.current) return;
    if (!sonarAt) { ref.current.visible = false; return; }
    const t = (performance.now() / 1000) - sonarAt;
    if (t > 3.5) { ref.current.visible = false; return; }
    ref.current.visible = true;
    const s = 0.5 + t * 8;
    ref.current.scale.set(s, s, s);
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    mat.opacity = Math.max(0, 0.35 * (1 - t / 3.5));
  });
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} visible={false}>
      <ringGeometry args={[0.95, 1, 64]} />
      <meshBasicMaterial color="#74dce0" transparent opacity={0.35} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  );
}

export function AbyssScene() {
  const seed = useAppStore((s) => s.seed);
  const bioluminescence = useAppStore((s) => s.bioluminescence);
  const organismDensity = useAppStore((s) => s.organismDensity);
  const visibility = useAppStore((s) => s.visibility);
  const lightRays = useAppStore((s) => s.lightRays);
  const lighting = useAppStore((s) => s.lighting);
  const setSelectedId = useAppStore((s) => s.setSelectedId);
  const markObjective = useAppStore((s) => s.markObjective);

  const onSelect = (id: string) => {
    setSelectedId(id);
    if (id === "vent") markObjective("vent");
    if (id === "station") markObjective("station");
    if (id === "jellyfish" || id === "siphonophore" || id === "leviathan") markObjective("specimen");
  };

  const warm = lighting === "expedition" ? 1 : 0.4;
  const cool = lighting === "survey" ? 1.4 : 0.8;

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 7, 22]} fov={45} near={0.1} far={260} />
      <CameraRig />
      <ambientLight intensity={0.18 + bioluminescence * 0.04} color="#7ec8e3" />
      <hemisphereLight args={["#4aa8c4", "#02070c", 0.4 * cool]} />
      <directionalLight position={[-14, 20, 12]} intensity={1.0 * cool} color="#9fdfff" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <pointLight position={[0, 10, 0]} intensity={0.35} distance={70} color="#6ac6ff" />

      <Seabed />
      <RockFormations seed={seed} />
      <Flora seed={seed} />
      <Station onSelect={onSelect} />
      <Submersible onSelect={onSelect} />
      <Drone onSelect={onSelect} />
      <Vent onSelect={onSelect} />
      <JellyfishField seed={seed} density={organismDensity} bio={bioluminescence} onSelect={onSelect} />
      <Siphonophore seed={seed} bio={bioluminescence} onSelect={onSelect} />
      <FishSchool seed={seed} density={organismDensity} />
      <Leviathan onSelect={onSelect} />
      <MarineSnow seed={seed} density={organismDensity} visibility={visibility} />
      <SonarRing />

      {/* distant backdrop */}
      <mesh position={[0, 16, -50]}>
        <planeGeometry args={[220, 80]} />
        <meshBasicMaterial color="#041523" transparent opacity={0.3} />
      </mesh>

      {/* simple light rays */}
      {lightRays > 0.01 && Array.from({ length: 5 }, (_, i) => (
        <mesh key={i} position={[-12 + i * 7, 8, -10 - i * 2]} rotation={[0.2, 0, (i - 2) * 0.08]}>
          <planeGeometry args={[1.8 + i * 0.3, 26]} />
          <meshBasicMaterial color="#7fd0e8" transparent opacity={0.018 * lightRays} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </>
  );
}
