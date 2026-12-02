# Sitewide SEO Backlog — Stellar Global Supplies

Last reviewed: 2026-12-02

## Run log — 2026-12-02

### Search Console (Web, domain property; GA4 excluded)
- Latest reliable 7-day comparison: 2026-11-22–2026-11-28 — 11 clicks, 408 impressions, 2.70% CTR, average position 9.06. Previous 2026-11-15–2026-11-21 — 10 clicks, 289 impressions, 3.46% CTR, position 7.15. Clicks +10.0%, impressions +41.2%, CTR −0.76 percentage points; average position worsened by 1.91.
- Latest 28-day plan window (2026-11-02–2026-11-28): 30 clicks, 1,111 impressions, 2.70% CTR, average position 8.17. No previous-period comparison is available on the connected plan.
- Page opportunities (clicks/impressions/CTR/position): homepage 16/221/7.24%/7.29; SS Sheets 3/121/2.48%/8.36; MS Galvanised Sheets 1/103/0.97%/4.46; Allen Bolts 1/83/1.20%/7.93; MS Nylock Nut (www URL) 2/64/3.12%/7.22; External Circlip 1/55/1.82%/13.98; MS Sheet 0/53/0%/9.30; MS Flats 0/52/0%/7.38; Internal Circlips DIN 472 0/50/0%/12.06; External Circlip DIN 471 0/42/0%/4.43; SS Round Bars 0/39/0%/8.92; Nordlock Washers 2/36/5.56%/7.86.
- Query opportunities: “ms sheets” 19 impressions at position 8.58; “galvanised sheet” 15 at position 9.53; “ms sheet” 8 at 6.88; “nylock nut” 7 at 6.71; “galvanised sheets” 6 at 4.67.
- Latest 7-day device split: mobile 2/184 (1.09% CTR, position 11.08); desktop 9/224 (4.02%, position 7.41). 28-day: mobile 9/503 (1.79%); desktop 21/603 (3.48%).
- The domain property also returns separate StellarForge and apps subdomain pages. Exclude those from the main website's organic performance totals and page priorities.

### Site audit, sitemap and indexing
- Whole-site audit sampled 25 of 48 URLs (incomplete); 24 actual website pages returned HTTP 200. The Cloudflare email-obfuscation endpoint `/cdn-cgi/l/email/protection` returned 404 from the scanner and is a false positive linked on 3 pages.
- Audit: 24 canonical-elsewhere findings (www requests point to non-www canonical), 24 image-dimension heuristic findings, no missing image alt text; 70 of 81 internal links checked. Robots.txt found; sitemap found with 48 URLs.
- **Resolved P1 — main sitemap count:** Search Console now reports 48 submitted URLs, zero errors, last downloaded 2026-12-02 00:20 UTC. The repository sitemap and live audit also report 48 URLs. The earlier 43-vs-48 discrepancy is resolved.
- Separate StellarForge subdomain sitemap: 7 URLs submitted, pending, 1 error. This is not the main Stellar Global Supplies website sitemap and is excluded from this backlog's main-site count.
- Host normalization remains unresolved: www requests still serve a page rather than redirecting to non-www; Google sees the www homepage as an alternate with the correct non-www canonical. Cloudflare redirect/rules access is unavailable here.
- URL Inspection: /blog/ is “Discovered — currently not indexed”; GI Sheets article is “URL is unknown to Google”; /ms-nylock-nut/ is “URL is unknown to Google”. SS Sheets is indexed (mobile crawl 2026-12-01) with Breadcrumbs rich result PASS. MS Galvanised Sheets is indexed (crawl 2026-11-26), but Product snippets/Merchant listings/Breadcrumbs verdict is from an older crawl and still FAIL. External Circlip is indexed (last crawl 2026-11-21) with the old rich-result FAIL still shown; the updated page is live and needs recrawl.

### PR #26 production verification
- PR #26 merged 2026-12-01 at merge commit `d9a524514b090e08fa6a30eda0c173476aa51a61`. Production audit for /external-circlip/ returns HTTP 200, indexable, self-canonical, title 59 characters, description 138 characters, 489 words, Organization/WebSite/WebPage/BreadcrumbList markup, no high/medium audit findings, and 5 images with alt text.
- GitHub combined statuses and workflow runs for the merge commit returned empty. The previously reported successful Preview was for an earlier commit, not the final PR head; exact-head Preview/check evidence is therefore not verified. Do not treat this merge as satisfying the current automatic-merge gate.

