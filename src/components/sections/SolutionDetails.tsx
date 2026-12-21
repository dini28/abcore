import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/Card";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Cell, Label, SpecGrid } from "@/components/ui/Sheet";
import { solutions } from "@/data/solutions";

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <Cell>
      <Label as="h3" className="mb-5">
        {title}
      </Label>
      <ul className="space-y-3">
        {items.map((f) => (
          <li key={f} className="flex gap-2.5 text-[18px] leading-snug text-ink">
            <Check aria-hidden className="mt-1 size-4 shrink-0 text-ink" />
            {f}
          </li>
        ))}
      </ul>
    </Cell>
  );
}

export function SolutionDetails() {
  return (
    <>
      {solutions.map((s, i) => (
        <section key={s.id} id={s.id} className="scroll-mt-16 border-b border-line">
          <Reveal>
            <SpecGrid className="lg:min-h-[540px] lg:grid-cols-4">
              <Cell className="flex flex-col px-5 py-10 sm:px-8 sm:py-14 lg:px-5 xl:px-8">
                <div className="flex items-start justify-between">
                  <IconTile>
                    <Icon name={s.icon} />
                  </IconTile>
                  <Label>{String(i + 1).padStart(2, "0")}</Label>
                </div>
                <h2 className="display-title mt-10 text-ink [overflow-wrap:anywhere] lg:text-[clamp(22px,2.3vw,34px)]">{s.name}</h2>
                <p className="mt-5 text-lg leading-snug text-ink">{s.description}</p>
                <div className="mt-auto pt-8">
                  <Button href="/contact" arrow>
                    Talk to an AB core engineer
                  </Button>
                </div>
              </Cell>
              <div className="grid gap-px bg-line-solid md:grid-cols-3 lg:col-span-3">
                <List title="Key features" items={s.features} />
                <List title="Benefits" items={s.benefits} />
                <List title="Use cases" items={s.useCases} />
              </div>
            </SpecGrid>
          </Reveal>
        </section>
      ))}
    </>
  );
}
