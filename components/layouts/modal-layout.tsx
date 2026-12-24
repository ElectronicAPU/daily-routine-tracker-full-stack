"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type ModalLayoutProps = {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Small mono label above the title, e.g. "Partner application". */
  eyebrow?: React.ReactNode;
  /** Buttons shown in the header, left of the close button. */
  actions?: React.ReactNode;
  /** Tailwind max-width class, e.g. "max-w-md" or "max-w-4xl". */
  maxWidth?: string;
  /** Close when clicking the backdrop. Escape always closes. */
  clickOutside?: boolean;
  showCloseButton?: boolean;
  hideScrollbar?: boolean;
  /** No header bar: the content carries its own heading. The title is still read by screen readers. */
  hideHeader?: boolean;
  children: React.ReactNode;
};

/**
 * Shared modal frame: square corners, hairline borders and corner ticks, like the rest of the design.
 * Bottom sheet on mobile, centred panel from `sm` up. Base UI Dialog handles focus trapping, Escape and
 * screen-reader labelling.
 */
export function ModalLayout({
  open,
  onClose,
  title,
  description,
  eyebrow,
  actions,
  maxWidth = "max-w-xl",
  clickOutside = true,
  showCloseButton = true,
  hideScrollbar = false,
  hideHeader = false,
  children,
}: ModalLayoutProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()} disablePointerDismissal={!clickOutside}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
          <Dialog.Popup
            className={cn(
              "relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[6px] border border-foreground/15 bg-card shadow-2xl shadow-black/40 outline-none sm:rounded-[4px]",
              "transition-all duration-200 data-ending-style:translate-y-4 data-ending-style:opacity-0 data-starting-style:translate-y-4 data-starting-style:opacity-0",
              maxWidth
            )}
          >
            <Ticks />
            {/* Drag-handle look on mobile, where the modal is a bottom sheet */}
            <span aria-hidden className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-foreground/20 sm:hidden" />

            {hideHeader ? (
              <Dialog.Title className="sr-only">{title}</Dialog.Title>
            ) : (
              <div className="flex items-start justify-between gap-4 border-b border-foreground/10 px-5 pt-4 pb-4 sm:px-6 sm:pt-5">
                <div className="min-w-0">
                  {eyebrow && (
                    <p className="mono-label mb-2 flex items-center gap-2 text-muted-foreground">
                      <span aria-hidden className="size-1.5 bg-brand-secondary" />
                      {eyebrow}
                    </p>
                  )}
                  <Dialog.Title className="truncate text-lg font-medium tracking-tight">{title}</Dialog.Title>
                  {description && (
                    <Dialog.Description className="mt-1 text-sm text-muted-foreground">{description}</Dialog.Description>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {actions}
                  {showCloseButton && (
                    <Dialog.Close
                      aria-label="Close"
                      className="grid size-9 place-items-center rounded-[3px] border border-foreground/15 text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
                    >
                      <X className="size-4" />
                    </Dialog.Close>
                  )}
                </div>
              </div>
            )}

            <div className={cn("min-h-0 flex-1 overflow-y-auto", hideScrollbar && "no-scrollbar")}>{children}</div>
          </Dialog.Popup>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** Small L-shaped ticks just inside the corners (desktop only). */
function Ticks() {
  const tick = "pointer-events-none absolute hidden size-2.5 border-foreground/40 sm:block";
  return (
    <>
      <span aria-hidden className={cn(tick, "top-1.5 left-1.5 border-t border-l")} />
      <span aria-hidden className={cn(tick, "top-1.5 right-1.5 border-t border-r")} />
      <span aria-hidden className={cn(tick, "bottom-1.5 left-1.5 border-b border-l")} />
      <span aria-hidden className={cn(tick, "right-1.5 bottom-1.5 border-r border-b")} />
    </>
  );
}
