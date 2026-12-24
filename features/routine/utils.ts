import { WEEKDAYS } from "./constants";

// "2026-12-21T12:00:00Z" -> "21 Dec"
export function formatDoneDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

// Day 1 + start date "2026-12-21" -> "Mon"
export function getWeekday(dayNumber: number, startDate: string) {
  if (!startDate) return WEEKDAYS[(dayNumber - 1) % 7];

  const date = new Date(`${startDate}T00:00:00`);
  date.setDate(date.getDate() + dayNumber - 1);
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

// "2026-12-21" + Day 3 -> "23 Dec"
export function getDayDate(dayNumber: number, startDate: string) {
  if (!startDate) return "";

  const date = new Date(`${startDate}T00:00:00`);
  date.setDate(date.getDate() + dayNumber - 1);
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}
