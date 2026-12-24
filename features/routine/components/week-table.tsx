import { Check } from "lucide-react";
import { CornerTicks } from "@/components/shared/corner-ticks";
import { SLOTS, type Slot } from "../constants";
import type { Routine } from "../types";
import { formatDoneDate, getDayDate, getWeekday } from "../utils";

// Day | 4 slots | Done on
const COLUMNS = "md:grid-cols-[88px_repeat(4,minmax(0,1fr))_170px]";

type Props = {
  days: Routine[];
  startDate: string;
  onToggle: (dayNumber: number, slot: Slot) => void;
};

export default function WeekTable({ days, startDate, onToggle }: Props) {
  const week = days[0];

  return (
    <section>
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <h2 className="display text-3xl md:text-4xl">
          Week {week.weekNumber}: {week.weekTitle}
        </h2>
        <p className="mono-label flex items-center gap-2 text-muted-foreground">
          <span className="size-1.5 rounded-full bg-accent" />
          DSA · {week.dsaTopic}
        </p>
      </div>

      <div className="relative mt-6 border bg-card">
        <CornerTicks />

        {/* Column titles (desktop only) */}
        <div
          className={`mono-label hidden gap-6 px-5 py-3 text-muted-foreground md:grid ${COLUMNS}`}
        >
          <span>Day</span>
          {SLOTS.map((slot) => (
            <span key={slot.label}>
              {slot.time} {slot.label}
            </span>
          ))}
          <span>Done on</span>
        </div>

        {days.map((day) => (
          <DayRow
            key={day.id}
            day={day}
            startDate={startDate}
            onToggle={onToggle}
          />
        ))}
      </div>
    </section>
  );
}

type DayRowProps = {
  day: Routine;
  startDate: string;
  onToggle: (dayNumber: number, slot: Slot) => void;
};

function DayRow({ day, startDate, onToggle }: DayRowProps) {
  const doneSlots = SLOTS.filter((slot) => day[slot.doneAt]);
  const date = getDayDate(day.dayNumber, startDate);

  return (
    <div className={`grid gap-4 border-t px-5 py-5 md:gap-6 ${COLUMNS}`}>
      <div className="flex items-baseline gap-2 md:block">
        <p className="font-semibold">Day {day.dayNumber}</p>
        <p className="mono-label text-muted-foreground md:mt-1">
          {getWeekday(day.dayNumber, startDate)}
          {date && ` · ${date}`}
        </p>
      </div>

      {SLOTS.map((slot) => (
        <SlotCheckbox
          key={slot.label}
          slot={slot}
          task={day[slot.task]}
          done={Boolean(day[slot.doneAt])}
          onToggle={() => onToggle(day.dayNumber, slot)}
        />
      ))}

      <div className="flex flex-wrap content-start gap-1.5">
        {doneSlots.length === 0 && (
          <span className="text-sm text-muted-foreground">Nothing yet</span>
        )}

        {doneSlots.map((slot) => (
          <span
            key={slot.label}
            className="mono-label flex items-center gap-1.5 border bg-muted px-2 py-1 whitespace-nowrap"
          >
            <span className="size-1.5 rounded-full bg-accent" />
            {slot.label} · {formatDoneDate(day[slot.doneAt]!)}
          </span>
        ))}
      </div>
    </div>
  );
}

type SlotCheckboxProps = {
  slot: Slot;
  task: string;
  done: boolean;
  onToggle: () => void;
};

function SlotCheckbox({ slot, task, done, onToggle }: SlotCheckboxProps) {
  return (
    <label className="group flex items-start gap-3">
      <input
        type="checkbox"
        checked={done}
        onChange={onToggle}
        className="peer sr-only"
      />

      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-sm border border-foreground/30 transition-colors group-hover:border-foreground/60 peer-checked:border-accent peer-checked:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
        {done && (
          <Check className="size-3.5 text-accent-foreground" strokeWidth={3} />
        )}
      </span>

      <span>
        <span className="mono-label block text-muted-foreground md:hidden">
          {slot.time} {slot.label}
        </span>
        <span className={done ? "text-muted-foreground" : ""}>{task}</span>
      </span>
    </label>
  );
}
