"use client";

import { useAppStore } from "@/lib/store";

export function HUD() {
  const started = useAppStore((s) => s.started);
  const seed = useAppStore((s) => s.seed);
  const depthOverlay = useAppStore((s) => s.depthOverlay);
  const objectives = useAppStore((s) => s.objectives);
  const doneCount = Object.values(objectives).filter(Boolean).length;

  if (!started) return null;

  return (
    <div className="overlay p-4 md:p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="panel rounded-xl px-4 py-3">
          <p className="label">PELAGIC / Expedition Console</p>
          <p className="mt-1 text-sm text-[var(--muted)]">Seed <span className="text-[var(--text)] font-mono text-xs">{seed}</span></p>
        </div>
        <div className="panel rounded-xl px-4 py-3 text-right">
          <p className="label">Objectives</p>
          <p className="mt-1 text-sm"><span className="text-[var(--cyan)]">{doneCount}</span><span className="text-[var(--muted)]"> / 3 discovered</span></p>
        </div>
      </div>
      {depthOverlay && (
        <div className="absolute left-4 md:left-5 top-24 panel rounded-xl px-3 py-3 w-36">
          <p className="label mb-2">Depth bands</p>
          <div className="space-y-1 text-xs text-[var(--muted)]">
            <div className="flex justify-between"><span>Station</span><span>3,600 m</span></div>
            <div className="flex justify-between"><span>Vent field</span><span>3,800 m</span></div>
            <div className="flex justify-between text-[var(--cyan)]"><span>Trench floor</span><span>4,200 m</span></div>
          </div>
        </div>
      )}
    </div>
  );
}
