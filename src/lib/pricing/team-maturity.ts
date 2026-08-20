import type { TeamMaturityId } from "./pricing-model.types";

export interface TeamMaturityOption {
  id: TeamMaturityId;
  label: string;
  hoursMultiplier: number;
}

export const TEAM_MATURITY_OPTIONS: TeamMaturityOption[] = [
  {
    id: "emerging",
    label: "Emerging — limited Power BI / Fabric experience",
    hoursMultiplier: 1.2,
  },
  {
    id: "growing",
    label: "Growing practice — some certified developers",
    hoursMultiplier: 1,
  },
  {
    id: "established",
    label: "Established practice — dedicated BI team",
    hoursMultiplier: 0.85,
  },
  {
    id: "coe",
    label: "Center of excellence — proven Fabric delivery",
    hoursMultiplier: 0.7,
  },
];

export function getTeamMaturity(id: TeamMaturityId): TeamMaturityOption {
  return TEAM_MATURITY_OPTIONS.find((option) => option.id === id) ?? TEAM_MATURITY_OPTIONS[1];
}
