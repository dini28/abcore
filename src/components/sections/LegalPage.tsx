import Link from "next/link";
import { CookieSettingsButton } from "@/components/layout/CookieSettingsButton";
import { Cell, Label, PageHero, SpecGrid } from "@/components/ui/Sheet";
import { LEGAL_DOCS, type LegalDoc } from "@/data/legal";
import { SITE } from "@/lib/utils";

/** Readable prose layout for legal copy: contents rail + 70ch column with mono section numbers. */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  const related = LEGAL_DOCS.filter((item) => item.slug !== doc.slug);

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
              <p className="label-mono">Last updated: {doc.updated}</p>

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

              {doc.slug === "cookies" && (
                <div className="mt-12 border border-line p-5">
                  <p className="label-mono">Cookie preference</p>
                  <p className="mt-3 text-[18px] leading-relaxed text-ink">
                    Reopen the banner to change whether optional cookies are allowed.
                  </p>
                  <div className="mt-5">
                    <CookieSettingsButton className="inline-flex items-center border border-ink bg-ink px-4 py-2.5 font-mono text-[13px] font-medium uppercase tracking-[0.08em] text-canvas transition-colors duration-200 hover:bg-canvas hover:text-ink" />
                  </div>
                </div>
              )}

              <p className="mt-14 border-t border-line pt-6 text-[18px] leading-relaxed text-ink">
                Questions? Email{" "}
                <a href={`mailto:${SITE.email}`} className="link-draw">
                  {SITE.email}
                </a>
                .
              </p>

              <nav aria-label="Related legal pages" className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {related.map((item) => (
                  <Link key={item.slug} href={`/${item.slug}`} className="link-draw">
                    {item.title}
                  </Link>
                ))}
              </nav>
            </div>
          </Cell>
        </SpecGrid>
      </section>
    </>
  );
}
