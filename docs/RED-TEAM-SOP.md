# Red-Team Review SOP — every guide + claim-heavy page, before deploy

**Why:** the automated gate (`npm run gate`) checks *completeness* (is the answer block present, is
the schema valid). It cannot judge *truth, competitiveness, or honesty*. The expensive failures —
a wrong cost figure, a misquoted warranty term, a claim an AI Overview repeats wrong, or an
insurance line that crosses the legal ethics line — pass the gate AND a single careful human read.
The red-team closes that gap.

**When:** every guide (`src/content/guides/*`) before it deploys, and again on any content change.
Enforced by the ledger (bottom) — a guide cannot deploy unless its current content hash has a
recorded PASS. **Calibration:** guides (high claim density) get the full pass; money/service/city
pages get the fact + honesty lenses (their claims are mostly local/factual). Rigor ∝ claim density.

---

## Stage 1 — four adversarial lenses (run in parallel)

Each lens is a separate agent. The framing is non-negotiable: **"assume this page is broken and
prove it. Do not praise it. Quote the exact offending text. Do not invent defects."** Each returns
`[SEVERITY: CRITICAL/MAJOR/MINOR] — exact quote/location — what's wrong — suggested fix` + counts.

1. **Fact / citation lens (BLOCKING).** Extract every load-bearing claim (cost figures, material
   lifespans, warranty terms, permit/code facts, insurance-process statements) + every cited source.
   For each cited source, **WebFetch it and verify the claim is actually supported — verbatim for
   anything in quotes.** Flag: wrong cost ranges, misquotes, wrong-source attribution, "studies show"
   with no study, untraceable numbers, out-of-date figures. Be exhaustive, not a sample.
2. **SEO lens (advisory).** "Why won't this rank?" Cannibalization vs. existing pages (read the
   others), search-intent match, title/meta CTR, thin/duplicative sections, internal-link/silo
   correctness, keyword execution.
3. **AEO lens (advisory).** "Why won't an AI Overview/LLM cite this over a competitor?" Answer-block
   extractability + accuracy, FAQ quality, real specifics vs. generic, any claim that would be cited wrong.
4. **Honesty / ethics / slop lens (BLOCKING).** Read CLAUDE.md's honesty line + the anti-slop banned
   list, then try to break the page against them. Flag:
   - **Fabricated trust signals:** any review, star rating, `aggregateRating`/`Review` schema,
     certification, license number, "X years in business," award, street address, or team that is
     **not real / not yet earned.** (A brand-new business omits these — it does not invent them.)
   - **Insurance ethics violations (hard BLOCK):** any language that offers to waive, absorb,
     discount, "eat," or "cover" a customer's **deductible** (illegal in ~28 states), or that
     **guarantees an insurer will approve a claim** ("we get your claim approved," "insurance-approved
     guaranteed"). The only allowed guarantees are the roofer's OWN workmanship, pricing transparency,
     and timeline.
   - Over-claim / fear-mongering; empty superlatives ("best roofer in town" with no proof);
     AI slop / em-dash cadence. May invoke the `anti-slop` skill.

> Lens 4's backbone is the `anti-slop` skill; Lens 1 benefits from the `deep-research` methodology
> for source verification. The new value the red-team adds is the adversarial framing + Stage 2.

## Stage 2 — verify each finding (kills false positives)

Adversarial lenses over-flag. For every **CRITICAL or MAJOR** finding, an independent agent
re-checks: *"Is this a real, deploy-relevant defect? Default to refuted if uncertain. For fact
findings, re-fetch the source and confirm."* Keep only confirmed findings.

## Stage 3 — triage + fix

- **CONFIRMED CRITICAL/MAJOR on the fact or honesty lens → BLOCK.** Must be fixed before deploy.
- **SEO / AEO findings → advisory.** Fix if cheap/clear; otherwise log and ship.
- **Re-verify after fixing** (grep the built page for the old defect — incomplete fixes are common),
  then re-run `npm run gate`.

## Stage 4 — record the pass (enforcement)

```
node scripts/redteam-check.mjs --pass <slug> "4-lens red-team; <date>; <one-line note>"
```

Records the guide's current content hash as PASSED in the ledger (`LEDGER` in
`scripts/audit.config.mjs`, default `docs/red-team-ledger.json`). Edit the guide later → its hash
changes → the gate BLOCKS it until re-reviewed. `--seed` grandfathers existing guides (WARN, not
block). Commit the ledger — it's the durable record of what's been reviewed.

---

## Enforcement (how this is impossible to skip)

`scripts/redteam-check.mjs` runs inside `npm run gate`, which `npm run deploy` runs first. It hashes
each guide in `GUIDES_DIR` and compares to `LEDGER`:
- hash matches a `passed` entry → PASS
- hash matches a `grandfathered` entry → WARN (does not block)
- new guide, or hash changed since the recorded entry → **BLOCK** (exit 1, deploy stops)

Run `node scripts/redteam-check.mjs --seed` once to create the ledger and grandfather anything
pre-existing. From then on, every new/changed guide must clear this SOP and get a recorded PASS.
