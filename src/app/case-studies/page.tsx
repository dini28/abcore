import type { Metadata } from "next";
import { Suspense } from "react";
import { CaseStudyGrid } from "@/components/sections/CaseStudyGrid";
import { CTA } from "@/components/sections/CTA";
import { PageHero } from "@/components/ui/Sheet";
import { SITE } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Case studies",
  description: `Selected ${SITE.name} web and app projects. Placeholder entries until client-approved case studies are published.`,
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage(props: PageProps<"/case-studies">) {
  return (
    <>
      <PageHero eyebrow="Case studies" title="Work we can talk about">
        <p>
          Web platforms and apps built with engineering teams. Entries below are placeholders until
          clients approve publication.
        </p>
      </PageHero>

      <section aria-label="Case studies" className="border-b border-line">
        <Suspense
          fallback={
            <div aria-hidden className="grid gap-px bg-line-solid sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-[360px] animate-pulse bg-canvas" />
              ))}
            </div>
          }
        >
          <CaseStudyGrid searchParams={props.searchParams} />
        </Suspense>
      </section>

      <CTA />
    </>
  );
}
