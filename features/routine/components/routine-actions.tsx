"use client";

import { Download, Plus, Upload } from "lucide-react";
import { useUiStore } from "@/store/ui.store";

const outlineButton =
  "flex h-9 items-center gap-2 rounded-sm border px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring";

export default function RoutineActions() {
  const openModal = useUiStore((state) => state.openModal);

  return (
    <div className="flex shrink-0 items-center gap-2">
      {/* TODO: download the sample CSV */}
      <button type="button" className={outlineButton} title="Download sample CSV">
        <Download className="size-4" />
        <span className="hidden md:inline">Sample CSV</span>
      </button>

      {/* TODO: import routines from a CSV file */}
      <button type="button" className={outlineButton} title="Import from CSV">
        <Upload className="size-4" />
        <span className="hidden md:inline">Import CSV</span>
      </button>

      <button
        type="button"
        onClick={() => openModal("routine")}
        className="flex h-9 items-center gap-2 rounded-sm bg-primary px-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <Plus className="size-4" />
        Add day
      </button>
    </div>
  );
}
