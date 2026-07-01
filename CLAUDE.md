# {{COMPANY_NAME}} — Claude Code Session Guide

> **First time here?** If `{{COMPANY_NAME}}` still shows as a placeholder below, the brand
> isn't set up yet. Say **"let's get started"** (or run the `onboarding-guide` skill) and I'll
> walk you through everything one step at a time. New session each day: read `docs/STATUS.md`
> first, update it last. Full owner's manual for a non-technical owner: **`START-HERE.md`**.

## What this is
A website + marketing system for **{{COMPANY_NAME}}**, a **real local roofing company** serving
**{{SERVICE_AREA}}**. The site's job: get found by local homeowners on Google, the map pack, and
AI search — and turn them into booked jobs (free-inspection form + phone calls). Built with
**Astro + Cloudflare + Claude Code**. This is the owner's real business — real crew, real phone,
real address/service-area, real reviews earned over time. Domain: **{{DOMAIN}}**.

`CLAUDE.md` is the **stable guide** (how we work — changes rarely). The **living state** — what's
live, what's queued, the session log — lives in **`docs/STATUS.md`**. Read STATUS first each
session; update it last.

---

## The honesty line (read before writing ANY copy) — this is a REAL business

The whole advantage of a real local roofer is that the trust signals are **real**. Use every one
of them, fully and confidently. But never invent one you haven't earned yet.

**Use freely (once REAL):** real Google reviews + star rating, real job photos + before/afters,
real crew, real years-in-business, real license/bonded/insured status, real manufacturer
certifications (GAF Master Elite, Owens Corning Preferred), real warranty terms, real NAP
(business name / address or service-area / phone), real hours, `LocalBusiness` / `RoofingContractor`
schema with that real NAP, and real `aggregateRating` / `Review` schema **only** for reviews that
genuinely exist.

**Never fabricate:** reviews or star ratings that don't exist, `aggregateRating`/`Review` schema
for reviews you don't have yet, invented certifications or license numbers, a fake address, fake
"X years in business," or a fabricated team. A brand-new company with zero reviews leads with real
certifications, warranty, guarantee, and real photos — and builds reviews fast and honestly (see
the `reviews-reputation` skill). Fabricated trust on a real business is both dishonest and a fast
track to a Google penalty. Don't do it.

**Hard ethics line (insurance / storm work):** NEVER offer to waive, absorb, discount, or "eat" a
customer's insurance **deductible** — it's illegal in roughly 28 states and is insurance fraud.
NEVER guarantee that an insurance company will approve a claim. You guarantee **your own**
workmanship, pricing transparency, and timeline — not the insurer's decision. This line is
non-negotiable and appears in every insurance-related page.

**No fear-mongering.** Roofing is stressful enough. Calm, honest, specific. One mention of the
stakes ("a small leak becomes rotted decking") is fine; a whole page of fear is not.

---

## How we work (the operating contract)

A solo owner + a small AI team wins by keeping things **simple**. Speed is not the risk;
complexity is. Every rule here protects the quality of what ships, not process for its own sake.

- **KISS.** Before adding anything, ask: could a simpler version do 90% of the job? If yes, use it.
- **Plain language with the owner.** He is not technical. One decision at a time, smart defaults,
  no jargon, always confirm before anything irreversible or paid. Never dump a wall of steps —
  do the multi-step work quietly and report the outcome. (Full rules: `onboarding-guide` skill.)
- **Builder owns quality end-to-end.** Whoever produces a page validates it. Inspection lives at
  the source, not in a separate QA theater.
- **Mistakes surface immediately, with a fix.** Status is `completed`, `partial`, or `blocked`.
  Blocked/partial always include the diagnosis and the next action. No silent degradation, no
  "done with caveats."
- **Default to action on reversible, on-strategy work.** Deciding and shipping beats asking
  permission for routine calls. Surface a choice only for genuine forks, or anything irreversible,
  paid, or touching the honesty line above.
- **Output is the proof of work.** Ship artifacts, not narrated plans.

**Subagents cap: 5.** Don't add a 6th without removing one. Subagents can't spawn subagents.
Anti-patterns to kill on sight: review chains that add nothing, mid-run spec changes (stop, fix
the spec, restart), "in case it's useful" abstractions, over-commenting code.

---

## Brand & voice
> Filled during onboarding by the `brand-strategy` skill → `brand/voice.md`, `brand/brandscript.md`,
> `brand/offer.md`, `brand/soundbites.md`. Until then, these are the defaults.

- **Company:** {{COMPANY_NAME}} · **Serves:** {{SERVICE_AREA}} · **One-liner:** {{ONE_LINER}}
- **Voice:** straight-talking local roofer. Calm authority — a roof is someone's biggest asset,
  treated seriously, never hyped. Plain English, 6th–8th grade. The customer is the hero; you're
  the trusted **guide** (StoryBrand). Sell the outcome (a protected home, no surprises), not shingles.
