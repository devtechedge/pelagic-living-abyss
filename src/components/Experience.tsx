"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useAppStore } from "@/lib/store";
import { HUD } from "@/components/ui/HUD";
import { LoadingScreen } from "@/components/ui/LoadingScreen";

const AbyssCanvas = dynamic(() => import("@/components/scene/AbyssCanvas").then((m) => m.AbyssCanvas), {
  ssr: false,
  loading: () => null,
});

function hasWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function Experience() {
  const [supported, setSupported] = useState<boolean | null>(null);
  const loading = useAppStore((s) => s.loading);
  const started = useAppStore((s) => s.started);

  useEffect(() => {
    setSupported(hasWebGL());
  }, []);

  if (supported === false) {
    return (
      <div className="app-shell flex items-center justify-center p-8">
        <div className="panel max-w-lg rounded-xl p-8 text-center">
          <p className="label mb-3">WebGL unavailable</p>
          <h1 className="mb-3 text-2xl font-semibold">PELAGIC needs a WebGL-capable browser</h1>
          <p className="text-sm leading-6 text-[var(--muted)]">
            This interactive 3D expedition could not start because WebGL is unavailable on this device or browser.
            Try a modern browser with hardware acceleration enabled.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="canvas-wrap">
        {supported ? <AbyssCanvas /> : null}
      </div>
      <HUD />
      {(!started || loading) && <LoadingScreen />}
    </div>
  );
}
