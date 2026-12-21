"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { partners } from "@/data/site";

export function LogoMarquee() {
  const reduce = useReducedMotion();

  return (
    <Section
      id="stack"
      eyebrow="Stack"
      title="Technology we build on"
      intro="Cloud-native by default. AB core engineers work inside your accounts with the platforms your teams already trust."
    >
      <motion.ul
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-2 gap-px bg-line-solid sm:grid-cols-4"
      >
        {partners.map((name) => (
          <li key={name} className="grid h-28 place-items-center bg-canvas px-4 text-center">
            <span className="text-lg font-bold tracking-[-0.02em] text-ink sm:text-xl">{name}</span>
          </li>
        ))}
      </motion.ul>

      <div className="border-t border-line bg-canvas p-5 sm:px-8">
        <Button href="/about" variant="secondary" arrow>
          About AB core
        </Button>
      </div>
    </Section>
  );
}
