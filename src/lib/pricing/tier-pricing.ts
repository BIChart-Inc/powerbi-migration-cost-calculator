export interface PricingTier {
  id: "lite" | "growth" | "enterprise" | "enterprise-plus";
  name: string;
  min: number;
  max: number;
  midpoint: number;
  price: number;
  perWorkbookPrice: number;
  label: string;
}

export const PRICING_TIERS: PricingTier[] = [
  { id: "lite", name: "Lite", min: 50, max: 250, midpoint: 150, price: 30000, perWorkbookPrice: 600, label: "50–250 workbooks (Lite)" },
  { id: "growth", name: "Growth", min: 251, max: 750, midpoint: 500, price: 125000, perWorkbookPrice: 500, label: "251–750 workbooks (Growth)" },
  { id: "enterprise", name: "Enterprise", min: 751, max: 1000, midpoint: 875, price: 400000, perWorkbookPrice: 400, label: "751–1,000 workbooks (Enterprise)" },
  { id: "enterprise-plus", name: "Enterprise+", min: 1001, max: 3000, midpoint: 2000, price: 900000, perWorkbookPrice: 300, label: "1,001–3,000 workbooks (Enterprise+)" },
];

export function getTierById(id: string | null): PricingTier | undefined {
  return PRICING_TIERS.find((tier) => tier.id === id);
}

export function getTierPrice(workbooks: number): number {
  if (workbooks <= 250) return 30000;
  if (workbooks <= 750) return 125000;
  if (workbooks <= 1000) return 400000;
  return 900000;
}

export function getTierPerWorkbookPrice(workbooks: number): number {
  if (workbooks <= 250) return 600;
  if (workbooks <= 750) return 500;
  if (workbooks <= 1000) return 400;
  return 300;
}

export function getTierAssumptions(workbooks: number): {
  migrationToolCost: number;
  bichartCostPerWorkbook: number;
} {
  const count = Math.max(0, Math.floor(Number(workbooks) || 0));
  return {
    migrationToolCost: getTierPrice(count),
    bichartCostPerWorkbook: getTierPerWorkbookPrice(count),
  };
}

export function getActiveTierName(workbooks: number): string {
  if (workbooks <= 250) return "Lite";
  if (workbooks <= 750) return "Growth";
  if (workbooks <= 1000) return "Enterprise";
  return "Enterprise+";
}
