"use client";

import { useQuery } from "@tanstack/react-query";
import { getBets } from "../api/bets";
import type { BetsQueryParams } from "./types";

export function useBetsQuery(params?: BetsQueryParams) {
  return useQuery({
    queryKey: ["bets", params],
    queryFn: () => getBets(params),
  });
}
