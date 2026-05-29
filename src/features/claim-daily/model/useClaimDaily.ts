"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { claimDaily } from "@/entities/progression";

export function useClaimDaily() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: claimDaily,
    onSuccess: (data) => {
      queryClient.setQueryData(["progress"], data.progression);
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
}