### 2026-12-02 content and technical batch
- Branch: `seo/ss-sheets-gi-snippet-20261202` (no direct main commits).
- P2 — SS Sheets: refreshed description with catalogue-listed grades, thickness, sheet sizes and finishes; removed the unsupported “Pan-India from Pune” delivery row and “we stock/cut-to-size from our Pune warehouse” claims; expanded FAQs for grade, dimensions, finish and quotation inputs. Retained listed ASTM A240/JIS G4304 references without adding certification claims.
- P2 — MS Galvanised Sheets: changed the SEO title to “Galvanised Sheet Supplier in Pune | Stellar Global Supplies” (59 characters); rewrote the snippet around MS/GI, 0.25–3.2 mm, Z120/Z180/Z275, hot-dip/electro-galvanised types and listed sheet sizes; added coating-designation and RFQ FAQs. Existing catalogue facts retained.
- Added optional page-specific `seoTitle` support to the shared product metadata helper; default title generation is unchanged for other product pages.
- No new blog today (Wednesday is outside the Monday/Thursday/Saturday content cadence). No external reference links or outbound website content links added.

### Next priorities
- P1 — www-to-non-www redirect remains blocked pending Cloudflare access; do not change deployment/workflow settings.
- P1 — Manually request indexing for /blog/, the GI Sheets article and /ms-nylock-nut/ in Search Console; connected tools provide URL Inspection but not the Request Indexing action.
- P1 — Reinspect Product snippets/Merchant listings/Breadcrumbs after Google recrawls MS Galvanised Sheets and External Circlip; current verdicts are stale.
- P2 — Continue optimization of Allen Bolts, MS Sheet, MS Flats, Internal Circlips, External Circlip DIN 471 and SS Round Bars based on the current 28-day opportunity list.
- P2 — Continue auditing the 23 sitemap URLs not covered by today's 25-page sample; inspect old blogs, internal links, metadata, routes, headings and structured data.
- P2 — Image-dimension findings remain heuristic until CLS/layout-shift evidence is available; do not blindly alter Next Image fill/container layouts.
- P3 — Core Web Vitals, GA4 conversion quality and Cloudflare-managed crawler rules remain unavailable through current connected tools.


## Run log — 2026-12-01

### Search Console (Web, domain property; GA4 excluded)
- Latest comparison: 2026-11-22–2026-11-28 — 11 clicks, 408 impressions, 2.70% CTR, average position 9.06.
- Previous: 2026-11-15–2026-11-21 — 10 clicks, 289 impressions, 3.46% CTR, average position 7.15. Clicks +10.0%, impressions +41.2%, CTR −0.76 percentage points, average position worsened by 1.91.
- 28 days: 2026-11-01–2026-11-28 — 31 clicks, 1,144 impressions, 2.71% CTR, average position 8.12.
- Query opportunities at ≥8 impressions: “galvanised sheet” 15 impressions at position 9.53; “ms sheets” 10 at position 7.60.
- Page opportunities (clicks/impressions/CTR/position): homepage 5/83/6.02%/7.92; MS Galvanised Sheets 0/46/0%/5.65; SS Sheets 1/44/2.27%/9.07; External Circlip 1/27/3.70%/16.81; Allen Bolts 0/26/0%/7.04; MS Nylock Nut 1/21/4.76%/4.24; MS Sheet 0/19/0%/10.26; SS Round Bars 0/13/0%/6.77; MS Channels 0/11/0%/8.00; Nordlock Washers 1/11/9.09%/14.00; MS Round Pipes 0/10/0%/7.60; T-Nuts 0/9/0%/4.56.
- Mobile 2/184 (1.09% CTR, position 11.08); desktop 9/224 (4.02%, position 7.41). Mobile CTR remains a priority.
- Domain property also contains a separate StellarForge subdomain and its sitemap; exclude those pages from the main website report.

