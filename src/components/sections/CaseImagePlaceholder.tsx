import { Crosshairs } from "@/components/ui/Sheet";
import { cn } from "@/lib/utils";

/**
 * Grayscale image placeholder in the spec-sheet style: paper field, ruler ticks,
 * diagonal construction lines. Replace with a real <Image> once photography exists.
 */
export function CaseImagePlaceholder({ label, className }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`${label} image placeholder`}
      className={cn("relative aspect-[16/10] overflow-hidden border-b border-line bg-canvas ruler-x", className)}
    >
      <svg
        aria-hidden
        focusable="false"
        viewBox="0 0 160 100"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
        fill="none"
        stroke="currentColor"
      >
        <g className="text-ink" strokeOpacity="0.25">
          <path d="M0 0L160 100M160 0L0 100" vectorEffect="non-scaling-stroke" />
          <path d="M80 0V100M0 50H160" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
          <rect x="40" y="25" width="80" height="50" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
      <Crosshairs />
      <span className="absolute bottom-4 left-5 bg-canvas px-2 py-1 font-mono text-[13px] uppercase tracking-[0.08em] text-muted">
        Image placeholder
      </span>
    </div>
  );
}
