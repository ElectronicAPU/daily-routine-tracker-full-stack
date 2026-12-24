export type RoutineType = {
  track: string;
  weekNumber: number;
  weekTitle: string;
  dsaTopic: string;

  dayNumber: number;

  //tasks + when it's done
  englishTask: string;
  englishDoneAt: Date | null;

  dsaTask: string;
  dsaDoneAt: Date | null;

  learnTask: string;
  learnDoneAt: Date | null;

  buildTask: string;
  buildDoneAt: Date | null;
};
