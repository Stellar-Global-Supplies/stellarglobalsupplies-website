# Sitewide SEO Backlog — Stellar Global Supplies

Last reviewed: 2026-11-29

This is the persistent sitewide backlog. Do not close items until the code change is merged and the live site is checked. Work on feature branches; never push directly to main. Blog cadence is Monday, Thursday and Saturday; on other days optimize existing pages and technical SEO.

## Search Console baseline

- Property: `sc-domain:stellarglobalsupplies.com`; Web search only. GA4 is not connected; exclude GA4 metrics.
- Latest reliable 7-day window: 2026-11-20 through 2026-11-26. 13 clicks, 372 impressions, 3.49% CTR, average position 7.54.
- Previous 7 days (2026-11-13–2026-11-19): 11 clicks, 283 impressions, 3.89% CTR, average position 7.18. Changes: clicks +18.2%, impressions +31.4%, CTR -0.40 percentage points, average position worsened by 0.36.
- Last 28 available days (2026-10-30–2026-11-26): 32 clicks, 1,085 impressions, 2.95% CTR, average position 7.71. Previous-period comparison is unavailable on the connected plan.
- Query opportunities at 15 impressions and position 4–20: none. The `ms sheets` query has 12 impressions and position 7.42; page opportunities returned 8 pages at the same 15-impression threshold.
- Main sitemap: 43 submitted URLs, zero errors, last downloaded 2026-11-21. Static source and live SEO audit report 47 URLs; exact live XML fetch is still unavailable.
- Search Console's domain property also includes `stellarforge.stellarglobalsupplies.com`, a separate subdomain. Exclude it from the main website reporting where possible.
- Mobile latest 7 days: 2 clicks / 158 impressions (1.27% CTR); desktop: 11 clicks / 214 impressions (5.14% CTR). Review mobile snippet and usability, not just rankings.
- GA4 conversion-quality reporting is unavailable/not connected.

## P0/P1 — Indexing, canonical and rich-result integrity

- [x] PR #21 schema/crawl/internal-link fixes merged; PR #22 backlog update merged. Production was rechecked on 2026-11-28: the non-www homepage, SS Sheets, promotional products and blog index serve the updated title, canonical and structured data. Homepage is indexed and Google crawled it on 2026-11-27.
- [x] **P1 — Product rich-result markup correction:** Product templates now use WebPage/about Thing + BreadcrumbList; homepage/promotional lists use ItemList without Product nodes. Production audits confirm this is live. Google URL Inspection for SS Sheets is stale (last crawl 2026-11-15) and still reports Product snippets/Merchant listings FAIL from the previous markup; request/recheck after Google recrawls.
- [ ] **P1 — Sitemap 404 source cleanup:** stale MS Flats blog URL is removed from the static source; source and live audit now report 47 URLs. Direct fetch of live sitemap XML remains unavailable, so exact live URL-removal verification is still pending.
- [ ] **P1 — Blog discovery/indexing:** `/blog/` is live, indexable, self-canonical, in the 47-URL source sitemap and internally linked; previous URL Inspection reported “URL is unknown to Google.” The new Allen-vs-Hex article is also live/indexable but URL Inspection still reports “unknown to Google.” Request indexing for both manually in Search Console; connected tools cannot submit the requests.
- [ ] **P1 — Host normalization:** 24 sampled www URLs canonicalize to non-www but the www host still responds without a redirect (the repository `public/_redirects` contains no host rule). This also explains the 24 “not in sitemap” audit findings: the sitemap uses non-www canonical URLs. Configure/verify a Cloudflare host redirect to non-www. Blocked here because Cloudflare account/rules access is unavailable; do not edit deployment/workflow settings.
- [ ] **P1 — Sitemap/Search Console consistency:** source and live audit each show 47 URLs, while Search Console lists 43 and last downloaded 2026-11-21. Submit/refresh the sitemap in Search Console manually if necessary, then verify download count and errors after Google fetches it.

## P1 — GSC page opportunities to refresh

Latest reliable 7-day window (2026-11-20–2026-11-26), clicks / impressions / CTR / average position, compared with 2026-11-13–2026-11-19. Use these to prioritize title/snippet, helpful content and internal links; avoid creating duplicate pages.

