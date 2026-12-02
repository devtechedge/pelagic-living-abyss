import { describe, it, expect, beforeEach } from "vitest";
import { useAppStore } from "./store";

describe("app store", () => {
  beforeEach(() => {
    useAppStore.getState().reset();
    useAppStore.setState({ started: false, loading: true, seed: "pelagic-abyss-01", selectedId: null, sonarPulseAt: 0, objectives: { vent: false, specimen: false, station: false } });
  });
  it("has expected defaults", () => {
    const s = useAppStore.getState();
    expect(s.cameraMode).toBe("orbit");
    expect(s.fieldGuideOpen).toBe(true);
    expect(s.organismDensity).toBe(1);
  });
  it("marks objectives", () => {
    useAppStore.getState().markObjective("vent");
    expect(useAppStore.getState().objectives.vent).toBe(true);
  });
  it("regenerates seed", () => {
    const before = useAppStore.getState().seed;
    useAppStore.getState().regenerateSeed();
    expect(useAppStore.getState().seed).not.toBe(before);
  });
});
