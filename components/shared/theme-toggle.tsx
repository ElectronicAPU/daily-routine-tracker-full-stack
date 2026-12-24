"use client";

import { Moon, MoonStar, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/hooks/use-hydrated";

// The highlight is styled from the class next-themes puts on <html>, so the right segment is lit on first
// paint with no hydration flash; aria-checked follows once the page has hydrated. Classes are written out in
// full so Tailwind can find them.
const THEMES = [
  {
    value: "light",
    label: "Light",
    icon: Sun,
    page: "in-[.light]:bg-foreground/10 in-[.light]:text-foreground",
    onDark: "in-[.light]:bg-white/15 in-[.light]:text-white",
    dot: "in-[.light]:block",
  },
  {
    value: "dark",
    label: "Dark",
    icon: Moon,
    page: "in-[.dark]:bg-foreground/10 in-[.dark]:text-foreground",
    onDark: "in-[.dark]:bg-white/15 in-[.dark]:text-white",
    dot: "in-[.dark]:block",
  },
  {
    value: "dim",
    label: "Dim",
    icon: MoonStar,
    page: "in-[.dim]:bg-foreground/10 in-[.dim]:text-foreground",
    onDark: "in-[.dim]:bg-white/15 in-[.dim]:text-white",
    dot: "in-[.dim]:block",
  },
] as const;

const TONE = {
  /** On the page's own colours */
  page: {
    group: "border-foreground/15 bg-background/40",
    item: "text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
  },
  /** On surfaces that are dark in every theme: the footer, the blue sign-in background */
  onDark: {
    group: "border-white/20 bg-black/10",
    item: "text-white/60 hover:bg-white/10 hover:text-white",
  },
} as const;

/**
 * Light / Dark / Dim as one square segmented control. The chosen theme's segment is filled and marked with a
 * small green square. Pass `onDark` on surfaces that stay dark in every theme.
 */
export function ThemeToggle({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  const { theme: current, setTheme } = useTheme();
  const hydrated = useHydrated();
  const tone = onDark ? TONE.onDark : TONE.page;

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className={cn("inline-flex h-9 items-stretch gap-0.5 rounded-[3px] border p-0.5", tone.group, className)}
    >
      {THEMES.map((theme) => (
        <button
          key={theme.value}
          type="button"
          role="radio"
          aria-checked={hydrated ? current === theme.value : undefined}
          aria-label={`${theme.label} theme`}
          title={theme.label}
          onClick={() => setTheme(theme.value)}
          className={cn(
            "relative grid w-8 place-items-center rounded-[2px] transition-colors",
            "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary",
            tone.item,
            onDark ? theme.onDark : theme.page
          )}
        >
          <theme.icon className="size-4" />
          <span aria-hidden className={cn("absolute top-1 right-1 hidden size-1 bg-brand-secondary", theme.dot)} />
        </button>
      ))}
    </div>
  );
}
