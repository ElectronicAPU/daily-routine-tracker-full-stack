CREATE TABLE "routines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"track" varchar(100) NOT NULL,
	"week_number" integer NOT NULL,
	"week_title" varchar(200) NOT NULL,
	"dsa_topic" varchar(200) NOT NULL,
	"day_number" integer NOT NULL,
	"english_task" varchar(300) NOT NULL,
	"english_done_at" timestamp with time zone,
	"dsa_task" varchar(300) NOT NULL,
	"dsa_done_at" timestamp with time zone,
	"learn_task" varchar(300) NOT NULL,
	"learn_done_at" timestamp with time zone,
	"build_task" varchar(300) NOT NULL,
	"build_done_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "routines_day_number_unique" UNIQUE("day_number"),
	CONSTRAINT "day_number_positive" CHECK ("routines"."day_number" >= 1),
	CONSTRAINT "week_number_positive" CHECK ("routines"."week_number" >= 1)
);
--> statement-breakpoint
CREATE TABLE "settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"start_date" date,
	CONSTRAINT "settings_singleton" CHECK ("settings"."id" = 1)
);
