import { readFileSync } from "node:fs";
// BF_WEBSITE_CONSTRUCTION_US_v1 - US construction pages for the SLF contractor campaign.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { CONSTRUCTION_TRADES, constructionTrade } from "../client/src/data/construction";
import { routeMetaFor } from "../client/src/seo/routeMeta";
import { withRefParam } from "../client/src/lib/refCode";

describe("construction pages", () => {
  it("has a page for each trade in the contractor list, each with its own head tags", () => {
    assert.deepEqual(CONSTRUCTION_TRADES.map((t) => t.slug), ["general-contractors", "electrical", "hvac", "plumbing"]);
    for (const path of ["/construction", ...CONSTRUCTION_TRADES.map((t) => `/construction/${t.slug}`)]) {
      const m = routeMetaFor(path);
      assert.ok(m, `no head tags for ${path}`);
      assert.equal(m!.canonical, `https://www.boreal.financial${path}`);
    }
    assert.equal(constructionTrade("roofing"), undefined);
  });

  it("speaks US construction, and only makes the approved claims", () => {
    for (const t of CONSTRUCTION_TRADES) {
      const text = JSON.stringify(t).toLowerCase();
      assert.ok(!text.includes("holdback"), `${t.slug} uses the Canadian term holdback`);
      assert.ok(t.description.includes("No credit pull"), `${t.slug} description`);
      assert.ok(t.products.length >= 4);
    }
  });

  it("carries the referral code into the apply link", () => {
    assert.equal(withRefParam("https://client.boreal.financial/apply?x=1", "SLF-ab12"), "https://client.boreal.financial/apply?x=1&ref=SLF-ab12");
    assert.equal(withRefParam("https://client.boreal.financial/apply", null), "https://client.boreal.financial/apply");
  });

  it("ships the construction one-pager and guide the emails attach (BF_WEBSITE_CONSTRUCTION_COLLATERAL_v1)", () => {
    const page = readFileSync("client/src/pages/Construction.tsx", "utf8");
    for (const f of ["boreal-construction-financing.pdf", "boreal-contractors-guide-to-financing.pdf"]) {
      assert.ok(page.includes(`/collateral/${f}`), f);
      assert.ok(readFileSync(`client/public/collateral/${f}`).subarray(0, 5).toString() === "%PDF-", f);
    }
  });
});
