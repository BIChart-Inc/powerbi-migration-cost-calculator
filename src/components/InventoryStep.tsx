import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { WizardInventory } from "@/lib/defaults";
import { clampNonNegativeInt } from "@/lib/clamp-non-negative-int";
import { PRICING_TIERS, getTierById, type ComplexitySize } from "@/lib/pricing";
import {
  complexityTotal,
  suggestDefaultSplit,
  workbooksInScope,
} from "@/lib/scope";
import { cn } from "@/lib/utils";

const COMPLEXITY_SIZES: ComplexitySize[] = ["xs", "s", "m", "l", "xl"];
const COMPLEXITY_COLORS: Record<ComplexitySize, string> = {
  xs: "#10B981",
  s: "#3B82F6",
  m: "#8B5CF6",
  l: "#F59E0B",
  xl: "#EF4444",
};

interface InventoryStepProps {
  data: WizardInventory;
  onChange: (data: WizardInventory) => void;
  onContinue: () => void;
}

export function InventoryStep({ data, onChange, onContinue }: InventoryStepProps) {
  const scope = workbooksInScope(data.totalWorkbooks, data.migrateMode, data.migrateValue);
  const splitTotal = complexityTotal(data.workbookComplexity);
  const hasPreview = splitTotal > 0;

  const update = (patch: Partial<WizardInventory>) => onChange({ ...data, ...patch });

  const handleRangeChange = (value: string) => {
    if (value === "none") {
      update({ workbookRange: null });
      return;
    }
    const tier = getTierById(value);
    update({
      workbookRange: value,
      totalWorkbooks: tier?.midpoint ?? data.totalWorkbooks,
    });
  };

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
        Tableau environment inventory
      </h1>
      <p className="mt-2 text-muted-foreground">
        Size your migration scope. We use this to estimate effort, duration, and cost.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)]">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="workbook-range">Workbook range</Label>
            <Select value={data.workbookRange ?? "none"} onValueChange={handleRangeChange}>
              <SelectTrigger id="workbook-range">
                <SelectValue placeholder="Select a range (optional)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Select a range (optional)</SelectItem>
                {PRICING_TIERS.map((tier) => (
                  <SelectItem key={tier.id} value={tier.id}>
                    {tier.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="total-workbooks">Total workbooks in Tableau</Label>
            <Input
              id="total-workbooks"
              type="number"
              min={0}
              value={data.totalWorkbooks || ""}
              onChange={(event) => update({ totalWorkbooks: clampNonNegativeInt(event.target.value) })}
            />
          </div>

          <div className="space-y-3">
            <Label>Workbooks to migrate</Label>
            <div className="flex gap-2">
              {(["percentage", "absolute"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() =>
                    update({
                      migrateMode: mode,
                      migrateValue: mode === "percentage" ? 100 : scope || data.totalWorkbooks,
                    })
                  }
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm",
                    data.migrateMode === mode
                      ? "border-primary bg-secondary text-foreground"
                      : "border-border text-muted-foreground hover:text-foreground",
                  )}
                >
                  {mode === "percentage" ? "Percentage" : "Absolute count"}
                </button>
              ))}
            </div>
            <Input
              type="number"
              min={0}
              max={data.migrateMode === "percentage" ? 100 : undefined}
              value={data.migrateValue}
              onChange={(event) => update({ migrateValue: clampNonNegativeInt(event.target.value) })}
            />
            <p className="text-sm text-muted-foreground">
              {scope.toLocaleString()} workbooks in scope
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="data-sources"># of published data sources</Label>
            <Input
              id="data-sources"
              type="number"
              min={0}
              value={data.publishedDataSources || ""}
              onChange={(event) =>
                update({ publishedDataSources: clampNonNegativeInt(event.target.value) })
              }
            />
          </div>
        </div>

        <div className="rounded-xl border border-border p-5">
          <h2 className="text-base font-semibold text-foreground">Dashboard complexity distribution</h2>
          <div className="mt-4 flex gap-5">
            <div className="space-y-3">
              {COMPLEXITY_SIZES.map((size) => (
                <div key={size} className="flex items-center gap-3">
                  <Label htmlFor={`complexity-${size}`} className="w-7 text-sm font-semibold">
                    {size.toUpperCase()}
                  </Label>
                  <Input
                    id={`complexity-${size}`}
                    type="number"
                    min={0}
                    value={data.workbookComplexity[size] || ""}
                    onChange={(event) =>
                      update({
                        workbookComplexity: {
                          ...data.workbookComplexity,
                          [size]: clampNonNegativeInt(event.target.value),
                        },
                      })
                    }
                    className="h-9 w-16"
                  />
                </div>
              ))}
            </div>

            <div className="flex min-h-40 flex-1 items-center justify-center">
              {hasPreview ? (
                <div className="w-full space-y-2">
                  <div className="flex h-3 overflow-hidden rounded-full bg-muted">
                    {COMPLEXITY_SIZES.map((size) => {
                      const value = data.workbookComplexity[size];
                      if (!value) return null;
                      return (
                        <div
                          key={size}
                          className="h-full"
                          style={{
                            width: `${(value / splitTotal) * 100}%`,
                            backgroundColor: COMPLEXITY_COLORS[size],
                          }}
                        />
                      );
                    })}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {splitTotal.toLocaleString()} of {scope.toLocaleString()} in scope
                  </p>
                </div>
              ) : (
                <p className="text-center text-sm text-muted-foreground">
                  Add complexity counts to preview distribution.
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            className="mt-4 text-sm font-medium text-primary hover:text-accent"
            onClick={() => update({ workbookComplexity: suggestDefaultSplit(scope) })}
          >
            Suggest default split
          </button>
        </div>
      </div>

      <div className="mt-10 flex justify-end">
        <Button size="lg" onClick={onContinue}>
          Estimate level of effort
        </Button>
      </div>
    </div>
  );
}
