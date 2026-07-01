---
name: astro-cloudflare-seo
description: >
  The technical build methodology for this roofing site: Astro 5 (static) on
  Cloudflare Workers. Covers project setup, file architecture, performance (LCP/CLS,
  self-hosted fonts, AVIF/WebP images), on-page SEO (canonical, robots, sitemap, OG),
  the JSON-LD schema graph built from src/utils/schema.ts (LocalBusiness/RoofingContractor
  with REAL NAP, Service, Organization, WebSite, Article, BreadcrumbList, FAQPage, and
  aggregateRating ONLY when real reviews exist), AEO answer-first content structure, and
  deploy via wrangler. Use this skill when starting the project, building or editing ANY
  page or component, adding schema, fixing performance, or deploying. It agrees with
  scripts/audit.config.mjs (the per-business page-type/schema gate). Current as of mid-2026.
---

# Astro + Cloudflare + SEO/AEO — Roofing Site Build Skill

This is the technical foundation for [Company]'s roofing site. It is a **real local
business** — real crew, real phone, real address or service-area, real reviews earned
over time. Everything here builds a fast, findable site that Google's map pack, organic
search, and AI search all trust. It is NOT a rank-and-rent or a lead-broker: use real
trust signals fully; never fabricate one you have not earned (see "The honesty line in
schema" below).

Three layers, all connected:
1. **Foundation** — Astro 5 static, Cloudflare Workers deploy.
2. **Performance** — Core Web Vitals (LCP / INP / CLS), image + font optimization.
3. **Discoverability** — SEO architecture, the schema graph, AEO answer-first content.

**This skill agrees with `scripts/audit.config.mjs`** (the per-business gate). When you
build a page, its type, required schema nodes, and word floor are defined there — this
skill tells you HOW to satisfy them. If the two ever disagree, the config wins for what's
*required*; fix this skill.

Placeholders like `[Company]`, `[City]`, `[State]`, `[service-area]`, `[phone]`,
`[domain]` are filled during onboarding (the `onboarding-guide` / `brand-strategy`
skills). Concrete roofing examples throughout show the pattern.

---

## PHASE 0 — Bootstrap (once per project)

Most non-technical owners never see this phase — the `onboarding-guide` walks them
through Node, Cloudflare, and the domain in plain language. This section is what **you
(Claude)** run under the hood.

### 0A — Local environment check
```bash
node --version    # need 18+, LTS in mid-2026 is 22.x
npm --version     # need 10+
git --version
```

### 0B — Scaffold with C3 (the current, correct path)
Cloudflare's `create-cloudflare` ("C3") scaffolds an Astro project **pre-configured for
Workers**, installs dependencies, and offers to deploy. Green-field, one command:

```bash
npm create cloudflare@latest -- [project-name] --framework=astro
# e.g. npm create cloudflare@latest -- summit-roofing --framework=astro
```

Choose **static output** — a local roofing site is content + a lead form; it needs no
server rendering at build time. (Add SSR later only if a live API/form endpoint is
required — see 1B.)

**If the directory already has seed files** (this kit ships a `CLAUDE.md`, `scripts/`,
`.claude/`, etc.), do NOT run C3 into it — `npm create` in a non-empty directory has
destructive failure modes. Instead write `package.json` directly (versions in 1A), run
`npm install`, then write `astro.config.mjs`, `wrangler.jsonc`, `tsconfig.json`, and the
file tree from 1C.

### 0C — Cloudflare is Workers, NOT Pages (breaking change — internalize this)
Cloudflare recommends **Workers for all new projects**, and the Astro Cloudflare adapter
**dropped Pages deployment support**. Any tutorial that says `wrangler pages deploy` or
mentions a Pages project is the dead path. This skill uses Workers only.
- Astro → Cloudflare: https://docs.astro.build/en/guides/deploy/cloudflare/
- Pages→Workers migration: https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/

### 0D — gitignore + `.claude/` policy
```bash
[ -f gitignore ] && mv gitignore .gitignore   # git only honors the DOTTED name
```
`.gitignore` must include `node_modules/`, `dist/`, `.astro/`, `.wrangler/`, `.env*`.
Use a **selective** `.claude/` ignore, never a blanket one — the project's skills, agents,
and slash commands live under `.claude/` and MUST be committed so the setup is shareable:
```gitignore
# ignore personal/ephemeral only:
.claude/settings.local.json
# commit the rest of .claude/ (skills, agents, commands)
```

### 0E — `public/.assetsignore` (MANDATORY on Astro 5 + Workers, if using SSR)
When any route opts into SSR, the adapter emits `_worker.js/` and `_routes.json` inside
`dist/`, and the asset uploader tries to upload the worker bundle as a static asset — the
first deploy fails with *"Uploading a Pages `_worker.js` directory as an asset."* Prevent it:
```
# public/.assetsignore
_worker.js
_routes.json
```
Add it during scaffold, not after the failure. (Pure-static sites with no SSR route don't
strictly need it, but adding it is harmless and future-proofs the first live form.)

### 0F — Pre-flight checklist
- [ ] Node ≥ 18, npm ≥ 10, git present
- [ ] Scaffolded via C3 (green-field) OR manual scaffold (seeded dir)
- [ ] `gitignore` → `.gitignore`; ignores build/env dirs; selective `.claude/` pattern
- [ ] `public/.assetsignore` present (contains `_worker.js` + `_routes.json`)
- [ ] `site:` set in `astro.config.mjs` to the real `https://[domain]`

---

## PHASE 1 — Config & file architecture

### 1A — package.json versions (mid-2026 working set)
Pin the adapter to the version compatible with the Astro major you target — the adapter
trails the framework by one major. Verify before pinning:
```bash
npm view @astrojs/cloudflare@latest peerDependencies   # required Astro range
npm view astro@latest version
npm view wrangler@latest version
```
Working Astro 5 combination:
```json
{
  "dependencies": {
    "astro": "^5.18.0",
    "@astrojs/cloudflare": "^12.6.7",
    "@astrojs/sitemap": "^3.7.0",
    "sharp": "^0.34.0"
  },
  "devDependencies": {
    "@astrojs/check": "^0.9.4",
    "@types/node": "^22.10.0",
    "typescript": "^5.7.0",
    "wrangler": "^4.0.0"
  }
}
```
**Pin `wrangler@^4`, not `^3`** — Cloudflare's build pulls the latest major; a `^3` local
pin drifts from a `^4` remote and causes deploy churn.

### 1B — astro.config.mjs (canonical)
```javascript
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://[domain]',      // REQUIRED — canonical URLs + sitemap. e.g. https://summitroofingboise.com
  output: 'static',              // static by default; routes opt into SSR per-file
  adapter: cloudflare({
    imageService: 'compile',
    platformProxy: { enabled: true },
  }),
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      filter: (page) => !page.includes('/thank-you') && !page.includes('/404'),
    }),
  ],
  image: { service: { entrypoint: 'astro/assets/services/sharp' } },
  build: { inlineStylesheets: 'auto' },
  vite: { build: { cssCodeSplit: true } },
});
```
**`output: 'static'`** — Astro 5 removed `hybrid`. Pages prerender at build; a single route
opts into SSR with `export const prerender = false` at the top of the file. A static roofing
site with a form that posts to a Worker uses SSR on exactly ONE file:
`src/pages/api/submit-lead.ts`. Everything else is static HTML — zero-JS, fastest possible.
Forget `prerender = false` on that API route and the form silently breaks (it prerenders to
static HTML with no handler).

### 1C — File structure (don't deviate)
```
[project]/
├── src/
│   ├── pages/
│   │   ├── index.astro                  # Homepage — "roofing [city]"
│   │   ├── 404.astro
│   │   ├── robots.txt.ts                # generated robots.txt (Phase 6)
│   │   ├── [service].astro or fixed service routes   # /roof-replacement/ etc.
│   │   ├── [city].astro                 # /roofing-[city]/ service-area pages
│   │   └── guides/                      # /guides/* authority content
│   ├── content/
│   │   ├── config.ts                    # Zod-validated collections
│   │   └── guides/                      # guide markdown/mdx
│   ├── components/
│   │   ├── seo/  BaseHead.astro  Schema.astro  Breadcrumbs.astro
│   │   ├── ui/   LeadForm.astro  CTAPrimary.astro  ReviewStars.astro
│   │   └── layout/  Header.astro  Footer.astro
│   ├── layouts/  BaseLayout.astro  GuideLayout.astro  ServiceLayout.astro  CityLayout.astro
│   ├── styles/   global.css (tokens)  typography.css
│   ├── assets/   images/  (processed by astro:assets → AVIF/WebP)
│   └── utils/    schema.ts  seo.ts
├── public/       fonts/ (woff2)  images/ (unprocessed, e.g. OG, diagrams)  .assetsignore
├── astro.config.mjs   tsconfig.json   wrangler.jsonc   package.json
└── scripts/      audit.config.mjs  seo-audit.mjs  validate-build.mjs
```

### 1D — Content collections (src/content/config.ts)
```typescript
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    publishDate: z.date(),
    lastModified: z.date().optional(),
    author: z.string().default('[Company] Team'),   // real named author once one exists
    category: z.enum(['maintenance', 'cost', 'storm-insurance', 'materials', 'local']),
    primaryKeyword: z.string(),
    image: z.object({ src: z.string(), alt: z.string() }).optional(),
    draft: z.boolean().default(false),
    noIndex: z.boolean().default(false),
  }),
});

export const collections = { guides };
```

### 1E — CSS / fonts / tokens (three rules that each caused a real defect)
1. **Never hardcode hex or sizes** — every color/size comes from a CSS custom property in
   `global.css`. Undefined tokens fail *silently* (the browser drops the whole declaration,
   so a padding change "does nothing"). Before shipping CSS, grep for tokens outside your
   defined set.
2. **Self-host fonts; NEVER `@import` Google Fonts.** A render-blocking
   `@import url('https://fonts.googleapis.com/...')` delays first paint. Download the woff2
   (latin subset; a variable font covers its weight range in one file), declare `@font-face`
   with `font-display: swap`, and `<link rel="preload" ... crossorigin>` the above-the-fold
   face in BaseHead. Build check: `grep -rl "fonts.googleapis.com" dist/` returns nothing.
3. **Color contrast ≥ WCAG AA.** A bright brand accent (many roofers pick a strong red or
   orange) is a **fill / large-decor color only** if it fails AA as small text. Use a darker
   ink token for accent *text*, and make the primary CTA button a high-contrast fill + white
   text. Compute contrast from the token hex before using a color on text.

---

## PHASE 2 — BaseHead (the `<head>` foundation)

Every page's `<head>` runs through `BaseHead.astro`. Never add meta tags directly to pages.

```astro
---
// src/components/seo/BaseHead.astro
interface Props {
  title: string;
  description: string;
  image?: string;
  canonicalURL?: string;
  noIndex?: boolean;
  type?: 'website' | 'article';
  publishDate?: Date;
  lastModified?: Date;
  author?: string;
}
const {
  title, description,
  image = '/images/og-default.jpg',
  canonicalURL = Astro.url.href,
  noIndex = false, type = 'website',
  publishDate, lastModified, author,
} = Astro.props;

const siteTitle = '[Company]';                      // e.g. 'Summit Roofing'
const fullTitle = title === siteTitle ? title : `${title} | ${siteTitle}`;
const siteURL = Astro.site ?? 'https://[domain]';
const resolvedImage = new URL(image, siteURL).toString();
---
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="generator" content={Astro.generator} />

<title>{fullTitle}</title>
<meta name="description" content={description} />
<link rel="canonical" href={canonicalURL} />

{noIndex
  ? <meta name="robots" content="noindex, nofollow" />
  : <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />}

<!-- Open Graph -->
<meta property="og:type" content={type} />
<meta property="og:url" content={canonicalURL} />
<meta property="og:title" content={fullTitle} />
<meta property="og:description" content={description} />
<meta property="og:image" content={resolvedImage} />
<meta property="og:site_name" content={siteTitle} />

<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content={fullTitle} />
<meta name="twitter:description" content={description} />
<meta name="twitter:image" content={resolvedImage} />

<!-- Article-specific -->
{type === 'article' && publishDate && <meta property="article:published_time" content={publishDate.toISOString()} />}
{type === 'article' && lastModified && <meta property="article:modified_time" content={lastModified.toISOString()} />}
{type === 'article' && author && <meta property="article:author" content={author} />}

<!-- Self-hosted fonts — preload the above-the-fold face -->
<link rel="preload" as="font" type="font/woff2" href="/fonts/[body-font]-variable.woff2" crossorigin />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
```
The audit checks `title`, `desc`, `canon`, `og`, and `ogimg` on nearly every page type —
BaseHead satisfies all five for free. Pass a real per-page `title`, `description`, and OG
`image` and the page passes those gates.

---

## PHASE 3 — The schema graph (built from src/utils/schema.ts — never inline JSON-LD)

Schema is generated by helper functions in `src/utils/schema.ts` and injected by one
component. **Never hand-write `<script type="application/ld+json">` in a page** — inline
schema gets overwritten/stripped when a layout regenerates schema at build time, and it
drifts out of sync. The helper is the single source of truth.

### What still earns rich results (2026)
- **Article** — author, date in SERP.
- **BreadcrumbList** — readable path instead of raw URL.
- **Organization** — knowledge-panel / business info.
- **LocalBusiness / RoofingContractor** — the **map pack**, hours, address, phone, star
  rating. For a local roofer this is the #1 lead driver; use it fully with REAL data.

### What helps AI citation but NOT Google rich results
- **FAQPage** — Google removed FAQ rich results (May 2026); still valuable for ChatGPT /
  Perplexity parsing. Keep implementing it (the audit requires it on guide/cost pages) — just
  don't promise the owner FAQ accordions in Google.

### The honesty line IN schema (read before adding a single node)
This is a real business, so real trust signals belong in schema. But schema is a machine-
readable claim to Google — a false claim here is a fast track to a manual penalty.
- **Emit when REAL:** real business name, real address (or service-area with no street
  address if he works out of a truck), real `[phone]`, real hours, real GAF/Owens Corning
  certification (as `hasCredential` / `award`), real warranty terms, and real
  `aggregateRating` + `Review` **only** for reviews that genuinely exist on Google.
- **NEVER emit:** `aggregateRating` / `Review` for reviews you don't have yet, invented
  license numbers or certifications, a fake street address, fake "X years in business," or a
  fabricated team. A brand-new roofer with **0 reviews** simply **omits** `aggregateRating`
  and leads on certifications + warranty + real photos, then adds the rating node the day real
  reviews exist. The `aggregateRating` field below is **conditional on real data** for exactly
  this reason.
- **Insurance ethics (hard line):** schema and copy never state or imply you waive/absorb a
  customer's deductible or guarantee an insurer's claim decision. You guarantee your own
  workmanship, pricing transparency, and timeline. This holds everywhere insurance is mentioned.

### Schema injector (src/components/seo/Schema.astro)
```astro
---
interface Props { schemas: object[]; }
const { schemas } = Astro.props;
---
{schemas.map(schema => (
  <script type="application/ld+json" set:html={JSON.stringify(schema)} />
))}
```

### Schema helpers (src/utils/schema.ts)
```typescript
export const siteURL = 'https://[domain]';

// ── Real business identity (filled during onboarding) ──────────────────────────
export const BIZ = {
  name: '[Company]',                       // 'Summit Roofing'
  legalName: '[Legal Name LLC]',
  phone: '[phone]',                        // '+1-208-555-0142' — REAL number
  email: '[email]',
  // Address: include the FULL block ONLY if he has a real business address.
  // Truck-based / service-area only → OMIT streetAddress and use areaServed alone.
  address: {
    streetAddress: '[street]',             // omit entirely if none
    addressLocality: '[City]',             // 'Boise'
    addressRegion: '[State]',              // 'ID'
    postalCode: '[zip]',
  },
  areaServed: ['[City]', '[nearby town]', '[nearby town]'],  // LocalBusiness service-area
  hours: '[e.g. Mo-Fr 07:00-18:00]',
  priceRange: '$$',
  geo: { lat: 0, lng: 0 },                 // real coords if known
};

// aggregateRating: PASS THIS ONLY WHEN REAL REVIEWS EXIST. Leave undefined otherwise.
export const REVIEWS: { ratingValue: number; reviewCount: number } | undefined = undefined;
// e.g. once real: { ratingValue: 4.9, reviewCount: 63 }

// Real manufacturer certifications the owner actually holds. Empty until verified.
export const CERTIFICATIONS: string[] = [];   // e.g. ['GAF Master Elite', 'Owens Corning Preferred']

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteURL}/#organization`,
    "name": BIZ.name,
    "url": siteURL,
    "logo": { "@type": "ImageObject", "url": `${siteURL}/images/logo.svg` },
    "telephone": BIZ.phone,
    "sameAs": [],   // real GBP, Facebook, GAF profile URLs once they exist (never [] with junk)
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteURL}/#website`,
    "url": siteURL,
    "name": BIZ.name,
    "publisher": { "@id": `${siteURL}/#organization` },
  };
}

