import { api } from "@/shared/api/axiosInstance";
import type { RiskLevel } from "@/shared/config/constants";
import type { BetResult } from "@/entities/bet";

interface PlaceBetParams {
  bet: string;
  risk: RiskLevel;
  rows: number;
}

export type { BetResult };

export async function placeBet({
  bet,
  risk,
  rows,
}: PlaceBetParams): Promise<BetResult> {
  const { data } = await api.post<BetResult>("/api/bets", {
    amount: bet,
    risk,
    rows,
  });
  return data;
}
