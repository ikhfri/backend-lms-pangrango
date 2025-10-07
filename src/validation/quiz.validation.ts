import { z } from "zod";

export const createQuizSchema = z.object({
  classId: z.string().uuid(),
  title: z.string().min(1),
  type: z.enum(["MULTIPLE_CHOICE", "MULTIPLE_ANSWER", "TRUE_FALSE", "ESSAY"]),
  question: z.string().min(1),
  options: z.array(z.string()).optional(),
  correctAnswer: z.any().optional(),
});

export const attemptQuizSchema = z.object({
  quizId: z.string().uuid(),
  answer: z.any(),
});

export type CreateQuizDTO = z.infer<typeof createQuizSchema>;
export type AttemptQuizDTO = z.infer<typeof attemptQuizSchema>;
