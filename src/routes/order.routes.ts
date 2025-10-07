import express from "express";
import {
  createOrder,
  uploadProof,
  verifyOrder,
} from "../controllers/order.controllers";
import { authenticate, authorize } from "../middlewares/auth.middleware";

const router = express.Router();

router.post("/", authenticate, authorize("STUDENT"), createOrder);
router.put("/:id/proof", authenticate, authorize("STUDENT"), uploadProof);

router.put("/:id/verify", authenticate, authorize("ADMIN"), verifyOrder);

export default router;
