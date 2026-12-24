import type { Routine } from "./types";

// Sample data until the API is connected.
// Each day is [english, dsa, learn, build].
const WEEKS = [
  {
    track: "TypeScript",
    weekTitle: "TypeScript basics",
    dsaTopic: "Arrays and hashing",
    days: [
      ["Shadow a 2 minute tech talk", "Two Sum", "Setup, tsconfig, basic types", "Set up a TS project, convert one small JS file"],
      ["Explain basic types aloud, record", "Contains Duplicate", "type vs interface, object types", "Type the data models of a crypto app"],
      ["Answer: Tell me about yourself", "Valid Anagram", "Unions, literal types, narrowing", "A function that handles string or number input safely"],
      ["Talk 5 minutes on your job", "Group Anagrams", "Typed functions, optional and default params", "Add types to 5 functions from your own code"],
      ["Weekly standup aloud", "Top K Frequent Elements", "Generics intro", "A generic groupBy helper"],
      ["Record a 3 minute weekly recap", "Product of Array Except Self", "Review: types, unions, generics", "Finish and push the TS project"],
      ["Rest: listen to a tech podcast", "Redo the 2 hardest problems", "Read: TS handbook, Everyday types", "Write a short README"],
    ],
  },
  {
    track: "TypeScript",
    weekTitle: "Advanced types",
    dsaTopic: "Two pointers",
    days: [
      ["Explain generics aloud, record", "Valid Palindrome", "Generic constraints, keyof", "A typed fetch helper"],
      ["Describe a bug you fixed", "Two Sum II", "Utility types: Partial, Pick, Omit", "Refactor models with utility types"],
      ["Answer: Why this role?", "3Sum", "Mapped and conditional types", "A type-safe event emitter"],
      ["Talk through your project design", "Container With Most Water", "Type guards and assertion functions", "Validate API responses with guards"],
      ["Weekly standup aloud", "Trapping Rain Water", "Modules and declaration files", "Write types for a small JS library"],
      ["Record a 3 minute weekly recap", "Move Zeroes", "Review: advanced types", "Polish and push"],
      ["Rest: listen to a tech podcast", "Redo the 2 hardest problems", "Read: TS handbook, Narrowing", "Plan next week"],
    ],
  },
  {
    track: "Node and Express",
    weekTitle: "Node and Express basics",
    dsaTopic: "Sliding window",
    days: [
      ["Explain the event loop aloud", "Best Time to Buy and Sell Stock", "Node modules, fs, path", "A CLI that reads a JSON file"],
      ["Describe a REST API you used", "Longest Substring Without Repeating", "Express routes and middleware", "A small notes API"],
      ["Answer: Your biggest challenge?", "Longest Repeating Character Replacement", "Error handling middleware", "Add errors and 404 to the notes API"],
      ["Talk 5 minutes on async code", "Permutation in String", "Validation with zod", "Validate every notes API input"],
      ["Weekly standup aloud", "Minimum Window Substring", "Env vars and config", "Move secrets to .env"],
    ],
  },
  {
    track: "PostgreSQL",
    weekTitle: "SQL fundamentals",
    dsaTopic: "Stack",
    days: [
      ["Explain a JOIN aloud", "Valid Parentheses", "Tables, keys, constraints", "Design tables for the notes app"],
      ["Describe your database choices", "Min Stack", "SELECT, WHERE, ORDER BY", "Write 10 queries on sample data"],
      ["Answer: SQL vs NoSQL?", "Evaluate Reverse Polish Notation", "JOINs and GROUP BY", "A weekly report query"],
    ],
  },
];

let dayNumber = 0;

export const SAMPLE_ROUTINES: Routine[] = WEEKS.flatMap((week, index) =>
  week.days.map(([english, dsa, learn, build]) => {
    dayNumber++;
    return {
      id: String(dayNumber),
      track: week.track,
      weekNumber: index + 1,
      weekTitle: week.weekTitle,
      dsaTopic: week.dsaTopic,
      dayNumber,
      englishTask: english,
      englishDoneAt: null,
      dsaTask: dsa,
      dsaDoneAt: null,
      learnTask: learn,
      learnDoneAt: null,
      buildTask: build,
      buildDoneAt: null,
    };
  }),
);

// A few ticked slots, so the "Done on" column has something to show
SAMPLE_ROUTINES[0].englishDoneAt = "2026-12-21T12:00:00Z";
SAMPLE_ROUTINES[0].dsaDoneAt = "2026-12-20T12:00:00Z";
SAMPLE_ROUTINES[1].dsaDoneAt = "2026-12-21T12:00:00Z";
