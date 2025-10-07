import { z } from "zod";

export const createOrderSchema = z.object({
  classId: z.string().uuid(),
});

export const uploadProofSchema = z.object({
  proofUrl: z.string().url(),
});

export const verifyOrderSchema = z.object({
  status: z.enum(["PAID", "REJECTED"]),
});

export type CreateOrderDTO = z.infer<typeof createOrderSchema>;
export type UploadProofDTO = z.infer<typeof uploadProofSchema>;
export type VerifyOrderDTO = z.infer<typeof verifyOrderSchema>;
