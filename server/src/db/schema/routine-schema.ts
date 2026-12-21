import { sql } from "drizzle-orm";
import {
  check,
  date,
  integer,
  pgTable,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { timestamps } from "./timestamps";

export const routines = pgTable(
  "routines",
  {
    id: uuid("id").notNull().primaryKey().defaultRandom(),
    track: varchar("track", { length: 100 }).notNull(),
    weekNumber: integer("week_number").notNull(),
    weekTitle: varchar("week_title", { length: 200 }).notNull(),
    dsaTopic: varchar("dsa_topic", { length: 200 }).notNull(),

    dayNumber: integer("day_number").notNull().unique(),

    //tasks + when it's done
    englishTask: varchar("english_task", { length: 300 }).notNull(),
    englishDoneAt: timestamp("english_done_at", { withTimezone: true }),

    dsaTask: varchar("dsa_task", { length: 300 }).notNull(),
    dsaDoneAt: timestamp("dsa_done_at", { withTimezone: true }),

    learnTask: varchar("learn_task", { length: 300 }).notNull(),
    learnDoneAt: timestamp("learn_done_at", { withTimezone: true }),

    buildTask: varchar("build_task", { length: 300 }).notNull(),
    buildDoneAt: timestamp("build_done_at", { withTimezone: true }),
    ...timestamps,
  },
  (table) => [
    check("day_number_positive", sql`${table.dayNumber} >= 1`),
    check("week_number_positive", sql`${table.weekNumber} >= 1`),
  ],
);

export const settings = pgTable(
  "settings",
  {
    id: integer("id").primaryKey().default(1),
    startDate: date("start_date"),
  },
  (table) => [check("settings_singleton", sql`${table.id} = 1`)],
);

export type Routine = typeof routines.$inferSelect;
export type newRoutine = typeof routines.$inferInsert;
