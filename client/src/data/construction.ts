// BF_WEBSITE_CONSTRUCTION_US_v1 (Todd 2026-12-02) - US construction landing pages: one hub (/construction) and one
// page per trade (/construction/<slug>). Pure data so seo/routeMeta.ts and the prerender script can import it.
// US terms throughout: retainage, draws, pay apps, GC pay cycles. Facts follow the approved BF claims: Boreal never
// pulls credit, nothing to apply, $10K–$100M+, and fast funding only for clean, smaller files.

export type ConstructionProduct = { name: string; slug: string; why: string };
export type ConstructionTrade = {
  slug: string;
  /** Short label for cards and the trade switcher. */ label: string;
  /** Who the page speaks to, e.g. "electrical contractors". */ audience: string;
  title: string;
  description: string;
  headline: string;
  lede: string;
  pains: string[];
  products: ConstructionProduct[];
  haveReady: string;
};

const FACTORING: ConstructionProduct = { name: "Invoice and pay-app factoring", slug: "factoring", why: "turns approved pay applications into cash this week instead of in 60 to 90 days." };
const LOC: ConstructionProduct = { name: "Line of credit", slug: "loc", why: "covers payroll and materials between draws, and you only pay for what you use." };
const EQUIPMENT: ConstructionProduct = { name: "Equipment financing", slug: "equipment-financing", why: "for trucks, vans, lifts and tools, new or used, with the equipment as the security." };
const TERM: ConstructionProduct = { name: "Term loan", slug: "term-loan", why: "a lump sum with fixed payments for growth, a new location or a bigger bonding line." };
const PO: ConstructionProduct = { name: "Purchase order and materials financing", slug: "po-financing", why: "pays suppliers for the materials on a large job before the first draw comes in." };
const SBA: ConstructionProduct = { name: "SBA 7(a) and 504", slug: "sba", why: "longer terms and lower payments for buying a shop, a yard or another contractor." };

export const CONSTRUCTION_TRADES: ConstructionTrade[] = [
  {
    slug: "general-contractors",
    label: "General contractors",
    audience: "general contractors and builders",
    title: "Financing for General Contractors | Boreal Financial",
    description: "Cash between draws, materials for big jobs, and equipment for general contractors and builders. One application, the US lenders that fund construction. No credit pull to apply.",
    headline: "Win the bigger job without funding it yourself.",
    lede: "Owners pay late, retainage sits for months, and every new contract starts with you paying subs, labor and materials. We find the lenders that understand construction cash flow.",
    pains: [
      "Pay apps approved in 30 days and paid in 75, with 5 to 10 percent held back as retainage until close-out.",
      "Subs and suppliers want paying on your schedule, not the owner's.",
      "Taking a bigger job means carrying a bigger gap, and your bank wants two years of tax returns before it will talk.",
    ],
    products: [FACTORING, LOC, PO, EQUIPMENT, TERM],
    haveReady: "Six months of business bank statements, your AR aging, current contracts or schedule of values, and an equipment list if you are financing against it.",
  },
  {
    slug: "electrical",
    label: "Electrical",
    audience: "electrical contractors",
    title: "Financing for Electrical Contractors | Boreal Financial",
    description: "Working capital, materials financing and van and equipment loans for electrical contractors. One application, the US lenders that fund the trades. No credit pull to apply.",
    headline: "Copper, crews and vans, paid for before the GC pays you.",
    lede: "Wire and switchgear prices swing, crews get paid every week, and the GC pays on their schedule. We match electrical contractors with lenders that fund the gap.",
    pains: [
      "Material costs land up front on every job, often weeks before the first draw.",
      "Retainage on commercial work ties up money you have already earned.",
      "Adding a crew means another van, another set of tools and another payroll before the new work pays.",
    ],
    products: [LOC, FACTORING, PO, EQUIPMENT, TERM],
    haveReady: "Six months of business bank statements, your AR aging, and the contracts or bids behind the request.",
  },
  {
    slug: "hvac",
    label: "HVAC and mechanical",
    audience: "HVAC and mechanical contractors",
    title: "Financing for HVAC and Mechanical Contractors | Boreal Financial",
    description: "Equipment, fleet and working capital financing for HVAC and mechanical contractors, including seasonal cash flow. One application, the US lenders that fund the trades. No credit pull to apply.",
    headline: "Even out the seasons and keep the trucks rolling.",
    lede: "Summer and winter rushes, units and duct ordered ahead, service trucks to keep on the road. We find lenders that fund mechanical contractors on terms that match how you get paid.",
    pains: [
      "Peak season needs inventory and overtime before the cash from it arrives.",
      "Commercial jobs pay on draws with retainage, while service work pays fast but small.",
      "Fleet and equipment costs keep rising, and paying cash for them drains working capital.",
    ],
    products: [LOC, EQUIPMENT, FACTORING, PO, TERM],
    haveReady: "Six months of business bank statements, your AR aging, and a quote or list for any equipment or vehicles.",
  },
  {
    slug: "plumbing",
    label: "Plumbing",
    audience: "plumbing contractors",
    title: "Financing for Plumbing Contractors | Boreal Financial",
    description: "Working capital, materials and equipment financing for plumbing contractors on new construction and service work. One application, the US lenders that fund the trades. No credit pull to apply.",
    headline: "Rough-in now, paid later. Cover the gap.",
    lede: "New construction pays in stages and service work pays fast but small. We match plumbing contractors with lenders that fund materials, payroll and vehicles between draws.",
    pains: [
      "Pipe, fixtures and water heaters are bought before rough-in, and paid for at finish or later.",
      "Builders stretch payment terms when their own draws are slow.",
      "Another service van or a jetter pays for itself, but not on the day you buy it.",
    ],
    products: [LOC, FACTORING, EQUIPMENT, PO, TERM],
    haveReady: "Six months of business bank statements, your AR aging, and any contracts or quotes behind the request.",
  },
];

export const CONSTRUCTION_HUB = {
  title: "Construction Financing for Contractors and Trades | Boreal Financial",
  description: "Working capital, pay-app factoring, materials and equipment financing for US contractors and trades. One application reaches the lenders that fund construction. No credit pull to apply.",
  headline: "Financing built for how construction actually gets paid.",
  lede: "Draws, retainage and 60 to 90 day pay cycles are normal in construction. Most banks treat them as risk. We take your file to the US lenders who fund contractors every day.",
  extra: [SBA],
};

export function constructionTrade(slug: string | undefined): ConstructionTrade | undefined {
  return CONSTRUCTION_TRADES.find((t) => t.slug === slug);
}
