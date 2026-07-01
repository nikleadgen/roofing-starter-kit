# Content Launch SOP — Local Service Business Sites (Roofing)

**The one rule:** No page goes live until it passes the gate. "Done" = live + complete +
indexable + converting — never just "written." This SOP makes completeness *enforced*, not
remembered.

The mistake this exists to kill: shipping pages with great copy + keywords but missing the rest
of the picture (images/alt, answer blocks, schema nodes, internal links, design polish). That is
exactly what `/launch` + the audit gate below prevent.

---

## The pipeline — `/launch <service|city|cost|guide> <slug>`

Five gates. Each owns a Definition of Done. **Andon-cord rule:** any required check fails →
emit `status: blocked` with reasons. Never silent-pass, never "completed with caveats."

| Gate | Name | Owner | Output | Exit criteria |
|---|---|---|---|---|
| 0 | **Brief** | orchestrator + `conversion-copy` / `aeo-expert` (+ `local-seo-expert` for city, `deep-research` for guides) | `launches/<slug>/brief.md` | keyword+intent, page type, answer-block question, the trust/proof angle, outline (H1+question H2s), FAQ list, internal-link plan, **image plan** |
| 1 | **Build** | `page-builder` | the page file(s) | content to brief, answer block after H1, schema from `src/utils/schema.ts` (never inline), ≥3 internal links, renders in the correct layout, conversion structure (form + click-to-call) |
| 2 | **Images** | image step (`scripts/gen-image.mjs`) — governed by `docs/VISUAL-CONTENT-PLAYBOOK.md` + the `visual-style-builder` skill | optimized assets wired in | per-page-type counts/types/placement; ≥1 info-carrying image, hero `fetchpriority`, descriptive alt + explicit w/h, before/after as ONE split-screen, honest subjects only |
| 3 | **Audit / QA + Red-Team** | `quality-gate` | pass/blocked report | `seo-audit.mjs` PASS + `validate-build.mjs` PASS + `redteam-check.mjs` PASS + `anti-slop` 0 + honesty check. **Hard gate.** Guides also clear the 4-lens **Red-Team** (`docs/RED-TEAM-SOP.md`). |
| 4 | **Publish + Monitor** | deploy + `local-seo-expert` | live page + baseline | build+deploy+smoke test green, submitted to Google, internal-link + GBP tasks queued |

State lives in `launches/<slug>/` (`brief.md`, `state.json`, `images/`). Humans don't hand-edit
`state.json` mid-run.

> **Design & imagery — read before ANY design build or image step:** gate 2 and the Design/UX DoD
> are governed by **`docs/VISUAL-CONTENT-PLAYBOOK.md`** (info-carrying images, per-page-type density,
> single split-screen before/afters, original-diagrams-first, AVIF/LCP/alt/ImageObject).

---

## The Page Definition of Done (the checklist)

Tag legend: **[auto]** = enforced by `scripts/seo-audit.mjs` · **[skill]** = a skill checks it ·
**[manual]** = human/preview verification.

### On-page SEO
- [ ] **[auto]** Unique `<title>` ≤ 60 chars, primary keyword front-loaded
- [ ] **[auto]** Meta description 140–160 chars, keyword + compelling
- [ ] **[auto]** Exactly one `<h1>`, contains primary keyword
- [ ] **[auto]** Self-canonical present and correct
- [ ] **[manual]** Clean URL: lowercase, hyphens, ≤ 60 chars/segment, ≤ 3 clicks from home
- [ ] **[manual]** H2/H3 hierarchy, no skipped levels; H2s in question form where natural
- [ ] **[auto]** ≥ 3 internal links, descriptive keyword anchors, **silo-correct** (home→services/cities/hub; city/service→guides one-way; guides→hub + one money page; **cities never link cities**)
- [ ] **[auto]** OG (`title/description/image`) + Twitter card
- [ ] **[manual]** In `sitemap-index.xml`; indexable (not the `/thank-you`,`/free-estimate`,`/404` excludes)

### AEO (answer-engine optimization) — see the `aeo-expert` skill
- [ ] **[auto]** Answer block 40–60 words **immediately after H1**, neutral/factual, contains keyword
- [ ] **[auto]** `FAQPage` schema (5–6 Q&As) on money + guide pages (still parsed by AI engines even though FAQ rich results were removed May 2026)
- [ ] **[manual]** Question-format H2s (People-Also-Ask candidates)
- [ ] **[skill]** Cited claims → real sources, real working URLs (cost data, warranty terms, code/permit facts)
- [ ] **[manual]** Specific numbers (real cost ranges, %s), never "varies widely"

### Schema (from `src/utils/schema.ts` — never inline)
- [ ] **[auto]** Correct nodes per type — drives off `scripts/audit.config.mjs` `SCHEMA_REQ`. For this real local business, city/service/home carry `LocalBusiness`/`RoofingContractor` with **real NAP**.
- [ ] **[auto]** All JSON-LD parses (0 errors)
- [ ] **[skill]** No schema for content not on the page; **`aggregateRating`/`Review` ONLY for reviews that genuinely exist** (never fabricated)

