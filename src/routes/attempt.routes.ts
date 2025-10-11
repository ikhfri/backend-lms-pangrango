import { Router } from "express";
import {
    createAttempt,
    getAllAttempts,
    getAttemptById,
    getAttemptsByUser,
    getAttemptsByQuiz,
    getUserAttempts,
    gradeAttempt,
    deleteAttempt
} from "../controllers/attempt.controllers";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", createAttempt);                     
router.get("/", getAllAttempts);                    
router.get("/my", getUserAttempts);                 
router.get("/:id", getAttemptById);                 
router.get("/user/:userId", getAttemptsByUser);     
router.get("/quiz/:quizId", getAttemptsByQuiz);     
router.put("/:id/grade", gradeAttempt);             
router.delete("/:id", deleteAttempt);               

export default router;