- [ ] Homepage: 6 / 79 / 7.59% / 5.80; previous 8 / 63 / 12.70% / 6.27. Visibility grew but clicks fell.
- [ ] SS Sheets: 2 / 47 / 4.26% / 8.81; previous 1 / 32 / 3.13% / 7.44. Refresh product-intent snippet and internal context.
- [ ] MS Galvanised Sheets: 0 / 39 / 0% / 4.46; previous 1 / 29 / 3.45% / 3.21. Snippet/CTR opportunity.
- [ ] External Circlip: 1 / 26 / 3.85% / 19.27; previous 0 / 14 / 0% / 12.93. Ranking worsened; prioritize page/content review.
- [ ] MS Sheet: 0 / 25 / 0% / 6.72; previous 0 / 20 / 0% / 9.30. Query `ms sheets` has 12 impressions at position 7.42; metadata refresh is included in today's PR.
- [ ] Allen Bolts: 0 / 21 / 0% / 7.52; previous 0 / 19 / 0% / 8.95. The Allen-vs-Hex guide is live; continue contextual optimization.
- [ ] SS Round Bars: 0 / 16 / 0% / 7.06; previous 0 / 10 / 0% / 5.80.
- [ ] MS Flats: 0 / 15 / 0% / 5.13; previous 0 / 10 / 0% / 10.10. Visibility grew and ranking improved.

## P2 — Crawl, UX, speed and content quality

- [ ] Continue sitewide crawl: 25 of 47 sitemap URLs read in the current audit sample. All 25 sample pages except the Cloudflare email-protection scanner URL returned 200; all sampled images had alt text. The audit reports 70 of 80 internal links checked. Continue across the remaining sitemap URLs, including titles, descriptions, headings, canonicals, sitemap membership and link status.
- [ ] Image dimensions: scanner flagged 24 sampled images for explicit width/height. Shared components use Next Image `fill` in fixed-height/aspect-ratio containers (hero, product cards, blog cards), which reserve layout space. Treat as heuristic/false-positive until CLS data or a layout shift is observed; do not blindly add width/height or break responsive image layouts. Core Web Vitals were not measured.
- [ ] Broken-link scanner's `/cdn-cgi/l/email/protection` 404 is Cloudflare email-obfuscation false positive linked from 3 pages; keep approved email CTA and verify browser behavior. Two real 404 internal product links in older MS Angles and MS Round Pipes posts (`/products/ms-angles`, `/products/ms-round-pipes`) are corrected to canonical catalogue routes in today's feature branch.
- [ ] Verify host-managed robots/crawler rules. Repository `public/robots.txt` is generic Allow; earlier live checks reported host rules blocking some AI crawlers while allowing OAI-SearchBot/PerplexityBot. Cloudflare rules are not accessible here; don't change permissions without authorization.
- [ ] Continue review of older blog posts for accurate catalogue facts, useful internal links, direct trailing-slash URLs and no external citations. Today's branch rewrites six older product blogs (MS Angles, MS Round Pipes, Internal Circlips DIN 472, MS Nylock Nuts, Nordlock Washers and External Circlips DIN 471) to remove unsupported certification, 500+ catalogue, 2-hour quote, pricing/delivery claims and fabricated examples; align specifications to catalogue pages; shorten titles; and replace promotional-products links with the matching canonical product routes. It also shortens SEO titles for Allen-vs-Hex, MS Chequered Plate and Office Supplies posts, which previously triggered title-length heuristics.
- [ ] Recheck navigation and related-product links across the catalogue; the shared product template already renders related-product cards, so avoid duplicating that section.
- [ ] Keep old/duplicate blog drafts closed until rewritten into genuinely distinct buyer-intent topics with complete frontmatter and verified catalogue facts. No duplicate NYLOCK or MS Angles buyer guide.
- [x] Saturday cadence: create product-led buyer guide draft for Allen Bolts vs Hex Bolts using catalogue standards, size ranges, listed grades/materials and finishes. Internal product links only; no external references. Included in the PR/sitemap for preview review.

## P3 — Structured data and AI-search readiness

- [x] Production audits confirm Organization/WebSite schema on homepage and shared site metadata; homepage/promotional products use ItemList, product page uses WebPage/BreadcrumbList, and blog index uses Blog. These types reflect the current production implementation.
- [ ] Continue validating breadcrumbs against canonical same-domain URLs and direct trailing-slash paths as remaining pages are sampled.
- [ ] Visible FAQs remain useful; FAQPage markup is not eligible for the retired Google FAQ rich-result feature. Do not add markup solely to chase a retired result.
- [ ] Add genuine reviews only with permission/evidence; never fabricate ratings.
- [ ] Add original business metrics only after owner supplies verifiable figures.
- [ ] Do not publish pricing/stock/delivery promises or external comparison/citation links. Use quotation CTAs until verified data exists.

## Completed work through PR #21 and #22

