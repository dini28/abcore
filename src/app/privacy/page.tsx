import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { privacyPolicy } from "@/data/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How AB core collects, uses, and protects information shared through its website, contact form, and newsletter. Placeholder draft pending legal review.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return <LegalPage doc={privacyPolicy} />;
}
