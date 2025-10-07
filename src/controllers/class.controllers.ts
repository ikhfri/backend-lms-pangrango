import { Request, Response } from "express";
import { prisma } from "../utils/prisma";
import { createClassSchema } from "../validation/class.validation";

export const getClasses = async (req: Request, res: Response) => {
  const classes = await prisma.class.findMany();
  return res.json(classes);
};

export const createClass = async (req: Request, res: Response) => {
  try {
    const data = createClassSchema.parse(req.body);

    const newClass = await prisma.class.create({
      data: {
        title: data.title,
        description: data.description,
        price: data.price,
        schedule: new Date(data.schedule),
        gmeetLink: data.gmeetLink,
      },
    });

    return res.status(201).json(newClass);
  } catch (err) {
    if (err instanceof Error) {
      return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};

