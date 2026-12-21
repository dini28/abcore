import type { ReactNode } from "react";
import { BackToTop } from "@/components/layout/BackToTop";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

/**
 * One framed "sheet": a centred column with hairlines down both sides.
 * Navbar, page content and footer all live inside it.
 */
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col border-x border-line">
      <Navbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <BackToTop />
      <CookieConsent />
    </div>
  );
}
