"use client";
import { useEffect, useState } from "react";
import { useAppStore } from "@/lib/store";
import { CAMERA_PRESETS } from "@/lib/config";
import { FieldGuidePanel } from "./FieldGuidePanel";
import { ThemeToggle } from "./ThemeToggle";

function Slider({ label, value, min, max, step, onChange, testId }: { label: string; value: number; min: number; max: number; step: number; onChange: (v:number)=>void; testId: string }) {
  return (
    <label className="block">
      <div className="flex justify-between text-[11px] text-[var(--muted)] mb-1"><span>{label}</span><span>{value.toFixed(2)}</span></div>
      <input data-testid={testId} type="range" min={min} max={max} step={step} value={value} onChange={(e)=>onChange(parseFloat(e.target.value))}
        className="w-full accent-[#74dce0]" />
    </label>
  );
}

export function HUD() {
  const started = useAppStore((s) => s.started);
  const seed = useAppStore((s) => s.seed);
  const depthOverlay = useAppStore((s) => s.depthOverlay);
  const objectives = useAppStore((s) => s.objectives);
  const preset = useAppStore((s) => s.preset);
  const setPreset = useAppStore((s) => s.setPreset);
  const cameraMode = useAppStore((s) => s.cameraMode);
  const setCameraMode = useAppStore((s) => s.setCameraMode);
  const fieldGuideOpen = useAppStore((s) => s.fieldGuideOpen);
  const setFieldGuideOpen = useAppStore((s) => s.setFieldGuideOpen);
  const organismDensity = useAppStore((s) => s.organismDensity);
  const setOrganismDensity = useAppStore((s) => s.setOrganismDensity);
  const bioluminescence = useAppStore((s) => s.bioluminescence);
  const setBioluminescence = useAppStore((s) => s.setBioluminescence);
  const visibility = useAppStore((s) => s.visibility);
  const setVisibility = useAppStore((s) => s.setVisibility);
  const lightRays = useAppStore((s) => s.lightRays);
  const setLightRays = useAppStore((s) => s.setLightRays);
  const lighting = useAppStore((s) => s.lighting);
  const setLighting = useAppStore((s) => s.setLighting);
  const toggleDepthOverlay = useAppStore((s) => s.toggleDepthOverlay);
  const triggerSonar = useAppStore((s) => s.triggerSonar);
  const regenerateSeed = useAppStore((s) => s.regenerateSeed);
  const reset = useAppStore((s) => s.reset);
  const [copied, setCopied] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(true);
  const [hint, setHint] = useState(true);

  useEffect(() => { setHint(true); }, [started]);
  if (!started) return null;
  const doneCount = Object.values(objectives).filter(Boolean).length;
  const allDone = doneCount === 3;

  const copySeed = async () => {
    try { await navigator.clipboard.writeText(seed); } catch { /* noop */ }
    setCopied(true); setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="overlay p-4 md:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="panel rounded-xl px-4 py-3 max-w-[min(56vw,420px)]">
          <p className="label">PELAGIC / Expedition Console</p>
          <div className="mt-1 flex items-center gap-2 text-sm text-[var(--muted)]">
            <span>Seed</span>
            <span className="text-[var(--text)] font-mono text-xs truncate">{seed}</span>
            <button data-testid="copy-seed" onClick={copySeed} className="text-[11px] text-[var(--cyan)] hover:underline shrink-0">{copied?"Copied":"Copy"}</button>
          </div>
          <div className="mt-2 text-[11px] text-[var(--muted)] flex gap-3">
            <span>Depth <span className="text-[var(--cyan)]">3,800 m</span></span>
            <span>Mode <span className="text-[var(--text)]">{cameraMode}</span></span>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <ThemeToggle />
          <div className="panel rounded-xl px-4 py-3 text-right">
          <p className="label">Objectives</p>
          <p className="mt-1 text-sm"><span className="text-[var(--cyan)]">{doneCount}</span><span className="text-[var(--muted)]"> / 3</span></p>
          <div className="mt-2 text-[11px] text-[var(--muted)] space-y-0.5 text-left">
            <div className={objectives.station?"text-[var(--cyan)]":""}>{objectives.station?"●":"○"} Inspect station</div>
            <div className={objectives.vent?"text-[var(--cyan)]":""}>{objectives.vent?"●":"○"} Scan vent field</div>
            <div className={objectives.specimen?"text-[var(--cyan)]":""}>{objectives.specimen?"●":"○"} Log a specimen</div>
          </div>
          {allDone && <p className="mt-2 text-[11px] text-[var(--amber)]">Expedition complete</p>}
        </div>
        </div>
      </div>

      {depthOverlay && (
        <div className="absolute left-4 md:left-5 top-[132px] panel rounded-xl px-3 py-3 w-40">
          <p className="label mb-2">Depth bands</p>
          <div className="space-y-1 text-xs text-[var(--muted)]">
            <div className="flex justify-between"><span>Station</span><span>3,760 m</span></div>
            <div className="flex justify-between text-[var(--cyan)]"><span>Vent field</span><span>3,820 m</span></div>
            <div className="flex justify-between"><span>Trench floor</span><span>4,200 m</span></div>
          </div>
        </div>
      )}

      <FieldGuidePanel />

      <div className={`panel absolute left-4 md:left-5 ${depthOverlay?"top-[268px]":"top-[132px]"} rounded-xl w-[calc(100%-2rem)] md:w-72 overflow-hidden`}>
        <button className="w-full px-4 py-3 flex items-center justify-between border-b border-[var(--line)]" onClick={() => setControlsOpen(!controlsOpen)}>
          <span className="label">Controls</span>
          <span className="text-xs text-[var(--muted)]">{controlsOpen?"Hide":"Show"}</span>
        </button>
        {controlsOpen && (
          <div className="p-4 space-y-4 max-h-[34vh] md:max-h-[46vh] overflow-auto">
            <div>
              <p className="text-[11px] text-[var(--muted)] mb-2">Camera presets</p>
              <div className="grid grid-cols-2 gap-1.5">
                {CAMERA_PRESETS.map((p) => (
                  <button key={p.id} data-testid={`preset-${p.id}`} onClick={() => setPreset(p.id)}
                    className={`px-2 py-1.5 rounded text-[11px] border ${preset===p.id?"border-[var(--line-strong)] text-[var(--cyan)] bg-[rgba(116,220,224,0.08)]":"border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)]"}`}>
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button data-testid="camera-mode" onClick={() => setCameraMode(cameraMode==="orbit"?"submersible":"orbit")}
                className="px-2.5 py-1.5 rounded border border-[var(--line)] text-[11px] text-[var(--muted)] hover:text-[var(--text)]">Mode: {cameraMode}</button>
              <button data-testid="camera-reset" onClick={() => { setCameraMode("orbit"); setPreset("overview"); }}
                className="px-2.5 py-1.5 rounded border border-[var(--line)] text-[11px] text-[var(--muted)] hover:text-[var(--text)]">Camera reset</button>
            </div>
            <Slider label="Organism density" value={organismDensity} min={0} max={1.5} step={0.05} onChange={setOrganismDensity} testId="ctrl-density" />
            <Slider label="Bioluminescence" value={bioluminescence} min={0.2} max={2} step={0.05} onChange={setBioluminescence} testId="ctrl-bio" />
            <Slider label="Water visibility" value={visibility} min={0.4} max={1.4} step={0.05} onChange={setVisibility} testId="ctrl-visibility" />
            <Slider label="Light rays" value={lightRays} min={0} max={1.5} step={0.05} onChange={setLightRays} testId="ctrl-rays" />
            <div className="flex gap-2 flex-wrap">
              <button data-testid="toggle-lighting" onClick={() => setLighting(lighting==="expedition"?"survey":"expedition")}
                className="px-2.5 py-1.5 rounded border border-[var(--line)] text-[11px] text-[var(--muted)] hover:text-[var(--text)]">Lighting: {lighting}</button>
              <button data-testid="toggle-depth" onClick={toggleDepthOverlay}
                className={`px-2.5 py-1.5 rounded border text-[11px] ${depthOverlay?"border-[var(--line-strong)] text-[var(--cyan)]":"border-[var(--line)] text-[var(--muted)]"}`}>Depth overlay</button>
              <button data-testid="toggle-guide" onClick={() => setFieldGuideOpen(!fieldGuideOpen)}
                className={`px-2.5 py-1.5 rounded border text-[11px] ${fieldGuideOpen?"border-[var(--line-strong)] text-[var(--cyan)]":"border-[var(--line)] text-[var(--muted)]"}`}>Field guide</button>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button data-testid="sonar" onClick={triggerSonar} className="px-2.5 py-1.5 rounded border border-[var(--line)] text-[11px] text-[var(--muted)] hover:text-[var(--cyan)]">Sonar pulse</button>
              <button data-testid="regen-seed" onClick={regenerateSeed} className="px-2.5 py-1.5 rounded border border-[var(--line)] text-[11px] text-[var(--muted)] hover:text-[var(--text)]">Regenerate seed</button>
              <button data-testid="reset" onClick={reset} className="px-2.5 py-1.5 rounded border border-[var(--line)] text-[11px] text-[var(--muted)] hover:text-[var(--text)]">Reset</button>
            </div>
          </div>
        )}
      </div>

      {hint && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 panel rounded-lg px-4 py-2 text-[11px] text-[var(--muted)] flex items-center gap-3">
          <span>Drag to orbit · Scroll to zoom · Click objects to inspect · WASD in submersible mode</span>
          <button className="text-[var(--cyan)] hover:underline" onClick={() => setHint(false)}>Dismiss</button>
        </div>
      )}

      {allDone && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 panel rounded-2xl px-6 py-5 text-center max-w-sm">
          <p className="label text-[var(--amber)] mb-2">Expedition complete</p>
          <h2 className="text-xl font-semibold mb-2">All objectives logged</h2>
          <p className="text-sm text-[var(--muted)] leading-6">You have surveyed the station, scanned the vent field, and recorded a specimen in the abyss.</p>
        </div>
      )}

      <div className="absolute bottom-4 md:bottom-5 left-1/2 -translate-x-1/2 panel rounded-full px-4 py-2 text-[11px] text-[var(--muted)] flex gap-3 items-center">
        <span>Drag orbit</span><span className="opacity-40">·</span><span>Scroll zoom</span><span className="opacity-40">·</span><span>Click to inspect</span>
      </div>
    </div>
  );
}
