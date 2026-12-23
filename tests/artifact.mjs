import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
for (const file of readdirSync("dist", { recursive: true })) {
  if (!/\.(html|css|js|xml|json|txt|svg|md)$/.test(file)) continue;
  const source = readFileSync(`dist/${file}`, "utf8");
  assert(
    !/TURNSTILE_SECRET_KEY|CONTACT_RECIPIENT|CLOUDFLARE_API_TOKEN|api\.invalid|local-placeholder|sink@example|data:image\/.+;base64,.{2000}/.test(
      source,
    ),
    file,
  );
  if (file.endsWith("html")) {
    for (const [, email] of source.matchAll(/([\w.+-]+@[\w.-]+\.[a-z]+)/gi))
      assert(email === "hello@irllabs.studio", "Unexpected address");
  }
}
const assessment = readFileSync("dist/assessment/index.html", "utf8");
const productionContact =
  process.env.PUBLIC_CONTACT_ENDPOINT ===
    "https://api.irllabs.studio/contact" &&
  /^0x[\w-]{15,}$/.test(process.env.PUBLIC_TURNSTILE_SITE_KEY ?? "");
const pilot =
  process.env.ASSESSMENT_PILOT ?? (productionContact ? "open" : "closed");
const retention = /within 30 days of the last exchange/;
const privacy = readFileSync("dist/privacy/index.html", "utf8").replace(
  /\s+/g,
  " ",
);
assert.match(privacy, retention);
assert.match(privacy, /request earlier removal by email/);
if (pilot === "open") assert.match(assessment.replace(/\s+/g, " "), retention);
assert.equal(assessment.includes('id="scope"'), pilot !== "closed");
assert.equal(assessment.includes('id="inquiry"'), pilot !== "closed");
assert.equal(assessment.includes("Send review request"), pilot === "open");
const sample = readFileSync("dist/downloads/shortlist-review.md", "utf8");
assert.match(sample, /^# Can I trust Shortlist/);
assert.match(sample, /Fictional sample/);
assert.match(sample, /^> Check finding F1/m);
console.log("Static output checked");

for (const [route, card] of Object.entries({
  "": "studio",
  "assessment/": "assessment",
  "assessment/sample/": "sample",
  "framework/": "framework",
})) {
  const html = readFileSync(`dist/${route}index.html`, "utf8");
  const file = `social-${card}-v1.png`;
  for (const tag of ["og:image", "twitter:image"]) {
    assert(
      html.includes(`"${tag}" content="https://irllabs.studio/${file}"`),
      route,
    );
  }
  const bytes = readFileSync(`dist/${file}`);
  assert.equal(bytes.readUInt32BE(16), 1200);
  assert.equal(bytes.readUInt32BE(20), 630);
}
