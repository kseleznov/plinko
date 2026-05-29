import type { ProfileData } from "@/entities/profile";

export function useProfileCard(profile?: ProfileData) {
  if (!profile) {
    return {
      levelRange: 0,
      xpPercent: 0,
      initial: "?",
      formattedBalance: "0.00",
    };
  }

  const { progression } = profile;
  const levelRange = progression.xpForNextLevel - progression.xpForCurrentLevel;
  const xpPercent =
    levelRange > 0
      ? Math.min(
          Math.round((progression.xpIntoCurrentLevel / levelRange) * 100),
          100,
        )
      : 0;
  const initial = profile.nickname?.[0]?.toUpperCase() ?? "?";
  const balanceNum = parseFloat(profile.balance);
  const formattedBalance = isNaN(balanceNum)
    ? profile.balance
    : balanceNum.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });

  return { levelRange, xpPercent, initial, formattedBalance };
}
