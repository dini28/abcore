export function UptimeBadge() {
  return (
    <p className="inline-flex items-center gap-2.5 border border-line bg-canvas px-3 py-2 font-mono text-[12px] uppercase tracking-[0.08em] text-ink">
      <span className="size-2 shrink-0 bg-ink" aria-hidden />
      All systems operational · 99.99%
    </p>
  );
}
