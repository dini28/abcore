"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Icon } from "@/components/ui/icons";
import { Section } from "@/components/ui/Section";
import { Label } from "@/components/ui/Sheet";
import { benefits } from "@/data/site";
import { cn } from "@/lib/utils";

const benefitIcons: Record<(typeof benefits)[number]["id"], string> = {
  cloud: "cloud",
  ai: "brain",
  security: "shield",
};

export function WhyUs() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = benefits[active];

  return (
    <Section
      id="why-us"
      eyebrow="Why AB core"
      title="Why technology teams choose AB core over a ticket queue."
    >
      <div className="grid gap-px bg-line-solid lg:grid-cols-[0.9fr_1.1fr]">
        <div role="tablist" aria-label="Why AB core" className="grid gap-px bg-line-solid">
          {benefits.map((item, i) => {
            const selected = i === active;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                id={`benefit-tab-${item.id}`}
                aria-controls={`benefit-panel-${item.id}`}
                onClick={() => setActive(i)}
                className={cn(
                  "flex flex-col gap-2 p-5 text-left transition-colors duration-200 sm:px-8 sm:py-7",
                  selected ? "on-ink bg-ink text-canvas" : "bg-canvas text-ink hover:bg-line-solid",
                )}
              >
                <span className="flex items-center justify-between gap-4">
                  <Icon name={benefitIcons[item.id]} className="size-5" />
                  <span className={cn("label-mono", selected && "!text-canvas")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="text-2xl font-bold leading-[1.05] tracking-[-0.03em]">{item.title}</span>
                <span className="text-[18px] leading-snug">{item.body}</span>
              </button>
            );
          })}
        </div>

        <div className="bg-canvas">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              role="tabpanel"
              id={`benefit-panel-${current.id}`}
              aria-labelledby={`benefit-tab-${current.id}`}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="relative flex h-full min-h-[360px] flex-col justify-between p-5 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <Label>Capabilities / {current.title}</Label>
                <Icon name={benefitIcons[current.id]} className="size-6" />
              </div>
              <div>
                <h3 className="display-title max-w-[14ch] text-ink">{current.title}</h3>
                <p className="mt-6 max-w-[42ch] text-lg leading-snug text-ink">{current.body}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