### Site audit / index state
- Whole-site audit sampled 25 of 48 sitemap URLs (not complete); 24 actual site pages returned HTTP 200. Cloudflare email-obfuscation endpoint `/cdn-cgi/l/email/protection` returned 404 from the scanner and is a false positive linked on 3 pages.
- Audit reported 24 canonical-to-non-www findings, 24 sitemap-host mismatches, 24 image dimension heuristics; no missing alt text. 70 of 81 internal links were checked. Robots found; sitemap found with 48 URLs.
- Main GSC sitemap: 48 submitted, zero errors, last downloaded 2026-12-02 00:20 UTC; repository sitemap and live audit also report 48 URLs.
- URL Inspection: GI Sheets article and `/blog/` unknown to Google; MS Galvanised Sheets indexed (mobile crawl 2026-11-26) but old Product snippets/Merchant listings/Breadcrumbs verdict still FAIL; External Circlip indexed (crawl 2026-11-21) with stale rich-result FAIL; www homepage is an alternate canonical to non-www and was crawled 2026-11-30.
- Host redirect still blocked by Cloudflare access. Manual indexing requests and sitemap resubmission cannot be executed by connected tools.

### Production and PR #25
- PR #25 is merged at `3c52f0d9a5a86dbf5e4afd45671af9e7ec90f017`. GI guide is live: HTTP 200, indexable, canonical, BlogPosting, title 62 chars, description 143, 575 words, five internal links; image has alt but audit flags missing dimensions (heuristic).
- Production confirms merged content, but the connector returned no status checks or workflow runs for the exact head/merge commit. Therefore the required exact-head Cloudflare Preview/check evidence could not be verified. The merge occurred despite this missing evidence; do not treat it as a verified-gate precedent.

### Today's content/technical batch
- PR #26 merged on 2026-12-01 at `d9a524514b090e08fa6a30eda0c173476aa51a61`. Production page verified live; combined statuses and workflow runs for the merge commit returned empty, and exact-head Preview evidence was not verified. Record this as a merge-gate process exception, not a precedent.
- [x] P1 — External Circlip page refresh completed in PR #26 and verified live. Unsupported delivery wording removed; broader Ø3–Ø300 mm range and DIN 471 A6–A100 designation are clearly distinguished; material/finish wording and selection guidance aligned to catalogue details. Production route returns HTTP 200 and is indexable; Google rich-result verdict still needs recrawl.
- Link-policy scan of PR #25 patches found no external clickable reference links. External Supabase image source is an image asset, not a clickable outbound link; WhatsApp/email CTAs remain approved business destinations.

### Next priorities
- P1: Verify/configure www-to-non-www redirect through Cloudflare (blocked); manually request indexing for /blog/, the GI Sheets article and /ms-nylock-nut/; re-inspect stale rich-result verdicts after recrawl. Main sitemap count/submission issue is resolved: 48 URLs, zero errors, last downloaded 2026-12-02.
- [x] P1: External Circlip page refresh merged and live; continue monitoring its ranking and wait for Google to recrawl before reassessing rich-result status.
- P2: Optimize MS Galvanised Sheets, SS Sheets, Allen Bolts and MS Sheet snippets/content; mobile CTR.
- P2: Continue crawl of remaining URLs beyond the 25-page sample; inspect old blogs, broken links, internal link depth, titles, canonical, headings, sitemap/robots and route status.
- P2: Image dimension findings remain heuristics until CLS/layout-shift evidence is available; do not blindly alter Next Image fill/container layout.
- P3: Validate structured data and breadcrumbs after Google recrawl; GA4 and Core Web Vitals/conversion data remain unavailable.

This is the persistent sitewide backlog. Keep unresolved items until the code is merged and live verification is complete. Work only on feature branches; never push directly to main. Blog cadence: Monday, Thursday and Saturday. Other days prioritize technical SEO and existing content.

## Search Console baseline

