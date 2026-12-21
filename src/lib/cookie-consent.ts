export const COOKIE_CONSENT_KEY = "abcore_cookie_consent";
export const COOKIE_CONSENT_MAX_AGE = 60 * 60 * 24 * 365;

export type CookieConsentValue = "all" | "essential";

const listeners = new Set<() => void>();
let settingsForced = false;

function notify() {
  for (const listener of listeners) listener();
}

export function isCookieConsentValue(value: string | undefined | null): value is CookieConsentValue {
  return value === "all" || value === "essential";
}

export function readCookieConsent(): CookieConsentValue | null {
  if (typeof document === "undefined") return null;
  const parts = document.cookie.split("; ");
  for (const part of parts) {
    const eq = part.indexOf("=");
    if (eq === -1) continue;
    if (part.slice(0, eq) !== COOKIE_CONSENT_KEY) continue;
    const value = decodeURIComponent(part.slice(eq + 1));
    return isCookieConsentValue(value) ? value : null;
  }
  return null;
}

export function subscribeCookieConsent(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getCookieBannerOpen() {
  return settingsForced || readCookieConsent() === null;
}

export function getServerCookieBannerOpen() {
  return false;
}

export function writeCookieConsent(value: CookieConsentValue) {
  document.cookie = `${COOKIE_CONSENT_KEY}=${encodeURIComponent(value)}; Path=/; Max-Age=${COOKIE_CONSENT_MAX_AGE}; SameSite=Lax`;
  settingsForced = false;
  notify();
}

export function openCookieSettings() {
  settingsForced = true;
  notify();
}
