import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A spec-sheet cell. Sits inside a `SpecGrid`; the grid draws its hairlines. */
export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <article className={cn("group/card h-full bg-canvas p-5 sm:p-[20px]", className)}>
      {children}
    </article>
  );
}

export function IconTile({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex size-12 items-center justify-center border border-line text-ink transition-colors duration-200 group-hover/card:border-ink">
      {children}
    </span>
  );
}
