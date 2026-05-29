import { api } from "@/shared/api/axiosInstance";
import type { ProgressData } from "../model/types";

export async function getProgress(): Promise<ProgressData> {
  const { data } = await api.get<ProgressData>("/api/progression/me");
  return data;
}

export async function claimDaily() {
  const { data } = await api.post("/api/progression/daily/claim");
  return data;
}
