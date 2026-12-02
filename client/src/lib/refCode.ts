// BF_WEBSITE_CONSTRUCTION_US_v1 - a referral code (?ref=) from an email or a referrer's link is kept for the visit so
// every "Apply now" on the site carries it into the application, and the referrer is credited.
const KEY = "boreal_ref";

export function captureRef(search: string): string | null {
  const ref = new URLSearchParams(search).get("ref")?.trim() || null;
  try {
    if (ref) window.sessionStorage.setItem(KEY, ref);
    return ref ?? window.sessionStorage.getItem(KEY);
  } catch { return ref; }
}

export function withRefParam(url: string, ref: string | null): string {
  if (!ref) return url;
  const u = new URL(url, "https://www.boreal.financial");
  u.searchParams.set("ref", ref);
  return u.toString();
}
