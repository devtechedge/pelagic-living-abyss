import { create } from "zustand";
import { WORLD, type CameraPresetId } from "./config";

export type CameraMode = "orbit" | "submersible";
export type QualityPreset = "cinematic" | "balanced";

export interface AppState {
  started: boolean;
  loading: boolean;
  seed: string;
  cameraMode: CameraMode;
  preset: CameraPresetId;
  fieldGuideOpen: boolean;
  selectedId: string | null;
  organismDensity: number;
  bioluminescence: number;
  visibility: number;
  lightRays: number;
  lighting: "expedition" | "survey";
  depthOverlay: boolean;
  sonarPulseAt: number;
  objectives: { vent: boolean; specimen: boolean; station: boolean };
  setStarted: (v: boolean) => void;
  setLoading: (v: boolean) => void;
  setSeed: (s: string) => void;
  setCameraMode: (m: CameraMode) => void;
  setPreset: (p: CameraPresetId) => void;
  setFieldGuideOpen: (v: boolean) => void;
  setSelectedId: (id: string | null) => void;
  setOrganismDensity: (v: number) => void;
  setBioluminescence: (v: number) => void;
  setVisibility: (v: number) => void;
  setLightRays: (v: number) => void;
  setLighting: (v: "expedition" | "survey") => void;
  toggleDepthOverlay: () => void;
  triggerSonar: () => void;
  markObjective: (k: keyof AppState["objectives"]) => void;
  regenerateSeed: () => void;
  reset: () => void;
}

function randomSeed() {
  return `pelagic-${Math.random().toString(36).slice(2, 8)}`;
}

export const useAppStore = create<AppState>((set) => ({
  started: false,
  loading: true,
  seed: WORLD.seedDefault,
  cameraMode: "orbit",
  preset: "overview",
  fieldGuideOpen: true,
  selectedId: null,
  organismDensity: 1,
  bioluminescence: 1,
  visibility: 1,
  lightRays: 0.8,
  lighting: "expedition",
  depthOverlay: false,
  sonarPulseAt: 0,
  objectives: { vent: false, specimen: false, station: false },
  setStarted: (v) => set({ started: v }),
  setLoading: (v) => set({ loading: v }),
  setSeed: (seed) => set({ seed }),
  setCameraMode: (cameraMode) => set({ cameraMode }),
  setPreset: (preset) => set({ preset }),
  setFieldGuideOpen: (fieldGuideOpen) => set({ fieldGuideOpen }),
  setSelectedId: (selectedId) => set({ selectedId }),
  setOrganismDensity: (organismDensity) => set({ organismDensity }),
  setBioluminescence: (bioluminescence) => set({ bioluminescence }),
  setVisibility: (visibility) => set({ visibility }),
  setLightRays: (lightRays) => set({ lightRays }),
  setLighting: (lighting) => set({ lighting }),
  toggleDepthOverlay: () => set((s) => ({ depthOverlay: !s.depthOverlay })),
  triggerSonar: () => set({ sonarPulseAt: performance.now() / 1000 }),
  markObjective: (k) => set((s) => ({ objectives: { ...s.objectives, [k]: true } })),
  regenerateSeed: () => set({ seed: randomSeed(), selectedId: null }),
  reset: () => set({
    cameraMode: "orbit",
    preset: "overview",
    fieldGuideOpen: true,
    selectedId: null,
    organismDensity: 1,
    bioluminescence: 1,
    visibility: 1,
    lightRays: 0.8,
    lighting: "expedition",
    depthOverlay: false,
    objectives: { vent: false, specimen: false, station: false },
  }),
}));
