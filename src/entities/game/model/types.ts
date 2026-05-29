export interface GameConfig {
  rows: number[];
  risks: string[];
  minBet: string;
  maxBet: string;
  payoutTables: Record<string, Record<number, number[]>>;
}
