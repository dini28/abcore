"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Section } from "@/components/ui/Section";
import { milestones } from "@/data/team";

export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <Section
      eyebrow="History"
      title="Building AB core as a technology company"
      intro="From two engineers in San Francisco to cloud, AI, and security practices across fourteen countries."
    >
      <div className="bg-canvas px-5 py-14 sm:px-8 sm:py-20">
        <ol ref={ref} className="relative mx-auto max-w-3xl">
          <span aria-hidden className="absolute bottom-0 left-4 top-0 w-px bg-line md:left-1/2 md:-translate-x-1/2" />
          <motion.span
            aria-hidden
            style={{ scaleY: reduce ? 1 : draw }}
            className="absolute bottom-0 left-4 top-0 w-px origin-top bg-ink md:left-1/2 md:-translate-x-1/2"
          />
          {milestones.map((m, i) => {
            const left = i % 2 === 0;
            return (
              <motion.li
                key={m.year}
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative pb-12 pl-12 last:pb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0"
              >
                <span
                  aria-hidden
                  className="absolute left-4 top-1.5 size-3 -translate-x-1/2 border border-ink bg-canvas md:left-1/2"
                />
                <div className={left ? "md:text-right" : "md:col-start-2"}>
                  <p className="label-mono">{m.year}</p>
                  <h3 className="mt-2 text-2xl font-bold leading-[1.05] tracking-[-0.03em] text-ink">{m.title}</h3>
                  <p className="mt-2 text-[18px] leading-snug text-ink">{m.text}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