- Property: `sc-domain:stellarglobalsupplies.com`; Web search only. GA4 is not connected; exclude GA4 metrics.
- Current comparison window returned by SyncMetrics: 2026-11-20 through 2026-11-27 — 13 clicks, 429 impressions, 3.03% CTR, average position 7.92.
- Previous returned window: 2026-11-12 through 2026-11-19 — 11 clicks, 333 impressions, 3.30% CTR, average position 7.04. Changes: clicks +18.2%, impressions +28.8%, CTR -0.27 percentage points, average position worsened by 0.88.
- 28-day window: 2026-10-31 through 2026-11-27 — 32 clicks, 1,116 impressions, 2.87% CTR, average position 7.75. The connected plan does not provide longer comparison history.
- Query opportunities at an 8-impression threshold: `galvanised sheet` — 12 impressions, position 10.5; `ms sheets` — 12 impressions, position 7.42.
- Page opportunities returned 14 pages. Highest priority: MS Galvanised Sheets (0/46/0%/5.72; previous 1/30/3.33%/3.27), SS Sheets (2/55/3.64%/8.35), External Circlip (1/29/3.45%/17.41; previous position 12.93), MS Sheet (0/26/0%/8.69), Allen Bolts (0/24/0%/7.29), MS Nylock Nut (1/23/4.35%/4.04), Internal Circlips (0/15/0%/13.07), MS Flats (0/15/0%/5.13), Nordlock Washers (1/13/7.69%/12.08), T-Nuts (0/11/0%/4.82), MS Channels (0/10/0%/7.70), MS Round Pipes (0/10/0%/6.10). Homepage also has 6 clicks / 90 impressions / 6.67% CTR / position 6.44 in this window.
- Device split in the current returned comparison: mobile 2 clicks / 183 impressions / 1.09% CTR / position 8.46; desktop 11 / 246 / 4.47% / 7.51. Mobile CTR remains a priority.
- 28-day top pages: homepage 16/231/6.93%/6.76; SS Sheets 3/123/2.44%/8.23; MS Chequered Plate 2/93/2.15%/3.24; Nordlock Washers 2/36/5.56%/7.86; Nylock Nuts 2/33/6.06%/4.30; MS Nylock Nut (www URL) 2/65/3.08%/7.29; Allen Bolts 1/81/1.23%/7.94; External Circlip 1/53/1.89%/13.64; MS Galvanised Sheets 1/100/1.00%/4.52.
- Main sitemap: 48 URLs submitted, zero errors, last downloaded 2026-12-02 00:20 UTC; static source and live audit both report 48 URLs. Sitemap count mismatch is resolved.
- Search Console domain property also includes the separate `stellarforge.stellarglobalsupplies.com` subdomain sitemap (7 submitted, pending, 1 error). Exclude its pages from main website reporting.
- GA4/conversion-quality reporting is unavailable/not connected.

## P0/P1 — Indexing, canonical and rich-result integrity

- [x] PR #21 product rich-result markup correction merged. Product templates use WebPage/about Thing and BreadcrumbList; homepage/promotional lists use ItemList without unsupported Product nodes.
- [x] PR #23 Allen-vs-Hex buyer guide merged. Preview and production route previously verified; its GSC URL inspection remains unknown to Google.
- [x] PR #24 MS Sheets metadata and six older blog rewrites merged on 2026-11-29. Production audit confirms the MS Sheet title/description update is live (title 52 characters, description 141, 405 words, canonical/indexable, HTTP 200). URL Inspection shows indexed, last crawl 2026-11-23; rich-result failure remains a stale verdict from older Product markup.
- [ ] **P1 — Blog discovery/indexing:** `/blog/` and Allen-vs-Hex article are still “URL is unknown to Google.” Manual indexing request in Search Console is required; connected tools cannot submit it.
- [ ] **P1 — MS Nylock Nut discovery:** URL Inspection for `/ms-nylock-nut/` currently says unknown to Google. Request indexing manually after PR #25 deploys and content is verified.
- [ ] **P1 — Host normalization:** www URLs canonicalize to non-www but www still responds without redirect. Audit sample reports 24 canonical-host mismatches and 24 sitemap-host mismatches. Configure/verify Cloudflare www-to-non-www redirect. Blocked here because Cloudflare account/rules access is unavailable; do not change deployment/workflow settings.
- [x] **P1 — Sitemap/Search Console consistency (resolved 2026-12-02):** main sitemap has 48 submitted URLs, zero errors, and was downloaded 2026-12-02 00:20 UTC; repository sitemap and live audit both report 48 URLs.
- [ ] **P1 — Rich-result recrawl:** URL Inspection for MS Sheet last crawled 2026-11-23 and still shows Product snippets/Merchant listings/Breadcrumbs failure. External Circlip last crawled 2026-11-21 with stale failure. Request recrawl and recheck after the schema fix from PR #21 has been processed.
- [ ] **P1 — Cloudflare email-protection scanner URL:** `/cdn-cgi/l/email/protection` returns 404 when crawled, linked from three pages. Treat as scanner false positive; preserve the approved email CTA and verify browser behavior.

