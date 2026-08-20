import { describe, expect, it } from "vitest";

import { DEFAULT_ASSUMPTIONS } from "@/lib/defaults";
import { suggestDefaultSplit } from "@/lib/scope";
import { toPricingInputs } from "@/lib/to-pricing-inputs";

import { calculateEstimate, PRICING_MODEL_V1, type AssumptionsData, type InventoryData } from "./index";

const defaultAssumptions: AssumptionsData = {
  ...DEFAULT_ASSUMPTIONS,
  migrationToolCost: 0,
  bichartCostPerWorkbook: 0,
  hoursPerDataSource: 0,
};

function inventoryWithComplexity(
  complexity: InventoryData["workbookComplexity"],
  workbooks = Object.values(complexity).reduce((sum, count) => sum + count, 0),
  connections = 0,
): InventoryData {
  return {
    workbooks,
    worksheets: 0,
    connections,
    dataSources: [],
    workbookComplexity: complexity,
  };
}

describe("calculateEstimate", () => {
  it("returns zero cost and no division errors for empty inventory", () => {
    const inventory = inventoryWithComplexity({ xs: 0, s: 0, m: 0, l: 0, xl: 0 }, 0);
    const result = calculateEstimate(inventory, defaultAssumptions, PRICING_MODEL_V1);

    expect(result.totalHours).toBe(0);
    expect(result.totalCost).toBe(0);
    expect(result.duration).toBe(0);
    expect(result.withBIChart.savingsPercentage).toBe(0);
  });

  it("computes expected hours and cost for a single XS workbook", () => {
    const inventory = inventoryWithComplexity({ xs: 1, s: 0, m: 0, l: 0, xl: 0 }, 1);
    const result = calculateEstimate(inventory, defaultAssumptions, PRICING_MODEL_V1);

    expect(result.totalHours).toBeCloseTo(2.8764375, 4);
    expect(result.totalCost).toBeCloseTo(364.715625, 2);
    expect(result.duration).toBe(1);
  });

  it("increases hours for an emerging team vs a growing practice", () => {
    const inventory = inventoryWithComplexity({ xs: 0, s: 0, m: 10, l: 0, xl: 0 }, 10);
    const growing = calculateEstimate(inventory, defaultAssumptions, PRICING_MODEL_V1);
    const emerging = calculateEstimate(
      inventory,
      { ...defaultAssumptions, teamMaturity: "emerging" },
      PRICING_MODEL_V1,
    );

    expect(emerging.totalHours).toBeGreaterThan(growing.totalHours);
  });

  it("produces a BIChart program that is shorter than traditional", () => {
    const inventory = inventoryWithComplexity(suggestDefaultSplit(150), 150);
    const result = calculateEstimate(
      inventory,
      { ...defaultAssumptions, teamSize: 5 },
      PRICING_MODEL_V1,
    );

    expect(result.withBIChart.totalHours).toBeLessThan(result.totalHours);
    expect(result.withBIChart.duration).toBeLessThanOrEqual(result.duration);
  });

  it("adds one 8-hour day per published data source", () => {
    const empty = inventoryWithComplexity({ xs: 0, s: 0, m: 0, l: 0, xl: 0 }, 0, 0);
    const oneSource = inventoryWithComplexity({ xs: 0, s: 0, m: 0, l: 0, xl: 0 }, 0, 1);
    const assumptions: AssumptionsData = {
      ...defaultAssumptions,
      hoursPerDataSource: DEFAULT_ASSUMPTIONS.hoursPerDataSource,
    };

    expect(DEFAULT_ASSUMPTIONS.hoursPerDataSource).toBe(8);

    const without = calculateEstimate(empty, assumptions, PRICING_MODEL_V1);
    const withSource = calculateEstimate(oneSource, assumptions, PRICING_MODEL_V1);

    // 8h + 15% PM + 15% contingency on the combined total
    expect(withSource.totalHours - without.totalHours).toBeCloseTo(10.58, 2);
  });
});

describe("toPricingInputs", () => {
  it("maps Lite 100% scope to 150 workbooks and the default split", () => {
    const { pricingInventory, assumptions } = toPricingInputs(
      {
        workbookRange: "lite",
        totalWorkbooks: 150,
        migrateMode: "percentage",
        migrateValue: 100,
        publishedDataSources: 12,
        workbookComplexity: { xs: 0, s: 0, m: 0, l: 0, xl: 0 },
      },
      { maturity: "growing", teamSize: 5, hourlyRate: 100 },
    );

    expect(pricingInventory.workbooks).toBe(150);
    expect(pricingInventory.workbookComplexity).toEqual(suggestDefaultSplit(150));
    expect(pricingInventory.connections).toBe(12);
    expect(assumptions.teamSize).toBe(5);
    expect(assumptions.teamMaturity).toBe("growing");
    expect(assumptions.hoursPerDataSource).toBe(8);
  });
});
