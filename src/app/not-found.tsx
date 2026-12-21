import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Cell, Label, SpecGrid } from "@/components/ui/Sheet";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="border-b border-line">
      <SpecGrid className="lg:grid-cols-[1fr_3fr]">
        <Cell className="py-5">
          <Label>Error / 404</Label>
        </Cell>
        <Cell className="px-5 py-24 sm:px-8">
          <p className="display-xl text-outline">404</p>
          <h1 className="display-title mt-8 text-ink">We can&apos;t find that page</h1>
          <p className="mt-4 text-lg text-ink">The link may be broken, or the page may have moved.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/" arrow>
              Go home
            </Button>
            <Button href="/contact" variant="secondary">
              Contact
            </Button>
          </div>
        </Cell>
      </SpecGrid>
    </section>
  );
}
