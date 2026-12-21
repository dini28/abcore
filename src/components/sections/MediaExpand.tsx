"use client";

import { ScaleField } from "@/components/sections/ScaleField";
import ScrollExpand from "@/components/ui/ScrollExpand";

/** Window-scroll media expand section for the AB core platform story. */
export function MediaExpand() {
  return (
    <section id="expand" aria-label="Platform media" className="on-ink border-b border-line bg-ink">
      <ScrollExpand
        media={<ScaleField />}
        title="Built to scale"
        scrollHint="Scroll"
        useWindowScroll
        startWidth={42}
        startHeight={58}
        startRadius={0}
        endRadius={0}
        mediaZoom={1.2}
        scrollDistance={1.2}
        holdDistance={0.35}
        overlayScrim={0.35}
      >
        <div className="mx-auto max-w-2xl text-canvas">
          <p className="label-mono mb-4 !text-canvas">AB core platform</p>
          <h2 className="display-title !text-canvas">Infrastructure that keeps pace</h2>
          <p className="mx-auto mt-5 max-w-[42ch] text-lg leading-snug text-canvas">
            From cloud landing zones to production AI and zero-trust security, AB core ships systems
            that stay observable and ready for the next release.
          </p>
        </div>
      </ScrollExpand>
    </section>
  );
}
