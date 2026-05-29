import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver } from "react-hook-form";
import { zodSchema } from "./zodSchema";
import { useAuthStore } from "./authStore";
import { ROUTES } from "@/shared/config/routes";
import { ENDPOINT, ERROR_MESSAGE, ERROR_STATUS } from "./constants";
import { toast } from "sonner";
import type { AuthSchema } from "./types";

interface UseAuthProps {
  type: "sign-in" | "sign-up";
}

export function useAuth({ type }: UseAuthProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { setAccessToken } = useAuthStore();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthSchema>({
    resolver: zodResolver(zodSchema) as Resolver<AuthSchema>,
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = handleSubmit(async (data: AuthSchema) => {
    setIsLoading(true);

    try {
      const response = await fetch(ENDPOINT[type], {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email, password: data.password }),
      });

      if (response.status === ERROR_STATUS[type]) {
        toast.error(ERROR_MESSAGE[type]);
        return;
      }

      if (response.ok) {
        const result = await response.json();
        setAccessToken(result.accessToken);
        router.push(ROUTES.GAME);
      }
    } finally {
      setIsLoading(false);
    }
  });

  return {
    errors,
    register,
    onSubmit,
    isLoading,
  };
}
