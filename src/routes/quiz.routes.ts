import { Router } from "express";
import {
    createQuiz,
    getAllQuizzes,
    getQuizById,
    getQuizzesByClass,
    updateQuiz,
    deleteQuiz
} from "../controllers/quiz.controllers";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

// Quiz CRUD routes
router.post("/",  createQuiz);                    // Create quiz
router.get("/",  getAllQuizzes);                 // Get all quizzes
router.get("/:id",  getQuizById);                // Get quiz by ID
router.get("/class/:classId",  getQuizzesByClass); // Get quizzes by class
router.put("/:id",  updateQuiz);                 // Update quiz
router.delete("/:id",  deleteQuiz);              // Delete quiz

export default router;
