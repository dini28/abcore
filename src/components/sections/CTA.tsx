import { Button } from "@/components/ui/Button";
import { Cell, SpecGrid } from "@/components/ui/Sheet";

/** Inverse (ink) call-to-action: hairlines flip to paper at low opacity. */
export function CTA() {
  return (
    <section className="on-ink border-b border-line bg-ink text-canvas">
      <SpecGrid className="bg-canvas/25 lg:grid-cols-[3fr_1fr]">
        <Cell className="bg-ink px-5 py-16 sm:px-8 sm:py-24">
          <h2 className="display-xl max-w-[14ch] !text-canvas">Ready to build what&apos;s next?</h2>
          <p className="mt-8 max-w-[48ch] text-lg leading-snug text-canvas">
            Tell us what you are shipping. We will reply within one business day with a clear next
            step and the right engineers for the job.
          </p>
        </Cell>
        <Cell className="flex flex-col justify-end gap-3 bg-ink px-5 py-8 sm:px-8">
          <Button href="/contact" variant="inverse" arrow>
            Talk to an engineer
          </Button>
          <Button href="/solutions" variant="inverse-outline">
            View solutions
          </Button>
        </Cell>
      </SpecGrid>
    </section>
  );
}
