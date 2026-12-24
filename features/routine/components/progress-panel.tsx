import { CornerTicks } from "@/components/shared/corner-ticks";

type Props = {
  startDate: string;
  onStartDateChange: (date: string) => void;
  doneSlots: number;
  totalSlots: number;
};

export default function ProgressPanel({ startDate, onStartDateChange, doneSlots, totalSlots }: Props) {
  const percent = totalSlots ? Math.round((doneSlots / totalSlots) * 100) : 0;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
      {/* Start date */}
      <label className="relative block border bg-card p-5">
        <CornerTicks />
        <span className="mono-label flex items-center gap-2 text-muted-foreground">
          <span className="size-1.5 rounded-full bg-accent" />
          Day 1 starts on
        </span>
        <input
          type="date"
          value={startDate}
          onChange={(e) => onStartDateChange(e.target.value)}
          className="mt-3 block h-11 w-full rounded-sm border bg-background px-3 font-mono text-sm focus-visible:outline-2 focus-visible:outline-ring"
        />
      </label>

      {/* Progress */}
      <div className="relative border bg-card p-5">
        <CornerTicks />
        <div className="flex items-center justify-between gap-2">
          <span className="mono-label text-muted-foreground">Progress</span>
          <span className="mono-label border border-accent/40 px-1.5 text-accent-text">
            {totalSlots - doneSlots} left
          </span>
        </div>

        <p className="display mt-4 text-6xl">
          {percent}
          <span className="text-3xl text-muted-foreground">%</span>
        </p>

        <p className="mt-1 text-sm text-muted-foreground">
          {doneSlots} of {totalSlots} slots done
        </p>

        <div className="mt-4 h-1 bg-foreground/10">
          <div className="h-full bg-accent transition-all duration-500" style={{ width: `${percent}%` }} />
        </div>
      </div>
    </div>
  );
}
