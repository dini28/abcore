import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { termsOfUse } from "@/data/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms for using the AB core website. Placeholder draft pending legal review; client work is covered by separate written agreements.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <LegalPage doc={termsOfUse} />;
}
