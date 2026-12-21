"use client";

import TechText from "@/components/ui/TechText";

/** Interactive AB core wordmark — Space Grotesk (logo face), assemble intro. */
export function HeroWordmark() {
  return (
    <div className="font-logo relative h-[110px] w-full max-w-[960px] text-ink sm:h-[160px] lg:h-[200px]">
      <TechText
        text="AB_CORE"
        fontFamily='"Space Grotesk", "Space Grotesk Fallback", "Helvetica Neue", Arial, sans-serif'
        fontWeight={700}
        fontSize={148}
        letterSpacing={-0.02}
        align="left"
        color="#1a1a1a"
        accentColor="#4f4e4d"
        reveal="off"
        intro="assemble"
        introDuration={1.9}
        clickKick
        selection={false}
        labels={false}
        draggable
        sweep={false}
        guides={false}
        specks={0}
      />
    </div>
  );
}