### Design / UX — see the `conversion-copy` skill
- [ ] **[auto]** ≥ 1 relevant image with **non-empty descriptive alt** + explicit width/height (no CLS); hero `fetchpriority="high"`, below-fold `loading="lazy"`
- [ ] **[manual]** Responsive verified mobile (375) + desktop (1280) via `preview` screenshots
- [ ] **[manual]** Lead capture present: free-inspection/estimate form **and** a tap-to-call phone number, above the fold on money pages; one dominant CTA
- [ ] **[manual]** Trust row visible (real reviews/rating, certifications, licensed/insured, warranty) — real signals only
- [ ] **[manual]** Breadcrumbs on every subpage; reading level 6–8th grade; scannable

### Performance
- [ ] **[manual]** Zero/minimal JS; self-hosted fonts preloaded; images optimized (webp/avif)
- [ ] **[manual]** Lighthouse target ≥ 90 Performance, 100 SEO, 100 Accessibility; mobile-first (most roofing searches are mobile + urgent)

### Content / brand / honesty
- [ ] **[auto]** Word count by type (per the table below)
- [ ] **[skill]** Voice on-brand; **`anti-slop` = 0 banned filler**; every sentence unswappable vs a generic competitor
- [ ] **[skill]** **Honesty posture:** This is a REAL business — use every REAL trust signal (real reviews, ratings, certs, license, warranty, NAP, photos) fully; **never fabricate** a review, rating, certification, license number, address, or `aggregateRating`/`Review` schema for reviews that don't exist. On any storm/insurance page: **never** advise waiving/absorbing a customer's deductible (illegal in ~28 states) and **never** guarantee an insurer's claim decision — guarantee workmanship/pricing/timeline only. No fear-mongering.
- [ ] **[manual]** Genuinely unique (city pages ≥ 25–35% unique local substance — real neighborhoods, local storm history, permit notes — not a name-swap)

---

## Enforcement map

| Layer | Tool | When |
|---|---|---|
| Programmatic on-page | `node scripts/seo-audit.mjs` (exits non-zero on any required miss) | after every build, gate 3, pre-deploy |
| Structural/schema/links | `node scripts/validate-build.mjs` | after build |
| Adversarial content review | `node scripts/redteam-check.mjs` (content-hash ledger) — see `docs/RED-TEAM-SOP.md` | gate 3, `npm run gate`, pre-deploy |
| Filler/voice | `anti-slop` skill | gate 3 + pre-publish |
| Production health | 200 + schema + form/CTA present + sitemap smoke | gate 4, every deploy |

**Rule:** the orchestrator MUST NOT publish if `seo-audit.mjs` or `redteam-check.mjs` returns
non-zero, or `quality-gate` emits `blocked`.

---

## Image generation (fal.ai) — gate 2

- **Script:** `node scripts/gen-image.mjs "<prompt>" <out-path> [size]` → download → optimize to
  webp (sharp). `FAL_KEY` read from gitignored `.env.local`. Full spec: `docs/VISUAL-CONTENT-PLAYBOOK.md`
  + the `visual-style-builder` skill.
- **Honest subjects (roofing):** real, illustrative roofing subjects only — real roofs & homes,
  crews at work (gloved hands/tools, no identifiable faces implying a specific fake team), shingle/
  metal/tile/flat-roof materials, storm & hail damage (mild, accurate — not horror/drama), attics/
  ventilation, before/after of the same roof as ONE split-screen. **Never** fabricate an "our crew"
  photo, a fake certification badge on screen, or a fake review overlay. Accuracy over drama.
- **Per page:** ≥1 image; hero `fetchpriority="high"`; content images `loading="lazy"`; descriptive,
  keyword-aware alt. Original branded SVG diagrams (roof-anatomy cutaway, cost-driver chart, process
  flow) are complementary and also satisfy the image+alt check.

---

## Per-page-type config
*(Must agree with `scripts/audit.config.mjs`.)*

| Type | URL | Words | Framework | Schema nodes | Images |
|---|---|---|---|---|---|
| Home | `/` | 600–1,200 | conversion (StoryBrand + Hormozi) + trust | Organization + WebSite + LocalBusiness (+FAQ) | hero + before/after + proof |
| Service | `/roof-replacement/` etc. | 700–1,400 | conversion-first | Service + LocalBusiness + Breadcrumb (+FAQ) | work-scene hero + before/after + process |
| City / service-area | `/[city]-roofing/` | 700–1,400 | conversion + local substance | Service + LocalBusiness + Breadcrumb (+FAQ) | local home hero + before/after |
| Cost | `/roof-replacement-cost/` | 700–1,400 | answer-first + tables | Article + Breadcrumb + FAQ | cost-range chart + scope photo |
| Guide | `/guides/[topic]/` | 1,000–2,000 | authority / answer-first (cited) | Article + Breadcrumb + FAQ | hero + 1–2 diagrams |
| Trust (about/contact/reviews) | `/about/` etc. | 200–700 | plain | BreadcrumbList (+LocalBusiness/AggregateRating on reviews page, if real) | optional |

---

## Deploy (gate 4)

```bash
set -a; . ./.env.local; set +a          # if a CLOUDFLARE_API_TOKEN is used
npm run gate                             # build + seo-audit + validate + red-team
npx wrangler deploy
# smoke: curl -I https://<domain> → 200 + server: cloudflare ; schema present ; form/CTA present ; in sitemap
```

`npm run deploy` runs `npm run gate` first, so a failing page — or a guide without a recorded
red-team PASS — BLOCKS the deploy. `npx wrangler deploy` bypasses the gate (emergencies only).
