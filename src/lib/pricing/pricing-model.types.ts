export type ComplexitySize = "xs" | "s" | "m" | "l" | "xl";

export interface InventoryData {
  workbooks: number;
  worksheets: number;
  /** Published Tableau data sources in scope. */
  connections: number;
  dataSources: Array<{
    id: string;
    type: string;
    count: number;
  }>;
  workbookComplexity: Record<ComplexitySize, number>;
}

export type TeamMaturityId = "emerging" | "growing" | "established" | "coe";

export interface AssumptionsData {
  baseHours: Record<ComplexitySize, number>;
  rates: {
    pmRate: number;
    biDevRate: number;
    dataEngRate: number;
    qaRate: number;
  };
  teamSize: number;
  teamMaturity: TeamMaturityId;
  migrationToolCost?: number;
  pricePerConnection: number;
  bichartCostPerWorkbook: number;
  hoursPerDataSource: number;
  phasePercentages?: {
    discovery: number;
    development: number;
    testing: number;
    deployment: number;
  };
}

export interface CalculationResults {
  totalHours: number;
  totalCost: number;
  duration: number;
  teamSize: number;
  phaseBreakdown: Array<{
    phase: string;
    hours: number;
    cost: number;
    percentage: number;
  }>;
  roleBreakdown: Array<{
    role: string;
    hours: number;
    cost: number;
    rate: number;
  }>;
  costBreakdown: Array<{
    category: string;
    amount: number;
  }>;
  withBIChart: {
    totalHours: number;
    totalCost: number;
    laborCost: number;
    duration: number;
    savingsHours: number;
    savingsCost: number;
    savingsPercentage: number;
    laborSavingsCost: number;
    technologyCost: {
      baseLicense: number;
      connectionCost: number;
      workbookLicenseCost: number;
      total: number;
    };
  };
}

export interface PricingModel {
  version: string;
  automationAdjustment: number;
  qaRatio: number;
  uatRatio: number;
  pmRatio: number;
  contingencyRatio: number;
  biDevBuildShare: number;
  dataEngBuildShare: number;
  contingencyBlendedRate: number;
  laborShare: number;
  licensesShare: number;
  infrastructureShare: number;
  hoursPerWeekPerResource: number;
  defaultPhasePercentages: {
    discovery: number;
    development: number;
    testing: number;
    deployment: number;
  };
  bichartPhaseSavings: {
    discovery: number;
    development: number;
    testing: number;
    deployment: number;
  };
  phaseLabels: {
    discovery: string;
    development: string;
    testing: string;
    deployment: string;
  };
}
