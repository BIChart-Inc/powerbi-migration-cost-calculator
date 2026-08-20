/** Estimated labor cost: total hours × the editable hourly rate. */
export function laborCost(hours: number, hourlyRate: number): number {
  return Math.max(0, hours) * Math.max(0, hourlyRate);
}
