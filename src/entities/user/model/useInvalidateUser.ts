import { useQueryClient } from "@tanstack/react-query";

export function useInvalidateUser() {
  const queryClient = useQueryClient();

  return () => queryClient.invalidateQueries({ queryKey: ["user"] });
}
