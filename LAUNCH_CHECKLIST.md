# Launch checklist · 15 December 2026

**Hold public release.** Local checks passed. Follow the [setup runbook](README.md) in order after approval.

## 1. Completed implementation
- [x] Astro static site, licensed local Archivo, original assets, responsive images, accessible screenshot dialogs, privacy and error pages, search metadata and social image.
- [x] Independent Worker, restricted native sending, server-side Turnstile, shared validation, throttling, CI and separate release workflows.
- [x] Preserved light Bold Blocks hierarchy and copy. Compared Magic Patterns desktop and mobile renders with local captures. Changes include responsive type fitting and wrapping, stronger form outlines, native controls, skip link, email fallback and privacy link. Screenshots retain original compositions. The framework excerpt remains selectable text.

## 2. Verified locally
- [x] Clean npm ci in both projects, strict checks, Biome lint, static build and preview, Wrangler dry run, YAML parsing. Missing release variables blocked the build. Static output scan passed.
- [x] 4 Worker tests including schema, preflight, wrong origin, oversized input, rate limit, invalid and expired challenge, wrong action and host, unavailable configuration, failed and successful mocked delivery and Reply-To.
- [x] 12 Playwright tests on local Wrangler including 375, 390, 768, 1024, 1280 and 1440 px, reduced motion, anchors, keyboard dialogs, custom 404, privacy redirect, private file exclusions, image dimensions, no page overflow, validation, pending, retry and success. Axe reported zero violations on all three pages and the first open dialog. This does not certify WCAG compliance.
- [x] Local Lighthouse mobile homepage scored 100 performance, 100 accessibility, 100 best practices and 100 SEO without active Turnstile. Reports and captures are local under reports/. All five approved product/framework URLs and Cloudflare privacy returned HTTP 200. Recheck destination content before release.

## 3. Required manual configuration
- [ ] P0 Check Cloudflare Workers access and apex, www and api availability. No private Cloudflare session was available. Public MX records pointed to Cloudflare. Verify the zone, destination, both forwarding aliases and sending-domain status in the dashboard.
- [ ] P0 Configure protected environments, account-scoped credentials, verified destination, Turnstile keys, Cloudflare custom domains and redirect rules per README. Keep the publication flag off until authorized.

## 4. Founder decisions
- [ ] P0 Review privacy and actual mailbox handling, and approve public release of the source and screenshots. Review product statuses, public staging link and reply commitment.
- [ ] P0 Review npm audit before release. Four moderate findings remain in Astro, css-select, css-what and svgo after compatible fixes. No high or critical findings. The build uses trusted static markup and assets, no Node server adapter or user-generated templates. Recheck patched versions and rerun validation. Worker install reported zero advisories.
- [ ] P1 Check real iOS and Android scrolling, zoom, VoiceOver and keyboard navigation. Approve DNS, sender onboarding, merge, both deployments and a single real delivery test separately.

## 5. Production deployment
- [ ] Push feature/studio-site after source publication approval, open a PR against main, require green CI, review and merge only when authorized.
- [ ] Run the Worker workflow on main. Confirm API certificate and preflight. Keep GitHub publishing disabled. Review the main version in Cloudflare before approved promotion. Verify apex HTTPS before activating the www redirect and proxied record. Confirm all three hostnames. Preserve all mail settings.

## 6. Post-launch verification
- [ ] Confirm HTTPS, www redirect, canonical URL, privacy, 404, sitemap, social preview, screenshots and external links. Rerun axe and Lighthouse with live infrastructure.
- [ ] With separate permission, submit once. Verify the Turnstile check, HTTP 202, actual inbox delivery, authenticated From and visitor Reply-To. Check both existing aliases with approval. Confirm no content in logs. Follow README rollback steps for failures.
