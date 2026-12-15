# IRL Labs studio

Static Astro and Tailwind website for https://irllabs.studio. The browser uses native dialogs and a small TypeScript form controller. React is unnecessary. The Cloudflare Worker in worker/ is an independent npm project. Only dist/ goes to Pages. See [launch gates](LAUNCH_CHECKLIST.md).

## Local development

Use Node 24 or Node 22.22+ and npm. Run from the repository root.

```sh
npm ci
npm ci --prefix worker
npx playwright install chromium
npm run dev
```

No credentials are needed. Without public configuration the contact section offers email and disables sending. Never put a private address or secret in the site environment. The root .env.example lists public values only.

```sh
npm run check
npm run lint
npm run check --prefix worker
npm test --prefix worker
npm run build --prefix worker
npm test
npm run build
node tests/artifact.mjs
npm run preview
npx lighthouse http://127.0.0.1:4321/ --chrome-flags="--headless" --only-categories=performance,accessibility,best-practices,seo
```

Worker build runs Wrangler dry-run with an example inbox. Worker tests mock Siteverify and email. Playwright builds with an invalid endpoint, intercepts Turnstile and requests, runs axe and saves screenshots to reports/. Rebuild after tests to replace the test output. CI builds again before upload. Never publish a test directory. Set RELEASE=1 for release validation alongside both public variables. An unconfigured release must fail.

## Editing

Edit company, founder paragraphs, audiences, method, services, products and destination links in src/content.ts. Section markup and remaining labels live in src/pages/index.astro. The first two portfolio entries are alternating bands and the third is the smaller prototype. To add a band, extend ProjectId, add an entry before the prototype, extend bands, update the featured slice, prototype index and number, then add an explicit image and alt branch in AppSnapshot.astro. Preserve anchor IDs and update service evidence. Add new static pages to public/sitemap.xml.

Replace approved originals in src/assets and update src/components/AppSnapshot.astro. Keep aspect ratios, check full-size dialogs and inspect new preview widths. Archivo is bundled locally with its license. Theme tokens live in src/style.css. Review public/social.png when the headline changes. Shared inquiry categories and limits live in worker/src/schema.ts. Keep the public email in content, privacy page, tests and Worker sender consistent.

## Contact delivery

On form focus, the controller loads Turnstile. POST JSON to https://api.irllabs.studio/contact. The Worker permits the exact configured origin, limits each connecting IP to five attempts per minute per Cloudflare location, caps the streamed body at 24 KiB and checks schema and trap. Siteverify must return success, matching hostname and action contact. Only the approved category enters the subject. Content stays plain text. The native send_email binding restricts both sender and verified destination. Only a returned message ID results in HTTP 202. This confirms acceptance, not inbox placement. No visitor auto-reply or database.

## Founder-approved setup only

1. Confirm eligibility under [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). This is a public informational site with consulting inquiries. GitHub restricts business hosting and transaction-focused use. Resolve any uncertainty with GitHub before launch. Do not switch hosts without approval.
2. In organization Settings → Pages → Add a domain, enter irllabs.studio. Add the exact GitHub challenge TXT in Cloudflare DNS (normally _github-pages-challenge-irl-labs-us at the apex zone), verify in GitHub and retain it. [Verification guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).
3. In irl-labs-us/irl-labs-site → Settings → Pages choose GitHub Actions and set Custom domain to irllabs.studio. This project uses a root base and an explicit project domain. No CNAME file is used for Actions. Leave the organization site and irlwithfriends.com untouched.
4. Export DNS first. In Cloudflare → DNS → Records add four DNS-only A records for @ pointing separately to 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153. Add DNS-only CNAME www → irl-labs-us.github.io without a path. Use Auto TTL. Check conflicts first, including stale AAAA. Stop on conflicts. Never replace email or verification records. Avoid wildcard records. GitHub redirects www to the configured apex after both resolve. Wait for certificate issuance then enable Enforce HTTPS. [GitHub instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) and [Cloudflare records](https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/).
5. In Cloudflare Email Service verify the existing private destination is verified in the same account. Confirm both inbound routes still work. In Email Sending → Onboard Domain select irllabs.studio if needed. Review proposed sender authentication and bounce records before confirming. Preserve existing MX, SPF, DKIM, TXT, DMARC and routes. Stop for review on any conflict or charge. Wait for active sending status authorizing hello@irllabs.studio. [Onboarding](https://developers.cloudflare.com/email-service/get-started/send-emails/) and [binding API](https://developers.cloudflare.com/email-service/api/send-emails/workers-api/).
6. Cloudflare Turnstile → Add widget → Managed → hostname irllabs.studio. No pre-clearance needed. Copy site key to GitHub Settings → Secrets and variables → Actions → Variables as PUBLIC_TURNSTILE_SITE_KEY. The release workflow sets PUBLIC_CONTACT_ENDPOINT. Keep PAGES_ENABLED unset until launch. The canonical site is in astro.config.mjs.
7. Create protected GitHub environments github-pages and contact-production, main only, with founder review. In contact-production store CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN, TURNSTILE_SECRET_KEY and CONTACT_RECIPIENT as secrets. Use the verified final mailbox, never a forwarding alias. Scope the Cloudflare token to the account and zone for Workers Scripts Edit, Workers Routes Edit and Zone Read. Confirm custom domain permissions with the account administrator. Do not use a global key.
8. Confirm api.irllabs.studio has no existing service or conflicting DNS. Review worker/wrangler.jsonc for CONTACT_FROM, ALLOWED_ORIGINS and the api-only [custom domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/). Reserve rate-limit namespace 17021 for this Worker. The workflow generates private configuration on the runner, supplies secrets with the deployment, suppresses binding output and removes generated files. Never upload these files. Do not deploy bare wrangler.jsonc.
9. After code review and explicit approval to merge, run Actions → Release contact Worker from main. Cloudflare provisions the api hostname and certificate. Verify OPTIONS before enabling Pages. Then set repository variable PAGES_ENABLED=true and dispatch Studio on main. Subsequent main pushes publish after CI and environment review. Pull requests have no release secrets or publish access. Check the launch checklist before allowing a real test.

## Troubleshooting and rollback

- Missing form or blank challenge — check public build variables, widget hostname, script blocking and connection. Use email if blocked. HTTP 400/413 means input or size. For 403 check origin, action, hostname or expired token. For 429 wait a minute. For 502/503 verify binding, verified destination, sender and key. Inspect status codes only. Never log payloads. Check the inbox before retrying ambiguous delivery.
- DNS or TLS — compare dig results for apex and www with the records above. Check certificate status, CAA and DNS-only mode. Leave email records alone.
- Freeze Pages by unsetting PAGES_ENABLED and cancel pending deployments. Revert the offending commit via reviewed PR, restore the flag and rerun Studio from main. For Worker failures use Cloudflare Workers → irl-labs-contact → Deployments → last known good version → Roll back. Revalidate bindings and secrets. For a first launch with no known good version, disable submissions and retain the email fallback through a reviewed build. Do not remove a custom domain while DNS still points to Pages.
- Expected incremental cost is $0 at low volume under eligible free tiers. Domain renewal and any existing mailbox costs are separate. [Cloudflare verified recipient policy](https://developers.cloudflare.com/email-service/platform/changelog/) and [Worker limits](https://developers.cloudflare.com/workers/platform/pricing/). No upgrades authorized.
