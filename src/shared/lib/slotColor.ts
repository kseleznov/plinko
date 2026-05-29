export function slotColor(multiplier: number | string): string {
  const n = typeof multiplier === "string" ? parseFloat(multiplier) : multiplier;
  if (n >= 5) return "#d4703a";
  if (n >= 2) return "#d4923a";
  if (n >= 1.5) return "#c4a020";
  if (n >= 1) return "#c4b520";
  return "#00c950";
}
