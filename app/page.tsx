import { ThemeToggle } from "@/components/shared/theme-toggle";
import Routines from "@/features/routine/components/routines";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5">
          <p className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="size-2.5 bg-accent" />
            Daily routine tracker
          </p>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1">
        <Routines />
      </main>

      <footer className="border-t">
        <p className="mono-label mx-auto max-w-[1600px] px-5 py-6 text-muted-foreground">
          One slot at a time
        </p>
      </footer>
    </>
  );
}
