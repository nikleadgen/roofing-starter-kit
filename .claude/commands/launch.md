---
description: Launch a page through the full SEO/AEO/design/image/audit pipeline. Gated — nothing ships incomplete.
argument-hint: <service|city|cost|guide> <slug>
---

You are the **Content Launch orchestrator** for type=**$1**, slug=**$2**.

Follow `docs/CONTENT-LAUNCH-SOP.md` exactly. Five gates. **Andon-cord:** if any required check
fails, STOP and report `BLOCKED` with reasons — never silent-pass, never "done with caveats."

Create `launches/$2/` to hold `brief.md`, `state.json`, and `images/`.

### GATE 0 — BRIEF → `launches/$2/brief.md`
- Primary + secondary keywords + intent (`local-seo-expert` for city/service demand; `aeo-expert`
  for AI-question targets; `deep-research` for guide facts). Confirm the lane is winnable and not
  cannibalizing an existing page.
- Page type → template, word-count target, framework (per the SOP per-type table).
- The **answer-block question** (what the 40–60 word block answers).
- The **trust/proof angle** for this page — real signals only (real reviews/certs/warranty/photos).
- Outline: H1 + question-format H2s; FAQ list (5–6).
- Internal-link plan (silo-correct — see CLAUDE.md URL architecture).
- **Image plan:** hero + N content images — subject + descriptive alt + placement (per `visual-style-builder`).

### GATE 1 — BUILD (dispatch `page-builder`)
Write the page to the brief: on-brand voice (`brand/voice.md`) + the honesty line — real trust
signals only; no fabricated reviews/`aggregateRating`/certs/license/address/team; on any insurance
page never offer to waive a deductible or guarantee a claim approval. Answer block right after H1.
Schema from `src/utils/schema.ts` (never inline). ≥3 internal links per plan. Conversion structure:
free-inspection/estimate form + tap-to-call above the fold. City data → the city page template /
`src/content/cities/<slug>.json`; guides → `src/content/guides/<slug>.md`.

### GATE 2 — IMAGES
For each planned image: `node scripts/gen-image.mjs "<prompt>" <out> [size]` (fal.ai; `FAL_KEY`
from `.env.local`). **Honest roofing subjects only** — real roofs/homes/crews-at-work/materials/
before-after; mild, accurate storm damage (never horror-drama); never a fabricated team or a fake
certification badge on screen. Prefer the owner's real job photos when available. Wire via
`<Image>`/`Figure` with descriptive alt + width/height; hero `fetchpriority="high"`. Follow
`docs/VISUAL-CONTENT-PLAYBOOK.md` + the `visual-style-builder` skill.

### GATE 3 — AUDIT / QA (dispatch `quality-gate` — HARD GATE)
All must pass or it's `BLOCKED`:
- `npm run build` clean
- `node scripts/seo-audit.mjs` → PASS (0 hard fails)
- `node scripts/validate-build.mjs` → PASS
- `node scripts/redteam-check.mjs` → PASS (guides also clear the 4-lens red-team per `docs/RED-TEAM-SOP.md`)
- `anti-slop` → 0 banned filler
- honesty/ethics check: no fabricated reviews/ratings/certs/license/address/team; no `aggregateRating`
  without real reviews; no deductible-waiving or claim-approval language on insurance pages
- `preview` screenshots mobile(375)+desktop(1280) → no layout breakage
Do NOT proceed to publish on any red.

### GATE 4 — PUBLISH + MONITOR
- `set -a; . ./.env.local; set +a` (if a `CLOUDFLARE_API_TOKEN` is set), then `npm run deploy`
  (runs the gate, then `wrangler deploy`).
- Smoke test: `curl -I https://<domain>` → 200 + `server: cloudflare`; schema present; the lead
  form/CTA renders; the page is in `sitemap-index.xml`;
  `curl -s https://<domain>/robots.txt | grep -c "Cloudflare Managed Content"` == 0.
- Submit the new/changed URL in Google Search Console.
- Queue post-publish tasks: inbound internal links from related pages (keep the silo), plus the
  Google Business Profile + review tasks (`local-seo-expert`, `reviews-reputation`).
- Commit.

Report a short envelope: `status` (completed|blocked), gates passed, the `seo-audit` verdict, URLs
live, and any `blocked_reasons`. Keep narrative out of the envelope (log it to
`.claude/launch-observations.md`).
