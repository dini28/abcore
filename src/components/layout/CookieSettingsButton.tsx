"use client";

import { openCookieSettings } from "@/lib/cookie-consent";

export function CookieSettingsButton({
  className,
  labelClassName,
}: {
  className?: string;
  labelClassName?: string;
}) {
  return (
    <button type="button" className={className} onClick={openCookieSettings}>
      <span className={labelClassName}>Cookie settings</span>
    </button>
  );
}
