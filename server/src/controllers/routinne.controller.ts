import type { Request, Response } from "express";
import { sendResult } from "../utils/sendResult";
import * as routineServeices from "../services/routine.service.js";

export async function addRoutine(req: Request, res: Response) {
  const result = await routineServeices.addRoutine(req.body);
  return sendResult(res, result);
}

export async function deleteRoutine(req: Request, res: Response) {
  const routineId = req.query.routineId as string;
  console.log("routineId", routineId);
  
  const result = await routineServeices.deleteRoutine(routineId);

  return sendResult(res, result);
}


export async function getAllRoutines(req: Request, res: Response){
  const result = await routineServeices.getRoutines()
  return sendResult(res, result)
}