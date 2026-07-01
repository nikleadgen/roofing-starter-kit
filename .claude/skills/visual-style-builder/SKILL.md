---
name: visual-style-builder
description: >
  Builds and enforces the site's image-generation style guide for a real local
  roofing company. Run ONCE after brand-strategy has written brand/voice.md and
  brand/soundbites.md, and before the first page with images is built — it reads
  the brand (palette, voice, service area) and writes brand/visual-style.md: the
  palette, the lighting/lens mood, the realism-first prompt recipe, and the list
  of honest roofing subjects. Also invoke it any time a page needs an image and
  you want a ready-to-run gen-image.mjs prompt (roofing hero, before/after
  split-screen, or process diagram), or when someone is about to generate an
  image and you must check the honesty line (real roofs/homes/crews/materials
  only — never a fabricated "our team" face, never fake certifications on screen,
  accuracy over drama). It does NOT re-teach the full playbook; it points to
  docs/VISUAL-CONTENT-PLAYBOOK.md and turns it into runnable prompts.
---

# Visual Style Builder

Two jobs:

1. **Define the style once.** Read the brand, write `brand/visual-style.md` — the
   one style guide every future image is generated against (palette, lens/light
   mood, the exact prompt recipe, the honest-subject list). One consistent look
   across the whole site is what stops the images reading as AI stock.
2. **Serve prompts on demand.** When a page needs a picture, hand back a
   copy-paste `gen-image.mjs` command for the three shapes that cover 90% of a
   roofing site — a hero, a before/after, a process diagram — filled from the
   style guide, plus the honesty check before anyone hits enter.

The *why* behind all of this (NN/g eyetracking, dual-coding, before/after being
the top local-service visual, image SEO/AEO specs) lives in
**`docs/VISUAL-CONTENT-PLAYBOOK.md`**. Read it once. This skill does not repeat
it — it turns it into runnable commands and a written guide.

The generator is **`scripts/gen-image.mjs`** (fal.ai; needs `FAL_KEY` in
`.env.local`). Real interface:

```
node scripts/gen-image.mjs "<prompt>" <out.webp> [size] [model]
  size:  landscape_16_9 (default) · landscape_4_3 · square_hd · portrait_4_3 · portrait_16_9
  model: fal-ai/flux/dev (default, quality) · fal-ai/flux/schnell (fast drafts) · fal-ai/flux-pro/v1.1
```

> **Known caveat — the script appends a hardcoded STYLE string** that includes
> the words `professional`, `clean`, and `neutral color palette`. The playbook
> flags exactly those as the boosters that cause the plastic AI look. So do NOT
> re-add them in your prompt (no doubling up), and if a batch of images comes out
> too glossy/fake, open `scripts/gen-image.mjs` line ~28 and trim that STYLE
> string toward the realism recipe below. Note this in `brand/visual-style.md` so
> the next session knows.

---

## The honesty line (roofing) — check BEFORE every generation

A real roofing company has real trust to show. Use it fully. But never generate
trust you have not earned.

**Generate freely (all real, all honest):**

- Real **roofs, homes, and buildings** in the service area — a hip roof, a gable,
  a ranch, a two-story colonial, a commercial flat roof.
- **Roofing materials, close up** — asphalt/architectural shingles, standing-seam
  metal panels, clay/concrete tile, underlayment, drip edge, a ridge vent.
- **Crews at work, shown honestly** — figures on a roof, hands nailing a shingle,
  a tear-off in progress, a dumpster and staged bundles in a driveway. Keep faces
  turned, distant, or cropped: this is a *generic honest work scene*, not a
  claimed photo of "our team."
- **Before/after of the SAME roof/scene** as ONE split-screen image (see the
  template below).
- **The problem** — a missing shingle, a small ceiling water stain, hail bruising,
  a lifted flashing, granules in a gutter. Show the *modest, real* version.
- **Process / diagram** — original branded SVG-style step flow (tear-off →
  underlayment → shingle → cleanup), a cost-range chart, a labeled roof-anatomy
  cutaway.

**Never generate (this is the hard line — it triggers distrust or, on trust
signals, is a lie):**

- A **fabricated "our team"** portrait — no invented crew faces, no staged
  "meet the owner" headshot of a person who isn't your friend. Real crew photos
  come from his phone, not fal.ai.