// The map-pack node. Use RoofingContractor (a subtype of LocalBusiness / HomeAndConstructionBusiness).
// This asserts "[Company] IS this real local business" — true here, so use it fully.
export function localBusinessSchema({ pageURL }: { pageURL: string }) {
  const hasStreet = Boolean(BIZ.address.streetAddress && BIZ.address.streetAddress !== '[street]');
  return {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "@id": `${siteURL}/#localbusiness`,
    "name": BIZ.name,
    "url": pageURL,
    "telephone": BIZ.phone,
    "priceRange": BIZ.priceRange,
    ...(hasStreet && {
      "address": {
        "@type": "PostalAddress",
        "streetAddress": BIZ.address.streetAddress,
        "addressLocality": BIZ.address.addressLocality,
        "addressRegion": BIZ.address.addressRegion,
        "postalCode": BIZ.address.postalCode,
        "addressCountry": "US",
      },
    }),
    "areaServed": BIZ.areaServed.map(name => ({ "@type": "City", "name": name })),
    "openingHours": BIZ.hours,
    ...(BIZ.geo.lat !== 0 && { "geo": { "@type": "GeoCoordinates", "latitude": BIZ.geo.lat, "longitude": BIZ.geo.lng } }),
    // Real certifications only:
    ...(CERTIFICATIONS.length > 0 && {
      "hasCredential": CERTIFICATIONS.map(c => ({ "@type": "EducationalOccupationalCredential", "name": c })),
    }),
    // Real reviews ONLY — omitted entirely when REVIEWS is undefined:
    ...(REVIEWS && {
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": REVIEWS.ratingValue,
        "reviewCount": REVIEWS.reviewCount,
      },
    }),
  };
}

