"use client";

import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../api";

export function useProfileQuery() {
  return useQuery({ queryKey: ["profile"], queryFn: getProfile });
}
