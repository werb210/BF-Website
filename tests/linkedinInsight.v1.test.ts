// BF_WEBSITE_LINKEDIN_INSIGHT_v1 - the Insight Tag loads only after Accept, from the partner ID the server gives.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const consent = readFileSync("client/src/analytics/consent.ts", "utf8");
const loader = readFileSync("client/src/analytics/linkedinInsight.ts", "utf8");
const swa = readFileSync("client/public/staticwebapp.config.json", "utf8");

test("loads only after the visitor accepts cookies", () => {
  const grant = consent.slice(consent.indexOf("export function grantAnalyticsConsent"));
  assert.match(grant.slice(0, 300), /loadLinkedInInsight\(\)/);
});

test("asks the server for the partner ID and loads LinkedIn's script", () => {
  assert.match(loader, /\/linkedin-ads\/insight-tag/);
  assert.match(loader, /snap\.licdn\.com\/li\.lms-analytics\/insight\.min\.js/);
});

test("the security policy lets LinkedIn's tag run", () => {
  assert.match(swa, /script-src[^;]*https:\/\/snap\.licdn\.com/);
  assert.match(swa, /img-src[^;]*https:\/\/px\.ads\.linkedin\.com/);
});
