"use client";

import { type BetHistoryItem } from "@/entities/bet";
import { formatDate } from "@/shared/lib/formatDate";
import { useBetCard } from "../model/useBetCard";

export function BetCard({ bet }: { bet: BetHistoryItem }) {
  const { profitPositive, profitLabel, riskKey, badgeClass, color } =
    useBetCard(bet);

  return (
    <>
      {/* Mobile */}
      <div className="md:hidden bg-[#0f1923] border border-border-color rounded-2xl px-4 py-3 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-light text-sm">{bet.rows} rows</span>
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-md ${badgeClass}`}
            >
              {riskKey}
            </span>
          </div>
          <span className="text-xl font-bold" style={{ color }}>
            {bet.multiplier}x
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray text-xs">{formatDate(bet.createdAt)}</span>
          <span
            className={`text-sm font-semibold ${profitPositive ? "text-green" : "text-orange-400"}`}
          >
            {profitLabel}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm border-t border-border-color pt-2 mt-0.5">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green inline-block shrink-0" />
            <span className="text-gray text-xs">{bet.amount}</span>
          </div>
          <span className="text-gray text-xs">→</span>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green inline-block shrink-0" />
            <span className="text-light text-xs font-medium">{bet.payout}</span>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="text-gray text-xs">after:</span>
            <span className="text-light text-xs">{bet.balanceAfter}</span>
          </div>
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden md:flex bg-[#0f1923] border border-border-color rounded-2xl px-6 py-4 items-center gap-8">
        <div className="min-w-[160px]">
          <p className="text-gray text-xs mb-1">Time</p>
          <p className="text-light text-sm">{formatDate(bet.createdAt)}</p>
        </div>

        <div className="min-w-[140px]">
          <p className="text-gray text-xs mb-1">Settings</p>
          <div className="flex items-center gap-2">
            <span className="text-light text-sm">{bet.rows} rows</span>
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-md ${badgeClass}`}
            >
              {riskKey}
            </span>
          </div>
        </div>

        <div className="min-w-[80px]">
          <p className="text-gray text-xs mb-1">Multiplier</p>
          <p className="text-lg font-bold" style={{ color }}>
            {bet.multiplier}x
          </p>
        </div>

        <div className="min-w-[100px]">
          <p className="text-gray text-xs mb-1">Bet Amount</p>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green inline-block" />
            <span className="text-light text-sm">{bet.amount}</span>
          </div>
        </div>

        <div className="min-w-[80px]">
          <p className="text-gray text-xs mb-1">Payout</p>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green inline-block" />
            <span className="text-light text-sm">{bet.payout}</span>
          </div>
        </div>

        <div className="min-w-[80px]">
          <p className="text-gray text-xs mb-1">Profit</p>
          <p
            className={`text-sm font-medium ${profitPositive ? "text-green" : "text-orange-400"}`}
          >
            {profitLabel}
          </p>
        </div>

        <div className="ml-auto text-right">
          <p className="text-gray text-xs mb-1">Balance After</p>
          <div className="flex items-center gap-1.5 justify-end">
            <span className="w-2 h-2 rounded-full bg-green inline-block" />
            <span className="text-light text-sm">{bet.balanceAfter}</span>
          </div>
        </div>
      </div>
    </>
  );
}
