"use client";

import { useAppStore } from "@/lib/store";
import { ThemeToggle } from "./ThemeToggle";

export function LoadingScreen() {
  const loading = useAppStore((s) => s.loading);
  const started = useAppStore((s) => s.started);
  const setStarted = useAppStore((s) => s.setStarted);

  return (
    <div className="overlay flex items-center justify-center bg-[rgba(1,5,11,0.55)] backdrop-blur-sm">
      <div className="absolute top-4 right-4 md:top-5 md:right-5"><ThemeToggle /></div>
      <div className="panel max-w-xl rounded-2xl px-8 py-10 text-center mx-4">
        <p className="label mb-4">Pelagic Expedition / 3,800 m below surface</p>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4" style={{ fontFamily: "var(--font-body)" }}>
          PELAGIC
        </h1>
        <p className="text-[var(--muted)] text-sm md:text-base leading-7 mb-8">
          Descend into a living abyssal trench. Pilot a research submersible through hydrothermal vents,
          bioluminescent life, and the quiet pressure of the deep.
        </p>
        <div className="flex flex-col items-center gap-4">
          <div className="h-1.5 w-48 overflow-hidden rounded-full bg-white/10">
            <div className={`h-full rounded-full bg-[var(--cyan)] transition-all duration-700 ${loading ? "w-2/3 animate-pulse" : "w-full"}`} />
          </div>
          <p className="label">{loading ? "Calibrating sensors" : "Systems ready"}</p>
          {!loading && !started && (
            <button
              data-testid="begin-descent"
              onClick={() => setStarted(true)}
              className="mt-2 rounded-full border border-[var(--line-strong)] bg-[rgba(116,220,224,0.08)] px-6 py-3 text-sm tracking-wide text-[var(--text)] hover:bg-[rgba(116,220,224,0.16)] transition-colors"
            >
              Begin descent
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
