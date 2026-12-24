"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { ModalLayout } from "@/components/layouts/modal-layout";
import { useUiStore } from "@/store/ui.store";
import { SLOTS, TRACKS } from "../constants";
import type { Routine } from "../types";

type Props = {
  routines: Routine[];
  onAdd: (routine: Routine) => void;
};

export default function AddRoutineModal({ routines, onAdd }: Props) {
  const isOpen = useUiStore((state) => state.modal === "routine");
  const closeModal = useUiStore((state) => state.closeModal);

  return (
    <ModalLayout
      open={isOpen}
      onClose={closeModal}
      eyebrow="New day"
      title="Add a routine day"
      description="Fill the week details once, then add its days one by one."
      maxWidth="max-w-2xl"
    >
      {/* The modal unmounts when closed, so the form starts fresh every time it opens */}
      <AddRoutineForm routines={routines} onAdd={onAdd} onCancel={closeModal} />
    </ModalLayout>
  );
}

const inputClass =
  "mt-2 block h-11 w-full rounded-sm border bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring";

type FormProps = {
  routines: Routine[];
  onAdd: (routine: Routine) => void;
  onCancel: () => void;
};

function AddRoutineForm({ routines, onAdd, onCancel }: FormProps) {
  // Start from the last day, so the next day of the same week is quick to add
  const lastDay = routines.at(-1);

  const [form, setForm] = useState({
    track: lastDay?.track ?? TRACKS[0],
    weekNumber: String(lastDay?.weekNumber ?? 1),
    weekTitle: lastDay?.weekTitle ?? "",
    dsaTopic: lastDay?.dsaTopic ?? "",
    dayNumber: String((lastDay?.dayNumber ?? 0) + 1),
    englishTask: "",
    dsaTask: "",
    learnTask: "",
    buildTask: "",
  });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const dayNumber = Number(form.dayNumber);
    if (routines.some((day) => day.dayNumber === dayNumber)) {
      setError(`Day ${dayNumber} already exists. Pick another day number.`);
      return;
    }

    onAdd({
      id: crypto.randomUUID(),
      track: form.track,
      weekNumber: Number(form.weekNumber),
      weekTitle: form.weekTitle.trim(),
      dsaTopic: form.dsaTopic.trim(),
      dayNumber,
      englishTask: form.englishTask.trim(),
      englishDoneAt: null,
      dsaTask: form.dsaTask.trim(),
      dsaDoneAt: null,
      learnTask: form.learnTask.trim(),
      learnDoneAt: null,
      buildTask: form.buildTask.trim(),
      buildDoneAt: null,
    });

    // Keep the week details, clear the tasks, move to the next day
    setForm({
      ...form,
      dayNumber: String(dayNumber + 1),
      englishTask: "",
      dsaTask: "",
      learnTask: "",
      buildTask: "",
    });
    setError("");
    setMessage(`Day ${dayNumber} added. Add the next one or close.`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 p-5 sm:p-6">
      {/* Week */}
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mono-label mb-3 text-muted-foreground">Week</legend>

        <label className="block">
          <span className="text-sm">Track</span>
          <select name="track" value={form.track} onChange={handleChange} className={inputClass}>
            {TRACKS.map((track) => (
              <option key={track}>{track}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-sm">Week number</span>
          <input name="weekNumber" type="number" min={1} required value={form.weekNumber} onChange={handleChange} className={inputClass} />
        </label>

        <label className="block">
          <span className="text-sm">Week title</span>
          <input name="weekTitle" required maxLength={200} placeholder="TypeScript basics" value={form.weekTitle} onChange={handleChange} className={inputClass} />
        </label>

        <label className="block">
          <span className="text-sm">DSA topic</span>
          <input name="dsaTopic" required maxLength={200} placeholder="Arrays and hashing" value={form.dsaTopic} onChange={handleChange} className={inputClass} />
        </label>
      </fieldset>

      {/* Day */}
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mono-label mb-3 text-muted-foreground">Day</legend>

        <label className="block">
          <span className="text-sm">Day number</span>
          <input name="dayNumber" type="number" min={1} required value={form.dayNumber} onChange={handleChange} className={inputClass} />
        </label>

        {SLOTS.map((slot) => (
          <label key={slot.label} className="block">
            <span className="text-sm">
              {slot.label} <span className="text-muted-foreground">· {slot.time}</span>
            </span>
            <input
              name={slot.task}
              required
              maxLength={300}
              value={form[slot.task]}
              onChange={handleChange}
              className={inputClass}
            />
          </label>
        ))}
      </fieldset>

      {error && <p className="text-sm text-red-500">{error}</p>}
      {message && !error && <p className="text-sm text-accent-text">{message}</p>}

      <div className="flex justify-end gap-2 border-t pt-5">
        <button type="button" onClick={onCancel} className="h-10 rounded-sm border px-4 text-sm hover:bg-muted">
          Close
        </button>
        <button type="submit" className="h-10 rounded-sm bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90">
          Add day
        </button>
      </div>
    </form>
  );
}
