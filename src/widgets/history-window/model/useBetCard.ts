import { type BetHistoryItem } from "@/entities/bet";
import { slotColor } from "@/shared/lib/slotColor";

const RISK_BADGE: Record<string, string> = {
  LOW: "bg-blue-500/20 text-blue-400 border border-blue-500/30",
  MEDIUM: "bg-amber-500/20 text-amber-400 border border-amber-500/30",
  HIGH: "bg-red-500/20 text-red-400 border border-red-500/30",
};

export function useBetCard(bet: BetHistoryItem) {
  const profit = parseFloat(bet.payout) - parseFloat(bet.amount);
  const profitPositive = profit >= 0;
  const profitLabel = profitPositive
    ? `+${profit.toFixed(2)}`
    : profit.toFixed(2);

  const riskKey = bet.risk.toUpperCase();
  const badgeClass =
    RISK_BADGE[riskKey] ??
    "bg-gray-500/20 text-gray-400 border border-gray-500/30";
  const color = slotColor(bet.multiplier);

  return { profit, profitPositive, profitLabel, riskKey, badgeClass, color };
}
