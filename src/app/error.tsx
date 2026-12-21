"use client";

import { Button } from "@/components/ui/Button";
import { Cell, Label, SpecGrid } from "@/components/ui/Sheet";
import { SITE } from "@/lib/utils";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="border-b border-line">
      <SpecGrid className="lg:grid-cols-[1fr_3fr]">
        <Cell className="py-5">
          <Label>Something went wrong</Label>
        </Cell>
        <Cell className="px-5 py-24 sm:px-8">
          <h1 className="display-title text-ink">We hit an unexpected error</h1>
          <p className="mt-4 text-lg text-ink">
            Please try again. If it keeps happening, email {SITE.email}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={reset}>Try again</Button>
            <Button href="/" variant="secondary">
              Back home
            </Button>
          </div>
        </Cell>
      </SpecGrid>
    </section>
  );
}
