import type { RiskLevel } from "@/shared/config/constants";

export interface BetResult {
  betId: string;
  amount: string;
  rows: number;
  risk: RiskLevel;
  path: string;
  bucketIndex: number;
  multiplier: string;
  payout: string;
  balanceAfter: string;
}

export interface BetHistoryItem extends BetResult {
  createdAt: string;
}

export interface BetsResponse {
  items: BetHistoryItem[];
  nextCursor: string | null;
}

export interface BetsQueryParams {
  risk?: string;
  rows?: number;
  cursor?: string;
}
