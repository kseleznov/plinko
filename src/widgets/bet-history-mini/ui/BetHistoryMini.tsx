"use client";

import { useRecentBetsStore } from "@/entities/bet";
import { slotColor } from "@/shared/lib/slotColor";

const RISK_DOT: Record<string, string> = {
  LOW: "#3b82f6",
  MEDIUM: "#f59e0b",
  HIGH: "#ef4444",
};

export function BetHistoryMini() {
  const bets = useRecentBetsStore((s) => s.bets);

  if (bets.length === 0) return null;

  return (
    <>
      {/* Mobile: horizontal scroll strip above CompactBetBar */}
      <div className="fixed bottom-[132px] left-0 right-0 z-10 px-2 md:hidden">
        <div
          className="flex gap-2 overflow-x-auto py-1 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {bets.slice(0, 20).map((bet) => {
            const dotColor = RISK_DOT[bet.risk.toUpperCase()] ?? "#a6aab0";
            const color = slotColor(bet.multiplier);
            return (
              <div
                key={bet.betId}
                className="shrink-0 bg-[#0f1923]/90 border border-border-color rounded-xl px-3 py-2 flex flex-col items-center gap-0.5 min-w-[60px]"
              >
                <span
                  className="text-sm font-bold leading-none"
                  style={{ color }}
                >
                  {bet.multiplier}x
                </span>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-gray text-[10px] leading-none">
                    {bet.rows}r
                  </span>
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: dotColor }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop: vertical stack overlay on the right */}
      <div className="absolute top-20 right-4 hidden md:flex flex-col gap-2 z-20 w-44">
        {bets.slice(0, 10).map((bet) => {
          const dotColor = RISK_DOT[bet.risk.toUpperCase()] ?? "#a6aab0";
          const color = slotColor(bet.multiplier);
          return (
            <div
              key={bet.betId}
              className="bg-[#0f1923] border border-border-color rounded-2xl px-4 py-3"
            >
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="text-gray text-xs">{bet.rows} rows</span>
                <span
                  className="w-1.5 h-1.5 rounded-full inline-block"
                  style={{ backgroundColor: dotColor }}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold" style={{ color }}>
                  {bet.multiplier}x
                </span>
                <span className="text-light text-sm">{bet.payout}</span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
