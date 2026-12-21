import type { MetadataRoute } from "next";
import { LEGAL_LINKS, PAGE_LINKS, SITE } from "@/lib/utils";

/**
 * Placeholder case-study detail pages (/case-studies/[id]) are marked noindex,
 * so they are deliberately left out. Add them here when real write-ups exist.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = PAGE_LINKS.map((p) => ({
    url: p.href === "/" ? SITE.url : `${SITE.url}${p.href}`,
    changeFrequency: "monthly" as const,
    priority: p.href === "/" ? 1 : 0.8,
  }));
  const legal = LEGAL_LINKS.map((p) => ({
    url: `${SITE.url}${p.href}`,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));
  return [...pages, ...legal];
}