// One Service node per offering, used on service + city pages.
export function serviceSchema({ name, description, pageURL }:
  { name: string; description: string; pageURL: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageURL}#service`,
    "serviceType": name,                    // 'Roof Replacement', 'Storm Damage Repair'
    "name": name,
    "description": description,
    "provider": { "@id": `${siteURL}/#localbusiness` },
    "areaServed": BIZ.areaServed.map(n => ({ "@type": "City", "name": n })),
  };
}

export function articleSchema({ title, description, url, publishDate, lastModified, author, image }:
  { title: string; description: string; url: string; publishDate: Date;
    lastModified?: Date; author?: string; image?: string; }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    "headline": title,
    "description": description,
    "url": url,
    "datePublished": publishDate.toISOString(),
    "dateModified": (lastModified ?? publishDate).toISOString(),
    "author": { "@type": "Person", "name": author ?? `${BIZ.name} Team`, "url": `${siteURL}/about/` },
    "publisher": { "@id": `${siteURL}/#organization` },
    ...(image && { "image": { "@type": "ImageObject", "url": image } }),
    "isPartOf": { "@id": `${siteURL}/#website` },
  };
}

export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, i) => ({
      "@type": "ListItem", "position": i + 1, "name": item.name, "item": item.url,
    })),
  };
}

