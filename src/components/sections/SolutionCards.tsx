import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Card, IconTile } from "@/components/ui/Card";
import { Icon } from "@/components/ui/icons";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Label } from "@/components/ui/Sheet";
import { solutions } from "@/data/solutions";

export function SolutionCards() {
  return (
    <Section
      eyebrow="Solutions"
      title="Technology practices that move the needle"
      intro="Four specialty teams under one roof — cloud, AI, security, and software. Engage one or all."
    >
      <RevealGroup className="grid gap-px bg-line-solid sm:grid-cols-2 lg:grid-cols-4">
        {solutions.map((s, i) => (
          <RevealItem key={s.id} className="bg-canvas">
            <Card className="flex min-h-[320px] flex-col">
              <div className="flex items-start justify-between">
                <IconTile>
                  <Icon name={s.icon} />
                </IconTile>
                <Label>{String(i + 1).padStart(2, "0")}</Label>
              </div>
              <h3 className="mt-8 text-2xl font-bold leading-[1.05] tracking-[-0.03em] text-ink">{s.name}</h3>
              <p className="mt-3 text-[18px] leading-snug text-ink">{s.short}</p>
              <Link
                href={`/solutions#${s.id}`}
                className="link-draw mt-auto inline-flex items-center gap-1 self-start pt-6 font-mono text-[13px] font-medium uppercase tracking-[0.08em]"
              >
                Learn more <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            </Card>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
