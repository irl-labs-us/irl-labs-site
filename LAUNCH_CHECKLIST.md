# Launch checklist · 23 December 2026

**The founder approved publication of the assessment pilot on 23 December 2026.** The studio homepage and shared contact form are live. Apply the [setup runbook](README.md) to any approved infrastructure changes.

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
- [x] Founder approved a 30-day maximum from the last exchange for pilot messages, notes and reports in the working mailbox and files. Earlier removal is available on request.
- [x] Two independent AI reviewers agreed on the decision and action for each of the four fictional practice cases. Both repeated the changed case with the same result.
- [x] Angela Orthmeyer owns reviews and removal requests. Private response and early deletion were rehearsed offline using the [reviewer runbook](docs/assessment-pilot.md).
- [ ] P0 Review privacy and actual mailbox handling, and approve public release of the source and screenshots. Review product statuses, public staging link and reply commitment.
- [ ] P0 Review npm audit before release. Four moderate findings remain in Astro, css-select, css-what and svgo after compatible fixes. No high or critical findings. The build uses trusted static markup and assets, no Node server adapter or user-generated templates. Recheck patched versions and rerun validation. Worker install reported zero advisories.
- [ ] P1 Check real iOS and Android scrolling, zoom, VoiceOver and keyboard navigation. Approve any DNS, sender, merge and deployment changes separately.

## 5. Production deployment
- [ ] Push feature/studio-site after source publication approval, open a PR against main, require green CI, review and merge only when authorized.
- [ ] Run the Worker workflow on main. Confirm API certificate and preflight. Keep GitHub publishing disabled. Review the main version in Cloudflare before approved promotion. Verify apex HTTPS before activating the www redirect and proxied record. Confirm all three hostnames. Preserve all mail settings.

## 6. Post-launch verification
- [ ] Confirm HTTPS, www redirect, canonical URL, privacy, 404, sitemap, social preview, screenshots and external links. Rerun axe and Lighthouse with live infrastructure.
- [x] On 23 December 2026 the live contact endpoint returned 204 for the studio origin preflight. One authorized synthetic “A project” submission showed the website’s success state and reached the inbox. Subject, multiline content, From and Reply-To matched. SPF, DKIM and DMARC passed.
- [ ] After an approved pilot release, check the deployed assessment page and form configuration. The live delivery check covered the shared homepage route. Check fallback aliases or send another real test only with approval. Confirm no content in logs. Follow README rollback steps for failures.