// FAQPage — AI-citation value only (no Google rich results since May 2026).
export function faqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question", "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer },
    })),
  };
}
```

### Which nodes each page type carries (matches `scripts/audit.config.mjs` → `SCHEMA_REQ`)
The audit HARD-FAILS a page if a required node is missing. Build to this table.

| Page type   | Route example                | Required schema nodes                          |
|-------------|------------------------------|------------------------------------------------|
| `home`      | `/`                          | `Organization`, `WebSite`                      |
| `service`   | `/roof-replacement/`         | `Service`, `LocalBusiness`, `BreadcrumbList`   |
| `city`      | `/roofing-boise/`            | `Service`, `LocalBusiness`, `BreadcrumbList`   |
| `cost`      | `/roof-replacement-cost/`    | `Article`, `BreadcrumbList`, `FAQPage`         |
| `guide`     | `/guides/roof-hail-damage/`  | `Article`, `BreadcrumbList`, `FAQPage`         |
| `guidehub`  | `/guides/`                   | `BreadcrumbList`                               |
| `info`      | `/about/`, `/contact/`       | `BreadcrumbList`                               |

> **Note on `LocalBusiness`:** `RoofingContractor` is a subtype of `LocalBusiness`, so it
> satisfies the audit's `LocalBusiness` requirement while being more specific. For THIS
> business the `LocalBusiness`/map-pack node is required on service + city pages and is a
> feature — unlike a lead-broker site, where it would be omitted. Use it.

Usage per page type:
```astro
<!-- Homepage -->
<Schema schemas={[organizationSchema(), websiteSchema(), localBusinessSchema({ pageURL: siteURL })]} />

