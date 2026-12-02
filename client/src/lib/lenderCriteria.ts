// BF_WEBSITE_LENDER_CRITERIA_v1 - loading and sending a lender's own criteria through its link token.
import { apiUrl } from "../config/env";

type FetchFn = (url: string, init?: RequestInit) => Promise<Response>;
const url = (token: string) => apiUrl(`/lender-directory/public/${encodeURIComponent(token)}`);

/** Number from what was typed ("$250,000" -> 250000); blank or junk -> null. */
export const toNum = (v: string): number | null => { const n = Number(v.replace(/[$,\s]/g, "")); return v.trim() && Number.isFinite(n) ? n : null; };
/** "mt, id  wa" -> ["MT","ID","WA"]. */
export const toList = (v: string): string[] => v.split(/[,\s]+/).map((x) => x.trim().toUpperCase()).filter(Boolean);

export async function loadCriteria<T>(token: string, fetchFn: FetchFn = fetch): Promise<T | null> {
  if (!token) return null;
  try {
    const r = await fetchFn(url(token));
    return r.ok ? ((await r.json()) as T) : null;
  } catch { return null; }
}

export type SendResult = "sent" | "missing_name_or_email" | "failed";
export async function sendCriteria(token: string, payload: { name: string; email: string; lender: unknown; products: unknown[] }, fetchFn: FetchFn = fetch): Promise<SendResult> {
  try {
    const r = await fetchFn(url(token), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (r.status === 400) return "missing_name_or_email";
    return r.ok ? "sent" : "failed";
  } catch { return "failed"; }
}
