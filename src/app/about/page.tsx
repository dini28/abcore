import type { Metadata } from "next";
import { CTA } from "@/components/sections/CTA";
import { Stats } from "@/components/sections/Stats";
import { Team } from "@/components/sections/Team";
import { Timeline } from "@/components/sections/Timeline";
import { IconTile } from "@/components/ui/Card";
import { Icon } from "@/components/ui/icons";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Label, PageHero } from "@/components/ui/Sheet";
import { values } from "@/data/team";
import { SITE } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${SITE.name}, the technology company behind cloud platforms, production AI, cybersecurity, and custom software.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Built by operators and engineers">
        <p>{SITE.description}</p>
      </PageHero>

      <Stats />

      <Section
        eyebrow="Principles"
        title="What we believe as a technology company"
        intro="A short set of principles that show up in every architecture review, sprint, and handover."
      >
        <RevealGroup className="grid gap-px bg-line-solid sm:grid-cols-2">
          {values.map((v, i) => (
            <RevealItem key={v.title} className="bg-canvas">
              <article className="group/card flex h-full min-h-[220px] flex-col justify-between p-5 sm:p-8">
                <div className="flex items-start justify-between">
                  <IconTile>
                    <Icon name={v.icon} />
                  </IconTile>
                  <Label>{String(i + 1).padStart(2, "0")}</Label>
                </div>
                <div>
                  <h3 className="mt-8 text-2xl font-bold leading-[1.05] tracking-[-0.03em] text-ink">{v.title}</h3>
                  <p className="mt-3 max-w-[48ch] text-[18px] leading-snug text-ink">{v.text}</p>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Timeline />
      <Team />
      <CTA />
    </>
  );
}
