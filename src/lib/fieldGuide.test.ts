import { describe, it, expect } from "vitest";
import { FIELD_GUIDE, GUIDE_BY_ID } from "./fieldGuide";

describe("field guide", () => {
  it("has unique ids", () => {
    const ids = FIELD_GUIDE.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("maps by id", () => {
    for (const e of FIELD_GUIDE) expect(GUIDE_BY_ID[e.id].name).toBe(e.name);
  });
  it("marks fictional entries", () => {
    expect(GUIDE_BY_ID["leviathan"].fictional).toBe(true);
    expect(GUIDE_BY_ID["siphonophore"].fictional).toBe(true);
  });
});
