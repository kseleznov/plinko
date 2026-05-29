import z from "zod";
import { zodSchema } from "./zodSchema";

export type AuthSchema = z.infer<typeof zodSchema>;
