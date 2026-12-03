// BF_WEBSITE_CONSTRUCTION_US_v1 (Todd 2026-12-02) - US construction pages: /construction and /construction/<trade>.
// Built for the SLF contractor campaign; every apply link carries the visitor's ?ref= code so the application is
// credited to the referrer.
import { useMemo } from "react";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import { APPLY_URL } from "@/config/site";
import { buildApplyUrl, getReadinessSessionToken } from "@/utils/session";
import { trackConversion, trackEvent } from "@/main";
import { CONSTRUCTION_HUB, CONSTRUCTION_TRADES, constructionTrade, type ConstructionProduct } from "@/data/construction";
import { captureRef, withRefParam } from "@/lib/refCode";
import NotFound from "./NotFound";

const PHONE_DISPLAY = "+1 (866) 631-8939";
const COLLATERAL: Array<[string, string, string]> = [
  ["/collateral/boreal-construction-financing.pdf", "Construction financing at a glance", "One page: what we arrange for contractors and what to have ready."],
  ["/collateral/boreal-contractors-guide-to-financing.pdf", "A contractor's guide to financing", "Three pages: the cash gap, which product fits which problem, and how it works."],
];
const STEPS: Array<[string, string, string]> = [
  ["1", "Apply online", "About five minutes: company details, what the money is for, and six months of bank statements."],
  ["2", "We take it to the right lenders", "We present your file to the US lenders that fund contractors like you. One point of contact, not twenty applications."],
  ["3", "Choose and get funded", "We explain each offer and the trade-offs. Clean files for smaller amounts can fund in days; larger or SBA requests take longer, and we say so up front."],
];

