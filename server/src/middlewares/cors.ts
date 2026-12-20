import type { Response, Request, NextFunction } from "express";
import { env } from "../config/env";

export function cors(req: Request, res: Response, next: NextFunction) {
  res.setHeader("Access-Controll-Allow-Origin", env.WEB_ORIGIN);
  res.setHeader("Access-Controll-Allow-Credentials", "true")
  res.setHeader("Access-Controll-Allow-Meethods", "GET, POST, PUT, DELETE")
  res.setHeader("Access-Controll-Allow-Headers", "Content-Type, Authorization")


  if (req.method === "OPTIONS") {
    res.sendStatus(204);
    return;
  }

  next();
}
