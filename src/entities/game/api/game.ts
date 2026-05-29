import { api } from "@/shared/api/axiosInstance";
import type { GameConfig } from "../model/types";

export async function getGameConfig(): Promise<GameConfig> {
  const { data } = await api.get<GameConfig>("/api/game/config");

  return data;
}
