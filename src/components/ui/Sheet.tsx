import type { ElementType, ReactNode } from "react";
import { PageRail } from "@/components/ui/PageRail";
import { cn } from "@/lib/utils";

/**
 * Spec-sheet primitives.
 *
 * `SpecGrid` draws 1px hairlines between cells by letting a hairline-coloured
 * background show through a 1px grid gap, so shared edges never double up.
 * Every direct child needs its own paper background (`Cell` does this).
 */
export function SpecGrid({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  return <Tag className={cn("grid gap-px bg-line-solid", className)}>{children}</Tag>;
}

export function Cell({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  return <Tag className={cn("min-w-0 bg-canvas p-5 sm:p-[20px]", className)}>{children}</Tag>;
}

/** Mono, uppercase, 13px label at ~76% ink (7:1+ contrast on paper). */
export function Label({
  children,
  className,
  as: Tag = "p",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  return <Tag className={cn("label-mono", className)}>{children}</Tag>;
}

/** Four corner "+" crosshairs. Parent must be `relative`. */
export function Crosshairs({ className }: { className?: string }) {
  return (
    <span aria-hidden className={className}>
      <span className="cross cross-tl" />
      <span className="cross cross-tr" />
      <span className="cross cross-bl" />
      <span className="cross cross-br" />
    </span>
  );
}

/** Two-cell page header: mono eyebrow on the left, large display title on the right. */
export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-line">
      <SpecGrid className="lg:grid-cols-[1fr_3fr]">
        <Cell className="flex flex-col justify-between gap-6 lg:min-h-[420px] lg:gap-4">
          <Label>{eyebrow}</Label>
          <PageRail eyebrow={eyebrow} />
          <Label className="hidden lg:block">AB core / Spec sheet</Label>
        </Cell>
        <Cell className="relative ruler-x px-5 py-14 sm:px-8 sm:py-20">
          <h1 className="display-xl max-w-[16ch] text-ink">{title}</h1>
          {children && <div className="mt-8 max-w-2xl text-lg leading-snug text-ink">{children}</div>}
        </Cell>
      </SpecGrid>
    </section>
  );
}
