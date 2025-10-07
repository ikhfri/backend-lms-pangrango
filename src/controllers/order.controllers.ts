import { Request, Response } from "express";
import { prisma } from "../utils/prisma";
import {
  createOrderSchema,
  uploadProofSchema,
  verifyOrderSchema,
} from "../validation/order.validation";

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { classId } = createOrderSchema.parse(req.body);

    const order = await prisma.order.create({
      data: {
        userId: req.user!.id,
        classId,
        status: "PENDING_PAYMENT",
      },
    });

    return res.status(201).json(order);
  } catch (err) {
    if (err instanceof Error) {
      return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const uploadProof = async (req: Request, res: Response) => {
  try {
    const { proofUrl } = uploadProofSchema.parse(req.body);
    const { id } = req.params;

    const order = await prisma.order.update({
      where: { id },
      data: { proofUrl },
    });

    return res.json(order);
  } catch (err) {
    if (err instanceof Error) {
      return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const verifyOrder = async (req: Request, res: Response) => {
  try {
    const { status } = verifyOrderSchema.parse(req.body);
    const { id } = req.params;

    const order = await prisma.order.update({
      where: { id },
      data: { status },
    });

    if (status === "PAID") {
      await prisma.enrollment.create({
        data: {
          userId: order.userId,
          classId: order.classId,
          status: "ENROLLED",
        },
      });
    }

    return res.json(order);
  } catch (err) {
    if (err instanceof Error) {
      return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};