- **Fake certifications, badges, or license numbers on screen** — no "GAF Master
  Elite" logo, no BBB seal, no license plate on a truck reading a made-up number.
  Real manufacturer certifications get added as real logos only once he actually
  holds them.
- **Fake reviews, star ratings, or award graphics** baked into an image.
- A **fake address, storefront sign, or truck** with invented branding presented
  as his.

**Accuracy over drama (this one is easy to get wrong):**

- Depict the **mild, early problem the copy describes**, never worst-case horror.
  A *few* lifted shingles, a *faint* stain, *some* hail dents. AI image models
  amplify any severity cue into a catastrophe shot — a collapsed roof or a
  black-mold ceiling both misrepresents the text and is visual fear-mongering,
  which is off a calm, straight-talking roofing voice.
- **Roofs the way they really are:** overcast or normal daylight, real texture,
  slight wear. Not a spotlit, dramatic, storm-lightning hero. Name only the
  modest condition in the prompt.
- Never imply a claim the copy can't back — no "brand-new roof glowing in golden
  hour" if the page is about a repair.

If a requested image can't be made honestly, say so and offer the honest version
(e.g. "I can't generate a photo of *your* crew — use a real one from your phone.
I can make a generic honest work-scene hero instead").

---

## Step 1 — Build `brand/visual-style.md` (run once)

### 1a. Read the brand

Read these if they exist (written by `brand-strategy` / `icp-builder`; if a file
is missing, note the gap and use the roofing defaults below):

- `brand/voice.md` — tone words, what the brand is NOT.
- `brand/brandscript.md` — the customer + the promise (the outcome the hero photo
  should sell).
- `brand/soundbites.md` — the one-liner (useful for alt-text phrasing).
- `brand/icp.md` — who the buyer is (a homeowner after a hailstorm reads
  different from a property manager pricing a commercial re-roof).
- `CLAUDE.md` → Brand & voice → **`{{BRAND_COLORS}}`** (filled during onboarding)
  and the CSS tokens in `src/styles/global.css` (`--color-primary`,
  `--color-accent`) if the site is scaffolded.

### 1b. Derive the four style decisions

Turn the brand into concrete, machine-usable settings. These four make every
image look like it came from one company:

1. **Palette** — pull the real brand colors (from `{{BRAND_COLORS}}` / the CSS
   tokens). Diagrams and charts are drawn IN these colors. Photos are *not*
   recolored, but you can bias toward scenes that sit well next to the palette
   (e.g. a warm brick home if the accent is warm).
2. **Lens + light mood** — pick ONE and hold it site-wide. Roofing default:
   *"35mm, f/4, natural overcast or bright-but-not-harsh daylight, shot from the
   ground or a neighboring roofline, slight real imperfection."* Consistency of
   focal length + light is the single biggest anti-AI signal.
3. **What we depict** — the honest-subjects list above, ranked to THIS company's
   services (from `brand/offer.md` / the services in `CLAUDE.md` URL map). If he
   does metal roofing, lead with standing-seam scenes; if storm/insurance is the
   lane, lead with hail and post-storm repair scenes.
4. **The prompt recipe** — the realism formula in Step 2, frozen so every future
   prompt starts from it.

### 1c. Write the file

Write `brand/visual-style.md` using this skeleton (fill from 1a–1b; keep the
placeholders that aren't known yet, marked *(filled during onboarding)*):

```markdown
# [Company] — Visual Style Guide
_(filled during onboarding — palette/services pulled from brand/*.md)_

## Palette (diagrams + charts drawn in these)
- Primary: [--color-primary hex]   Accent: [--color-accent hex]   Ink: [text hex]
- System/site font for all diagram labels. No third-party fonts baked into images.

## Look (hold this across the whole site)
- Lens/light: 35mm, f/4, natural [overcast|bright daylight], ground or neighboring-roofline angle.
- Mood: calm, real, workmanlike. NOT dramatic, NOT glossy, NOT storm-lightning.
- Severity: modest/early only (a few lifted shingles, a faint stain) — never catastrophe.

## What we depict (ranked to [Company]'s services)
1. [lead service scene, e.g. architectural-shingle roof replacement in [City]]
2. [before/after of a [service] job]
3. [material close-up: [shingle|metal|tile]]
4. [honest work scene: crew mid tear-off, faces cropped]
5. [problem: modest [hail|leak|missing-shingle] condition]

## Prompt recipe (start every gen from this)
[paste the Step 2 realism recipe]

## Honesty line
Real roofs/homes/crews/materials only. NEVER a fabricated "our team" face, fake
certifications/badges/license numbers on screen, or fake reviews/ratings.
Real crew + real cert logos come from the owner, not from image generation.

## gen-image.mjs note
Script appends a hardcoded STYLE ("professional…clean…neutral") — don't double it
in prompts; trim scripts/gen-image.mjs line ~28 if outputs look plastic.
```

Report the path written and the one-line look decision. Do not deploy or commit —
the owner reviews first.

---

## Step 2 — The realism prompt recipe (freeze this)

Build every photo prompt from these five parts. This is what makes AI output read
as a real camera, not "AI art."

1. **Subject, concrete + local** — *what roof, what material, what condition,
   where.* "A two-story suburban home with weathered gray architectural asphalt
   shingles."
2. **The modest, real condition** — name ONLY the mild defect the copy describes.
   "a few shingles lifted at one corner near the ridge."
3. **Camera + lens** — "shot on 35mm, f/4."
4. **Real light** — "natural overcast daylight" or "bright but soft late-morning
   light," ground-level or neighboring-roofline angle.
5. **A touch of real imperfection** — "slight lens grain, ordinary residential
   street, a garden hose coiled by the porch."

**Drop these boosters (they cause the plastic fake look):** *professional,
ultrarealistic, hyper-detailed, 4K/8K, masterpiece, cinematic, clean, perfect,
award-winning.* (The script already appends "professional/clean" — that's why
you don't add more; ideally trim it, see the caveat above.)

**Also drop:** dramatic storm skies, golden-hour glow on a repair page, lightning,
spotlit-in-the-dark damage. Accuracy over drama.

**Model + size:** `fal-ai/flux/dev` for finals, `fal-ai/flux/schnell` for quick
drafts. Heroes → `landscape_16_9`. Squares/cards → `square_hd`. Match the size to
where it lands so `astro:assets` emits a clean srcset.

---

## Step 3 — Ready-to-run prompt templates

Copy, fill the `[brackets]` from `brand/visual-style.md` + the page, run. Filenames
are short, hyphenated, descriptive (image-SEO rule from the playbook).

### A. Roofing HERO (money/service/city page, above the fold)

Sells the outcome — a solid roof on a real home. The form sits over it in a split
hero, so keep the subject to one side / uncluttered.

```bash
node scripts/gen-image.mjs \
"A [two-story|single-story] [home style, e.g. brick ranch] home in a [City]-area \
neighborhood with a freshly [replaced|repaired] [architectural asphalt shingle|\
standing-seam metal] roof, viewed from the front yard, 35mm f/4, natural soft \
daylight, ordinary residential street, slight lens grain, real texture on the \
shingles" \
src/assets/images/[city-or-service]-roof-hero.webp landscape_16_9
```

- Alt text (set in the component, <125 chars): "Freshly replaced architectural
  shingle roof on a two-story [City] home."
- Repair page? Depict the *finished repair*, not a golden-hero new roof.

### B. BEFORE / AFTER — ONE split-screen image (never two)

The highest-impact local visual. **Generate a single image with an internal
divider showing the SAME roof/scene** — left damaged, right repaired, identical
angle/house/fixtures. Two separate generations never match and look fake. Add the
"Before/After" labels as CSS/SVG in the component, so the photo stays text-free.
Crop to a clean 2:1 or 16:9 so the divider sits center.

```bash
node scripts/gen-image.mjs \
"Split-screen before-and-after of the SAME [asphalt shingle] roof section on one \
[City]-area home, identical angle and house and gutters: LEFT side shows modest \
storm damage — a few missing and lifted shingles, exposed underlayment in one \
small patch; RIGHT side shows the same section fully repaired with matching new \
shingles and straight clean lines. 35mm f/4, natural overcast daylight, real \
texture, no text or labels in the image" \
src/assets/images/[service]-before-after.webp landscape_16_9
```

- **No text baked in** — labels are a component overlay.
- Keep damage MODEST on the left (a few shingles, one small exposed patch) — not
  a caved-in roof.
- Use in `BeforeAfter.astro` if the kit ships it; else a plain `<Picture>` with a
  CSS divider + labels.

### C. PROCESS DIAGRAM (service page steps / how-it-works)

The Information-Gain + AI-citation asset. **Prefer a hand-built branded SVG** over
an AI photo — it's on-brand, un-fakeable, earns links, and AI can read it. Draw it
in the brand palette with the system font, save to `public/images/diagrams/`, place
with `Figure.astro`.

Roofing "how a replacement works" flow (turn the page's text steps into this):

```
[1 Inspect]→[2 Tear-off old roof]→[3 Deck check + repair]→[4 Underlayment + drip edge]→[5 Shingles + flashing]→[6 Ridge vent + cleanup]
```

- Colors: fill/arrows in `--color-primary`, one `--color-accent` highlight, dark
  ink labels. Source any number in a caption.
- Save: `public/images/diagrams/roof-replacement-process.svg`. Alt: "Six-step roof
  replacement process from inspection to final cleanup."
- If you must use `gen-image.mjs` for a diagram (last resort), it will look drawn,
  not authoritative — the SVG is the right tool. Cost pages: the hero asset is a
  branded **cost-range chart** (SVG), not a photo.

---

## Step 4 — Technical / close-up mechanical shots (the caution)

Extreme close-ups of gear, fasteners, meters, complex assemblies, or anything with
a **readout or intricate mechanical detail** are where AI photos expose their wrong
detail (a nail through the wrong layer, a garbled moisture-meter screen, flashing
folded impossibly). Three fixes, in order of preference:

1. **Real free-licensed stock** for generic hardware (a coil nailer, a bundle of
   shingles, a moisture meter) — a real photo can't be wrong about a real object.
   If the kit ships `scripts/stock-image.mjs`, use it; otherwise Pexels/Openverse
   CC0. Stock is thin for specific residential roofing gear, so don't count on it.
2. **Compose around the failure point** with `gen-image.mjs`: ONE clean element,
   no screens/readouts ever, no complex multi-part assembly, shallow depth of
   field hiding the busy detail. "Close-up of a single new asphalt shingle held in
   a gloved hand, shallow focus, rest of frame soft."
3. **Skip the close-up** and use the honest wide work scene or the branded diagram
   instead — usually the better call anyway.

> Note: the current `gen-image.mjs` has **no `--commercial` flag** (some fleet
> playbooks mention one). Achieve the clean-marketing look by *composing around
> the failure points* per #2 above, not by a flag. If a `--commercial` flag or a
> `stock-image.mjs` gets added later, prefer them.

---

## Placement + tech (defer to the playbook — don't re-derive)

Counts per page type, LCP/CLS budgets, AVIF+WebP srcset, alt-text and
ImageObject-schema rules all live in **`docs/VISUAL-CONTENT-PLAYBOOK.md`** — read
its per-page-type table before building a page. The two rules worth repeating
because they're easy to break:

- **Photos go in `src/assets/images/…`** (so `astro:assets` emits responsive
  AVIF+WebP), NOT in `public/`. Diagrams (SVG) go in `public/images/diagrams/`.
- **Every image earns its place** — hero sells the outcome, before/after proves a
  result, diagram teaches a mechanism. A decorative "roof at sunset" with no job
  to do slows the page and gets skipped. Cut it.

---

## Anti-patterns to kill on sight

- Generating a fake crew face or a cert badge because the page "needs a trust
  signal." Real signals come from the owner. Flag it, don't fake it.
- Two separate before/after images. Always ONE split-screen.
- A catastrophe/horror-damage shot for a page whose copy describes a minor repair.
- Re-adding `professional / clean / ultrarealistic / 4K` to a prompt (the script
  already over-applies; you want it removed, not doubled).
- A dramatic golden-hour or storm-lightning hero. Calm, real daylight.
- Using `gen-image.mjs` for a process/cost visual when a branded SVG is the right,
  more authoritative, AI-citable asset.
- Skipping `brand/visual-style.md` and free-styling each prompt — that's how a site
  ends up looking like five different companies. Build the guide once; generate from it.