<!-- Service page (e.g. /roof-replacement/) -->
<Schema schemas={[
  serviceSchema({ name: 'Roof Replacement', description, pageURL: currentURL }),
  localBusinessSchema({ pageURL: currentURL }),
  breadcrumbSchema([{ name: 'Home', url: siteURL }, { name: 'Roof Replacement', url: currentURL }]),
]} />

<!-- City / service-area page (e.g. /roofing-boise/) -->
<Schema schemas={[
  serviceSchema({ name: `Roofing in ${city}`, description, pageURL: currentURL }),
  localBusinessSchema({ pageURL: currentURL }),
  breadcrumbSchema([{ name: 'Home', url: siteURL }, { name: `${city} Roofing`, url: currentURL }]),
]} />

<!-- Guide / cost page -->
<Schema schemas={[
  articleSchema({ title, description, url: currentURL, publishDate, lastModified }),
  breadcrumbSchema([{ name: 'Home', url: siteURL }, { name: 'Guides', url: `${siteURL}/guides/` }, { name: title, url: currentURL }]),
  faqSchema(pageFAQs),
]} />
```

---

## PHASE 4 — URL architecture & internal linking

URLs are permanent. Get them right first.
- All lowercase, hyphens only: `/roof-replacement/` not `/RoofReplacement`.
- Keyword in the path, no IDs: `/roofing-boise/` not `/cities/id/12`.
- Trailing slash consistent (this kit uses trailing slash — the audit matchers expect it).
- No page more than 3 clicks from the homepage. No dynamic query params in indexable URLs.

Roofing site map:
```
/                              Homepage — "roofing [city]"
/roof-replacement/            Service
/roof-repair/                 Service
/storm-damage-repair/         Service
/gutter-installation/         Service
/roof-inspection/             Service
/roofing-[city]/              Service-area pages (/roofing-boise/, /roofing-meridian/)
/roof-replacement-cost/       Cost (high-intent traffic)
/guides/                      Guide hub
/guides/[topic]/              Guides (roof-hail-damage, when-to-replace-a-roof, ...)
/about/  /contact/  /reviews/  /thank-you/  /404
```

**Internal linking (the authority funnel):**
- Homepage links to every service + active city page + the guide hub.
- Service/city pages link to the most relevant guide(s) — one-directional (money → guide is
  fine; guides funnel authority back to ONE most-relevant money page).
- City pages do NOT link each other.
- Guides link back to `/guides/` and contextually to the single most-relevant service or city.
- Footer links all services + cities sitewide (baseline internal-link layer).
- Anchor text = the target's keyword ("roof replacement in Boise"), never "click here."
- The audit's `links` check fails a page with too few internal links — every money page and
  guide needs at least a couple of real contextual links plus the footer.

---

## PHASE 5 — AEO answer-first content

Structure content so both Google and AI engines can extract and cite it. The audit's
`answer` check enforces the answer block on every substantive page type.

### The answer-first format (non-negotiable)
```markdown
# [Primary keyword as H1 — a question or clear statement]