## P1 — GSC page opportunities

Use these opportunities for title/snippet, helpful content, internal-link and mobile review. Avoid near-duplicate pages. Exact period and previous period are recorded above.

- [ ] Homepage: 6 / 90 / 6.67% / 6.44 in the current returned window; previous 8 / 67 / 11.94% / 5.96. Visibility increased but clicks fell.
- [ ] SS Sheets: 2 / 55 / 3.64% / 8.35; previous 1 / 34 / 2.94% / 7.26. Continue buyer-intent snippet and internal context.
- [ ] MS Galvanised Sheets: 0 / 46 / 0% / 5.72; previous 1 / 30 / 3.33% / 3.27. PR #25 refreshes the snippet/spec content and adds GI buyer guide.
- [ ] External Circlip: 1 / 29 / 3.45% / 17.41; previous 0 / 14 / 0% / 12.93. Ranking fell; review page depth and contextual links.
- [ ] MS Sheet: 0 / 26 / 0% / 8.69; previous 0 / 20 / 0% / 9.30. Metadata refresh from PR #24 is live; continue CTR review.
- [ ] Allen Bolts: 0 / 24 / 0% / 7.29; previous 0 / 26 / 0% / 9.04. Allen-vs-Hex guide is live; strengthen contextual link/CTA.
- [ ] MS Nylock Nut (www URL): 1 / 23 / 4.35% / 4.04; previous 1 / 23 / 4.35% / 9.57. www duplicate-host signals remain.
- [ ] SS Round Bars: 0 / 16 / 0% / 7.06; previous 0 / 11 / 0% / 6.09.
- [ ] Internal Circlips: 0 / 15 / 0% / 13.07; previous 0 / 10 / 0% / 4.30.
- [ ] MS Flats: 0 / 15 / 0% / 5.13; previous 0 / 31 / 0% / 7.16.
- [ ] Nordlock Washers: 1 / 13 / 7.69% / 12.08; previous 0 / 13 / 0% / 4.77.
- [ ] T-Nuts: 0 / 11 / 0% / 4.82; previous 0 / 8 / 0% / 6.00.
- [ ] MS Channels: 0 / 10 / 0% / 7.70; previous 0 / 2 / 0% / 1.50.
- [ ] MS Round Pipes: 0 / 10 / 0% / 6.10; previous 0 / 7 / 0% / 10.29. PR #25 corrects nominal-size labeling on page and article.

## P2 — Crawl, UX, speed and content quality

- [ ] Continue whole-site audit: 25 of 47 sitemap URLs sampled (24 actual site pages plus the Cloudflare scanner target). All 24 actual site pages returned HTTP 200; scanner target returned 404. All sampled images have alt text. The audit reports 70 of 80 internal links checked. Audit remaining routes beyond this sample.
- [ ] Canonical/sitemap host: 24 www pages canonicalize to non-www and are absent from non-www sitemap URLs when the scanner follows www. Host redirect remains Cloudflare-blocked.
- [ ] Image dimensions: 24 image-dimension findings in sample. Shared Next Image fill/container patterns likely reserve layout space; treat as heuristic until CLS or layout-shift evidence is available. Do not add dimensions blindly or break responsive layout. Core Web Vitals are not measured by this audit.
- [ ] **Technical content review:** PR #24 CodeRabbit review identified six actionable issues; PR #25 follow-up corrects pipe-size labeling, Nylock standard references, circlip installation directions, wedge-lock washer orientation, and separates page status from link-check false positives in the backlog. Verify production after merge.
- [ ] Review older catalogue pages/blogs for accurate standards, size labels, unsupported stock/delivery/pricing/certification claims, internal links, frontmatter and route mapping. Use catalogue facts and label them as listed; verify ambiguous nut form/property class against drawing.
- [ ] Verify host-managed robots/crawler rules. Repository robots file is generic; earlier live checks indicated host rules can differ for some AI crawlers. Cloudflare rules unavailable; do not change.
- [ ] Continue mobile snippet and usability review. Mobile CTR is materially below desktop; Core Web Vitals and GA4 conversion metrics are not available.
- [ ] Keep internal product links direct, same-domain and trailing-slash normalized. Never add external citations/reference/further-reading or external CTA links to blog/site content.
- [x] Monday cadence — PR #25 adds GI Sheets thickness/coating/size buyer checklist using catalogue facts and GSC “galvanised sheet” opportunity; internal product links and approved WhatsApp/email CTAs only.

