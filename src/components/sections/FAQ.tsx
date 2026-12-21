import { Accordion } from "@/components/ui/Accordion";
import { Section } from "@/components/ui/Section";
import { faqs } from "@/data/faqs";

export function FAQ() {
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Questions from engineering leaders."
      intro="Straight answers about engagement models, security, pricing, and code ownership."
    >
      <div className="bg-canvas">
        <Accordion items={faqs} />
      </div>
    </Section>
  );
}
