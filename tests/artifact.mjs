import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
for (const file of readdirSync("dist", { recursive: true })) {
  if (!/\.(html|css|js|xml|json|txt|svg)$/.test(file)) continue;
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
console.log("Static output checked");
