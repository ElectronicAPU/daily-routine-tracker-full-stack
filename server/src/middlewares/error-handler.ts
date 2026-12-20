import type { NextFunction, Request, Response } from "express";
import { fail, sendResult } from "../utils/sendResult";

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  console.error(err);
  sendResult(res, fail(500, "Internal server error."));
}