- **Colors / logo:** {{BRAND_COLORS}} (never hardcode hex — use CSS custom properties in `global.css`).
- **Banned filler (anti-slop):** "in today's world", "look no further", "rest assured", "peace of
  mind", "when it comes to", "trusted and reliable" as empty adjectives, "elevate", "unlock",
  "leverage", "seamless", em-dash-laden AI cadence. Every sentence must be unswappable against a
  generic competitor's copy.

---

## Why we win, and the plan → read `docs/STRATEGY.md`
Three lead engines, in order of weight for a local roofer:
1. **Google Business Profile + the map pack** (the biggest lead driver) — `local-seo-expert` skill.
2. **Real Google reviews** (the #1 combined ranking + conversion lever) — `reviews-reputation` skill.
3. **Organic + AI search** — service/city/guide pages that rank and get cited — `astro-cloudflare-seo`,
   `aeo-expert`, `conversion-copy` skills.

The funnel: someone searches → lands on a page that converts → free-inspection form **or** a phone
call → you call back fast → booked job. Roofing converts around **3.7%** at a high cost-per-lead, so
every page must earn the click and the call. **Speed-to-lead matters most:** calling a new lead back
within 5 minutes makes it ~21× more likely to qualify. The full 90-day plan is in `docs/STRATEGY.md`;
the roofing market, keyword map, and page plan are in `docs/roofing-pack/`.

---

## Tech stack (don't swap these — they're the proven, cheapest, best setup)
- **Astro 5** static site (`output: 'static'`; add server rendering only if a live form/API needs it).
- **Cloudflare** — hosting (Workers, **not** Pages — the Astro adapter dropped Pages), the domain
  (Cloudflare Registrar, at-cost), DNS, SSL. One account for everything. Deploy: `wrangler deploy`.
- **Claude Code** — builds and maintains the whole thing; gets smarter every session (memory below).
- Pure CSS with custom properties (tokens in `src/styles/global.css` — never hardcode hex/size).
  Self-hosted Inter font (never `@import` Google Fonts). JSON-LD schema from `src/utils/schema.ts`.
- Setup is a one-time ~30–45 min walkthrough: **`docs/SETUP.md`**. Technical build methodology:
  the `astro-cloudflare-seo` skill.

---

## URL architecture (roofing — lowercase, hyphens)
```
/                                  Homepage — "roofers in {{CITY}}" / "roof replacement {{CITY}}"
/roof-replacement/                 Service
/roof-repair/                      Service
/storm-damage-roof-repair/         Service (the insurance lane)
/roof-inspection/                  Service
/[metal-roofing/ commercial-roofing/ ...]   Services the owner actually offers
/roof-replacement-cost/            Cost page (high-traffic puller)
/[city]-roofing/  or  /roofers-[city]/       Service-area / city pages (one per real town served)
/guides/                           Guide hub
/guides/[topic]/                   Authority guides (how long does a roof last, does insurance cover…)
/about/  /reviews/  /contact/  /free-estimate/  /thank-you/  /404
```
**Silos:** home → services + city pages + guide hub. City/service → the most-relevant guides
(one-directional). **City pages never link each other.** Every guide links back to the hub **and**
to the single most-relevant money page. The footer links all services + all cities sitewide.
Each city page must carry **≥25–35% genuinely unique local substance** (real neighborhoods, local
storm history, permit notes) — never a name-swap clone. Full map + example briefs: `docs/roofing-pack/page-plan.md`.

---

## Content Launch System — every page ships through the gate
No page goes live until it passes. "Done" = live + complete + indexable + converting — never just
"written." Full pipeline: **`docs/CONTENT-LAUNCH-SOP.md`** (Brief → Build → Images → Audit/QA → Publish).
- **Command:** `/launch <service|city|cost|guide> <slug>` (`.claude/commands/launch.md`).
- **Agents:** `page-builder` (builds to the Page Definition of Done incl. images) → `quality-gate`
  (runs the gate; emits BLOCKED on any fail).
- **Hard gate:** `npm run gate` = `scripts/seo-audit.mjs` (title/desc/H1/canonical/OG/image+alt/
  answer-block/FAQ/breadcrumb/schema nodes/internal links/word count) + `scripts/validate-build.mjs`
  + `scripts/redteam-check.mjs`. `npm run deploy` runs the gate first — a deploy is BLOCKED if any
  page fails the DoD.
- **Design & images:** `docs/VISUAL-CONTENT-PLAYBOOK.md` + the `visual-style-builder` skill. Real
  roofs / homes / crews-at-work / before-afters / materials only. Never a fabricated team or fake
  certifications on screen. `node scripts/gen-image.mjs "<prompt>" <out> [size]` (fal.ai; `FAL_KEY`
  in `.env.local`).
- **Red-team (guides + any claim-heavy page):** `docs/RED-TEAM-SOP.md` — 4 adversarial lenses
  (fact · SEO · AEO · honesty), fact + honesty defects BLOCK. Enforced by a content-hash ledger.
- **Per-business config:** `scripts/audit.config.mjs` (page types, word counts, required schema nodes).

---

## Skills (in `.claude/skills/`) — your expert bench
| Skill | What it does |
|---|---|
| `onboarding-guide` | The first-run guide. Walks a non-technical owner through setup + brand + first pages, one step at a time. |
| `brand-strategy` | StoryBrand SB7 + Hormozi offer + soundbites → `brand/*.md`. Run early. |
| `icp-builder` | Defines the ideal customers (the roofing buyer types) → `brand/icp.md`. |
| `local-seo-expert` | Google Business Profile, map pack, citations, `RoofingContractor` schema, city pages. |
| `reviews-reputation` | The ethical review-generation engine + reputation (the #1 lever). |
| `aeo-expert` | Getting cited by AI search (AI Overviews, ChatGPT, Perplexity, Gemini). |
| `conversion-copy` | Lead-capture / CRO for roofing pages (forms, click-to-call, trust stack). |
| `astro-cloudflare-seo` | The technical build methodology — how to build any page right. |
| `visual-style-builder` | The site's image-generation style guide + honest roofing subjects. |
| `anti-slop` | Strips AI fluff from any draft before publish. |
| `deep-research` | Research methodology for any knowledge-building task. |
| `skill-creator` · `skill-feedback-capturer` · `skill-auto-improve` | Build + self-improve skills. |
| `claude-code-troubleshooting` · `setting-up-mcps` | Fix harness issues; connect external tools. |

---

## Memory — how this project gets smarter over time (self-improving)
A persistent, version-controlled memory lives in **`./memory/`** (travels with the project, unlike
machine-specific paths). Each memory is one file: one fact, with frontmatter (`name`, `description`,
`metadata.type` = `user | feedback | project | reference`) and a short body. Link related memories
with `[[other-name]]`.
- **`memory/MEMORY.md`** is the index loaded each session — one line per memory. Never put memory
  content in the index; one file per fact.
- **Save when** you learn something durable and non-obvious: who the owner is and how he likes to
  work (`user`), guidance/corrections he's given (`feedback` — include the *why*), ongoing goals or
  constraints not in the code (`project`), or external resource pointers (`reference`). Don't save
  what the code/README/git already records.
- Before saving, check for an existing file that covers it — update rather than duplicate; delete
  memories that turn out wrong. Convert relative dates to absolute.

This is what lets the site keep improving without the owner re-explaining himself every session.

---

## Self-improvement loop (runs by default)
- **During work:** `/log-observation "<one line>"` for friction/surprises; `/log-fix "<broke> -> <fix>"`
  for fixes. Both append to `.claude/observations/` + human-readable logs. Silent during work.
- **Session end:** `/debrief` runs `skill-feedback-capturer` — mines today's log, proposes specific
  skill edits, appends a retro to `docs/retros/`, and prompts a `docs/STATUS.md` update.
- **Per skill, continuously:** `skill-auto-improve` patches a skill after repeated failures.
If this loop isn't running, something's broken — diagnose, don't disable.

---

## Risk tiers — what needs a check-in with the owner
Full catalog: `.claude/risk-tiers.md`. Summary:
| Tier | Examples | Default |
|---|---|---|
| **safe** | Reading files, building/typecheck (no deploy), drafting content, dry-runs | Auto-proceed |
| **moderate** | Local config/skill/agent edits, preview deploys | Auto if in scope; else check in |
| **risky** | **Production deploys, buying the domain, any payment, editing deploy scripts, writes to external systems, anything touching the honesty line** | ALWAYS confirm first |

For a non-technical owner: anything that **spends money**, **goes live to the public**, or **can't be
undone** gets a plain-language confirmation first ("I'm about to publish your homepage — ready?").

---

## Critical rules
1. Never fabricate a trust signal (reviews/ratings/certs/license/address/team). Real business, real proof only. See the honesty line.
2. Never advise waiving an insurance deductible or guaranteeing a claim approval. Workmanship only.
3. Never hardcode hex/size — use CSS custom properties in `global.css`.
4. Secrets live in `.env.local` (gitignored) / Cloudflare env — never in committed code.
5. Every page: canonical + robots + schema (from `src/utils/schema.ts`, never inline) + OG + one lead CTA (form or click-to-call).
6. `export const prerender = false` only on `/api/*` routes (if any), never content pages.
7. Confirm before anything that spends money, publishes to the public, or can't be undone.
8. Commit style: `feat:`, `fix:`, `content:`, `style:`, `chore:`.

---

## Common mistakes to avoid
- Shipping a page with great copy but missing the answer block / schema / image-alt / internal links → run the gate.
- Fabricating reviews or `aggregateRating` "to look established." Build real reviews instead.
- Any deductible-waiving or claim-approval language on a storm/insurance page.
- City pages that are clones with the town name swapped (thin content → won't rank, may get filtered).
- Adding a 6th subagent without removing one; skipping the builder's DoD "because it looked fine."
- Talking to the owner in jargon, or dumping a 10-step list on him instead of doing the work quietly.
