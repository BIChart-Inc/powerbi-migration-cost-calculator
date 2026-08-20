/** Parse a numeric input string as a non-negative integer, or return fallback. */
export function clampNonNegativeInt(value: string, fallback = 0): number {
  if (value === "") return fallback;
  const parsed = parseInt(value, 10);
  if (Number.isNaN(parsed) || parsed < 0) return fallback;
  return parsed;
}
