import { api } from "@/shared/api/axiosInstance";
import type { BetsQueryParams, BetsResponse } from "../model/types";

export async function getBets(params?: BetsQueryParams): Promise<BetsResponse> {
  const { risk, rows } = params ?? {};

  const { data } = await api.get<BetsResponse>("/api/bets", {
    params: {
      ...(risk && { risk }),
      ...(rows && { rows }),
    },
  });
  return data;
}
