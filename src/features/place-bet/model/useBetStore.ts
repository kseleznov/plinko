import { create } from "zustand";
import type { BetState } from "./types";

const initialState = {
  rows: 8,
  bet: 1000000,
  risk: "MEDIUM" as const,
  mode: "manual" as const,
  numberOfBets: 10,
  stopOnProfit: 0,
  stopOnLoss: 0,
  isRunning: false,
  currentBet: 0,
};

export const useBetStore = create<BetState>((set) => ({
  ...initialState,
  setBet: (bet) => set({ bet }),
  setRisk: (risk) => set({ risk }),
  setRows: (rows) => set({ rows }),
  setMode: (mode) => set({ mode }),
  setNumberOfBets: (numberOfBets) => set({ numberOfBets }),
  setStopOnProfit: (stopOnProfit) => set({ stopOnProfit }),
  setStopOnLoss: (stopOnLoss) => set({ stopOnLoss }),
  setIsRunning: (isRunning) => set({ isRunning }),
  setCurrentBet: (currentBet) => set({ currentBet }),
}));
