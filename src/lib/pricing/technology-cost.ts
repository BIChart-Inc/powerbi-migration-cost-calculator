import type { AssumptionsData, InventoryData } from "./pricing-model.types";

export interface TechnologyCostBreakdown {
  baseLicense: number;
  connectionCost: number;
  workbookLicenseCost: number;
  total: number;
}

export function computeTechnologyCost(
  inventory: InventoryData,
  assumptions: AssumptionsData,
): TechnologyCostBreakdown {
  const connections = inventory.connections;
  const baseLicense = assumptions.migrationToolCost ?? 0;
  const connectionCost = connections * assumptions.pricePerConnection;
  const workbookLicenseCost = inventory.workbooks * assumptions.bichartCostPerWorkbook;

  return {
    baseLicense,
    connectionCost,
    workbookLicenseCost,
    total: baseLicense + connectionCost + workbookLicenseCost,
  };
}
