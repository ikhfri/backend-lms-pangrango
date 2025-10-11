import { z } from "zod";

export const createQuizSchema = z.object({
  classId: z.string().uuid(),
  title: z.string().min(1),
  type: z.enum(["MULTIPLE_CHOICE", "MULTIPLE_ANSWER", "TRUE_FALSE", "ESSAY"]),
  question: z.string().min(1),
  options: z.array(z.string()).optional(),
  correctAnswer: z.any().optional(),
});

export const updateQuizSchema = z.object({
  classId: z.string().uuid().optional(),
  title: z.string().min(1).optional(),
  type: z.enum(["MULTIPLE_CHOICE", "MULTIPLE_ANSWER", "TRUE_FALSE", "ESSAY"]).optional(),
  question: z.string().min(1).optional(),
  options: z.array(z.string()).optional(),
  correctAnswer: z.any().optional(),
});

export const attemptQuizSchema = z.object({
  quizId: z.string().uuid(),
  answer: z.any(),
});

export const gradeAttemptSchema = z.object({
  score: z.number().min(0).max(100).optional(),
  status: z.enum(["PENDING", "PASSED", "FAILED"]).optional(),
  comment: z.string().optional(),
});

export type CreateQuizDTO = z.infer<typeof createQuizSchema>;
export type UpdateQuizDTO = z.infer<typeof updateQuizSchema>;
export type AttemptQuizDTO = z.infer<typeof attemptQuizSchema>;
export type GradeAttemptDTO = z.infer<typeof gradeAttemptSchema>;
