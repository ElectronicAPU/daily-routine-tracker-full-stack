import { cn } from "@/lib/utils";
import { TRACKS } from "../constants";

type Props = {
  activeTrack: string;
  onChange: (track: string) => void;
};

export default function TrackTabs({ activeTrack, onChange }: Props) {
  return (
    <nav className="sticky top-16 z-30 border-b bg-background/85 backdrop-blur">
      <div className="no-scrollbar mx-auto flex max-w-[1600px] gap-2 overflow-x-auto px-5 py-3">
        {TRACKS.map((track) => {
          const isActive = track === activeTrack;

          return (
            <button
              key={track}
              type="button"
              onClick={() => onChange(track)}
              aria-pressed={isActive}
              className={cn(
                "mono-label flex h-9 shrink-0 items-center gap-2 rounded-sm border px-3 transition-colors",
                "focus-visible:outline-2 focus-visible:outline-ring",
                isActive
                  ? "border-foreground/40 bg-card text-foreground"
                  : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
              )}
            >
              {isActive && <span className="size-1.5 rounded-full bg-accent" />}
              {track}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
