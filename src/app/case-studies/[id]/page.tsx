import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseImagePlaceholder } from "@/components/sections/CaseImagePlaceholder";
import { CTA } from "@/components/sections/CTA";
import { Cell, Label, PageHero, SpecGrid } from "@/components/ui/Sheet";
import { caseStudies, getCaseStudy } from "@/data/case-studies";
import { SITE } from "@/lib/utils";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ id: c.id }));
}

export async function generateMetadata(props: PageProps<"/case-studies/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const study = getCaseStudy(id);
  if (!study) return {};
  const n = caseStudies.indexOf(study) + 1;
  return {
    title: `Case study ${String(n).padStart(2, "0")}: ${study.practice}`,
    description: `Placeholder ${study.type} case study ${n} from ${SITE.name}'s ${study.practice} practice. Replace with an approved write-up before launch.`,
    alternates: { canonical: `/case-studies/${study.id}` },
    robots: { index: false },
  };
}

export default async function CaseStudyPage(props: PageProps<"/case-studies/[id]">) {
  const { id } = await props.params;
  const study = getCaseStudy(id);
  if (!study) notFound();

  const facts = [
    { label: "Client", value: study.client },
    { label: "Type", value: study.type },
    { label: "Practice", value: study.practice },
    { label: "Result", value: study.outcome },
  ];

  return (
    <>
      <PageHero eyebrow={`Case study / ${study.type}`} title={study.title}>
        <p>{study.summary}</p>
      </PageHero>

      <section aria-label="Case study details" className="border-b border-line">
        <CaseImagePlaceholder label={study.title} className="aspect-[16/7]" />
        <SpecGrid as="dl" className="sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <Cell key={f.label}>
              <dt className="label-mono">{f.label}</dt>
              <dd className="mt-3 text-[17px] uppercase leading-snug text-ink">{f.value}</dd>
            </Cell>
          ))}
        </SpecGrid>
        <div className="border-t border-line bg-canvas p-5 sm:px-8">
          <Label>Write-up pending client approval</Label>
          <p className="mt-3 max-w-[60ch] text-[18px] leading-snug text-ink">
            [CHALLENGE, APPROACH, AND RESULT - add only after the client has approved publication]
          </p>
          <Link href="/case-studies" className="link-draw mt-6 inline-flex items-center gap-1.5 font-mono text-[13px] font-medium uppercase tracking-[0.08em] text-ink">
            <ArrowLeft aria-hidden className="size-3.5" />
            All case studies
          </Link>
        </div>
      </section>

      <CTA />
    </>
  );
}
