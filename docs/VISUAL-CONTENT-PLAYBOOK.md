# Visual Content Playbook — SEO/AEO Lead-Gen Sites

> **How to use this.** Apply the *principles*, not any literal example. Translate every example to
> your own honest roofing subjects — real roofs, homes, crews at work, materials, before/afters (see
> your `CLAUDE.md` brand/voice + honesty line). This playbook governs every design build and the image
> step (gate 2) of the content-launch pipeline; the per-page-type spec must agree with your
> `scripts/audit.config.mjs` page types.

How to make a content + lead-gen site's imagery top-1%, by page type. Portable across the fleet;
feeds `docs/CONTENT-LAUNCH-SOP.md` (gate 2). Built from a deep-research pass (Google Search
Central, Nielsen Norman Group eyetracking, James Breeze gaze study, Orbit Media's blogging survey,
CXL, BuzzSumo, local-service standards, and 2026 GEO/AI-search guidance).

---

## The 3 load-bearing principles

**1. Images must carry information, not decorate.**
NN/g eyetracking: users *ignore* purely decorative "feel-good" images and fixate on text +
content-carrying images (real products/outcomes/process/data). Decorative filler is *worse than
nothing* — it's skipped AND it costs page speed. AI engines (ChatGPT/Perplexity/AI Overviews) can't
see pixels; they read alt text + cite charts/infographics that "organize facts visually."
→ Every image must do a job: show the **problem, outcome, process, data, or place**.
*Sources: NN/g "Photos as Web Content" (Tier 1); AltText.ai GEO 2026 (Tier 4). Confidence: High.*

**2. Match visual TYPE + DENSITY to the page's job.**
- Conversion pages (home/city/service): a hero that sells the **outcome**, form kept prominent
  (split hero), plus a few **proof** visuals (before/after, process, real local subject).
- Authority guides: high density + variety — BuzzSumo: an image every **75–100 words → 2× shares**.
  Mix photos + original diagrams + data viz + annotated callouts + comparisons.
