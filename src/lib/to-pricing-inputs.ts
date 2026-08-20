import {
  DEFAULT_ASSUMPTIONS,
  type WizardInventory,
  type WizardTeam,
} from "@/lib/defaults";
import {
  getTierAssumptions,
  type AssumptionsData,
  type InventoryData,
} from "@/lib/pricing";
import { resolveComplexity, workbooksInScope } from "@/lib/scope";

export function toPricingInputs(
  inventory: WizardInventory,
  team: WizardTeam,
): { pricingInventory: InventoryData; assumptions: AssumptionsData } {
  const scope = workbooksInScope(
    inventory.totalWorkbooks,
    inventory.migrateMode,
    inventory.migrateValue,
  );
  const complexity = resolveComplexity(inventory.workbookComplexity, scope);
  const workbooks = Object.values(complexity).reduce((sum, count) => sum + count, 0);
  const tier = getTierAssumptions(workbooks);

  return {
    pricingInventory: {
      workbooks,
      worksheets: 0,
      connections: inventory.publishedDataSources,
      dataSources: [],
      workbookComplexity: complexity,
    },
    assumptions: {
      ...DEFAULT_ASSUMPTIONS,
      teamSize: team.teamSize,
      teamMaturity: team.maturity,
      migrationToolCost: tier.migrationToolCost,
      bichartCostPerWorkbook: tier.bichartCostPerWorkbook,
    },
  };
}
