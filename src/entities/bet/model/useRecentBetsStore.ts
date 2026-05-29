import { create } from "zustand";
import type { BetResult } from "./types";

interface RecentBetsState {
  bets: BetResult[];
  addBet: (bet: BetResult) => void;
}

export const useRecentBetsStore = create<RecentBetsState>((set) => ({
  bets: [],
  addBet: (bet) =>
    set((state) => ({ bets: [bet, ...state.bets].slice(0, 20) })),
}));
