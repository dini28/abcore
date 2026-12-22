"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { PageRail } from "@/components/ui/PageRail";
import { Cell, Label, SpecGrid } from "@/components/ui/Sheet";
import { solutions } from "@/data/solutions";
import { fadeOnly, fadeUp, stagger } from "@/lib/animations";
import { SITE, TRUST_MARKS } from "@/lib/utils";

const shortLabels: Record<string, string> = {
  cloud: "Cloud",
  ai: "AI & ML",
  security: "Security",
  software: "Software",
};

export function SolutionsHero() {
  const reduce = useReducedMotion();
  const item = reduce ? fadeOnly : fadeUp;

  return (
    <section className="border-b border-line">
      <SpecGrid className="lg:grid-cols-4">
        <Cell className="flex flex-col justify-between gap-6 lg:min-h-[420px] lg:gap-4">
          <Label>Solutions</Label>
          <PageRail kind="solutions" />
          <Label className="hidden lg:block">Four practices / One team</Label>
        </Cell>

        <Cell className="ruler-x px-5 py-16 sm:px-8 sm:py-24 lg:col-span-3">
          <motion.div variants={stagger(0.1)} initial="hidden" animate="visible">
            <motion.h1 variants={item} className="display-xl text-ink">
              We are <span className="text-outline">AB core</span>
            </motion.h1>

            <motion.p variants={item} className="mt-8 max-w-[34ch] text-2xl font-bold leading-[1.05] tracking-[-0.03em] text-ink">
              A technology company with four practices, underpinned by radical transparency &amp; delivery ownership.
            </motion.p>

            <motion.p variants={item} className="mt-5 max-w-[52ch] text-lg leading-snug text-ink">
              Cloud platforms, production AI, cybersecurity, and custom software, delivered by senior
              engineers against metrics your leadership can measure.
            </motion.p>

            <motion.div variants={item} className="mt-9">
              <Button href="/contact" variant="ink" arrow>
                Get in touch
              </Button>
            </motion.div>
          </motion.div>
        </Cell>
      </SpecGrid>

      <nav aria-label="Solution areas" className="border-t border-line">
        <ul className="grid grid-cols-2 gap-px bg-line-solid lg:grid-cols-4">
          {solutions.map((s, i) => (
            <li key={s.id} className="bg-canvas">
              <Link
                href={`#${s.id}`}
                className="group flex min-h-[120px] flex-col justify-between p-5 transition-colors duration-200 hover:text-accent"
              >
                <span className="flex items-center justify-between">
                  <Icon name={s.icon} className="size-5" />
                  <span className="label-mono">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className="font-mono text-[13px] font-medium uppercase tracking-[0.08em]">
                  {shortLabels[s.id] ?? s.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <SpecGrid className="border-t border-line lg:grid-cols-4">
        <Cell className="flex items-center">
          <Label>Trusted by</Label>
        </Cell>
        <ul
          className="grid grid-cols-2 gap-px bg-line-solid md:grid-cols-5 lg:col-span-3"
          aria-label={`${SITE.name} partners and platforms`}
        >
          {TRUST_MARKS.map((name) => (
            <li
              key={name}
              className="bg-canvas p-5 text-[18px] font-medium tracking-tight text-ink max-md:last:col-span-2"
            >
              {name}
            </li>
          ))}
        </ul>
      </SpecGrid>
    </section>
  );
}
