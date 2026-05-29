"use client";

import { useProgressQuery } from "@/entities/progression";
import { useClaimDaily } from "@/features/claim-daily";

export function useProgress() {
  const { data: progress } = useProgressQuery();
  const { mutate: claimDaily, isPending: isClaiming } = useClaimDaily();

  const levelRange = progress
    ? progress.xpForNextLevel - progress.xpForCurrentLevel
    : 0;
  const xpPercent =
    progress && levelRange > 0
      ? Math.min(
          Math.round((progress.xpIntoCurrentLevel / levelRange) * 100),
          100,
        )
      : 0;
  const xpRemaining = progress ? levelRange - progress.xpIntoCurrentLevel : 0;

  return {
    progress,
    levelRange,
    xpPercent,
    xpRemaining,
    claimDaily,
    isClaiming,
  };
}
