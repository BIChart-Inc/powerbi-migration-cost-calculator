import { describe, expect, it } from "vitest";

import { suggestDefaultSplit, workbooksInScope } from "./scope";

describe("workbooksInScope", () => {
  it("uses percentage of total workbooks", () => {
    expect(workbooksInScope(150, "percentage", 100)).toBe(150);
    expect(workbooksInScope(150, "percentage", 50)).toBe(75);
  });

  it("uses an absolute count", () => {
    expect(workbooksInScope(150, "absolute", 80)).toBe(80);
  });
});

describe("suggestDefaultSplit", () => {
  it("matches the Lite 150 example from the design", () => {
    expect(suggestDefaultSplit(150)).toEqual({ xs: 23, s: 53, m: 45, l: 22, xl: 7 });
  });

  it("always sums to the requested total", () => {
    for (const total of [0, 1, 7, 149, 500, 2000]) {
      const split = suggestDefaultSplit(total);
      expect(Object.values(split).reduce((sum, count) => sum + count, 0)).toBe(total);
    }
  });
});
