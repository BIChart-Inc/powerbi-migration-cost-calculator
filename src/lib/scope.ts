import type { ComplexitySize } from "@/lib/pricing";

export type MigrateMode = "percentage" | "absolute";

export interface ComplexityCounts {
  xs: number;
  s: number;
  m: number;
  l: number;
  xl: number;
}

/** Default mix used by "Suggest default split" — matches the Lite 150 example. */
export const DEFAULT_COMPLEXITY_WEIGHTS: Record<ComplexitySize, number> = {
  xs: 15,
  s: 35,
  m: 30,
  l: 15,
  xl: 5,
};

const SIZES: ComplexitySize[] = ["xs", "s", "m", "l", "xl"];

export function workbooksInScope(
  totalWorkbooks: number,
  mode: MigrateMode,
  migrateValue: number,
): number {
  if (mode === "percentage") {
    const pct = Math.min(100, Math.max(0, migrateValue));
    return Math.round((Math.max(0, totalWorkbooks) * pct) / 100);
  }
  return Math.max(0, Math.floor(migrateValue));
}

export function complexityTotal(complexity: ComplexityCounts): number {
  return SIZES.reduce((sum, size) => sum + complexity[size], 0);
}

/** Largest-remainder split so counts always sum to `total`. */
export function suggestDefaultSplit(total: number): ComplexityCounts {
  const safeTotal = Math.max(0, Math.floor(total));
  const empty: ComplexityCounts = { xs: 0, s: 0, m: 0, l: 0, xl: 0 };
  if (safeTotal === 0) return empty;

  const weightSum = Object.values(DEFAULT_COMPLEXITY_WEIGHTS).reduce((sum, weight) => sum + weight, 0);
  const raw = SIZES.map((size) => {
    const exact = (safeTotal * DEFAULT_COMPLEXITY_WEIGHTS[size]) / weightSum;
    const base = Math.floor(exact);
    return { size, base, remainder: exact - base };
  });

  let allocated = raw.reduce((sum, row) => sum + row.base, 0);
  const leftover = safeTotal - allocated;
  raw
    .slice()
    .sort((a, b) => b.remainder - a.remainder)
    .slice(0, leftover)
    .forEach((row) => {
      row.base += 1;
    });

  return raw.reduce((counts, row) => {
    counts[row.size] = row.base;
    return counts;
  }, { ...empty });
}

export function resolveComplexity(complexity: ComplexityCounts, scope: number): ComplexityCounts {
  if (scope <= 0) return { xs: 0, s: 0, m: 0, l: 0, xl: 0 };
  if (complexityTotal(complexity) === 0) return suggestDefaultSplit(scope);
  return complexity;
}
