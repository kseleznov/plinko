"use client";

import { Gift, TrendingUp, Target, Zap } from "lucide-react";
import { formatCredits } from "@/shared/lib/formatCredits";
import { useProgress } from "../model/useProgress";
import { MissionCard } from "./MissionCard";

export function ProgressWindow() {
  const {
    progress,
    levelRange,
    xpPercent,
    xpRemaining,
    claimDaily,
    isClaiming,
  } = useProgress();

  if (!progress) {
    return (
      <div className="flex h-full items-center justify-center pb-16">
        <p className="text-gray text-sm">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-[#0f1419] pb-20 px-4 pt-4">
      <div className="flex flex-col gap-4 max-w-lg mx-auto">
      <div className="bg-[#0f1923] border border-border-color rounded-2xl px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <TrendingUp size={16} className="text-green" />
            <span className="text-light font-bold">Level {progress.level}</span>
          </div>
          <span className="text-gray text-sm">
            {progress.xpIntoCurrentLevel} / {levelRange} XP
          </span>
        </div>
        <div className="h-[5px] bg-[#1a2535] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#3b82f6] rounded-full"
            style={{ width: `${xpPercent}%` }}
          />
        </div>
        <p className="text-gray text-xs mt-1.5">
          {xpRemaining} XP to level {progress.level + 1}
        </p>
      </div>

      <div className="bg-[#1a0e00] border border-orange-500/60 rounded-2xl p-4">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2">
              <Gift size={18} className="text-orange-400" />
              <span className="text-light font-bold">Daily Reward</span>
            </div>
            <p className="text-gray text-xs mt-0.5">
              Day {Math.min(progress.daily.streak + 1, 7)} of 7
            </p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 justify-end">
              <span className="w-1.5 h-1.5 rounded-full bg-green inline-block" />
              <span className="text-green font-bold text-sm">
                +{formatCredits(progress.daily.reward.credits)}
              </span>
            </div>
            <p className="text-yellow-400 text-xs mt-0.5">
              +{progress.daily.reward.xp} XP
            </p>
          </div>
        </div>
        <button
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-xl py-3 text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!progress.daily.canClaim || isClaiming}
          onClick={() => claimDaily()}
        >
          {isClaiming
            ? "Claiming..."
            : progress.daily.canClaim
              ? "Claim Now"
              : "Already Claimed"}
        </button>
        <div className="flex items-center justify-between mt-3">
          <span className="text-gray text-xs">Current streak</span>
          <div className="flex items-center gap-1">
            <Zap size={12} className="text-yellow-400" />
            <span className="text-yellow-400 text-xs font-medium">
              {progress.daily.streak} days
            </span>
          </div>
        </div>
      </div>

      {progress.missions.daily.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Target size={16} className="text-green" />
            <span className="text-light font-bold">Daily Missions</span>
          </div>
          <div className="flex flex-col gap-3">
            {progress.missions.daily.map((m) => (
              <MissionCard key={m.id} mission={m} />
            ))}
          </div>
        </div>
      )}

      {progress.missions.starter.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Zap size={16} className="text-yellow-400" />
            <span className="text-light font-bold">Starter Missions</span>
          </div>
          <div className="flex flex-col gap-3">
            {progress.missions.starter.map((m) => (
              <MissionCard key={m.id} mission={m} />
            ))}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
