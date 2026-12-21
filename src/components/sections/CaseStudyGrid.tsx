import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CaseImagePlaceholder } from "@/components/sections/CaseImagePlaceholder";
import { Cell, Label, SpecGrid } from "@/components/ui/Sheet";
import {
  CASE_STUDY_FILTERS,
  caseStudies,
  parseCaseStudyFilter,
} from "@/data/case-studies";
import { cn } from "@/lib/utils";

/**
 * Filterable grid. The active filter lives in `?type=web|app`, so every state is a plain,
 * shareable link. Renders on the server; no client JS needed.
 */
export async function CaseStudyGrid({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const filter = parseCaseStudyFilter((await searchParams).type);
  const items = filter === "all" ? caseStudies : caseStudies.filter((c) => c.type === filter);

  return (
    <>
      <nav aria-label="Filter case studies" className="border-b border-line">
        <ul className="flex divide-x divide-line">
          {CASE_STUDY_FILTERS.map((f) => {
            const active = f.value === filter;
            return (
              <li key={f.value} className="flex-1 sm:flex-none">
                <Link
                  href={f.value === "all" ? "/case-studies" : `/case-studies?type=${f.value}`}
                  aria-current={active ? "true" : undefined}
                  scroll={false}
                  className={cn(
                    "block px-6 py-3.5 text-center font-mono text-[13px] font-medium uppercase tracking-[0.08em] transition-colors duration-200",
                    active ? "bg-ink text-canvas" : "text-ink hover:text-accent",
                  )}
                >
                  {f.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <p className="sr-only" role="status" aria-live="polite">
        Showing {items.length} {items.length === 1 ? "case study" : "case studies"}
        {filter === "all" ? "" : `, filtered to ${filter}`}.
      </p>

      <SpecGrid as="ul" className="sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c, i) => (
          <Cell
            as="li"
            key={c.id}
            className={cn("p-0 sm:p-0", i === items.length - 1 && items.length % 2 === 1 && "sm:col-span-2 lg:col-span-1")}
          >
            <article className="flex h-full flex-col">
              <CaseImagePlaceholder label={c.title} />
              <div className="flex flex-1 flex-col justify-between gap-10 p-5 sm:p-8">
                <div>
                  <div className="flex min-h-8 items-start justify-between gap-4">
                    <Label>
                      Case {String(i + 1).padStart(2, "0")} / {c.practice}
                    </Label>
                    <span className="border border-ink px-2 py-1 font-mono text-[13px] font-medium uppercase leading-none tracking-[0.08em] text-ink">
                      {c.type}
                    </span>
                  </div>
                  <p className="label-mono mt-8">{c.client}</p>
                  <h2 className="display-title mt-3 text-ink">{c.title}</h2>
                  <p className="mt-4 max-w-[40ch] text-[17px] leading-snug text-ink">{c.summary}</p>
                </div>
                <div>
                  <p className="border-t border-line pt-4 font-mono text-[13px] uppercase leading-snug tracking-[0.08em] text-ink">
                    {c.outcome}
                  </p>
                  <Link
                    href={`/case-studies/${c.id}`}
                    className="link-draw mt-5 inline-flex items-center gap-1.5 font-mono text-[13px] font-medium uppercase tracking-[0.08em] text-ink"
                  >
                    View<span className="sr-only"> case study {String(i + 1).padStart(2, "0")}</span>
                    <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          </Cell>
        ))}
      </SpecGrid>
    </>
  );
}
