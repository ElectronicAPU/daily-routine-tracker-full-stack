import { cn } from "@/lib/utils";
import { TRACKS } from "../constants";

type Props = {
  activeTrack: string;
  onChange: (track: string) => void;
  children?: React.ReactNode; // buttons on the right side
};

export default function TrackTabs({ activeTrack, onChange, children }: Props) {
  return (
    <nav className="sticky top-16 z-30 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-[1600px] items-center gap-4 px-5 py-3">
        {/* Tabs scroll sideways on small screens */}
        <div className="no-scrollbar flex min-w-0 flex-1 gap-2 overflow-x-auto">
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

        {children}
      </div>
    </nav>
  );
}
