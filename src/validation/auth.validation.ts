import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(3, "name minimal 3 karakter"),
  email: z.string().email("email tidak valid"),
  password: z.string().min(6, "password minimal 6 karakter"),
});

export const loginSchema = z.object({
  email: z.string().email("email tidak valid"),
  password: z.string().min(1, "password wajib diisi"),
});

export type RegisterDTO = z.infer<typeof registerSchema>;
export type LoginDTO = z.infer<typeof loginSchema>;
