import { api } from "@/shared/api/axiosInstance";
import type { User } from "../model/types";

export async function getUser(): Promise<User> {
  const response = await api.get("/api/users/me");

  return response.data;
}
