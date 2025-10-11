import { Request, Response } from "express";
import { prisma } from "../utils/prisma";
import { attemptQuizSchema, gradeAttemptSchema } from "../validation/quiz.validation";

export const createAttempt = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "User not authenticated" });
        }

        const data = attemptQuizSchema.parse(req.body);
        
        const quiz = await prisma.quiz.findUnique({
            where: { id: data.quizId }
        });
        
        if (!quiz) {
            return res.status(404).json({ message: "Quiz not found" });
        }

        let score = 0;
        let status = "PENDING";
        
        if (quiz.type !== "ESSAY") {
            if (quiz.type === "MULTIPLE_CHOICE" || quiz.type === "TRUE_FALSE") {
                score = JSON.stringify(quiz.correctAnswer) === JSON.stringify(data.answer) ? 100 : 0;
            } else if (quiz.type === "MULTIPLE_ANSWER") {
                const correctAnswers = quiz.correctAnswer as string[];
                const userAnswers = data.answer as string[];
                
                if (correctAnswers && userAnswers) {
                    const correctCount = userAnswers.filter(answer => correctAnswers.includes(answer)).length;
                    const incorrectCount = userAnswers.filter(answer => !correctAnswers.includes(answer)).length;
                    score = Math.max(0, (correctCount - incorrectCount) / correctAnswers.length * 100);
                }
            }
            status = score >= 85 ? "PASSED" : "FAILED"; 
        }

        const attempt = await prisma.quizAttempt.create({
            data: {
                quizId: data.quizId,
                userId: req.user.id,
                answer: data.answer,
                score: Math.round(score),
                status: status as any
            }
        });
        
        return res.status(201).json(attempt);
    } catch (err) {
        if (err instanceof Error) {
            return res.status(400).json({ message: err.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const getAllAttempts = async (req: Request, res: Response) => {
    try {
        const attempts = await prisma.quizAttempt.findMany({
            include: {
                quiz: {
                    select: {
                        id: true,
                        title: true,
                        type: true,
                        class: {
                            select: {
                                id: true,
                                title: true
                            }
                        }
                    }
                },
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            }
        });
        return res.status(200).json(attempts);
    } catch (err) {
        if (err instanceof Error) {
            return res.status(400).json({ message: err.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const getAttemptById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const attempt = await prisma.quizAttempt.findUnique({
            where: { id },
            include: {
                quiz: {
                    include: {
                        class: {
                            select: {
                                id: true,
                                title: true
                            }
                        }
                    }
                },
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            }
        });
        
        if (!attempt) {
            return res.status(404).json({ message: "Attempt not found" });
        }
        
        return res.status(200).json(attempt);
    } catch (err) {
        if (err instanceof Error) {
            return res.status(400).json({ message: err.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
};



export const getAttemptsByUser = async (req: Request, res: Response) => {
    const { userId } = req.params;
    try {
        const attempts = await prisma.quizAttempt.findMany({
            where: { userId },
            include: {
                quiz: {
                    select: {
                        id: true,
                        title: true,
                        type: true,
                        class: {
                            select: {
                                id: true,
                                title: true
                            }
                        }
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
        return res.status(200).json(attempts);
    } catch (err) {
        if (err instanceof Error) {
            return res.status(400).json({ message: err.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const getAttemptsByQuiz = async (req: Request, res: Response) => {
    const { quizId } = req.params;
    try {
        const attempts = await prisma.quizAttempt.findMany({
            where: { quizId },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
        return res.status(200).json(attempts);
    } catch (err) {
        if (err instanceof Error) {
            return res.status(400).json({ message: err.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const getUserAttempts = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "User not authenticated" });
        }

        const attempts = await prisma.quizAttempt.findMany({
            where: { userId: req.user.id },
            include: {
                quiz: {
                    select: {
                        id: true,
                        title: true,
                        type: true,
                        class: {
                            select: {
                                id: true,
                                title: true
                            }
                        }
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
        return res.status(200).json(attempts);
    } catch (err) {
        if (err instanceof Error) {
            return res.status(400).json({ message: err.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const gradeAttempt = async (req: Request, res: Response) => {
    const { id } = req.params;
    
    try {
        if (!req.user) {
            return res.status(401).json({ message: "User not authenticated" });
        }

        const data = gradeAttemptSchema.parse(req.body);

        const existingAttempt = await prisma.quizAttempt.findUnique({
            where: { id }
        });
        
        if (!existingAttempt) {
            return res.status(404).json({ message: "Attempt not found" });
        }

        const updatedAttempt = await prisma.quizAttempt.update({
            where: { id },
            data: {
                score: data.score !== undefined ? data.score : existingAttempt.score,
                status: data.status || existingAttempt.status,
                comment: data.comment !== undefined ? data.comment : existingAttempt.comment,
                gradedBy: req.user.id
            }
        });
        
        return res.status(200).json(updatedAttempt);
    } catch (err) {
        if (err instanceof Error) {
            return res.status(400).json({ message: err.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const deleteAttempt = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const existingAttempt = await prisma.quizAttempt.findUnique({
            where: { id }
        });
        
        if (!existingAttempt) {
            return res.status(404).json({ message: "Attempt not found" });
        }

        await prisma.quizAttempt.delete({
            where: { id }
        });
        
        return res.status(200).json({ message: "Attempt deleted successfully" });
    } catch (err) {
        if (err instanceof Error) {
            return res.status(400).json({ message: err.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
};