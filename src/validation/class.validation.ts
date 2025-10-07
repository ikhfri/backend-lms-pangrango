import { z } from "zod";

export const createClassSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(5),
  price: z.number().int().nonnegative(),
  schedule: z.string().refine((s) => !Number.isNaN(Date.parse(s)), {
    message: "schedule harus berupa date string valid",
  }),
  gmeetLink: z.string().url().optional(),
});



export type CreateClassDTO = z.infer<typeof createClassSchema>;
