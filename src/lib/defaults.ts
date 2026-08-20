import type { AssumptionsData, InventoryData, TeamMaturityId } from "@/lib/pricing";
import { getTierAssumptions } from "@/lib/pricing";
import type { ComplexityCounts, MigrateMode } from "@/lib/scope";

const liteTierDefaults = getTierAssumptions(0);

export interface WizardInventory {
  workbookRange: string | null;
  totalWorkbooks: number;
  migrateMode: MigrateMode;
  migrateValue: number;
  publishedDataSources: number;
  workbookComplexity: ComplexityCounts;
}

export interface WizardTeam {
  maturity: TeamMaturityId;
  teamSize: number;
  /** Consulting hourly rate used for estimated cost. */
  hourlyRate: number;
}

/** Starting rate: adjusted average BI consultant hourly, plus $100. Editable in the Team step. */
export const DEFAULT_HOURLY_RATE = 100;

export const DEFAULT_WIZARD_INVENTORY: WizardInventory = {
  workbookRange: null,
  totalWorkbooks: 0,
  migrateMode: "percentage",
  migrateValue: 100,
  publishedDataSources: 0,
  workbookComplexity: { xs: 0, s: 0, m: 0, l: 0, xl: 0 },
};

export const DEFAULT_WIZARD_TEAM: WizardTeam = {
  maturity: "growing",
  teamSize: 5,
  hourlyRate: DEFAULT_HOURLY_RATE,
};

export const DEFAULT_INVENTORY: InventoryData = {
  workbooks: 0,
  worksheets: 0,
  connections: 0,
  dataSources: [],
  workbookComplexity: { xs: 0, s: 0, m: 0, l: 0, xl: 0 },
};

export const DEFAULT_ASSUMPTIONS: AssumptionsData = {
  baseHours: { xs: 2, s: 4, m: 16, l: 24, xl: 40 },
  rates: { pmRate: 150, biDevRate: 125, dataEngRate: 135, qaRate: 100 },
  teamSize: 5,
  teamMaturity: "growing",
  migrationToolCost: liteTierDefaults.migrationToolCost,
  pricePerConnection: 0,
  bichartCostPerWorkbook: liteTierDefaults.bichartCostPerWorkbook,
  hoursPerDataSource: 8,
  phasePercentages: { discovery: 5, development: 60, testing: 30, deployment: 5 },
};
