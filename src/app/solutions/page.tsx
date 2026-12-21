import type { Metadata } from "next";
import { CTA } from "@/components/sections/CTA";
import { Industries, TechStack } from "@/components/sections/IndustriesStack";
import { Process } from "@/components/sections/Process";
import { SolutionDetails } from "@/components/sections/SolutionDetails";
import { SolutionsHero } from "@/components/sections/SolutionsHero";
import { Testimonials } from "@/components/sections/Testimonials";
import { SITE } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Solutions",
  description: `Explore ${SITE.name} technology solutions: cloud platforms, AI systems, cybersecurity, and custom software.`,
};

export default function SolutionsPage() {
  return (
    <>
      <SolutionsHero />
      <SolutionDetails />
      <Process />
      <Industries />
      <TechStack />
      <Testimonials />
      <CTA />
    </>
  );
}
