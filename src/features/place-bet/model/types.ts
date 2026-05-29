import type { RiskLevel } from "@/shared/config/constants";
import { useBet } from "./useBet";

export type UseBetHook = ReturnType<typeof useBet>;

export interface BetState {
  bet: number;
  risk: RiskLevel;
  rows: number;
  mode: "manual" | "auto";
  numberOfBets: number;
  stopOnProfit: number;
  stopOnLoss: number;
  setBet: (value: number) => void;
  setRisk: (value: RiskLevel) => void;
  setRows: (value: number) => void;
  setMode: (value: "manual" | "auto") => void;
  setNumberOfBets: (value: number) => void;
  setStopOnProfit: (value: number) => void;
  setStopOnLoss: (value: number) => void;
  isRunning: boolean;
  setIsRunning: (value: boolean) => void;
  currentBet: number;
  setCurrentBet: (value: number) => void;
}
