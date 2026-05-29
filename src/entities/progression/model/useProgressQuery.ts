"use client";

import { useQuery } from "@tanstack/react-query";
import { getProgress } from "../api";

export function useProgressQuery() {
  return useQuery({
    queryKey: ["progress"],
    queryFn: getProgress,
  });
}