## P3 — Structured data and AI-search readiness

- [x] Production audits confirm Organization/WebSite schema, WebPage/BreadcrumbList on product pages, ItemList on homepage/promotional listing, and Blog schema on blog index.
- [ ] Continue verifying BreadcrumbList URLs are canonical, same-domain and trailing-slash normalized.
- [ ] FAQ content may be useful to readers; do not add FAQPage markup solely for the retired Google FAQ rich-result feature.
- [ ] Add genuine reviews only with evidence/permission; never fabricate ratings.
- [ ] Add original business metrics only after owner supplies verifiable figures.
- [ ] Do not publish unsupported stock, price, delivery, certification or performance claims.

## PR and deployment status

- PR #21 merged 2026-11-27; merge commit `2fdb5964b33afedc65bdb929ab25b673235acfb2`. Cloudflare Preview for exact commit, CodeQL and Analyze passed; production verified separately.
- PR #22 backlog-only update merged 2026-11-27.
- PR #23 merged 2026-11-28; merge commit `f1c649b88d994bdfbed04032d9eea2f78a1802a7`. Cloudflare Preview for exact head `8afd968b50f51c16cab42584b6231bdaad1c3099` and production route were verified; GitHub combined statuses were empty, so full CI evidence was not returned.
- PR #24 merged 2026-11-29; merge commit `19fb9a646efa84866676660b088d4a7e1f10f068`. Production MS Sheet metadata verified. GitHub status connector returned empty for exact head `7e1c7ff5f877bb6ea39babe2e0bd34c1897fa50a` and merge commit; Cloudflare/check evidence was unavailable in the connector during this run. Six actionable review comments are corrected in PR #25.
- PR #25 created 2026-11-30: technical content corrections, Galvanised Sheets product snippet, GI buyer guide and sitemap. Open; exact current head/checks/Preview must be reverified after the backlog update. Do not merge without exact-head Cloudflare Preview success and verification, all available required checks, link-policy QA and no unresolved high-risk issues. Squash merge when supported; verify production separately.
- Local build/lint/test are not run because dependency/network installation is unavailable. Do not manually deploy or change workflow settings.

## Today's run — 2026-11-30

- GSC refreshed: comparison window 2026-11-20–27: 13 clicks / 429 impressions / 3.03% CTR / 7.92 average position, vs 11 / 333 / 3.30% / 7.04. 28 days: 32 / 1,116 / 2.87% / 7.75.
- Site audit: 25/47 URLs sampled, robots and sitemap found, 24 actual pages 200, scanner endpoint 404 false positive, 24 canonical-host mismatches, 24 sitemap-host mismatches, 24 image-dimension heuristics, no missing alt text.
- Production PR #24 verification: MS Sheet metadata live; URL indexed, last crawl 2026-11-23, rich-result failure stale. Nylock, Nordlock, circlip and round-pipe live pages still show old claims/content until PR #25 deploys.
- PR #25 corrections: MS Round Pipes nominal size vs OD; DIN985 nylon-insert nut standard and removal of ISO7042/Grade982 mislabel; internal circlip compression and external circlip expansion; Nordlock washer face orientation; Galvanised Sheets product snippet/content; GI sheets buyer guide and sitemap. No external links in content.
- Remaining blockers: Cloudflare www-to-non-www redirect, manual Search Console sitemap/indexing actions, Google recrawl for schema, exact live sitemap XML fetch, full crawl beyond sample, build/lint/test unavailable.

## Link, format and merge policy

- Blogs, reports, PR descriptions and website content use headings, paragraphs and bullets only; no Markdown tables.
- No outbound reference/citation/further-reading links in blogs or website content. Internal Stellar Global Supplies URLs and approved verified email/WhatsApp contact destinations only.
- Commit only on feature branches; never push directly to main.
- Merge only after the exact PR head SHA has a successful and independently verified Cloudflare Pages Preview, all available required checks pass, no conflicts/high-risk issues remain, and link-policy QA is complete. Squash merge when supported. Verify production separately and do not claim it deployed without evidence.
