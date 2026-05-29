"use client";

import { SlidersHorizontal, LoaderCircle } from "lucide-react";
import { useBetStore } from "../model/useBetStore";
import { useBet } from "../model/useBet";
import { useAutoBet } from "../model/useAutoBet";
import { formatDecimal } from "@/shared/lib/formatDecimal";

interface CompactBetBarProps {
  onOpenDrawer: () => void;
}

export function CompactBetBar({ onOpenDrawer }: CompactBetBarProps) {
  const { bet, risk, rows, mode, isRunning } = useBetStore();
  const { onSubmit, isLoading } = useBet();
  const { startAuto, stopAuto } = useAutoBet();

  const riskLabel = risk.charAt(0) + risk.slice(1).toLowerCase();

  return (
    <div className="fixed bottom-16 left-0 right-0 z-20 flex items-center gap-3 px-4 py-3 bg-[#0f1923] border-t border-border-color md:hidden">
      <button
        type="button"
        onClick={onOpenDrawer}
        className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#1a2535] text-gray hover:text-light transition-colors shrink-0"
      >
        <SlidersHorizontal size={18} />
      </button>

      <span className="flex-1 text-sm text-gray truncate">
        {formatDecimal(bet)} • {riskLabel} • {rows} rows
      </span>

      {mode === "auto" ? (
        isRunning ? (
          <button
            type="button"
            onClick={stopAuto}
            className="bg-red-500 text-white font-bold text-sm rounded-lg px-5 py-2.5 shrink-0 hover:bg-red-600 transition-colors"
          >
            Stop
          </button>
        ) : (
          <button
            type="button"
            onClick={startAuto}
            className="bg-green text-dark font-bold text-sm rounded-lg px-5 py-2.5 shrink-0 hover:opacity-90 transition-opacity"
          >
            Start Auto
          </button>
        )
      ) : (
        <button
          type="button"
          onClick={() => onSubmit({ preventDefault: () => {} })}
          disabled={isLoading}
          className="bg-green text-dark font-bold text-sm rounded-lg px-5 py-2.5 shrink-0 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isLoading && <LoaderCircle size={14} className="animate-spin" />}
          {isLoading ? "Playing..." : "Bet"}
        </button>
      )}
    </div>
  );
}