[ANSWER BLOCK — 40–60 words, directly answers the H1. Neutral, factual, no marketing
voice. This is what AI engines extract first — the majority of AI-Overview citations come
from the first ~30% of the page. Include the primary keyword naturally.]

## [H2 — next question or topic]
...
```

**Worked roofing example:**
```markdown
# How Much Does a Roof Replacement Cost in Boise?

A full roof replacement in Boise typically runs $8,500–$18,000 for an average single-family
home, depending on roof size, pitch, material (asphalt shingle vs. metal), and tear-off of
the old roof. Asphalt shingle is the low end; standing-seam metal the high end. Most homes
land near $12,000. Storm-damage work may be partly covered by insurance.

## What drives the price up or down?
...
```
The insurance line stays honest — "may be partly covered," never "we'll get your claim
approved" or "we cover your deductible."

### Heading rules
- One `H1` per page = the primary keyword; question format for informational pages.
- `H2`s are questions or clear topics (they become "People Also Ask" candidates):
  `How long does a roof replacement take?`, `Does insurance cover storm damage to my roof?`,
  `Asphalt shingles or metal — which lasts longer?`
- Never skip levels (H1 → H3).

### E-E-A-T signals (real business = real advantage)
- **Author byline** on guides — a real name once one exists; `[Company] Team` as a start.
- **Published + last-modified dates** visible on the page (not just in schema).
- **Cite primary sources** for factual claims — manufacturer spec sheets (GAF/Owens Corning),
  IBHS/FEMA storm data, local building-code pages.
- **Real specifics** — "$12,000 for a 2,000 sq ft Boise home," not "prices vary."
- **Real photos** — the owner's actual before/after job photos are the single biggest
  E-E-A-T asset a real roofer has. Use them (with descriptive alt text), never stock-only.

---

## PHASE 6 — Deploy (Cloudflare Workers via wrangler)

### wrangler.jsonc — static site (default)
```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "[project-name]",
  "compatibility_date": "2026-07-01",
  "assets": { "directory": "./dist" },
  "observability": { "enabled": true }
}
```
When a route uses SSR (the lead-form API), switch to the worker-entry form:
```jsonc
{
  "name": "[project-name]",
  "main": "./dist/_worker.js/index.js",   // full path — the adapter emits a _worker.js/ DIRECTORY
  "compatibility_date": "2026-07-01",
  "compatibility_flags": ["nodejs_compat"],
  "assets": { "binding": "ASSETS", "directory": "./dist", "not_found_handling": "404-page" }
}
```
`not_found_handling: "404-page"` (NOT `"single-page-application"`) — this is a multi-page
site with a real `/404.astro`; SPA mode would route every 404 through the homepage and wreck
SEO.

### Commands
```bash
npm run build              # astro build → dist/
npx wrangler dev           # local preview on Cloudflare's runtime
npx wrangler deploy        # first deploy triggers a browser OAuth login (owner does it once)
```
First deploy lands the site at a free `https://[project].<subdomain>.workers.dev` — a real
live site in minutes, before the domain is even attached. Show the owner; it's a real win.

