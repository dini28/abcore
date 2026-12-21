import type { Metadata } from "next";
import { CTA } from "@/components/sections/CTA";
import { Reveal } from "@/components/ui/Reveal";
import { Cell, Label, PageHero, SpecGrid } from "@/components/ui/Sheet";
import { howToSteps } from "@/data/site";
import { SITE } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Process",
  description: `How ${SITE.name} ships: discover, design, build, and launch, with the deliverables and typical timeframe for each step.`,
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  const total = String(howToSteps.length).padStart(2, "0");

  return (
    <>
      <PageHero eyebrow="Process" title="How AB core ships">
        <p>
          A clear path from discovery to production, with demos every two weeks and code ownership that
          stays in your accounts. Timeframes are typical, not promises; we confirm them after discovery.
        </p>
      </PageHero>

      <section aria-label="Delivery steps" className="border-b border-line">
        <ol className="divide-y divide-line">
          {howToSteps.map((step, i) => (
            <li key={step.title}>
              <SpecGrid className="lg:grid-cols-[1fr_2fr_2fr_1fr]">
                <Cell className="flex items-start justify-between gap-4 lg:min-h-[260px] lg:flex-col">
                  <Label>
                    Step {String(i + 1).padStart(2, "0")} / {total}
                  </Label>
                </Cell>

                <Cell className="px-5 py-8 sm:px-8 sm:py-10">
                  <Reveal>
                    <h2 className="display-title text-ink">{step.title}</h2>
                    <p className="mt-5 max-w-[44ch] text-[18px] leading-snug text-ink">{step.body}</p>
                  </Reveal>
                </Cell>

                <Cell className="px-5 py-8 sm:px-8 sm:py-10">
                  <Label as="h3">Deliverables</Label>
                  <ul className="mt-5 divide-y divide-line border-y border-line">
                    {step.deliverables.map((d) => (
                      <li key={d} className="flex gap-3 py-3 text-[17px] leading-snug text-ink">
                        <span aria-hidden className="label-mono pt-[3px]">
                          +
                        </span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </Cell>

                <Cell className="px-5 py-8 sm:px-8 sm:py-10">
                  <Label as="h3">Typical timeframe</Label>
                  <p className="mt-5 text-2xl font-bold leading-tight tracking-[-0.03em] text-ink">
                    {step.timeframe}
                  </p>
                </Cell>
              </SpecGrid>
            </li>
          ))}
        </ol>
      </section>

      <CTA />
    </>
  );
}