- Cost/data pages: the hero asset is a **chart** (AI cites visuals that pair numbers with context).
*Sources: BuzzSumo 1M-article study; Orbit Media survey; CXL. Confidence: High (cadence: Medium —
it's a correlation, treat as a ceiling to aim toward, not a quota).*

**3. Authenticity + craft beat volume + polish.**
Real/authentic images convert **35–45% better** than stock (NN/g; HubSpot). "Too perfect / obviously
AI" triggers the *same* distrust as stock photos. Original branded **diagrams** are inherently
authentic, on-brand, un-fakeable, and earn **178% more links** (and AI citations).
→ Lead with original diagrams; use photoreal AI only for real subjects, crafted to not look AI.
*Sources: NN/g; Venngage/Visme infographic-link data; dual-coding theory (+323% comprehension).
Confidence: High.*

**Cross-domain mechanism (why):** dual-coding theory — the brain encodes text + relevant imagery on
two channels, so a content-carrying visual multiplies comprehension and retention. Decoration adds a
second channel with no signal.

**Boundary / steelman — when images HURT:** heavy images tank LCP (typography heroes load ~76%
faster; 1→3s load = +32% bounce). A hero image hurts a lead page if it's generic/stock, pushes the
form below the fold, or isn't optimized. So: information-carrying + authentic + performance-budgeted,
never decorative.

---

## Per-page-type image spec (counts · types · placement)

| Page type | Min visuals | Hero (above fold) | Required mix | Cadence |
|---|---|---|---|---|
| **Homepage** (conversion+IG) | 5–6 | **Split hero**: lead form + outcome/problem visual | hero · 1 original diagram (signature IG) · 1 before/after · process visual · 1 proof photo | ~1 per 200 words |
| **City** (money) | 4–5 | local home photo, form prominent | hero · **before/after** job · localized moisture diagram · (optional service-area map) | ~1 per 200 words |
| **Service** (money) | 4–5 | work-scene hero | hero · **before/after** for that service · **process/step diagram** (convert the text steps to a visual) · detail photo | ~1 per 200 words |
| **Cost** (data) | 3–4 | **branded cost-range CHART** (the IG asset) | cost chart · scope photo · "what drives cost" diagram · before/after | per section |
| **Guide** (authority) | **8–12** | topical hero photo | hero · **1–2 original diagrams/infographics** · a photo per H2 section · ≥1 data viz/comparison · ≥1 **annotated callout** (labeled arrows) · before/after | ~1 per 75–150 words |
| **Trust** (about/how) | 1–3 | establishing / process infographic | about: local establishing · how-it-works: **3-step infographic** | n/a |

**Visual-type taxonomy — when to use each:**
- **Hero photo** — set context + outcome in 3 seconds (the decision window).
- **Before/after** — the single highest-impact local-service visual; proof of result. **Generate it
  as ONE split-screen image** (left = before / damaged, right = after / repaired of the *same* scene),
  **never two separate AI photos** — two separate generations never match the same wall, angle, and
  fixtures, which breaks the illusion and looks fake. A single image with an internal divider reads as
  a genuine before/after. Add the "Before"/"After" labels as CSS/SVG overlays in the component, so the
  photo itself stays text-free.
- **Original diagram / cutaway** — explain a mechanism; the Information-Gain + link + AI-citation
  asset. Branded SVG. (Our moisture-hotspot diagram is the template.)
- **Data viz / chart** — turn numbers (cost ranges, %s) into an AI-citable figure.
- **Annotated callout** — a photo with labeled arrows ("← clogged condensate line"); teaches fast.
- **Process flow** — convert any numbered text steps into a visual.
- **Comparison visual** — side-by-side (black mold vs. other; white mold vs. efflorescence).

---

## Production: not looking AI (the craft rules)

1. **Original diagrams first.** Highest ROI, never "looks AI," fully on-brand, links + AI citations.
   Aim 1–2 per guide and 1 per money page where a mechanism/number exists.
2. **Photoreal AI — prompt for real photography, not "AI art":**
   - Specify **camera/lens/lighting** ("35mm, f/2.8, overcast window light") and **slight
     imperfection** (real wear, natural clutter).
   - **Drop** the boosters that cause the plastic look: *professional, ultrarealistic, 4K/8K,
     masterpiece, clean, hyper-detailed.* These push an idealized fake aesthetic.
   - Vary angle/composition; avoid magazine-perfect symmetry.
   - Use the quality model for finals (e.g. `fal-ai/flux-pro/v1.1`), schnell only for drafts.
   - **Consistency system**: one focal length + palette + lighting mood across the whole site.
3. **Before/after** for the service category — prompt fal.ai for a **single split-screen image of the
   same scene** (e.g. "split-screen before and after of the same wall, left side mold-damaged and
   stained, right side cleaned, dried, and repainted, identical angle and fixtures"), **not two
   separate images** that won't match. Overlay the Before/After labels in the component (CSS), keeping
   the generated photo itself free of text. Crop to a clean 2:1 or 16:9 so the divider sits center.
4. **Honesty (YMYL):** real homes/mold/work/equipment only; no fabricated team or faces; no fake
   review/rating overlays.

---

## Technical spec (image SEO · AEO · performance)

- **Responsive, modern formats:** serve **AVIF + WebP** with `srcset`/`sizes` via `<picture>` (Astro
  `astro:assets` `<Image>`/`<Picture>`). Single fixed-width `<img>` is a miss.
- **LCP:** hero `fetchpriority="high"` + `loading="eager"` + `<link rel=preload>`; everything else
  `loading="lazy"`. Keep hero < ~150KB AVIF.
- **CLS:** always explicit `width`/`height` (or aspect-ratio).
- **Alt text:** descriptive, entity-rich, in-context, < 125 chars; no keyword stuffing. (Highest-
  leverage GEO signal — AI reads alt as the image's "proof".)
- **Filenames:** short, descriptive, hyphenated (`phoenix-attic-ac-condensate-mold.webp`).
- **Captions:** Google extracts captions/titles for image context — use them to add a fact.
- **ImageObject schema** on hero/featured images + diagrams; set `primaryImageOfPage`; keep `og:image`.
- **Image sitemap:** nest `<image:image>` entries so crawlers find them.

*Sources: Google Search Central "Image SEO" (Tier 1, official); web.dev image perf; AltText.ai GEO.*

---

## Sources
- Nielsen Norman Group — *Photos as Web Content*; decorative-image eyetracking (Tier 1).
- Google Search Central — *Image SEO best practices* (Tier 1, official).
- James Breeze (2009) — gaze-cueing eyetracking; viewers follow a subject's gaze toward the CTA (Tier 1).
- Orbit Media / Andy Crestodina — annual blogging survey + blog-image best practices (Tier 1–2).
- CXL — images & conversion (Tier 2).
- BuzzSumo — 1M-article study: image every 75–100 words → 2× shares (Tier 3–4).
- Visme/Venngage — infographics earn ~178% more links; dual-coding +323% comprehension (Tier 4).
- Local-service standards — before/after + real work photos, avoid stock (Tier 4).
- AltText.ai / Venngage — GEO: alt text + charts as AI-citation signals, 2026 (Tier 4).
