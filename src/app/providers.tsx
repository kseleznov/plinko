"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { configureApi } from "@/shared/api/apiConfig";
import { useAuthStore } from "@/features/auth";
import { ROUTES } from "@/shared/config/routes";

configureApi({
  getToken: () => useAuthStore.getState().accessToken,
  setToken: (token) => useAuthStore.getState().setAccessToken(token),
  onUnauthorized: () => {
    useAuthStore.getState().clearSession();
    window.location.href = ROUTES.SIGN_IN;
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
