// BF_WEBSITE_LENDER_CRITERIA_v1 (Todd 2026-12-02) - a lender opens its own link (boreal.financial/lender-criteria?t=...)
// and corrects what it funds: where, which products, amounts, credit, time in business, how to send deals. Nothing is
// written straight away: the update goes to Boreal staff as proposed changes to review.
import { useEffect, useState } from "react";
import SEO from "@/components/SEO";
import { loadCriteria, sendCriteria, toList, toNum } from "@/lib/lenderCriteria";

type Product = {
  product: string; min_amount: number | null; max_amount: number | null; currency: string | null; lends_in: string[] | null;
  min_credit_score: number | null; min_time_in_business_months: number | null; min_annual_revenue: number | null;
  industries_excluded: string | null; term_months_min: number | null; term_months_max: number | null; time_to_fund_days: number | null;
};
type Lender = {
  company: string; country: string | null; website: string | null; lends_in: string[] | null; accepts_broker_deals: string | null;
  broker_submission: string | null; broker_submission_contact: string | null; main_contact_name: string | null; main_contact_title: string | null;
  main_contact_email: string | null; main_contact_phone: string | null; application_url: string | null;
};

export const PRODUCTS: Array<[string, string]> = [
  ["TERM_LOAN", "Term loan"], ["LINE_OF_CREDIT", "Line of credit"], ["EQUIPMENT_FINANCE", "Equipment finance"], ["EQUIPMENT_LEASE", "Equipment lease"],
  ["FLEET_VEHICLE", "Fleet / vehicles"], ["SBA_7A", "SBA 7(a)"], ["SBA_504", "SBA 504"], ["SBA_EXPRESS", "SBA Express"], ["SBA_MICRO", "SBA microloan"],
  ["USDA_BI", "USDA B&I"], ["CRE_PURCHASE", "Commercial real estate purchase"], ["CRE_REFINANCE", "Commercial real estate refinance"],
  ["CONSTRUCTION", "Construction"], ["FACTORING", "Factoring"], ["PURCHASE_ORDER", "Purchase order finance"], ["ABL", "Asset-based lending"],
  ["MCA", "Merchant cash advance"], ["REVENUE_BASED", "Revenue-based financing"], ["STARTUP", "Startup lending"], ["MEDIA", "Media / film"],
];
const labelFor = (code: string) => PRODUCTS.find(([c]) => c === code)?.[1] ?? code.replace(/_/g, " ").toLowerCase();
const field = "mt-1 w-full rounded-lg border border-boreal-line px-3 py-2 text-[15px] focus:border-boreal-ink focus:outline-none";
const lbl = "block text-sm font-semibold text-boreal-ink";

function readToken(): string {
  try { return new URLSearchParams(window.location.search).get("t") ?? ""; } catch { return ""; }
}

