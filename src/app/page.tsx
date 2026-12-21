import { CTA } from "@/components/sections/CTA";
import { FAQ } from "@/components/sections/FAQ";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/IndustriesStack";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { MediaExpand } from "@/components/sections/MediaExpand";
import { Process } from "@/components/sections/Process";
import { SolutionCards } from "@/components/sections/SolutionCards";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyUs } from "@/components/sections/WhyUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MediaExpand />
      <Stats />
      <div id="solutions">
        <SolutionCards />
      </div>
      <WhyUs />
      <Process />
      <Industries />
      <LogoMarquee />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
