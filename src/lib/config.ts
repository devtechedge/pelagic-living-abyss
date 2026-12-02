export const WORLD = {
  seedDefault: "pelagic-abyss-01",
  fogColor: "#021018",
  fogNear: 8,
  fogFar: 95,
  background: "#020810",
  ambientIntensity: 0.22,
  hemiSky: "#3ea8c4",
  hemiGround: "#02070c",
  hemiIntensity: 0.35,
  keyLight: "#88d7ff",
  keyIntensity: 1.1,
  warmLight: "#ffb45e",
  warmIntensity: 3.2,
};

export const CAMERA_PRESETS = [
  { id: "overview", label: "Expedition overview", position: [0, 8, 24] as [number, number, number], target: [0, 0, 0] as [number, number, number] },
  { id: "station", label: "Station exterior", position: [-10, 3, 10] as [number, number, number], target: [-6, -1.5, 0] as [number, number, number] },
  { id: "vent", label: "Hydrothermal vent", position: [8, 2.5, 10] as [number, number, number], target: [7, -2.5, -2] as [number, number, number] },
  { id: "encounter", label: "Biological encounter", position: [2, 1.5, 7] as [number, number, number], target: [2, 0.5, -4] as [number, number, number] },
];

export type CameraPresetId = typeof CAMERA_PRESETS[number]["id"];

export const FOCUS_TARGETS: Record<string, { position: [number, number, number]; target: [number, number, number] }> = {
  station: { position: [-10, 0.5, 8], target: [-7, -1.2, 0] },
  submersible: { position: [2.5, 0.8, 10], target: [0.5, -0.7, 6] },
  drone: { position: [-1.5, 0.5, 5], target: [-3.5, -1.2, 2.5] },
  vent: { position: [11, 0.2, 3], target: [8, -1.8, -3] },
  "trench-wall": { position: [-20, 1, 8], target: [-18, -2, -8] },
  jellyfish: { position: [2, 2.5, 8], target: [0, 1.5, 0] },
  siphonophore: { position: [6, 3, 0], target: [4, 1.2, -5] },
  "tube-worms": { position: [10, -1.0, 1], target: [8, -2.8, -3] },
  shrimp: { position: [10, -0.5, 2], target: [8, -2.5, -2] },
  "coral-garden": { position: [4, 0.5, 8], target: [0, -3.5, -2] },
  leviathan: { position: [-18, 4, -35], target: [-30, 2, -55] },
};
