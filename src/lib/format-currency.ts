/** USD whole-dollar display used across calculator UI. */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Compact currency for KPI cards, e.g. $140K. */
export function formatCompactCurrency(amount: number): string {
  const sign = amount < 0 ? "-" : "";
  const abs = Math.abs(amount);

  if (abs >= 1_000_000) {
    const millions = abs / 1_000_000;
    const digits = millions >= 10 ? 0 : 1;
    return `${sign}$${millions.toFixed(digits).replace(/\.0$/, "")}M`;
  }

  if (abs >= 1000) {
    return `${sign}$${Math.round(abs / 1000)}K`;
  }

  return formatCurrency(amount);
}

export function formatHours(hours: number): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(hours);
}