export default function LenderCriteria() {
  const token = readToken();
  const [state, setState] = useState<"loading" | "ready" | "invalid" | "sent" | "error">(token ? "loading" : "invalid");
  const [lender, setLender] = useState<Lender | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    void loadCriteria<{ lender: Lender; products: Product[] }>(token).then((d) => {
      if (!d?.lender) { setState("invalid"); return; }
      setLender(d.lender); setProducts(d.products ?? []); setState("ready");
    });
  }, [token]);

  const setL = (k: keyof Lender, v: unknown) => setLender((l) => (l ? { ...l, [k]: v } : l));
  const setP = (i: number, k: keyof Product, v: unknown) => setProducts((ps) => ps.map((p, j) => (j === i ? { ...p, [k]: v } : p)));
  const addProduct = (code: string) => {
    if (!code || products.some((p) => p.product === code)) return;
    setProducts((ps) => [...ps, { product: code, min_amount: null, max_amount: null, currency: lender?.country === "CA" ? "CAD" : "USD", lends_in: null,
      min_credit_score: null, min_time_in_business_months: null, min_annual_revenue: null, industries_excluded: null, term_months_min: null,
      term_months_max: null, time_to_fund_days: null }]);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lender) return;
    setBusy(true); setMessage(null);
    const r = await sendCriteria(token, { name, email, lender, products });
    setBusy(false);
    if (r === "sent") setState("sent");
    else setMessage(r === "missing_name_or_email" ? "Please add your name and a valid email address." : "That didn't go through. Please try again, or email info@boreal.financial.");
  };

  return <><SEO noindex title="Update your lending criteria | Boreal Financial" description="Keep the deals Boreal Financial sends you matched to what you fund." /><main className="bg-white font-sans text-boreal-ink">
    <section className="bg-gradient-to-br from-boreal-ink via-boreal-inkDeep to-[#0d233f]"><div className="mx-auto max-w-[820px] px-6 py-12 md:py-16">
      <h1 className="font-display text-3xl font-bold text-white md:text-4xl">{lender ? `${lender.company}: what you fund` : "Update your lending criteria"}</h1>
      <p className="mt-4 text-lg leading-relaxed text-[#c3cfe0]">Correct anything that's out of date so the files we send you fit your credit box. Our team reviews every update before it's used.</p>
    </div></section>
    <section className="mx-auto max-w-[820px] px-6 py-12">
      {state === "loading" ? <p>Loading…</p> : null}
      {state === "invalid" ? <p data-testid="lc-invalid">This link isn't valid any more. Email <a className="font-semibold underline" href="mailto:info@boreal.financial">info@boreal.financial</a> and we'll send a new one.</p> : null}
      {state === "sent" ? <div data-testid="lc-sent" className="rounded-2xl border border-boreal-line bg-boreal-mist p-7"><h2 className="font-display text-2xl font-bold">Thank you</h2><p className="mt-3 text-boreal-body">We've received your update. Our team will review it and you'll start seeing deals that match.</p></div> : null}
      {state === "ready" && lender ? (
        <form onSubmit={submit} className="space-y-10" data-testid="lc-form">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold">How to send you deals</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <label className={lbl}>Do you take deals from brokers?
                <select className={field} value={lender.accepts_broker_deals ?? ""} onChange={(e) => setL("accepts_broker_deals", e.target.value || null)}>
                  <option value="">Not sure</option><option value="yes">Yes</option><option value="referral_only">Referrals only</option><option value="no">No</option>
                </select></label>
              <label className={lbl}>Where to send deals (email or portal)
                <input className={field} value={lender.broker_submission_contact ?? ""} onChange={(e) => setL("broker_submission_contact", e.target.value || null)} /></label>
              <label className={lbl}>States / provinces you fund (e.g. MT, ID, WA or "all US")
                <input className={field} value={(lender.lends_in ?? []).join(", ")} onChange={(e) => setL("lends_in", toList(e.target.value))} /></label>
              <label className={lbl}>Website<input className={field} value={lender.website ?? ""} onChange={(e) => setL("website", e.target.value || null)} /></label>
              <label className={lbl}>Contact name<input className={field} value={lender.main_contact_name ?? ""} onChange={(e) => setL("main_contact_name", e.target.value || null)} /></label>
              <label className={lbl}>Contact title<input className={field} value={lender.main_contact_title ?? ""} onChange={(e) => setL("main_contact_title", e.target.value || null)} /></label>
              <label className={lbl}>Contact email<input type="email" className={field} value={lender.main_contact_email ?? ""} onChange={(e) => setL("main_contact_email", e.target.value || null)} /></label>
              <label className={lbl}>Contact phone<input className={field} value={lender.main_contact_phone ?? ""} onChange={(e) => setL("main_contact_phone", e.target.value || null)} /></label>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold">What you fund</h2>
            {products.map((p, i) => (
              <div key={p.product} className="rounded-2xl border border-boreal-line p-5" data-testid={`lc-product-${p.product}`}>
                <div className="flex items-center justify-between"><h3 className="text-lg font-bold">{labelFor(p.product)}</h3>
                  <button type="button" className="text-sm text-boreal-body underline" onClick={() => setProducts((ps) => ps.filter((_, j) => j !== i))}>Remove</button></div>
                <div className="mt-3 grid gap-4 md:grid-cols-3">
                  <label className={lbl}>Smallest deal<input inputMode="numeric" className={field} value={p.min_amount ?? ""} onChange={(e) => setP(i, "min_amount", toNum(e.target.value))} /></label>
                  <label className={lbl}>Largest deal<input inputMode="numeric" className={field} value={p.max_amount ?? ""} onChange={(e) => setP(i, "max_amount", toNum(e.target.value))} /></label>
                  <label className={lbl}>Lowest credit score<input inputMode="numeric" className={field} value={p.min_credit_score ?? ""} onChange={(e) => setP(i, "min_credit_score", toNum(e.target.value))} /></label>
                  <label className={lbl}>Months in business (min)<input inputMode="numeric" className={field} value={p.min_time_in_business_months ?? ""} onChange={(e) => setP(i, "min_time_in_business_months", toNum(e.target.value))} /></label>
                  <label className={lbl}>Annual revenue (min)<input inputMode="numeric" className={field} value={p.min_annual_revenue ?? ""} onChange={(e) => setP(i, "min_annual_revenue", toNum(e.target.value))} /></label>
                  <label className={lbl}>Days to fund<input inputMode="numeric" className={field} value={p.time_to_fund_days ?? ""} onChange={(e) => setP(i, "time_to_fund_days", toNum(e.target.value))} /></label>
                  <label className={`${lbl} md:col-span-3`}>Industries you don't fund<input className={field} value={p.industries_excluded ?? ""} onChange={(e) => setP(i, "industries_excluded", e.target.value || null)} /></label>
                </div>
              </div>
            ))}
            <label className={lbl}>Add a product
              <select className={field} value="" onChange={(e) => addProduct(e.target.value)} aria-label="Add a product">
                <option value="">Choose…</option>
                {PRODUCTS.filter(([c]) => !products.some((p) => p.product === c)).map(([c, l]) => <option key={c} value={c}>{l}</option>)}
              </select></label>
          </div>

          <div className="space-y-4 rounded-2xl border border-boreal-line bg-boreal-mist p-6">
            <h2 className="font-display text-xl font-bold">Who's sending this?</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <label className={lbl}>Your name<input required className={field} value={name} onChange={(e) => setName(e.target.value)} /></label>
              <label className={lbl}>Your email<input required type="email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} /></label>
            </div>
            {message ? <p role="alert" className="text-sm text-red-700">{message}</p> : null}
            <button type="submit" disabled={busy} className="rounded-lg bg-boreal-ink px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-boreal-inkDeep disabled:opacity-60">{busy ? "Sending…" : "Send update"}</button>
          </div>
        </form>
      ) : null}
    </section>
  </main></>;
}
