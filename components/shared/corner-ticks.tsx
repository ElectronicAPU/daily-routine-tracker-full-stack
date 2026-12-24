// Small L-shaped marks on the 4 corners of a box.
// The parent needs `relative`.
export function CornerTicks() {
  const tick = "pointer-events-none absolute size-3 border-foreground/30";

  return (
    <>
      <span aria-hidden className={`${tick} -top-px -left-px border-t border-l`} />
      <span aria-hidden className={`${tick} -top-px -right-px border-t border-r`} />
      <span aria-hidden className={`${tick} -bottom-px -left-px border-b border-l`} />
      <span aria-hidden className={`${tick} -right-px -bottom-px border-r border-b`} />
    </>
  );
}
