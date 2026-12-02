"use client";

import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { CAMERA_PRESETS, FOCUS_TARGETS } from "@/lib/config";
import { useAppStore } from "@/lib/store";
import { seededRandom } from "@/lib/seeded";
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
import { TrenchWall } from "./TrenchWall";
import { Bubbles } from "./Bubbles";
import { Anemones } from "./Anemones";
import { ShrimpSwarm } from "./ShrimpSwarm";
import { CoralGarden } from "./CoralGarden";

function CameraRig() {
  const controls = useRef<any>(null);
  const preset = useAppStore((s) => s.preset);
  const mode = useAppStore((s) => s.cameraMode);
  const selectedId = useAppStore((s) => s.selectedId);
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 0));
  const desiredPos = useRef(new THREE.Vector3(0, 7, 22));
  const desiredTarget = useRef(new THREE.Vector3(0, 0, 0));
  const transitioning = useRef(true);
  const lastPreset = useRef<string>("");
  const keys = useRef<Record<string, boolean>>({});
  const yaw = useRef(0);
  const pitch = useRef(-0.15);

  useEffect(() => {
    if (preset === lastPreset.current) return;
    lastPreset.current = preset;
    const p = CAMERA_PRESETS.find((x) => x.id === preset) ?? CAMERA_PRESETS[0];
    desiredPos.current.set(...p.position);
    desiredTarget.current.set(...p.target);
    transitioning.current = true;
  }, [preset]);

  useEffect(() => {
    if (!selectedId || mode !== "orbit") return;
    const f = FOCUS_TARGETS[selectedId];
    if (!f) return;
    desiredPos.current.set(...f.position);
    desiredTarget.current.set(...f.target);
    transitioning.current = true;
  }, [selectedId, mode]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = true; };
    const up = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, []);

  useEffect(() => {
    if (mode === "submersible") {
      const dir = new THREE.Vector3();
      camera.getWorldDirection(dir);
      yaw.current = Math.atan2(dir.x, dir.z);
      pitch.current = Math.asin(THREE.MathUtils.clamp(dir.y, -0.99, 0.99));
      transitioning.current = false;
    } else {
      transitioning.current = true;
      desiredPos.current.copy(camera.position);
      desiredTarget.current.copy(target.current);
    }
  }, [mode, camera]);

  useFrame((_, delta) => {
    if (mode === "submersible") {
      const speed = 4 * delta;
      const k = keys.current;
      if (k["arrowleft"]) yaw.current += delta * 1.2;
      if (k["arrowright"]) yaw.current -= delta * 1.2;
      if (k["arrowup"]) pitch.current += delta * 0.8;
      if (k["arrowdown"]) pitch.current -= delta * 0.8;
      pitch.current = THREE.MathUtils.clamp(pitch.current, -1.0, 1.0);
      const forward = new THREE.Vector3(Math.sin(yaw.current) * Math.cos(pitch.current), Math.sin(pitch.current), Math.cos(yaw.current) * Math.cos(pitch.current)).normalize();
      const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();
      if (k["w"]) camera.position.addScaledVector(forward, speed);
      if (k["s"]) camera.position.addScaledVector(forward, -speed);
      if (k["a"]) camera.position.addScaledVector(right, -speed);
      if (k["d"]) camera.position.addScaledVector(right, speed);
      if (k["q"] || k[" "]) camera.position.y += speed * 0.7;
      if (k["e"] || k["shift"]) camera.position.y -= speed * 0.7;
      camera.position.x = THREE.MathUtils.clamp(camera.position.x, -45, 45);
      camera.position.y = THREE.MathUtils.clamp(camera.position.y, -6, 12);
      camera.position.z = THREE.MathUtils.clamp(camera.position.z, -50, 30);
      const look = camera.position.clone().add(forward);
      camera.lookAt(look);
      target.current.copy(look);
      return;
    }

    if (!transitioning.current) return;
    const d = Math.min(delta * 2.2, 1);
    camera.position.lerp(desiredPos.current, d);
    target.current.lerp(desiredTarget.current, d);
    if (controls.current) {
      controls.current.target.copy(target.current);
      controls.current.update();
    }
    if (camera.position.distanceTo(desiredPos.current) < 0.05 && target.current.distanceTo(desiredTarget.current) < 0.05) {
      transitioning.current = false;
    }
  });

  return mode === "orbit" ? <OrbitControls ref={controls} enableDamping dampingFactor={0.08} maxPolarAngle={Math.PI * 0.495} minDistance={3} maxDistance={60} makeDefault onStart={() => { transitioning.current = false; }} /> : null;
}

function SonarRing() {
  const sonarAt = useAppStore((s) => s.sonarPulseAt);
  const ref = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.PointLight>(null);
  useFrame(() => {
    if (!ref.current) return;
    if (!sonarAt) { ref.current.visible = false; if (light.current) light.current.intensity = 0; return; }
    const t = (performance.now() / 1000) - sonarAt;
    if (t > 3.5) { ref.current.visible = false; if (light.current) light.current.intensity = 0; return; }
    ref.current.visible = true;
    const s = 0.5 + t * 8;
    ref.current.scale.set(s, s, s);
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    mat.opacity = Math.max(0, 0.35 * (1 - t / 3.5));
    if (light.current) light.current.intensity = Math.max(0, 18 * (1 - t / 2.5));
  });
  return (
    <group>
      <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} visible={false}>
        <ringGeometry args={[0.95, 1, 64]} />
        <meshBasicMaterial color="#74dce0" transparent opacity={0.35} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <pointLight ref={light} position={[0, -1, 0]} intensity={0} distance={30} color="#74dce0" />
    </group>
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
    if (["jellyfish","siphonophore","leviathan","tube-worms","shrimp","coral-garden"].includes(id)) markObjective("specimen");
  };

  const rand = seededRandom(seed + "-light");
  const tint = rand() > 0.5 ? "#9fdfff" : "#88e0ff";
  const warmTint = rand() > 0.5 ? "#ffbf6e" : "#ffc87a";
  const warm = lighting === "expedition" ? 1 : 0.4;
  const cool = lighting === "survey" ? 1.4 : 0.8;

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 7, 22]} fov={45} near={0.1} far={260} />
      <CameraRig />
      <ambientLight intensity={0.18 + bioluminescence * 0.04} color="#7ec8e3" />
      <hemisphereLight args={["#4aa8c4", "#02070c", 0.4 * cool]} />
      <directionalLight position={[-14, 20, 12]} intensity={1.0 * cool} color={tint} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <pointLight position={[0, 10, 0]} intensity={0.35} distance={70} color="#6ac6ff" />

      <Seabed />
      <RockFormations seed={seed} />
      <TrenchWall onSelect={onSelect} />
      <Flora seed={seed} />
      <Station onSelect={onSelect} />
      <Submersible onSelect={onSelect} />
      <Drone onSelect={onSelect} />
      <Vent seed={seed} onSelect={onSelect} />
      <JellyfishField seed={seed} density={organismDensity} bio={bioluminescence} onSelect={onSelect} />
      <Siphonophore seed={seed} bio={bioluminescence} onSelect={onSelect} />
      <FishSchool seed={seed} density={organismDensity} />
      <Leviathan onSelect={onSelect} />
      <Anemones seed={seed} bio={bioluminescence} />
      <CoralGarden seed={seed} bio={bioluminescence} onSelect={onSelect} />
      <ShrimpSwarm seed={seed} density={organismDensity} onSelect={onSelect} />
      <Bubbles seed={seed} />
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
