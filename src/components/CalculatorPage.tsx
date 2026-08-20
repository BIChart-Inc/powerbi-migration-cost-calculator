import { useState } from "react";

import { InventoryStep } from "@/components/InventoryStep";
import { ResultsStep } from "@/components/ResultsStep";
import { StepNav, type WizardStep } from "@/components/StepNav";
import { TeamStep } from "@/components/TeamStep";
import { useCalculator } from "@/hooks/useCalculator";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { APP_NAME } from "@/lib/app-name";
import { DEFAULT_WIZARD_INVENTORY, DEFAULT_WIZARD_TEAM } from "@/lib/defaults";
import { suggestDefaultSplit, workbooksInScope } from "@/lib/scope";

export function CalculatorPage() {
  const [step, setStep] = useState<WizardStep>("inventory");
  const [inventory, setInventory] = useLocalStorage(
    "migration-calc-inventory",
    DEFAULT_WIZARD_INVENTORY,
  );
  const [team, setTeam] = useLocalStorage("migration-calc-team", DEFAULT_WIZARD_TEAM);
  const results = useCalculator(inventory, team);

  const goToTeam = () => {
    const scope = workbooksInScope(
      inventory.totalWorkbooks,
      inventory.migrateMode,
      inventory.migrateValue,
    );
    const hasSplit = Object.values(inventory.workbookComplexity).some((count) => count > 0);
    if (!hasSplit && scope > 0) {
      setInventory({ ...inventory, workbookComplexity: suggestDefaultSplit(scope) });
    }
    setStep("team");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-4 py-8 md:px-8 md:py-10">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg font-semibold tracking-tight text-foreground">{APP_NAME}</p>
          <StepNav activeStep={step} onStepChange={setStep} />
        </div>

        <div className="mt-6 rounded-3xl bg-card p-6 shadow-card md:p-10">
          {step === "inventory" && (
            <InventoryStep data={inventory} onChange={setInventory} onContinue={goToTeam} />
          )}
          {step === "team" && (
            <TeamStep
              data={team}
              onChange={setTeam}
              onBack={() => setStep("inventory")}
              onContinue={() => setStep("results")}
            />
          )}
          {step === "results" && (
            <ResultsStep inventory={inventory} team={team} results={results} />
          )}
        </div>
      </div>
    </div>
  );
}
