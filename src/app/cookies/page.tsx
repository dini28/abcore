import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { cookiePolicy } from "@/data/legal";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "What cookies and similar technologies the AB core website uses and how to manage them. Placeholder draft pending legal review.",
  alternates: { canonical: "/cookies" },
};

export default function Page() {
  return <LegalPage doc={cookiePolicy} />;
}
