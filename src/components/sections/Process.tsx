"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Cell, Label } from "@/components/ui/Sheet";
import { howToSteps } from "@/data/site";

export function Process() {
  const reduce = useReducedMotion();

  return (
    <Section
      id="process"
      eyebrow="Process"
      title="How AB core ships"
      intro="A clear path from discovery to production, with demos every two weeks and code ownership that stays in your accounts."
    >
      <ol className="grid gap-px bg-line-solid md:grid-cols-2">
        {howToSteps.map((step, i) => (
          <motion.li
            key={step.title}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="bg-canvas"
          >
            <Cell className="flex min-h-[240px] flex-col justify-between sm:p-8">
              <Label>
                {String(i + 1).padStart(2, "0")} / {String(howToSteps.length).padStart(2, "0")}
              </Label>
              <div>
                <h3 className="display-title text-ink">{step.title}</h3>
                <p className="mt-4 max-w-[48ch] text-[18px] leading-snug text-ink">{step.body}</p>
              </div>
            </Cell>
          </motion.li>
        ))}
      </ol>

      <div className="flex flex-wrap gap-3 border-t border-line bg-canvas p-5 sm:px-8">
        <Button href="/process" variant="ink" arrow>
          Deliverables and timeframes
        </Button>
        <Button href="/solutions" variant="secondary">
          Explore technology solutions
        </Button>
      </div>
    </Section>
  );
}
