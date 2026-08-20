import { cn } from "@/lib/utils";

export type WizardStep = "inventory" | "team" | "results";

const STEPS: { id: WizardStep; label: string }[] = [
  { id: "inventory", label: "Inventory" },
  { id: "team", label: "Team" },
  { id: "results", label: "Results" },
];

interface StepNavProps {
  activeStep: WizardStep;
  onStepChange: (step: WizardStep) => void;
}

export function StepNav({ activeStep, onStepChange }: StepNavProps) {
  return (
    <nav className="flex flex-wrap items-center gap-2" aria-label="Calculator steps">
      {STEPS.map((step) => {
        const isActive = step.id === activeStep;
        return (
          <button
            key={step.id}
            type="button"
            onClick={() => onStepChange(step.id)}
            className={cn(
              "rounded-full border px-5 py-2 text-sm transition-colors",
              isActive
                ? "border-primary bg-white font-medium text-foreground"
                : "border-border bg-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {step.label}
          </button>
        );
      })}
    </nav>
  );
}
