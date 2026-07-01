# Roofing Site Kit

A complete, self-contained Claude Code operating system that takes a **non-technical roofing-company
owner** from a cold computer to a live, marketed website — with Claude doing the technical work.

It's a decoupled, single-tenant clone of the proven Astro + Cloudflare + Claude chassis, re-cast for
a **real local business** (his own crew, phone, Google Business Profile, and real reviews) and loaded
with expert skills: StoryBrand, Hormozi's offer framework, local SEO, Google Business Profile,
reviews, AEO/AI-search, and conversion copywriting. The onboarding walks the owner through everything
one small step at a time, in plain English.

> **This kit is standalone.** It has no ties to any fleet — no shared accounts, no registry, no naming
> law. The owner uses **his own** Cloudflare account, domain, and Claude plan. Give it away freely.

---

## How to hand it off (two ways)

**A) Zip / AirDrop the folder (simplest for a non-technical friend).**
Zip this whole folder and send it. He unzips it anywhere, installs Claude, opens the folder, and types
`let's get started`. That's it — `START-HERE.md` tells him the rest.

**B) Private GitHub repo (cleaner for updates).**
Push this folder to a private GitHub repo and add him as a collaborator; he clones it once (you may
need to help with the one clone). Updates are then a `git pull`.

Either way, the first thing he opens is **`START-HERE.md`**.

## What the owner needs
- A computer (Mac or Windows).
- A **paid Claude plan** (Pro or higher — Claude Code isn't on the free plan).
- A credit card for **one** thing: his domain, ~$10–11/year via Cloudflare. Everything else is free.

---

## What's inside

```
START-HERE.md              ← the owner opens this first (plain English, zero jargon)
CLAUDE.md                  ← the operating guide Claude reads every session (brand placeholders fill during onboarding)
the-tech-stack-explained.html  ← the simple visual of the stack (open in a browser / print / screenshot)
docs/
  SETUP.md                 ← the one-time technical setup, step by step (Node, Cloudflare, domain, deploy)
  STRATEGY.md              ← why a real local roofer wins online in 2026 + the 90-day plan
  BRAND-FRAMEWORKS.md      ← StoryBrand SB7 + Hormozi Value Equation/Grand Slam Offer + soundbites
  CONTENT-LAUNCH-SOP.md    ← the 5-gate "no page ships incomplete" pipeline
  RED-TEAM-SOP.md          ← adversarial fact/honesty review for claim-heavy pages
  VISUAL-CONTENT-PLAYBOOK.md ← the imagery doctrine
  STATUS.md                ← living state + session log (resume point)
  roofing-pack/            ← roofing market, keyword map, and page plan (a running start)
brand/                     ← the owner's message/offer/voice/ICP/visual-style (written FOR him during onboarding)
memory/                    ← the self-improving memory (one fact per file + MEMORY.md index)
.claude/
  skills/                  ← the expert bench (below)
  agents/                  ← page-builder + quality-gate (the build + QA subagents)
  commands/                ← /begin (onboarding), /launch (build a page), /debrief, /log-*
scripts/                   ← gen-image, seo-audit, validate-build, redteam-check, audit.config, deploy helpers
```

**The expert skills (`.claude/skills/`):**
`onboarding-guide` (the conductor) · `brand-strategy` (StoryBrand + Hormozi) · `icp-builder` ·
`local-seo-expert` (Google Business Profile, map pack, schema) · `reviews-reputation` ·
`aeo-expert` (AI-search citation) · `conversion-copy` · `astro-cloudflare-seo` (the technical build) ·
`visual-style-builder` · plus the kit core (`anti-slop`, `deep-research`, `skill-creator`,
`skill-feedback-capturer`, `skill-auto-improve`, `claude-code-troubleshooting`, `setting-up-mcps`).

---

## The design decisions worth knowing

- **Real business, real trust.** Unlike a rank-and-rent, this owner presents as the service he is and
  uses every REAL trust signal — real reviews, `LocalBusiness`/`RoofingContractor` schema with real
  NAP, real certifications, real photos. The one hard line: **never fabricate** a signal he hasn't
  earned (no fake reviews/`aggregateRating`/certs/license/address). A 0-review roofer leads with
  certifications + warranty + real photos and builds reviews fast. It's baked into every skill and the
  QA gate.
- **Google Business Profile is central.** For a local roofer the map pack is the #1 lead driver, so
  GBP + real-review generation are first-class, not afterthoughts.
- **Insurance ethics are enforced.** Nothing ever suggests waiving a customer's deductible (illegal in
  ~28 states) or guaranteeing an insurer's decision. The red-team and QA gate grep for it.
- **Cloudflare only.** One account for the domain (at-cost), hosting (Workers), DNS, and SSL — fewer
  places for a non-technical owner to get stuck. No alternatives are offered on purpose.
- **The gate makes "done" real.** `npm run gate` blocks any page missing its answer block, schema,
  image alt, internal links, or a red-team pass — so nothing half-built ever ships.
- **It gets smarter over time.** The file-based `memory/` + the `/debrief` retro loop mean the owner
  never has to re-explain himself, and the skills self-improve.

## For a technical helper (optional)
Everything runs through Claude Code — the owner never needs to touch the terminal beyond the guided
setup. If you want to inspect it: `CLAUDE.md` is the spine, `docs/SETUP.md` is the exact setup path,
and `scripts/audit.config.mjs` is the one per-business config file (page types + required schema).

## License
MIT — do whatever's useful.
