"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn, NAV_LINKS, SITE } from "@/lib/utils";

export function RingMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-[22px]", className)} aria-hidden fill="none">
      <circle cx="16" cy="16" r="14.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="9" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="16" cy="16" r="3.25" fill="currentColor" />
    </svg>
  );
}

const cellLink =
  "link-draw font-mono text-[13px] font-medium uppercase tracking-[0.08em] text-ink";
/** aria-current lives on the <Link>; this mirrors the link-draw underline onto the label. Active text stays ink (accent is only ~3.3:1). */
const activeCell = "group-aria-[current=page]:bg-[length:100%_1px]";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas">
      <nav aria-label="Main" className="flex h-14 items-stretch sm:h-16">
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="font-logo flex items-center gap-2.5 border-r border-line px-5 text-[17px] font-bold uppercase tracking-[-0.02em] text-ink"
        >
          <RingMark />
          {SITE.name}
        </Link>

        <ul className="hidden flex-1 items-stretch divide-x divide-line lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href} className="flex">
              <Link
                href={l.href}
                aria-current={pathname === l.href ? "page" : undefined}
                className="group flex items-center px-4 xl:px-6"
              >
                <span className={cn(cellLink, activeCell)}>{l.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto hidden items-stretch divide-x divide-line border-l border-line lg:flex">
          <Link
            href="/about"
            className="group flex items-center px-4 xl:px-6"
            aria-current={pathname === "/about" ? "page" : undefined}
          >
            <span className={cn(cellLink, activeCell)}>About</span>
          </Link>
          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className="flex items-center bg-ink px-4 font-mono xl:px-6 text-[13px] font-medium uppercase tracking-[0.08em] text-canvas transition-colors duration-200 hover:bg-canvas hover:text-ink hover:outline hover:outline-1 hover:-outline-offset-1 hover:outline-ink"
          >
            Get in touch
          </Link>
        </div>

        <button
          type="button"
          className="ml-auto grid w-14 place-items-center border-l border-line text-ink transition-colors duration-200 hover:bg-ink hover:text-canvas sm:w-16 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-canvas lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-line">
              {[...NAV_LINKS, { href: "/about", label: "About" }].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block px-5 py-4 font-mono text-[13px] font-medium uppercase tracking-[0.08em] text-ink hover:text-accent"
                    aria-current={pathname === l.href ? "page" : undefined}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  aria-current={pathname === "/contact" ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="block bg-ink px-5 py-4 font-mono text-[13px] font-medium uppercase tracking-[0.08em] text-canvas"
                >
                  Get in touch
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
