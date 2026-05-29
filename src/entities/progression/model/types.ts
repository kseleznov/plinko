export interface Mission {
  id: string;
  title: string;
  description: string;
  target: number;
  progress: number;
  status: string;
  creditReward: string;
  xpReward: number;
  claimable: boolean;
  type: string;
}

export interface ProgressData {
  level: number;
  xp: number;
  xpForCurrentLevel: number;
  xpForNextLevel: number;
  xpIntoCurrentLevel: number;
  daily: {
    streak: number;
    canClaim: boolean;
    reward: {
      credits: string;
      xp: number;
    };
  };
  missions: {
    daily: Mission[];
    starter: Mission[];
  };
}
