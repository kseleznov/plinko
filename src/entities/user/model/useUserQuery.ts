"use client";

import { useQuery } from "@tanstack/react-query";
import { getUser } from "../api/user";

export function useUserQuery() {
  return useQuery({
    queryKey: ["user"],
    queryFn: getUser,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}
