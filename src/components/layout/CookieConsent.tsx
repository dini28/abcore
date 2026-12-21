"use client";

import Link from "next/link";
import { useEffect, useId, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";
import {
  getCookieBannerOpen,
  getServerCookieBannerOpen,
  subscribeCookieConsent,
  writeCookieConsent,
  type CookieConsentValue,
} from "@/lib/cookie-consent";

export function CookieConsent() {
  const titleId = useId();
  const descId = useId();
  const open = useSyncExternalStore(
    subscribeCookieConsent,
    getCookieBannerOpen,
    getServerCookieBannerOpen,
  );

  useEffect(() => {
    document.documentElement.dataset.cookieBanner = open ? "open" : "closed";
    return () => {
      delete document.documentElement.dataset.cookieBanner;
    };
  }, [open]);

  function choose(value: CookieConsentValue) {
    writeCookieConsent(value);
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      aria-describedby={descId}
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-canvas"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5 border-x border-line px-5 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:py-6">
        <div className="max-w-[62ch]">
          <p id={titleId} className="label-mono">
            Cookies
          </p>
          <p id={descId} className="mt-3 text-[16px] leading-snug text-ink sm:text-[18px]">
            We use essential cookies to run this website and remember your choice. Optional cookies stay off unless you
            accept them. Read the{" "}
            <Link href="/cookies" className="link-draw">
              Cookie Policy
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="link-draw">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button type="button" variant="secondary" onClick={() => choose("essential")}>
            Essential only
          </Button>
          <Button type="button" onClick={() => choose("all")}>
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}
