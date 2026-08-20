import type { PricingModel } from "./pricing-model.types";

export const PRICING_MODEL_V1: PricingModel = {
  version: "1.0.0",
  automationAdjustment: 0.75,
  qaRatio: 0.25,
  uatRatio: 0.2,
  pmRatio: 0.15,
  contingencyRatio: 0.15,
  biDevBuildShare: 0.7,
  dataEngBuildShare: 0.3,
  contingencyBlendedRate: 150,
  laborShare: 0.85,
  licensesShare: 0.1,
  infrastructureShare: 0.05,
  hoursPerWeekPerResource: 40,
  defaultPhasePercentages: {
    discovery: 5,
    development: 60,
    testing: 30,
    deployment: 5,
  },
  bichartPhaseSavings: {
    discovery: 0.7,
    development: 0.8,
    testing: 0.3,
    deployment: 0.1,
  },
  phaseLabels: {
    discovery: "Discovery and Planning",
    development: "Migration Development",
    testing: "Testing",
    deployment: "Training and Deployment",
  },
};
