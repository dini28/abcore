import { Cell, Label, PageHero, SpecGrid } from "@/components/ui/Sheet";
import { LEGAL_PLACEHOLDER_NOTE, type LegalDoc } from "@/data/legal";
import { SITE } from "@/lib/utils";

/** Readable prose layout for legal copy: contents rail + 70ch column with mono section numbers. */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <PageHero eyebrow={doc.eyebrow} title={doc.title}>
        <p>{doc.summary}</p>
      </PageHero>

      <section className="border-b border-line" aria-label={`${doc.title} text`}>
        <SpecGrid className="lg:grid-cols-[1fr_3fr]">
          <Cell>
            <nav aria-label={`${doc.title} contents`} className="lg:sticky lg:top-20">
              <Label as="h2">Contents</Label>
              <ol className="mt-5 space-y-2.5">
                {doc.sections.map((s, i) => (
                  <li key={s.id} className="flex gap-3 text-[15px] leading-snug">
                    <span className="label-mono pt-[3px]">{String(i + 1).padStart(2, "0")}</span>
                    <a href={`#${s.id}`} className="link-draw">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </Cell>

          <Cell className="px-5 py-10 sm:px-8 sm:py-14">
            <div className="max-w-[70ch]">
              <p className="border border-ink px-4 py-3 font-mono text-[13px] uppercase leading-snug tracking-[0.08em] text-ink">
                {LEGAL_PLACEHOLDER_NOTE}
                <span className="mt-1 block normal-case tracking-normal">
                  Draft text for layout only. It is not legal advice and must be reviewed before publishing.
                </span>
              </p>
              <p className="label-mono mt-6">Last updated: {doc.updated}</p>

              <div className="mt-10 space-y-12">
                {doc.sections.map((s, i) => (
                  <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-24">
                    <p className="label-mono">Section {String(i + 1).padStart(2, "0")}</p>
                    <h2 id={`${s.id}-title`} className="mt-3 text-2xl font-bold leading-tight tracking-[-0.03em] text-ink">
                      {s.title}
                    </h2>
                    <div className="mt-4 space-y-4 text-[18px] leading-relaxed text-ink">
                      {s.body.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <p className="mt-14 border-t border-line pt-6 text-[18px] leading-relaxed text-ink">
                Questions? Email{" "}
                <a href={`mailto:${SITE.email}`} className="link-draw">
                  {SITE.email}
                </a>
                .
              </p>
            </div>
          </Cell>
        </SpecGrid>
      </section>
    </>
  );
}
