import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { Cell, Label, SpecGrid } from "./Sheet";

interface SectionProps {
  id?: string;
  /** Kept for API compatibility; the spec-sheet theme is a single paper tone. */
  tone?: "white" | "soft" | "cream";
  eyebrow?: string;
  title?: string;
  intro?: string;
  /** Kept for API compatibility; headers are always left-aligned on the sheet. */
  center?: boolean;
  children: ReactNode;
  className?: string;
}

/**
 * Section = hairline-separated header row (mono eyebrow | display title + intro)
 * followed by the content. Content sits flush against the hairlines, so use
 * `SpecGrid`/`Cell` inside it (or wrap free-form content in a `Cell`).
 */
export function Section({ id, eyebrow, title, intro, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-16 border-b border-line", className)}>
      {(title || eyebrow) && (
        <SpecGrid className="lg:grid-cols-[1fr_3fr]">
          <Cell className="py-5">{eyebrow && <Label>{eyebrow}</Label>}</Cell>
          <Cell className="px-5 py-10 sm:px-8 sm:py-14">
            <Reveal>
              {title && <h2 className="display-title max-w-[22ch] text-ink">{title}</h2>}
              {intro && <p className="mt-5 max-w-[52ch] text-lg leading-snug text-ink">{intro}</p>}
            </Reveal>
          </Cell>
        </SpecGrid>
      )}
      <div className="border-t border-line">{children}</div>
    </section>
  );
}
