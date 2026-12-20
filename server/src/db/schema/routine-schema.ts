import { pgTable, uuid } from "drizzle-orm/pg-core";

export const routines = pgTable("routines", {
  id: uuid().notNull().primaryKey().defaultRandom(),
});

export type Routine = typeof routines.$inferSelect;
export type newRoutine = typeof routines.$inferInsert;
