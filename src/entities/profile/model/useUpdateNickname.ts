"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateNickname } from "../api";

export function useUpdateNickname() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateNickname,
    onSuccess: (data) => {
      queryClient.setQueryData(["profile"], data);
    },
  });
}
