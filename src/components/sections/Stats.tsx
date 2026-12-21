import { CountUp } from "@/components/ui/CountUp";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Cell, Label, SpecGrid } from "@/components/ui/Sheet";

const stats = [
  { to: 14, suffix: "+", label: "Years building technology" },
  { to: 200, suffix: "+", label: "Engineering teams served" },
  { to: 450, suffix: "+", label: "Cloud & AI projects shipped" },
  { to: 99.99, decimals: 2, suffix: "%", label: "Platform uptime SLA" },
];

export function Stats() {
  return (
    <section aria-label="Company statistics" className="border-b border-line">
      <SpecGrid className="lg:grid-cols-[1fr_3fr]">
        <Cell className="py-5">
          <Label>AB core by the numbers</Label>
        </Cell>
        <RevealGroup className="grid grid-cols-2 gap-px bg-line-solid lg:grid-cols-4">
          {stats.map((s, i) => (
            <RevealItem key={s.label} className="bg-canvas">
              <div className="flex h-full min-h-[200px] flex-col justify-between p-5">
                <Label>{String(i + 1).padStart(2, "0")}</Label>
                <div>
                  <p className="text-5xl font-bold tracking-[-0.04em] text-ink tabular-nums sm:text-6xl">
                    <CountUp to={s.to} decimals={s.decimals} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-[18px] leading-tight text-ink">{s.label}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </SpecGrid>
    </section>
  );
}
