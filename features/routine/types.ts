// Same fields as the `routines` table in server/src/db/schema/routine-schema.ts
export type Routine = {
  id: string;
  track: string;
  weekNumber: number;
  weekTitle: string;
  dsaTopic: string;
  dayNumber: number;

  englishTask: string;
  englishDoneAt: string | null; // null = not done yet

  dsaTask: string;
  dsaDoneAt: string | null;

  learnTask: string;
  learnDoneAt: string | null;

  buildTask: string;
  buildDoneAt: string | null;
};
