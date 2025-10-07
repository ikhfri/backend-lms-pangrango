import express from "express";
import { createClass, getClasses } from "../controllers/class.controllers";
import { authenticate, authorize } from "../middlewares/auth.middleware";

const router = express.Router();

router.get("/", getClasses); 
router.post("/", authenticate,authorize("ADMIN"), createClass); 
router.put("/:id", authenticate,authorize("ADMIN"), createClass); 

export default router;
