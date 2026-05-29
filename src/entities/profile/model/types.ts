export interface ProfileData {
  id: string;
  email: string;
  nickname: string;
  avatarUrl: string;
  balance: string;
  progression: {
    level: number;
    xp: number;
    xpForCurrentLevel: number;
    xpForNextLevel: number;
    xpIntoCurrentLevel: number;
    dailyStreak: number;
  };
}
