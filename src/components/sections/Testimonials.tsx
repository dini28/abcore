"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Section } from "@/components/ui/Section";
import { Label } from "@/components/ui/Sheet";
import { testimonials } from "@/data/testimonials";

const INTERVAL = 7000;

const arrowBtn =
  "inline-flex size-10 items-center justify-center border border-ink text-ink transition-colors duration-200 hover:bg-ink hover:text-canvas";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const go = useCallback((delta: number) => {
    setDir(delta);
    setIndex((i) => (i + delta + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => go(1), INTERVAL);
    return () => clearTimeout(t);
  }, [index, paused, reduce, go]);

  const t = testimonials[index];

  return (
    <Section
      eyebrow="Customer stories"
      title="What engineering leaders say about AB core"
      intro="CTOs and VPs of Engineering on cloud migrations, AI systems, security audits, and product delivery."
    >
      <div
        className="bg-canvas"
        role="region"
        aria-roledescription="carousel"
        aria-label="Customer testimonials"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="grid gap-px bg-line-solid lg:grid-cols-[1fr_3fr]">
          <div className="bg-canvas p-5">
            <Label>
              {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
            </Label>
          </div>
          <div aria-live="polite" className="min-h-[18rem] bg-canvas px-5 py-10 sm:min-h-[15rem] sm:px-8 sm:py-14">
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: reduce ? 0 : 20 * dir }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reduce ? 0 : -20 * dir }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="max-w-[40ch] text-[clamp(24px,2.6vw,40px)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span
                    aria-hidden
                    className="inline-flex size-11 items-center justify-center bg-ink font-mono text-[13px] font-medium tracking-[0.08em] text-canvas"
                  >
                    {t.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block text-[18px] font-bold text-ink">{t.name}</span>
                    <span className="label-mono block">
                      {t.role}, {t.company}
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-line p-5 sm:px-8">
          <div className="flex flex-1 gap-2" role="tablist" aria-label="Choose testimonial">
            {testimonials.map((x, i) => (
              <button
                key={x.name}
                role="tab"
                type="button"
                aria-selected={i === index}
                aria-label={`Testimonial ${i + 1} of ${testimonials.length}`}
                onClick={() => {
                  setDir(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className="relative h-2 max-w-16 flex-1 overflow-hidden bg-line-solid"
              >
                {i < index && <span className="absolute inset-0 bg-ink" />}
                {i === index && (
                  <motion.span
                    key={`${index}-${paused}`}
                    className="absolute inset-0 origin-left bg-ink"
                    initial={{ scaleX: reduce || paused ? 1 : 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: reduce || paused ? 0 : INTERVAL / 1000, ease: "linear" }}
                  />
                )}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className={arrowBtn}>
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className={arrowBtn}>
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
