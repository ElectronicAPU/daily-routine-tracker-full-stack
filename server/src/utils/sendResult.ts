import type { Response } from "express";
import { ResultTypes } from "../types/result.types";

export function sendResult<T>(res: Response, result: ResultTypes<T>) {
  if (!result.success) {
    return res.status(result.status).json({
      success: false,
      status: result.status,
      error: result.error,
    });
  }

  return res.status(result.status).json({
    success: true,
    status: result.status,
    data: result.data,
  });
}

export function fail(status: number, error: string): ResultTypes<never> {
  return { success: false, status, error };
}

export function success<T>(data: T, status = 200): ResultTypes<T> {
  return { success: true, status, data };
}
