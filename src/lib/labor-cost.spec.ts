import { describe, expect, it } from "vitest";

import { DEFAULT_HOURLY_RATE } from "./defaults";
import { laborCost } from "./labor-cost";

describe("laborCost", () => {
  it("defaults to the $100 adjusted BI consultant rate", () => {
    expect(DEFAULT_HOURLY_RATE).toBe(100);
  });

  it("multiplies hours by the hourly rate", () => {
    expect(laborCost(2569, 100)).toBe(256900);
    expect(laborCost(10, 175)).toBe(1750);
  });
});
