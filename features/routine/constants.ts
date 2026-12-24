// The tabs
export const TRACKS = [
  "TypeScript",
  "Node and Express",
  "PostgreSQL",
  "MongoDB",
  "Next.js",
  "Full project",
];

// The 4 slots of a day, and which Routine fields they read
export const SLOTS = [
  { label: "English", time: "8:20 AM", task: "englishTask", doneAt: "englishDoneAt" },
  { label: "DSA", time: "10 AM", task: "dsaTask", doneAt: "dsaDoneAt" },
  { label: "Learn", time: "3:30 PM", task: "learnTask", doneAt: "learnDoneAt" },
  { label: "Build", time: "11 PM", task: "buildTask", doneAt: "buildDoneAt" },
] as const;

export type Slot = (typeof SLOTS)[number];

// Used when no start date is picked: Day 1 is a Monday
export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
