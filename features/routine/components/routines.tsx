"use client";

import { useState } from "react";
import { SLOTS, TRACKS, type Slot } from "../constants";
import { SAMPLE_ROUTINES } from "../data";
import type { Routine } from "../types";
import AddRoutineModal from "./add-routine-modal";
import ProgressPanel from "./progress-panel";
import RoutineActions from "./routine-actions";
import TrackTabs from "./track-tabs";
import WeekTable from "./week-table";

export default function Routines() {
  const [routines, setRoutines] = useState(SAMPLE_ROUTINES);
  const [startDate, setStartDate] = useState("");
  const [activeTrack, setActiveTrack] = useState(TRACKS[0]);

  // Progress over all tracks
  const totalSlots = routines.length * SLOTS.length;
  const doneSlots = routines.reduce(
    (count, day) => count + SLOTS.filter((slot) => day[slot.doneAt]).length,
    0,
  );

  // Days of the selected tab, split into weeks
  const trackDays = routines.filter((day) => day.track === activeTrack);
  const weekNumbers = [...new Set(trackDays.map((day) => day.weekNumber))];
  const weeks = weekNumbers.map((n) => trackDays.filter((day) => day.weekNumber === n));

  // Tick saves today's date, untick clears it
  function toggleSlot(dayNumber: number, slot: Slot) {
    setRoutines((prev) =>
      prev.map((day) =>
        day.dayNumber === dayNumber
          ? { ...day, [slot.doneAt]: day[slot.doneAt] ? null : new Date().toISOString() }
          : day,
      ),
    );
  }

  // Add a day from the form, then show its tab
  function addRoutine(routine: Routine) {
    setRoutines((prev) => [...prev, routine].sort((a, b) => a.dayNumber - b.dayNumber));
    setActiveTrack(routine.track);
  }

  return (
    <>
      <TrackTabs activeTrack={activeTrack} onChange={setActiveTrack}>
        <RoutineActions />
      </TrackTabs>

      <AddRoutineModal routines={routines} onAdd={addRoutine} />

      {/* Tables on the left, date + progress on the right (on top below xl) */}
      <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 xl:grid-cols-[minmax(0,1fr)_280px]">
        <aside className="xl:order-2">
          <div className="xl:sticky xl:top-36">
            <ProgressPanel
              startDate={startDate}
              onStartDateChange={setStartDate}
              doneSlots={doneSlots}
              totalSlots={totalSlots}
            />
          </div>
        </aside>

        <div className="flex min-w-0 flex-col gap-14 xl:order-1">
          {weeks.map((days) => (
            <WeekTable key={days[0].weekNumber} days={days} startDate={startDate} onToggle={toggleSlot} />
          ))}

          {weeks.length === 0 && (
            <p className="border border-dashed py-16 text-center text-muted-foreground">
              No weeks added for {activeTrack} yet.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
