import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Label } from "@/components/ui/Sheet";
import { industries, partners, techStack } from "@/data/solutions";

function Tile({ index, children }: { index: number; children: string }) {
  return (
    <div className="flex h-full min-h-[120px] flex-col justify-between gap-6 p-5 transition-colors duration-200 hover:bg-line-solid">
      <Label>{String(index + 1).padStart(2, "0")}</Label>
      <span className="text-[18px] font-medium leading-tight tracking-tight text-ink">{children}</span>
    </div>
  );
}

export function Industries() {
  return (
    <Section
      eyebrow="Industries"
      title="Technology for regulated and fast-moving sectors"
      intro="From fintech and healthcare to logistics and energy — we meet compliance requirements without slowing delivery."
    >
      <RevealGroup gap={0.04} className="grid grid-cols-2 gap-px bg-line-solid md:grid-cols-4">
        {industries.map((name, i) => (
          <RevealItem key={name} className="bg-canvas">
            <Tile index={i}>{name}</Tile>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

export function TechStack() {
  return (
    <Section
      eyebrow="Stack & partners"
      title="Cloud platforms and tools we ship with"
      intro="We work inside your accounts on the stack your engineers already trust — certified across the major clouds."
    >
      <RevealGroup gap={0.03} className="grid grid-cols-2 gap-px bg-line-solid sm:grid-cols-3 lg:grid-cols-6">
        {techStack.map((name, i) => (
          <RevealItem key={name} className="bg-canvas">
            <Tile index={i}>{name}</Tile>
          </RevealItem>
        ))}
      </RevealGroup>
      <ul className="grid gap-px border-t border-line bg-line-solid sm:grid-cols-2 lg:grid-cols-4">
        {partners.map((p) => (
          <li key={p} className="bg-canvas p-5 text-[18px] font-medium text-ink">
            {p}
          </li>
        ))}
      </ul>
    </Section>
  );
}
