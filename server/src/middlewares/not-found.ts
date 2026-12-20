import type { Request, Response } from "express";
import { fail, sendResult } from "../utils/sendResult";

export function notFound(req: Request, res: Response) {
  sendResult(res, fail(404, "API not found."));
}
