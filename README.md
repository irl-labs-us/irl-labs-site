# IRL Labs studio

Static Astro and Tailwind website for https://irllabs.studio. The browser uses native dialogs and a small TypeScript form controller. React is unnecessary. The Cloudflare Worker in worker/ is an independent npm project. GitHub Actions publishes only dist/ to [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/). Root wrangler.jsonc has no script, serves the apex only, preserves directory URLs and returns the nearest 404.html for unknown paths. The contact Worker uses worker/wrangler.jsonc and its own release workflow. See [launch gates](LAUNCH_CHECKLIST.md).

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
npm run validate:assets
node tests/artifact.mjs
npm run preview:assets
# In another terminal
npx lighthouse http://127.0.0.1:4381/ --chrome-flags="--headless" --only-categories=performance,accessibility,best-practices,seo
```

Root wrangler.jsonc runs npm run build before Wrangler reads dist/, even when Cloudflare skips its dashboard build command. The site validation command exercises this hook in a Wrangler dry run. The preview runs locally on port 4381. Stop it before npm test, which starts its own local Wrangler instance. Worker build runs Wrangler dry-run with an example inbox. Worker tests mock Siteverify and email. Playwright builds with an invalid endpoint, intercepts Turnstile and requests, runs axe and saves screenshots to reports/. Rebuild after tests to replace the test output. CI builds again before upload. Never publish a test directory. Set RELEASE=1 for release validation alongside both public variables. An unconfigured release must fail.

## Editing

Edit the studio introduction, founder story, method, services, products and links in `src/content.ts`. The two-sentence introduction also supplies the page description. The `featured` projects alternate in colored bands. The opening shows a close-up of the dark Site Selector map in `src/components/SiteSelectorMap.astro`. The lab shows the wider prototype with its preference controls. Both views use [NYC Department of City Planning census blocks](https://data.cityofnewyork.us/d/wmsu-5muw) and US Census data. The streets are real. The colored contours are decorative shapes drawn independently of the Site Selector model. Use only illustrative areas in both views and their full-size images. Keep map credits visible and omit names, rankings, scored streets and the legend.

To add a project, update `featured`, the band colors in `src/pages/index.astro` and the screenshot and alt text in `src/components/AppSnapshot.astro`. Preserve anchor IDs and review the consulting links. Add new static pages to `public/sitemap.xml`.

Replace approved originals in `src/assets`. Keep aspect ratios, check full-size images in `src/components/Viewer.astro` and inspect new preview widths. Archivo and Newsreader are served locally with their licenses. Shared theme tokens live in `src/style.css` and homepage styles live in `src/journal.css`. When headlines or branding change, update scripts/social.mjs and run `node scripts/social.mjs` with Playwright Chromium installed. Check the four cards, update the image version and alt text in Layout.astro, and keep social.png as a copy of the studio card for older links. Shared inquiry categories and limits live in worker/src/schema.ts. Keep the public email in content, privacy page, tests and Worker sender consistent.

## Framework resources

The Method section links to `/framework/`. Edit the guide in `src/pages/framework.astro` and the copy control in `src/components/CopyBlock.astro`. The downloadable overview and white paper live in `public/downloads/`. Their editable sources are in `docs/framework/`. When changing either text, regenerate the corresponding PDF, verify pagination and links, and update the displayed page count. Only the PDFs are served.

The guide uses a local marketplace from the cloned IRL Labs repository. Commands were checked with the framework at revision `699cbde`, plugin 0.3.0, Codex CLI 0.179.0 and Claude Code 2.1.356. Before publishing an update, verify both installation paths in disposable profiles. Keep the 11 skills distinct from project setup. No assessment submission service is connected to the guide.

## Human-reviewed repository assessments

The [pilot runbook](docs/assessment-pilot.md) covers scope, reviewer preparation, handling requests, sample replies, deletion and the decision after ten reviews. The static pages are `/assessment/` and `/assessment/sample/`. The public sample and Markdown download come from `src/data/shortlist-review.ts`. Keep the S1 evidence and F1 decision consistent with `examples/assessments/expected/gap.md` in the framework. Review changes before copying, never load remote Markdown at build time.

Set `ASSESSMENT_PILOT` in the build process environment. The approved pilot opens by default with the production contact endpoint and valid public widget key. Unconfigured builds default to closed. Set `closed` explicitly and rebuild to pause intake. For a local walkthrough, run `ASSESSMENT_PILOT=preview npm run preview:assets`. This enables editing and copying only. Release builds reject preview. The first step stays local. The second uses the existing contact Worker and category, with a reviewed plain-text message. The Worker has no new fields, credentials, or routes.

Stop local previews before testing. `npm test` runs the open flow with a dummy endpoint and mocked delivery. Run `ASSESSMENT_PILOT=preview npm test -- tests/assessment.spec.ts` and `ASSESSMENT_PILOT=closed npm test -- tests/assessment.spec.ts` for the other modes. Run `npm run build` and `node tests/artifact.mjs` afterwards to restore clean assets. Do not publish test assets.

## Contact delivery

On form focus, the controller loads Turnstile. POST JSON to https://api.irllabs.studio/contact. The Worker permits the exact configured origin, limits each connecting IP to five attempts per minute per Cloudflare location, caps the streamed body at 24 KiB and checks schema and trap. Siteverify must return success, matching hostname and action contact. Only the approved category enters the subject. Content stays plain text. The native send_email binding restricts both sender and verified destination. Only a returned message ID results in HTTP 202. This confirms acceptance, not inbox placement. No visitor auto-reply or database.

## Founder-approved setup only

**Release is off by default.** Both production workflows can provision DNS and certificates. Leave SITE_DEPLOY_ENABLED unset, do not dispatch the contact workflow and never run a live Wrangler deployment until approved. Cloudflare Workers Builds is connected to GitHub. Keep the production branch on main with the version upload command until launch. Feature branches use npx wrangler preview. Leave GitHub Actions publishing disabled to avoid a second deployment path.

1. Export the Cloudflare zone and check that irllabs.studio is active in the same account as Workers. Review existing A, AAAA, CNAME, routes, redirects and certificates for the apex, www and api. Stop on conflicts. Keep all existing email and verification records. Leave irlwithfriends.com untouched.
2. Under GitHub Settings → Environments create contact-production. Restrict it to main and configure required founder review. Give this environment its own CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN secrets. Use a token scoped to the account and irllabs.studio zone with Workers Scripts Edit, Workers Routes Edit and Zone Read. Confirm custom domain permissions before launch. Never use a global key. Only contact-production needs TURNSTILE_SECRET_KEY and CONTACT_RECIPIENT, the verified private mailbox.
3. Review the two [custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/). The site release binds irl-labs-site to irllabs.studio and the API release binds irl-labs-contact to api.irllabs.studio. Cloudflare creates DNS records and certificates during deployment. Do not manually add apex or API address records or wildcard routes.
4. Plan a [Single Redirect](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/) under Cloudflare Rules → Redirect Rules. After DNS approval, use the custom filter `(http.host eq "www.irllabs.studio") or (http.host eq "irllabs.studio" and not ssl)`, Dynamic target `concat("https://irllabs.studio", http.request.uri.path)`, status 301 and Preserve query string enabled. This covers HTTP and www without affecting api. Activate once the apex works, then add a proxied CNAME www → irllabs.studio if www is unused. Confirm edge certificate coverage for www.
5. In Cloudflare Email Service verify the existing private destination is verified in the same account. Confirm both inbound routes still work. In Email Sending → Onboard Domain select irllabs.studio if needed. Review proposed sender authentication and bounce records before confirming. Preserve existing MX, SPF, DKIM, TXT, DMARC and routes. Stop for review on any conflict or charge. Wait for active sending status authorizing hello@irllabs.studio. [Onboarding](https://developers.cloudflare.com/email-service/get-started/send-emails/) and [binding API](https://developers.cloudflare.com/email-service/api/send-emails/workers-api/).
6. Verify the existing Managed Turnstile widget allows irllabs.studio. Before building the launch version, set RELEASE=1, PUBLIC_TURNSTILE_SITE_KEY and PUBLIC_CONTACT_ENDPOINT=https://api.irllabs.studio/contact in the Cloudflare production build variables. Leave secrets out of the static build. Use `npx wrangler versions upload --config wrangler.jsonc` for production version uploads. Previews Base uses `npx wrangler preview`. Both use the repository root. The Wrangler hook builds Astro, so separate dashboard build commands are redundant.
7. Check GitHub Actions → Studio on a pull request. It runs clean installs, checks, Playwright, build output inspection and both Wrangler dry runs. Production credentials are scoped to deployment steps. The site release builds fresh with RELEASE=1 and the public site key. Missing or placeholder configuration blocks publication.
8. Confirm api.irllabs.studio has no existing service or conflicting DNS. Review worker/wrangler.jsonc for CONTACT_FROM, ALLOWED_ORIGINS and the api-only [custom domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/). Reserve rate-limit namespace 17021 for this Worker. The workflow generates private configuration on the runner, supplies secrets with the deployment, suppresses binding output and removes generated files. Never upload these files. Do not deploy the contact configuration directly.
9. After code review and explicit approval to merge, run Actions → Release contact Worker from main. Cloudflare provisions the api hostname and certificate. Verify the API responds to OPTIONS /contact with origin https://irllabs.studio and requested method POST with HTTP 204 and matching Access-Control-Allow-Origin. Review and promote the approved main version in Cloudflare only after launch approval. Verify the apex custom domain and HTTPS before activating step 4. Check the launch checklist before allowing a real test.

## Troubleshooting and rollback

- Missing form or blank challenge — check public build variables, widget hostname, script blocking and connection. Use email if blocked. HTTP 400/413 means input or size. For 403 check origin, action, hostname or expired token. For 429 wait a minute. For 502/503 verify binding, verified destination, sender and key. Inspect status codes only. Never log payloads. Check the inbox before retrying ambiguous delivery.
- DNS or TLS — check Workers & Pages → irl-labs-site → Settings → Domains & Routes, edge certificate status and proxied www record. Verify with `curl -I 'https://www.irllabs.studio/privacy/?check=1'` and expect 301 to the same path and query on the HTTPS apex. Verify HTTP apex redirects, HTTPS apex returns 200 and an unknown path returns 404.
- Freeze releases by pausing Cloudflare builds, keeping SITE_DEPLOY_ENABLED unset and cancelling pending deployments. In Cloudflare Workers & Pages select the affected service (irl-labs-site or irl-labs-contact) → Deployments → last known good version → Roll back. Verify assets, routes and bindings separately. Rollback does not undo DNS or redirect changes. Restore those only from the approved zone snapshot with separate permission. Revert the faulty commit through review before re-enabling releases. If there is no previous version, keep releases paused and prepare a reviewed fix.
- Expected incremental cost is $0 at low volume under eligible free tiers. Domain renewal and any existing mailbox costs are separate. [Cloudflare verified recipient policy](https://developers.cloudflare.com/email-service/platform/changelog/) and [Worker limits](https://developers.cloudflare.com/workers/platform/pricing/). No upgrades authorized.