### Custom domain — audit DNS first (silent-failure trap)
Because the domain is registered in the same Cloudflare account, connecting it is near-zero-
config: dash → **Workers & Pages → [worker] → Settings → Domains & Routes → Add → Custom
Domain** → enter `[domain]` and `www`. Cloudflare auto-creates DNS + the SSL cert.

But if the zone already has a conflicting A/AAAA/CNAME on apex or `www` (parking page, old
host), the managed record is shadowed and the site keeps resolving to the old destination —
**with no error**. Audit first:
```bash
dig +short [domain]
dig +short www.[domain]
# In the dashboard: zone → DNS → Records. Remove any conflicting apex/www record before adding.
```
Verify after: `curl -I https://[domain]` must return `200` and `server: cloudflare`.

### robots.txt + the Cloudflare "Managed robots.txt" trap
Serve your own permissive robots.txt (`src/pages/robots.txt.ts`):
```typescript
import type { APIRoute } from 'astro';
export const GET: APIRoute = ({ site }) => {
  const siteURL = site ?? 'https://[domain]';
  return new Response(
`User-agent: *
Allow: /
Disallow: /api/
Disallow: /thank-you/

Sitemap: ${siteURL}sitemap-index.xml`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
```
Cloudflare can **inject** AI-bot blocks on top of your file via **AI Crawl Control → Signals
→ "Managed robots.txt"** (separate from the WAF "Block AI bots" toggle). On an AEO/AI-search
site that silently blocks the crawlers you're optimizing for. Verify after every deploy or
Cloudflare config change:
```bash
curl -s https://[domain]/robots.txt | grep -c "Cloudflare Managed Content"   # must be 0
```
If non-zero: dashboard → zone → AI Crawl Control → Signals → turn **Managed robots.txt** off.

