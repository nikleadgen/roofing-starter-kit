// ─────────────────────────────────────────────────────────────────────────────
// audit.config.mjs — the PER-BUSINESS slot for the content-launch gate.
//
// This is the ONLY file in the content-launch pipeline that changes per business.
// `scripts/seo-audit.mjs` and `scripts/validate-build.mjs` are business-agnostic and
// import everything below; they never get edited. Tune this file to your site, leave
// the gate scripts alone.
//
// Below is a WORKED EXAMPLE for a REAL LOCAL ROOFING company. The key roofing decision:
// this is a real service-area business, so city/service pages (and the homepage) MUST
// carry `LocalBusiness` / `RoofingContractor` schema with REAL NAP. (A lead-broker or
// consumer-advocacy site would OMIT LocalBusiness — not the case here.)
//
// Tune `pageType()` to match the real routes you build. It ships matching the URL
// architecture in CLAUDE.md + docs/roofing-pack/page-plan.md.
// ─────────────────────────────────────────────────────────────────────────────

// Build output directory. Astro static → 'dist'.
export const DIST = 'dist';

// The service pages this business actually publishes. Edit to match what the owner offers.
const SERVICE_ROUTES = [
  '/roof-replacement/',
  '/roof-repair/',
  // Storm / insurance lane — accept every slug the docs + briefs use so this high-stakes page is
  // ALWAYS audited (never falls through to 'skip'). Keep in sync with the storm page you actually build.
  '/storm-damage/',
  '/storm-damage-roof-repair/',
  '/storm-damage-repair/',
  '/roof-inspection/',
  '/metal-roofing/',
  '/commercial-roofing/',
];

// ── pageType(route) → bucket ─────────────────────────────────────────────────
// Maps a built route to one of your page-type buckets. Return 'skip' for routes the
// audit should ignore (thank-you, 404, free-estimate form target, etc.).
export function pageType(route) {
  if (route === '/') return 'home';
  if (route === '/guides/') return 'guidehub';
  if (route.startsWith('/guides/')) return 'guide';
  if (SERVICE_ROUTES.includes(route)) return 'service';
  if (/-cost\/$/.test(route)) return 'cost';
  // City / service-area pages. Accepts EITHER naming convention so it works whichever the
  // owner picks: /roofing-boise/ (prefix) or /boise-roofing/ (suffix). Excludes the fixed
  // service routes above (e.g. /metal-roofing/ ends in -roofing but is a service).
  if (!SERVICE_ROUTES.includes(route) &&
      (/^\/roofing-[a-z0-9-]+\/$/.test(route) || /-roofing\/$/.test(route))) return 'city';
  if (['/about/', '/contact/', '/reviews/'].includes(route)) return 'info';
  if (['/privacy-policy/', '/terms/'].includes(route)) return 'legal';
  return 'skip'; // /free-estimate/, /thank-you/, /404, etc.
}

// ── WORD_MIN ─────────────────────────────────────────────────────────────────
// Minimum words per type. SOFT signal — under-count warns, never hard-fails.
export const WORD_MIN = { home: 600, city: 700, service: 700, cost: 700, guide: 1000, guidehub: 120, info: 200, legal: 150 };

// ── SCHEMA_REQ ── Required JSON-LD @type nodes per page type ──────────────────
// REAL LOCAL BUSINESS: LocalBusiness/RoofingContractor (with real NAP) belongs on the
// homepage + every service + every city page. `aggregateRating`/`Review` may be added
// to these nodes ONLY when the reviews genuinely exist — never fabricate them.
export const SCHEMA_REQ = {
  home:     ['Organization', 'WebSite', 'LocalBusiness'],
  service:  ['Service', 'LocalBusiness', 'BreadcrumbList'],
  city:     ['Service', 'LocalBusiness', 'BreadcrumbList'],
  cost:     ['Article', 'BreadcrumbList', 'FAQPage'],
  guide:    ['Article', 'BreadcrumbList', 'FAQPage'],
  guidehub: ['BreadcrumbList'],
  info:     ['BreadcrumbList'],
  legal:    ['BreadcrumbList'],
};

// ── REQ ──────────────────────────────────────────────────────────────────────
// Which checks HARD-FAIL (block the deploy) per page type. A check not listed still
// runs and reports, but only warns. Keys: title desc h1 canon og ogimg img answer
// faq crumb nodes links words schema.
export const REQ = {
  home:     ['title','desc','h1','canon','og','img','answer','faq','nodes','links','words','schema'],
  service:  ['title','desc','h1','canon','og','img','answer','faq','crumb','nodes','links','words','schema'],
  city:     ['title','desc','h1','canon','og','img','answer','faq','crumb','nodes','links','words','schema'],
  cost:     ['title','desc','h1','canon','og','img','answer','faq','crumb','nodes','links','words','schema'],
  guide:    ['title','desc','h1','canon','og','img','answer','faq','crumb','nodes','links','words','schema'],
  guidehub: ['title','desc','h1','canon','og','crumb','nodes','links','schema'],
  info:     ['title','desc','h1','canon','og','crumb','nodes','links','schema'],
  legal:    ['title','desc','h1','canon','crumb','nodes','schema'],
};

// ── Red-team gate ────────────────────────────────────────────────────────────
// scripts/redteam-check.mjs blocks a guide from deploying unless its current content
// hash has a recorded PASS in the ledger. See docs/RED-TEAM-SOP.md.
export const GUIDES_DIR = 'src/content/guides';
export const LEDGER = 'docs/red-team-ledger.json';
