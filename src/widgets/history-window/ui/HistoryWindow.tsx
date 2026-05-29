"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Filter } from "lucide-react";
import { useBetsQuery } from "@/entities/bet";
import { useGameConfigQuery } from "@/entities/game";
import { ROUTES } from "@/shared/config/routes";
import { BetCard } from "./BetCard";

export function HistoryWindow() {
  const [riskFilter, setRiskFilter] = useState("");
  const [rowsFilter, setRowsFilter] = useState<string>("");
  const { data: config } = useGameConfigQuery();
  const { data: betsData, isLoading } = useBetsQuery({
    risk: riskFilter,
    rows: Number(rowsFilter),
  });

  return (
    <div className="min-h-full bg-[#0f1419] pb-16">
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border-color">
        <Link
          href={ROUTES.GAME}
          className="hidden md:flex items-center gap-2 text-gray text-sm hover:text-light transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Game
        </Link>
        <h1 className="text-light text-xl font-semibold">Bet History</h1>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 md:py-6 flex flex-col gap-3 md:gap-4">
        <div className="bg-[#0f1923] border border-border-color rounded-2xl px-4 py-3 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-gray text-sm">
            <Filter size={14} />
            <span>Filters:</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray text-sm">Risk:</span>
            <select
              className="bg-[#0f1923] border border-border-color text-light text-sm rounded-lg px-3 py-1.5 outline-none cursor-pointer"
              value={riskFilter}
              onChange={(event) => setRiskFilter(event.target.value)}
            >
              <option value="">All</option>
              {config?.risks.map((risk) => (
                <option key={risk} value={risk}>
                  {risk}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray text-sm">Rows:</span>
            <select
              className="bg-[#0f1923] border border-border-color text-light text-sm rounded-lg px-3 py-1.5 outline-none cursor-pointer"
              value={rowsFilter}
              onChange={(event) => setRowsFilter(event.target.value)}
            >
              <option value="">All</option>
              {config?.rows.map((row) => (
                <option key={row} value={row}>
                  {row}
                </option>
              ))}
            </select>
          </div>
        </div>

        {isLoading && (
          <p className="text-gray text-sm text-center py-8">Loading...</p>
        )}

        {!isLoading && betsData?.items.length === 0 && (
          <p className="text-gray text-sm text-center py-8">No bets found.</p>
        )}

        {betsData?.items.map((bet) => (
          <BetCard key={bet.betId} bet={bet} />
        ))}
      </div>
    </div>
  );
}