export default function Construction({ trade: slug }: { trade?: string }) {
  const trade = constructionTrade(slug);
  const ref = useMemo(() => (typeof window !== "undefined" ? captureRef(window.location.search) : null), []);
  if (slug && !trade) return <NotFound />;
  const page = trade ?? { ...CONSTRUCTION_HUB, audience: "contractors and trades", pains: [] as string[], products: [] as ConstructionProduct[], haveReady: "", slug: "", label: "" };
  const products: ConstructionProduct[] = trade ? trade.products : [...new Map(CONSTRUCTION_TRADES.flatMap((t) => t.products).concat(CONSTRUCTION_HUB.extra).map((p) => [p.slug, p])).values()];
  const applyHref = withRefParam(buildApplyUrl(APPLY_URL, getReadinessSessionToken()), ref);
  const where = (w: string) => () => trackConversion("apply_click", { where: w, market: "us", industry: "construction", trade: trade?.slug ?? "all" });
  const Apply = ({ w, dark = false }: { w: string; dark?: boolean }) => (
    <a href={applyHref} onClick={where(w)} data-testid={`construction-apply-${w}`} className={`rounded-lg px-6 py-3.5 text-[15px] font-semibold transition ${dark ? "bg-boreal-ink text-white hover:bg-boreal-inkDeep" : "bg-boreal-gold text-boreal-ink hover:bg-[#cfa953]"}`}>Apply now</a>
  );
  const url = `https://www.boreal.financial/construction${trade ? `/${trade.slug}` : ""}`;

  return <>
    <SEO title={page.title} description={page.description} url={url} />
    <main className="bg-white font-sans text-boreal-ink">
      <section className="relative overflow-hidden bg-gradient-to-br from-boreal-ink via-boreal-inkDeep to-[#0d233f]">
        <div className="relative mx-auto grid max-w-[1200px] gap-12 px-6 py-16 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[.14em] text-boreal-gold">Construction financing · United States{trade ? ` · ${trade.label}` : ""}</p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.12] text-white md:text-5xl">{page.headline}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#c3cfe0]">{page.lede}</p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Apply w="hero" />
              <a href={withRefParam("https://www.boreal.financial/book", ref)} onClick={() => trackEvent("book_click", { where: "construction_hero" })} className="rounded-lg border border-white/20 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-white/[.16]">Book a call</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-sm text-boreal-muted"><span>$10K to $100M+</span><span>·</span><span>Nothing to apply</span><span>·</span><strong className="text-white">No credit pull to apply</strong></div>
          </div>
          <div className="rounded-2xl bg-white p-7 shadow-[0_30px_60px_rgba(0,0,0,.28)]">
            <h2 className="font-display text-[22px] font-bold">{trade ? `Built for ${trade.audience}` : "Pick your trade"}</h2>
            {trade ? (
              <ul className="my-5 space-y-3">{trade.pains.map((x) => <li key={x} className="flex gap-3 rounded-xl border border-boreal-line bg-boreal-mist px-4 py-3 text-[15px]"><b className="text-boreal-goldInk">✓</b>{x}</li>)}</ul>
            ) : (
              <div className="my-5 grid gap-3">{CONSTRUCTION_TRADES.map((t) => <Link key={t.slug} href={`/construction/${t.slug}`} className="rounded-xl border border-boreal-line bg-boreal-mist px-4 py-3 text-[15px] font-semibold hover:border-boreal-gold">{t.label} <span className="text-boreal-goldInk">→</span></Link>)}</div>
            )}
            <Apply w="hero_card" dark />
            <p className="mt-4 text-center text-sm text-boreal-body">No cost, no obligation, and no impact on your credit.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <div className="max-w-[680px]"><h2 className="font-display text-3xl font-bold md:text-[44px] md:leading-tight">The right money for each part of the job.</h2>
          <p className="mt-4 text-lg leading-relaxed text-boreal-body">Not sure which fits? Apply once and we will tell you what you qualify for.</p></div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => <Link key={p.slug} href={`/products/${p.slug}`} className="group rounded-2xl border border-boreal-line p-7 transition hover:border-boreal-gold hover:shadow-lg"><h3 className="font-display text-[22px] font-bold">{p.name}</h3><p className="mt-2.5 text-[15px] leading-relaxed text-boreal-body">{p.why.charAt(0).toUpperCase() + p.why.slice(1)}</p><div className="mt-4 border-t border-boreal-line pt-4 text-sm font-semibold">Learn more <span className="text-boreal-goldInk">→</span></div></Link>)}
        </div>
      </section>

      <section className="border-y border-boreal-line bg-boreal-mist"><div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <h2 className="font-display text-3xl font-bold md:text-[44px] md:leading-tight">From application to funded in three steps.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">{STEPS.map(([n, t, b]) => <div key={t} className="rounded-2xl border border-boreal-line bg-white p-7"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-boreal-ink font-display font-bold text-white">{n}</div><h3 className="mt-5 font-display text-[22px] font-bold">{t}</h3><p className="mt-2.5 text-[15px] leading-relaxed text-boreal-body">{b}</p></div>)}</div>
        {trade ? <p className="mt-8 max-w-[760px] text-[15px] leading-relaxed text-boreal-body"><b className="text-boreal-ink">Have ready:</b> {trade.haveReady}</p> : null}
      </div></section>

      {/* BF_WEBSITE_CONSTRUCTION_COLLATERAL_v1 - the same one-pager and guide the construction emails attach. */}
      <section className="mx-auto max-w-[1200px] px-6 pt-16">
        <h2 className="font-display text-2xl font-bold md:text-[32px]">Take it with you</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">{COLLATERAL.map(([href, t, b]) => (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer" data-testid="construction-collateral" onClick={() => trackEvent("collateral_download", { where: "construction", file: href, trade: trade?.slug ?? "all" })}
            className="rounded-2xl border border-boreal-line bg-white p-6 transition hover:border-boreal-gold">
            <div className="text-xs font-bold uppercase tracking-[0.12em] text-boreal-goldInk">PDF</div>
            <h3 className="mt-2 font-display text-xl font-bold">{t}</h3><p className="mt-1.5 text-[15px] text-boreal-body">{b}</p>
          </a>))}</div>
      </section>

      {trade ? (
        <section className="mx-auto max-w-[1200px] px-6 py-12"><p className="text-[15px] text-boreal-body">Other trades: {CONSTRUCTION_TRADES.filter((t) => t.slug !== trade.slug).map((t, i) => <span key={t.slug}>{i ? " · " : ""}<Link href={`/construction/${t.slug}`} className="font-semibold text-boreal-ink underline">{t.label}</Link></span>)}</p></section>
      ) : null}

      <section className="bg-boreal-ink"><div className="mx-auto max-w-[820px] px-6 py-16 text-center md:py-24">
        <h2 className="font-display text-3xl font-bold text-white md:text-[44px]">Take the next job with confidence.</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-[#c3cfe0]">Apply in about five minutes. We are paid by the lender that funds you, so it costs you nothing to see what you qualify for.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5"><Apply w="footer_cta" /><a href="tel:+18666318939" onClick={() => trackEvent("phone_click", { where: "construction_footer" })} className="rounded-lg border border-white/20 bg-white/10 px-6 py-3.5 font-semibold text-white">{PHONE_DISPLAY}</a></div>
      </div></section>
    </main>
  </>;
}
