// BF_WEBSITE_LENDER_CRITERIA_v1 - a lender's own link loads its criteria and sends corrections for review.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCriteria, sendCriteria, toList, toNum } from "../client/src/lib/lenderCriteria";

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

describe("lender criteria link", () => {
  it("loads the lender's criteria from BF-Server by token", async () => {
    const calls: string[] = [];
    const d = await loadCriteria<{ lender: { company: string } }>("tok 1", async (u) => { calls.push(u); return json({ lender: { company: "Big Sky Bank" }, products: [] }); });
    assert.equal(d?.lender.company, "Big Sky Bank");
    assert.equal(calls[0], "https://server.boreal.financial/api/lender-directory/public/tok%201");
  });

  it("an expired or wrong link, or no link, gives nothing", async () => {
    assert.equal(await loadCriteria("bad", async () => json({ error: "link_not_valid" }, 404)), null);
    assert.equal(await loadCriteria("x", async () => { throw new Error("offline"); }), null);
    let called = false;
    assert.equal(await loadCriteria("", async () => { called = true; return json({}); }), null);
    assert.equal(called, false);
  });

  it("posts the update and reports the result", async () => {
    let sent: { url: string; init?: RequestInit } | null = null;
    const payload = { name: "Pat", email: "pat@bigsky.test", lender: { accepts_broker_deals: "yes" }, products: [{ product: "SBA_7A", min_credit_score: 650 }] };
    assert.equal(await sendCriteria("tok", payload, async (url, init) => { sent = { url, init }; return json({ ok: true }); }), "sent");
    assert.equal(sent!.init?.method, "POST");
    assert.deepEqual(JSON.parse(String(sent!.init?.body)), payload);
    assert.equal(await sendCriteria("tok", payload, async () => json({ error: "name_and_email_required" }, 400)), "missing_name_or_email");
    assert.equal(await sendCriteria("tok", payload, async () => json({}, 500)), "failed");
  });

  it("reads typed amounts and regions", () => {
    assert.equal(toNum("$250,000"), 250000);
    assert.equal(toNum(""), null);
    assert.equal(toNum("lots"), null);
    assert.deepEqual(toList("mt, id  wa"), ["MT", "ID", "WA"]);
  });
});
