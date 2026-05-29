import { api } from "@/shared/api/axiosInstance";
import type { ProfileData } from "../model/types";

export async function getProfile(): Promise<ProfileData> {
  const { data } = await api.get<ProfileData>("/api/profile/me");
  return data;
}

export async function updateNickname(nickname: string): Promise<ProfileData> {
  const { data } = await api.patch<ProfileData>("/api/profile/me", {
    nickname,
  });
  return data;
}
