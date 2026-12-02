import { describe, it, expect } from "vitest";
import { hashString, mulberry32, seededRandom, range } from "./seeded";

describe("seeded utils", () => {
  it("hashString is deterministic", () => {
    expect(hashString("abc")).toBe(hashString("abc"));
    expect(hashString("abc")).not.toBe(hashString("abcd"));
  });
  it("mulberry32 produces stable sequence", () => {
    const a = mulberry32(123);
    const b = mulberry32(123);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });
  it("seededRandom returns values in [0,1)", () => {
    const r = seededRandom("pelagic");
    for (let i = 0; i < 20; i++) { const v = r(); expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThan(1); }
  });
  it("range maps into bounds", () => {
    const r = seededRandom("range");
    for (let i = 0; i < 20; i++) { const v = range(r, -2, 5); expect(v).toBeGreaterThanOrEqual(-2); expect(v).toBeLessThanOrEqual(5); }
  });
});
