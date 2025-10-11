import { Request, Response } from "express";
import { prisma } from "../utils/prisma";
import { createQuizSchema, attemptQuizSchema } from "../validation/quiz.validation";

// Quiz CRUD Operations

export const createQuiz = async (req: Request, res: Response) => {
    try {
        const data = createQuizSchema.parse(req.body);
        
        // Verify class exists
        const classExists = await prisma.class.findUnique({
            where: { id: data.classId }
        });
        
        if (!classExists) {
            return res.status(404).json({ message: "Class not found" });
        }

        const newQuiz = await prisma.quiz.create({
            data: {
                title: data.title,
                question: data.question,
                type: data.type,
                options: data.options,
                correctAnswer: data.correctAnswer,
                classId: data.classId
            }
        });
        
        return res.status(201).json(newQuiz);
    } catch (err) {
        if (err instanceof Error) {
            return res.status(400).json({ message: err.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const getAllQuizzes = async (req: Request, res: Response) => {
    try {
        const quizzes = await prisma.quiz.findMany({
            include: {
                class: {
                    select: {
                        id: true,
                        title: true
                    }
                },
                attempts: {
                    select: {
                        id: true,
                        userId: true,
                        score: true,
                        status: true
                    }
                }
            }
        });
        return res.status(200).json(quizzes);
    } catch (err) {
        if (err instanceof Error) {
            return res.status(400).json({ message: err.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const getQuizById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const quiz = await prisma.quiz.findUnique({
            where: { id },
            include: {
                class: {
                    select: {
                        id: true,
                        title: true
                    }
                },
                attempts: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true
                            }
                        }
                    }
                }
            }
        });
        
        if (!quiz) {
            return res.status(404).json({ message: "Quiz not found" });
        }
        
        return res.status(200).json(quiz);
    } catch (err) {
        if (err instanceof Error) {
            return res.status(400).json({ message: err.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const getQuizzesByClass = async (req: Request, res: Response) => {
    const { classId } = req.params;
    try {
        const quizzes = await prisma.quiz.findMany({
            where: { classId },
            include: {
                attempts: {
                    select: {
                        id: true,
                        userId: true,
                        score: true,
                        status: true
                    }
                }
            }
        });
        return res.status(200).json(quizzes);
    } catch (err) {
        if (err instanceof Error) {
            return res.status(400).json({ message: err.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const updateQuiz = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const data = createQuizSchema.partial().parse(req.body);
        
        const existingQuiz = await prisma.quiz.findUnique({
            where: { id }
        });
        
        if (!existingQuiz) {
            return res.status(404).json({ message: "Quiz not found" });
        }

        const updatedQuiz = await prisma.quiz.update({
            where: { id },
            data: {
                ...(data.title && { title: data.title }),
                ...(data.question && { question: data.question }),
                ...(data.type && { type: data.type }),
                ...(data.options && { options: data.options }),
                ...(data.correctAnswer && { correctAnswer: data.correctAnswer }),
                ...(data.classId && { classId: data.classId })
            }
        });
        
        return res.status(200).json(updatedQuiz);
    } catch (err) {
        if (err instanceof Error) {
            return res.status(400).json({ message: err.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const deleteQuiz = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const existingQuiz = await prisma.quiz.findUnique({
            where: { id }
        });
        
        if (!existingQuiz) {
            return res.status(404).json({ message: "Quiz not found" });
        }

        await prisma.quiz.delete({
            where: { id }
        });
        
        return res.status(200).json({ message: "Quiz deleted successfully" });
    } catch (err) {
        if (err instanceof Error) {
            return res.status(400).json({ message: err.message });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
};