import { z } from "zod";

export const zodSchema = z.object({
  email: z.email("Enter correct email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .refine(
      (val) => /[a-zA-Z]/.test(val),
      "Password must contain at least one letter",
    )
    .refine(
      (val) => /[0-9]/.test(val),
      "Password must contain at least one digit",
    ),
});
