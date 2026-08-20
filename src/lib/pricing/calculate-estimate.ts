import { getTeamMaturity } from "./team-maturity";
import { computeTechnologyCost } from "./technology-cost";
import type {
  AssumptionsData,
  CalculationResults,
  InventoryData,
  PricingModel,
} from "./pricing-model.types";

export function calculateEstimate(
  inventory: InventoryData,
  assumptions: AssumptionsData,
  model: PricingModel,
): CalculationResults {
  const maturity = getTeamMaturity(assumptions.teamMaturity);

  const workbookHours = Object.entries(inventory.workbookComplexity).reduce((total, [size, count]) => {
    const baseHours = assumptions.baseHours[size as keyof typeof assumptions.baseHours];
    return total + count * baseHours * model.automationAdjustment * maturity.hoursMultiplier;
  }, 0);

  const dataSourceHours = inventory.connections * assumptions.hoursPerDataSource;

  const qaHours = workbookHours * model.qaRatio;
  const uatHours = workbookHours * model.uatRatio;

  const buildHours = workbookHours + dataSourceHours;
  const totalBuildHours = buildHours + qaHours + uatHours;

  const pmHours = totalBuildHours * model.pmRatio;

  const baseTotal = totalBuildHours + pmHours;
  const contingencyHours = baseTotal * model.contingencyRatio;

  const totalHours = baseTotal + contingencyHours;

  const roleAllocations = [
    { role: "Project Manager", hours: pmHours, rate: assumptions.rates.pmRate },
    { role: "BI Developer", hours: buildHours * model.biDevBuildShare, rate: assumptions.rates.biDevRate },
    { role: "Data Engineer", hours: buildHours * model.dataEngBuildShare, rate: assumptions.rates.dataEngRate },
    { role: "QA Analyst", hours: qaHours + uatHours, rate: assumptions.rates.qaRate },
  ];

  const roleBreakdown = roleAllocations.map((role) => ({
    ...role,
    cost: role.hours * role.rate,
  }));

  const laborCostBeforeTool =
    roleBreakdown.reduce((sum, role) => sum + role.cost, 0) +
    contingencyHours * model.contingencyBlendedRate;
  const totalCost = laborCostBeforeTool;

  const phasePercentages = assumptions.phasePercentages ?? model.defaultPhasePercentages;

  const discoveryPct = phasePercentages.discovery / 100;
  const developmentPct = phasePercentages.development / 100;
  const testingPct = phasePercentages.testing / 100;
  const deploymentPct = phasePercentages.deployment / 100;

  const phaseBreakdown = [
    {
      phase: model.phaseLabels.discovery,
      hours: totalHours * discoveryPct,
      cost: totalCost * discoveryPct,
    },
    {
      phase: model.phaseLabels.development,
      hours: totalHours * developmentPct,
      cost: totalCost * developmentPct,
    },
    {
      phase: model.phaseLabels.testing,
      hours: totalHours * testingPct,
      cost: totalCost * testingPct,
    },
    {
      phase: model.phaseLabels.deployment,
      hours: totalHours * deploymentPct,
      cost: totalCost * deploymentPct,
    },
  ].map((phase) => ({
    ...phase,
    percentage: totalHours > 0 ? (phase.hours / totalHours) * 100 : 0,
  }));

  const costBreakdown = [
    { category: "Labor", amount: totalCost * model.laborShare },
    { category: "Licenses", amount: totalCost * model.licensesShare },
    { category: "Infrastructure", amount: totalCost * model.infrastructureShare },
  ];

  const duration =
    assumptions.teamSize > 0
      ? Math.ceil(totalHours / (assumptions.teamSize * model.hoursPerWeekPerResource))
      : 0;

  const phaseSavings = model.bichartPhaseSavings;

  const biChartDiscoveryHours = totalHours * discoveryPct * (1 - phaseSavings.discovery);
  const biChartDevelopmentHours = totalHours * developmentPct * (1 - phaseSavings.development);
  const biChartTestingHours = totalHours * testingPct * (1 - phaseSavings.testing);
  const biChartDeploymentHours = totalHours * deploymentPct * (1 - phaseSavings.deployment);

  const biChartTotalHours =
    biChartDiscoveryHours + biChartDevelopmentHours + biChartTestingHours + biChartDeploymentHours;

  const biChartDiscoveryCost = totalCost * discoveryPct * (1 - phaseSavings.discovery);
  const biChartDevelopmentCost = totalCost * developmentPct * (1 - phaseSavings.development);
  const biChartTestingCost = totalCost * testingPct * (1 - phaseSavings.testing);
  const biChartDeploymentCost = totalCost * deploymentPct * (1 - phaseSavings.deployment);

  const biChartLaborCostBeforeTool =
    biChartDiscoveryCost + biChartDevelopmentCost + biChartTestingCost + biChartDeploymentCost;
  const technologyCost = computeTechnologyCost(inventory, assumptions);
  const biChartTotalCost = biChartLaborCostBeforeTool + technologyCost.total;
  const biChartDuration =
    assumptions.teamSize > 0
      ? Math.ceil(biChartTotalHours / (assumptions.teamSize * model.hoursPerWeekPerResource))
      : 0;

  const totalSavings = totalCost - biChartTotalCost;
  const laborSavingsCost = totalCost - biChartLaborCostBeforeTool;
  const savingsPercentage = totalCost > 0 ? (totalSavings / totalCost) * 100 : 0;

  return {
    totalHours,
    totalCost,
    duration,
    teamSize: assumptions.teamSize,
    phaseBreakdown,
    roleBreakdown,
    costBreakdown,
    withBIChart: {
      totalHours: biChartTotalHours,
      totalCost: biChartTotalCost,
      laborCost: biChartLaborCostBeforeTool,
      duration: biChartDuration,
      savingsHours: totalHours - biChartTotalHours,
      savingsCost: totalSavings,
      savingsPercentage,
      laborSavingsCost,
      technologyCost,
    },
  };
}