- PR #21 sitewide schema/crawl/content fixes and PR #22 backlog status update were merged. PR #22 is closed/merged, not an open PR.
- Production verification (2026-11-28): homepage title `Industrial Steel & Fasteners Supplier in Pune`, 160-character description, canonical, indexability, 916 words and Organization/WebSite/ItemList schema. SS Sheets title/description/canonical, 360 words and WebPage/BreadcrumbList. Promotional products title/description/canonical, 607 words and ItemList. Blog index title/description/canonical, 468 words and Blog schema. All sampled routes 200; no high/medium audit findings on these four pages.
- PR #21 merged on 2026-11-27: Product rich-result schema corrected, promo links added, stale blog URL removed from source, external references removed from MS-vs-SS article, title metadata shortened, unused preconnects removed and unsupported homepage claims replaced.
- Saturday 2026-11-28: Allen Bolts vs Hex Bolts buyer-intent article was merged through PR #23 and is live. Preview and live routes were verified.

## Merge and preview QA

- PR #21 merged by squash; exact merge commit `2fdb5964b33afedc65bdb929ab25b673235acfb2`. Cloudflare Preview for that exact commit, CodeQL and Analyze passed. Production was verified separately on 2026-11-28.
- PR #22 backlog-only update merged on 2026-11-27.
- PR #23 was already merged on 2026-11-28 at 04:30 UTC (merge commit `f1c649b88d994bdfbed04032d9eea2f78a1802a7`). Cloudflare Pages Preview comment confirms successful deployment for exact head SHA `8afd968b50f51c16cab42584b6231bdaad1c3099`; preview article was independently audited (200, expected noindex/canonical-to-production). Production article route was also audited (200, indexable, canonical correct).
- PR #23 check evidence was incomplete: CodeQL dynamic workflow passed; Cloudflare Preview deployment succeeded and was verified; GitHub combined statuses were empty and no other CI/build/lint/test statuses were returned. CodeRabbit posted three minor backlog accuracy comments. PR was already merged before this run, so the merge gate cannot be retroactively asserted as fully satisfied. Corrective documentation is in today's follow-up branch.
- Local build/lint/test remain not run because dependency/network installation is unavailable. No deployment/workflow settings were changed.
- PR #21: https://github.com/Stellar-Global-Supplies/stellarglobalsupplies-website/pull/21
- PR #22: https://github.com/Stellar-Global-Supplies/stellarglobalsupplies-website/pull/22
- PR #23: https://github.com/Stellar-Global-Supplies/stellarglobalsupplies-website/pull/23
- Remaining blockers: Cloudflare host redirect access; manual Search Console blog-index indexing and sitemap refresh; Google recrawl for stale rich-result verdict; exact live sitemap XML fetch; audit beyond the 25-page sample.

## Link, format and deployment policy

- Blogs, reports, PR descriptions and website content use headings, paragraphs and bullets only; no Markdown tables.
- No outbound links in blog/site content, including external citations, sources, further reading or external CTAs.
- Internal Stellar Global Supplies URLs and approved verified email/phone/WhatsApp contact destinations only.
- Commit only on feature branches. PRs should be ready for review when checks are ready.
- Merge only after the exact PR commit's Cloudflare Pages Preview is completed successfully and verified, all required checks pass, conflicts/high-risk issues are clear, link policy is verified, and the previewed SHA matches the PR head. Squash merge when supported. Verify production separately; never claim production is deployed without evidence.

## Daily run — 2026-11-29

- Search Console: exact 7 days (2026-11-20–2026-11-26) 13 clicks / 372 impressions / 3.49% CTR / 7.54 average position, vs 11 / 283 / 3.89% / 7.18. 28 days (2026-10-30–2026-11-26) 32 / 1,085 / 2.95% / 7.71. No query opportunity at the 15-impression threshold; `ms sheets` has 12 impressions at position 7.42.
- Site audit: 25/47 URLs sampled; 24 www canonical mismatches (host redirect blocker), 24 image-dimension heuristics, no missing alt text. Two old-blog internal links to `/products/ms-angles` and `/products/ms-round-pipes` were confirmed 404. Cloudflare email-protection URL is a scanner false positive.
- PR #23: merged and production article verified, but GSC inspection for its URL remains “unknown to Google.” Preview succeeded on exact head SHA and was independently checked. CodeQL passed; other CI statuses were not returned. CodeRabbit found minor backlog accuracy issues, corrected in this run.
- Today's feature batch: improve MS Sheets product metadata against catalogue specs; rewrite six old product blogs (MS Angles, MS Round Pipes, Internal Circlips DIN 472, MS Nylock Nuts, Nordlock Washers and External Circlips DIN 471) to remove unsupported claims and fabricated examples, shorten titles/descriptions, correct product links and repair two confirmed 404s; shorten SEO titles for Allen-vs-Hex, MS Chequered Plate and Office Supplies; update the backlog with fresh GSC/audit evidence.
- Current blockers: Cloudflare host redirect, manual Search Console sitemap/indexing actions, stale Google schema verdict, live sitemap XML fetch, and full crawl beyond the 25-page sample.
