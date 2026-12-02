"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import { AbyssScene } from "./AbyssScene";
import { useAppStore } from "@/lib/store";

export function AbyssCanvas() {
  const setLoading = useAppStore((s) => s.setLoading);
  const visibility = useAppStore((s) => s.visibility);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, [setLoading]);

  const fogFar = 55 + visibility * 45;

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 7, 22], fov: 45, near: 0.1, far: 220 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor("#020810");
      }}
    >
      <color attach="background" args={["#020810"]} />
      <fog attach="fog" args={["#021018", 8, fogFar]} />
      <Suspense fallback={null}>
        <AbyssScene />
      </Suspense>
    </Canvas>
  );
}
