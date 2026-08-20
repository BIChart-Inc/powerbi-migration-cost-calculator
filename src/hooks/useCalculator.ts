import { useMemo } from "react";

import type { WizardInventory, WizardTeam } from "@/lib/defaults";
import {
  calculateEstimate,
  PRICING_MODEL_V1,
  type CalculationResults,
} from "@/lib/pricing";
import { toPricingInputs } from "@/lib/to-pricing-inputs";

export type { CalculationResults };

export function useCalculator(
  inventory: WizardInventory,
  team: WizardTeam,
): CalculationResults {
  return useMemo(() => {
    const { pricingInventory, assumptions } = toPricingInputs(inventory, team);
    return calculateEstimate(pricingInventory, assumptions, PRICING_MODEL_V1);
  }, [inventory, team]);
}