### Post-deploy smoke test
```bash
# 1. root responds
curl -sI https://[domain] | head -1                              # expect HTTP/2 200
# 2. schema present
curl -s https://[domain] | grep -c 'application/ld+json'         # expect >= 2 (Organization + WebSite)
# 3. if a lead form posts to a Worker, round-trip it (Origin header REQUIRED — the API
#    validates Origin and returns 403 without it):
curl -s -X POST https://[domain]/api/submit-lead \
  -H "Content-Type: application/json" -H "Origin: https://[domain]" \
  -d '{"name":"Smoke Test","phone":"5555550100","email":"smoke@example.com","service":"Roof Repair","zip":"83702"}'
```

---

## PHASE 7 — Performance checklist (run before every deploy)

**Core Web Vitals targets (Google "Good," measured at 75th percentile of real users):**
- **LCP** ≤ 2.5 s · **INP** ≤ 200 ms · **CLS** ≤ 0.1
Verify in Google Search Console after deploy; Lighthouse and real-user (CrUX) data can differ.

**Images — AVIF/WebP via `astro:assets`:** put source images in `src/assets/images/` (NOT
`public/`) so Astro emits responsive AVIF + WebP with srcset. Every `<Image>` needs explicit
`width`/`height` (prevents CLS). Hero image gets `fetchpriority="high"` + `loading="eager"`;
below-fold images `loading="lazy"`.
```astro
---
import { Image } from 'astro:assets';
import heroImg from '../assets/images/boise-roof-replacement-hero.jpg';
---
<Image src={heroImg} alt="New asphalt-shingle roof on a Boise ranch home"
  width={1536} height={864} fetchpriority="high" loading="eager" />
```
Real job photos are the best hero. Use honest subjects only — real roofs, real crew, real
before/after — never a fabricated team.

**LCP:** hero preloaded/priority; fonts preloaded + self-hosted; identify the LCP element in
Lighthouse and make sure it's not lazy-loaded.
**CLS:** every image has width+height; `font-display: swap`; no content injected above the
fold (cookie banners use `position: fixed` with reserved space).
**INP:** Astro ships zero JS by default — preserve it. Interactive bits use `client:visible`
/ `client:idle`; analytics loads `async`/`defer`; nothing render-blocking in `<head>`.

---

## PHASE 8 — Ship checklist (must pass before "done")

**SEO:** title < 60 chars with keyword · description 140–160 chars · one H1 with keyword ·
canonical correct · unique title+description per page · descriptive internal-link anchors ·
breadcrumbs match `BreadcrumbList`.

**Schema (matches `audit.config.mjs` → `SCHEMA_REQ` / `REQ`):** required nodes present per
the Phase 3 table · generated from `src/utils/schema.ts` (no inline JSON-LD) · `LocalBusiness`/
`RoofingContractor` on home/service/city with REAL NAP · `aggregateRating` present **only if
real reviews exist** (else omitted) · no schema for content not visible on the page · FAQPage
treated as AI-citation-only.

**AEO:** 40–60-word answer block right after H1 · question-format H2s · visible byline +
published/modified dates on guides · factual claims cited to primary sources.

**Honesty / ethics:** no fabricated reviews, ratings, certifications, license numbers, address,
or team · no `aggregateRating` without real reviews · every insurance page states you do NOT
waive/absorb the deductible and do NOT guarantee the insurer's decision — only your own
workmanship, pricing, and timeline.

**Deploy:** `wrangler.jsonc` set · robots.txt live and free of the Cloudflare Managed block ·
`sitemap-index.xml` live · custom 404 exists · secrets in Cloudflare (never in code/`wrangler.jsonc`)
· `curl -I` returns 200 + `server: cloudflare` · run `npm run gate` (seo-audit + validate-build)
— the gate blocks a deploy if any page fails its required checks.

---

## This skill is complete on its own
Everything above is what you need to build any page to the gate — config, Core Web Vitals tuning,
the schema graph, AEO structure, and deploy. If you later want deeper standalone references, split
them into separate files in this folder; the phases above already cover the essentials.
