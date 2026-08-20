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
import type { WizardTeam } from "@/lib/defaults";
import { clampNonNegativeInt } from "@/lib/clamp-non-negative-int";
import { TEAM_MATURITY_OPTIONS, type TeamMaturityId } from "@/lib/pricing";

interface TeamStepProps {
  data: WizardTeam;
  onChange: (data: WizardTeam) => void;
  onBack: () => void;
  onContinue: () => void;
}

export function TeamStep({ data, onChange, onBack, onContinue }: TeamStepProps) {
  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
        Team maturity and capacity
      </h1>
      <p className="mt-2 text-muted-foreground">
        How ready is your Power BI and Fabric team to execute the migration program?
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="team-maturity">Power BI / Fabric team maturity</Label>
          <Select
            value={data.maturity}
            onValueChange={(value) => onChange({ ...data, maturity: value as TeamMaturityId })}
          >
            <SelectTrigger id="team-maturity">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TEAM_MATURITY_OPTIONS.map((option) => (
                <SelectItem key={option.id} value={option.id}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="team-size">Professionals available to migrate</Label>
          <Input
            id="team-size"
            type="number"
            min={1}
            value={data.teamSize}
            onChange={(event) =>
              onChange({
                ...data,
                teamSize: Math.max(1, clampNonNegativeInt(event.target.value, 1)),
              })
            }
          />
          <p className="text-sm text-muted-foreground">
            Full-time team members dedicated to the migration program
          </p>
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="hourly-rate">Hourly rate</Label>
          <div className="relative max-w-xs">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              $
            </span>
            <Input
              id="hourly-rate"
              type="number"
              min={1}
              value={data.hourlyRate}
              onChange={(event) =>
                onChange({
                  ...data,
                  hourlyRate: Math.max(1, clampNonNegativeInt(event.target.value, 1)),
                })
              }
              className="pl-7"
            />
          </div>
          <p className="text-sm text-muted-foreground">
            Adjusted average BI consultant rate, plus $100. Change to match your shop.
          </p>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button size="lg" onClick={onContinue}>
          Analyze time and cost
        </Button>
      </div>
    </div>
  );
}
