import { describe, it, expect } from "vitest";
import { CAMERA_PRESETS, FOCUS_TARGETS } from "./config";

describe("config", () => {
  it("has four camera presets", () => {
    expect(CAMERA_PRESETS).toHaveLength(4);
  });
  it("focus targets have position and target", () => {
    for (const v of Object.values(FOCUS_TARGETS)) {
      expect(v.position).toHaveLength(3);
      expect(v.target).toHaveLength(3);
    }
  });
});
