import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export const SITE = {
  name: "AB core",
  tagline: "Cloud, AI, and software that ships",
  description:
    "AB core is a technology company that builds cloud platforms, production AI, cybersecurity, and custom software for ambitious teams.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://abcore.example",
  email: "hello@abcore.in",
  phone: "+1 (415) 555-0190",
  address: ["120 Kearny Street, Suite 800", "San Francisco, CA 94108"],
  hours: "Mon-Fri, 9:00 AM - 6:00 PM PT",
  social: {
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com",
    instagram: "https://www.instagram.com",
  },
} as const;

/** Primary nav (the About link and "Get in touch" CTA are rendered separately by the Navbar). */
export const NAV_LINKS = [
  { href: "/solutions", label: "Solutions" },
  { href: "/process", label: "Process" },
  { href: "/case-studies", label: "Case studies" },
] as const;

/** Every indexable page (drives sitemap.ts). */
export const PAGE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/solutions", label: "Solutions" },
  { href: "/process", label: "Process" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/contact", label: "Contact" },
] as const;

export const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/cookies", label: "Cookie Policy" },
] as const;

export const TRUST_MARKS = ["Northbeam", "Kestrel", "Foundry OS", "Palewind", "Lattice"] as const;
