import { eq, inArray } from "drizzle-orm";
import { db } from "../db";
import { routines } from "../db/schema";
import { RoutineType } from "../types/routine.types";
import { fail, success } from "../utils/sendResult";

// body: one day or many days, e.g. [{ dayNumber: 1, ... }, { dayNumber: 2, ... }]
export async function addRoutine(body: RoutineType[]) {
  if (!Array.isArray(body) || body.length === 0) {
    return fail(400, "Please provide at least one routine.");
  }

  const dayNumbers = body.map((routine) => routine.dayNumber);

  // Same day twice in this request
  if (new Set(dayNumbers).size !== dayNumbers.length) {
    return fail(400, "Same day number is sent more than once.");
  }

  // Days already saved in the database
  const existingRoutines = await db
    .select({ dayNumber: routines.dayNumber })
    .from(routines)
    .where(inArray(routines.dayNumber, dayNumbers));

  if (existingRoutines.length) {
    const days = existingRoutines
      .map((routine) => routine.dayNumber)
      .join(", ");
    return fail(409, `Day ${days} already exists.`);
  }

  const values = body.map((routine) => ({
    track: routine.track,
    weekNumber: routine.weekNumber,
    weekTitle: routine.weekTitle,
    dsaTopic: routine.dsaTopic,
    dayNumber: routine.dayNumber,
    englishTask: routine.englishTask,
    englishDoneAt: routine.englishDoneAt
      ? new Date(routine.englishDoneAt)
      : null,
    dsaTask: routine.dsaTask,
    dsaDoneAt: routine.dsaDoneAt ? new Date(routine.dsaDoneAt) : null,
    learnTask: routine.learnTask,
    learnDoneAt: routine.learnDoneAt ? new Date(routine.learnDoneAt) : null,
    buildTask: routine.buildTask,
    buildDoneAt: routine.buildDoneAt ? new Date(routine.buildDoneAt) : null,
  }));

  // One insert for all rows: if one fails, none are saved
  const newRoutines = await db.insert(routines).values(values).returning();

  return success(newRoutines, 201);
}

export async function deleteRoutine(routineId: string) {
  if (!routineId) return fail(404, "Routine ID not found.");

  const [deletedRoutine] = await db
    .delete(routines)
    .where(eq(routines.id, routineId))
    .returning();

    if(!deletedRoutine) return fail(404, "Routine not found.")

    return success(deletedRoutine, 201)
}


export async function getRoutines() {
    const allRoutines = await db.select().from(routines)

    return success(allRoutines, 200)
}