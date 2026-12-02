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
