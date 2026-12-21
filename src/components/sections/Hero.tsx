import { ArrowRight } from "lucide-react";
import Link from "next/link";
import HeroStack from "@/components/sections/HeroStack";
import { HeroWordmark } from "@/components/sections/HeroWordmark";
import { UptimeBadge } from "@/components/sections/UptimeBadge";
import { Button } from "@/components/ui/Button";
import { Cell, Crosshairs, Label, SpecGrid } from "@/components/ui/Sheet";
import { TRUST_MARKS } from "@/lib/utils";

export function Hero() {
  return (
    <section className="border-b border-line text-ink">
      <SpecGrid className="lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-[2fr_1fr] lg:grid-rows-[1fr_auto]">
        <Cell className="flex flex-col justify-center px-5 py-12 sm:px-8 sm:py-16">
          <Label>Technology company · Est. 2012</Label>

          <h1 className="sr-only">AB core. Cloud, AI, and software that ships.</h1>

          <div className="mt-6">
            <HeroWordmark />
          </div>

          <p className="display-title mt-4 max-w-[20ch] text-ink">Cloud, AI, and software that ships.</p>

          <p className="mt-6 max-w-[48ch] text-lg leading-snug text-ink">
            We design, build, and operate the platforms ambitious companies run on, from cloud
            infrastructure and production AI to security and custom products.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href="/contact" variant="ink">
              Talk to an engineer
            </Button>
            <Link href="/solutions" className="link-draw inline-flex items-center gap-1.5 font-mono text-[13px] font-medium uppercase tracking-[0.08em]">
              Explore solutions
              <ArrowRight aria-hidden className="size-3.5" />
            </Link>
          </div>
        </Cell>

        <Cell className="relative flex min-h-[320px] flex-col overflow-hidden ruler-x">
          <HeroStack className="relative z-0" />
          <Crosshairs />
          <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 pb-4">
            <Label>Fig. 01 / The Stack</Label>
            <UptimeBadge />
          </div>
        </Cell>

        <SpecGrid className="grid-cols-2 sm:grid-cols-3 lg:col-span-2 lg:grid-cols-6">
          <Cell className="col-span-2 flex items-center sm:col-span-3 lg:col-span-1">
            <Label>Trusted by engineering teams at</Label>
          </Cell>
          {TRUST_MARKS.map((name) => (
            <Cell key={name} className="flex items-center text-[18px] font-medium tracking-tight text-ink">
              {name}
            </Cell>
          ))}
        </SpecGrid>
      </SpecGrid>
    </section>
  );
}
