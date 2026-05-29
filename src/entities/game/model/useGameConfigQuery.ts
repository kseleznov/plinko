"use client";

import { useQuery } from "@tanstack/react-query";
import { getGameConfig } from "../api/game";

export function useGameConfigQuery() {
  return useQuery({
    queryKey: ["gameConfig"],
    queryFn: getGameConfig,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}
