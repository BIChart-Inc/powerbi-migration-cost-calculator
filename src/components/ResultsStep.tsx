import { Clock, DollarSign, Timer } from "lucide-react";
import type { ReactNode } from "react";

import { DEFAULT_HOURLY_RATE, type WizardInventory, type WizardTeam } from "@/lib/defaults";
import { laborCost } from "@/lib/labor-cost";
import { formatCompactCurrency, formatCurrency, formatHours } from "@/lib/format-currency";
import type { CalculationResults } from "@/lib/pricing";
import { PRICING_MODEL_V1 } from "@/lib/pricing";
import { complexityTotal, workbooksInScope } from "@/lib/scope";

interface ResultsStepProps {
  inventory: WizardInventory;
  team: WizardTeam;
  results: CalculationResults;
}

export function ResultsStep({ inventory, team, results }: ResultsStepProps) {
  const hourlyRate = team.hourlyRate || DEFAULT_HOURLY_RATE;
  const estimatedCost = laborCost(results.totalHours, hourlyRate);
  const scope = workbooksInScope(
    inventory.totalWorkbooks,
    inventory.migrateMode,
    inventory.migrateValue,
  );

  return (
    <div className="animate-fade-in">
      <div className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Migration analysis
        </h1>
        <p className="mt-2 text-muted-foreground">
          Estimated effort, duration, and cost for the inventory and team you entered.
        </p>
      </div>

      <section className="mt-8 rounded-2xl border border-border bg-cream/70 p-6 md:p-8">
        <h2 className="text-xl font-semibold text-foreground">Migration estimate</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Traditional program economics based on workbook complexity and dedicated capacity.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <KpiCard
            icon={<Clock className="h-4 w-4" />}
            label="Total hours"
            value={formatHours(results.totalHours)}
            hint="Across the dedicated team"
          />
          <KpiCard
            icon={<Timer className="h-4 w-4" />}
            label="Duration"
            value={`${results.duration} weeks`}
            hint={`${results.teamSize} full-time professionals`}
          />
          <KpiCard
            icon={<DollarSign className="h-4 w-4" />}
            label="Estimated cost"
            value={
              estimatedCost >= 1000
                ? formatCompactCurrency(estimatedCost)
                : formatCurrency(estimatedCost)
            }
            hint={`${formatCurrency(hourlyRate)} / hour`}
          />
        </div>
      </section>

      <section className="mt-10 text-center">
        <h2 className="text-lg font-semibold text-foreground">
          Want the numbers behind this estimate?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
          {scope.toLocaleString()} workbooks in scope
          {complexityTotal(inventory.workbookComplexity) > 0
            ? `, complexity split totaling ${complexityTotal(inventory.workbookComplexity).toLocaleString()}`
            : ""}
          , {team.teamSize} dedicated professionals at {formatCurrency(hourlyRate)}/hr, methodology{" "}
          {PRICING_MODEL_V1.version}.
        </p>
      </section>
    </div>
  );
}

function KpiCard({
  icon,
  label,
  value,
  hint,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-xl bg-white px-5 py-4 shadow-card">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="text-primary">{icon}</span>
      </div>
      <div className="text-2xl font-semibold text-foreground">{value}</div>
      <p className="mt-1 text-sm text-muted-foreground">{hint}</p>
    </div>
  );
}
