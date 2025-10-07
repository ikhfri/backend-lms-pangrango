import * as express from "express";

declare global {
  namespace Express {
    interface UserPayload {
      id: string;
      role: string;
    }

    interface Request {
      user?: UserPayload;
    }
  }
}
