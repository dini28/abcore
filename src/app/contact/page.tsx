import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Suspense } from "react";
import { ContactForm } from "@/components/sections/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { Cell, Label, SpecGrid } from "@/components/ui/Sheet";
import { SITE } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE.name}. Tell us about your cloud, AI, security, or software initiative. We reply within one business day.`,
};

export default function ContactPage() {
  return (
    <section className="border-b border-line">
      <SpecGrid className="lg:grid-cols-[1fr_1.2fr]">
        <div className="grid gap-px bg-line-solid">
          <Cell className="px-5 py-12 sm:px-8 sm:py-16">
            <Reveal>
              <Label>Contact</Label>
              <h1 className="display-xl mt-6 max-w-[11ch] !text-[clamp(36px,4.4vw,72px)] text-ink">Start a technical conversation</h1>
              <p className="mt-8 max-w-[40ch] text-lg leading-snug text-ink">
                Cloud, AI, security, or custom software. Share the problem, the stack, and the outcome
                you need. An AB core engineer replies within one business day.
              </p>
            </Reveal>
          </Cell>

          <dl className="grid gap-px bg-line-solid sm:grid-cols-2">
            <Cell>
              <dt className="label-mono flex items-center gap-2">
                <Mail aria-hidden className="size-3.5" />
                Email
              </dt>
              <dd className="mt-3">
                <a href={`mailto:${SITE.email}`} className="link-draw">
                  {SITE.email}
                </a>
              </dd>
            </Cell>
            <Cell>
              <dt className="label-mono flex items-center gap-2">
                <Phone aria-hidden className="size-3.5" />
                Phone
              </dt>
              <dd className="mt-3">{SITE.phone}</dd>
            </Cell>
            <Cell>
              <dt className="label-mono flex items-center gap-2">
                <MapPin aria-hidden className="size-3.5" />
                Office
              </dt>
              <dd className="mt-3">
                {SITE.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </Cell>
            <Cell>
              <dt className="label-mono flex items-center gap-2">
                <Clock aria-hidden className="size-3.5" />
                Hours
              </dt>
              <dd className="mt-3">{SITE.hours}</dd>
            </Cell>
          </dl>
        </div>

        <Cell className="px-5 py-12 sm:px-8 sm:py-16">
          <Suspense fallback={<div className="h-[28rem] animate-pulse bg-line-solid" />}>
            <ContactForm />
          </Suspense>
        </Cell>
      </SpecGrid>
    </section>
  );
}
