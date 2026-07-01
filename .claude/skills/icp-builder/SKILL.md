---
name: icp-builder
description: >
  Interviews the business owner a few questions at a time and produces a precise Ideal
  Customer Profile document (written to brand/icp.md) that captures who the best customers
  are, the job they hire the business to do, the emotional forces that drive or block the
  sale, their decision journey, and the exact words they use. Use this skill at onboarding
  before any page, guide, or ad copy is written, and any time the owner asks "who is my
  customer," "who should I be targeting," "why do people buy from me," or wants to sharpen
  messaging. For a roofing business it builds one profile per distinct customer type (the
  four roofing buyer journeys: emergency leak, storm/insurance, planned replacement, and
  new-construction/commercial). The ICP feeds brand strategy, page copy, keyword choices,
  the named-author persona, and form design — do not wing those from general knowledge, run
  this first.
---

# ICP Builder

This skill turns a blank slate into a **precision targeting document** for a real local
service business. It is not a persona with a stock photo and a cute name. It is the
instrument that decides every customer-facing word on the site — which pages you build,
what the homepage says, which keywords you chase, what the form asks, and who your author
persona is.

The output is one file: **`brand/icp.md`**. A copywriter (human or Claude) should be able
to pick it up cold and write a page that lands, without asking a single follow-up question.

It synthesizes three proven frameworks:

1. **Jobs To Be Done (JTBD)** — Christensen/Moesta: people don't buy a product, they *hire*
   it to make progress in a specific situation. Find the job, and the copy writes itself.
2. **Four Forces of Progress** — Moesta: a purchase is a tug-of-war between forces that
   push toward the sale (Push, Pull) and forces that block it (Anxiety, Habit).
3. **ICP Architecture** — layered profile: who they are, the job, the forces, the decision
   journey, their exact language, their identity, and who this is *not* for.

**Brand-agnostic by design.** The company name, city, service area, services offered, and
voice are collected during onboarding — never invent them. This skill uses placeholders
like `[Company]`, `[City]`, `[State]`, and `[service-area]` and marks them
*(filled during onboarding)*. Roofing examples run throughout so the pattern is obvious;
if you are working a different trade, swap the examples but keep the method.

---

## When to use this

- **At onboarding**, right after the basic business facts are captured, before any page or
  guide is written. Nothing downstream is good until this exists.
- When the owner asks *"who is my customer,"* *"who should I target,"* *"why do people buy
  from me,"* or wants copy/messaging sharpened.
- Before running the angle-finder or content-brief skills — they read `brand/icp.md` as
  context. Without it, angles and copy come out generic.

Do **not** skip it because "we already know who buys roofs." Homeowners with a leak, a
hail claim, and a 20-year-old roof they've been eyeing are three completely different
buyers with different fears, different words, and different pages. Blur them together and
every page speaks to no one.

---

## How to run the interview (read this first)

- **Ask a few questions at a time — never a giant wall of questions.** The reader is a busy
  owner reading on his phone between jobs. Ask 3–5, wait, react to his answers, then ask the
  next few. A batch of 30 questions gets abandoned.
- **Ask in plain English.** No "psychographic," no "JTBD," no "funnel." Ask *"When someone
  finally decides to call you, what just happened to them?"* — not *"describe the trigger
  event."*
- **Mine what he already knows.** A working roofer has answered his phone a thousand times.
  He knows exactly what a panicked leak caller sounds like. Pull the real quotes out of him:
  *"What are the exact words people use when they call you about a leak?"* Those quotes go
  straight into the copy.
- **You do the framework work; he does the reality.** He gives you the raw material (what
  customers say, what they're scared of, what makes them finally sign). You organize it into
  the seven layers. Don't make him learn the model.
- **Where he has no data, infer — and label it.** A brand-new company may not have seen a
  storm-claim customer yet. Fill that profile from competitor reviews, search language, and
  forums, and tag every inferred line **[INFERRED — confirm with a real customer]** so it
  gets validated later.

---

## STEP 0 — Load context, don't re-ask

Before asking anything, read whatever already exists so you don't waste the owner's time:

- `brand/brandscript.md`, `brand/voice.md`, or any onboarding notes (company name, city,
  service area, services, voice) — *(filled during onboarding)*
- Any prior customer notes, review exports, or the services list

Anything already captured, **do not ask again.** Only ask for what's missing. State at the
top of `brand/icp.md` which facts you assumed vs. which the owner confirmed.

---

## STEP 1 — Business basics (Batch 1 of the interview)

Ask these first (skip any already answered by context). Keep it to one short message:

1. In one plain sentence, what does your business do and where? *(e.g., "We replace and
   repair roofs for homeowners across [service-area].")*
2. What are your main services, and is your work mostly **homes, commercial buildings, or
   both**? *(Residential and commercial are effectively two businesses with two audiences —
   this decides whether we build separate profiles.)*
3. Are you brand-new, or do you have jobs and reviews under your belt already?
   - If you have customers: **think of your 5 best jobs last year — what did those customers
     have in common?** (This is the single most valuable answer in the whole interview.)
   - If you're new: no problem, we'll build from what your future customers are already
     searching and saying online, and sharpen it as real jobs come in.
4. What do most people do *right before* they find you? *(Google "roof leak repair"? A
   neighbor's referral? A door-knocker showed up after a storm?)*
5. What just happened in someone's life that makes them call you **today** instead of six
   months ago? *(A leak during a storm, a failed home inspection before a sale, an insurance
   letter after hail…)*

---

## STEP 2 — Identify the distinct customer types

From the answers, name the distinct buyers. **Build a full profile (Steps 3–9) for each.**

For a roofing business, there are usually **four buyer journeys** — the intel is clear that
each needs different copy, a different page, and a different CTA. Use these as your starting
map and confirm which ones apply to *this* company:

| # | Buyer journey | Emotional state | What they need to hear | Their page + CTA |
|---|---|---|---|---|
| **A** | **Emergency leak** | Panic — water in the house right now | "We'll stop the water today. Call now." Response time, tarp-first, honest pricing | Leak/emergency page; **click-to-call above the fold on mobile**, phone in the header |
| **B** | **Storm / hail → insurance** | Overwhelmed, burned by "storm-chasers," distrustful | "We document the damage, meet your adjuster, and handle the paperwork honestly. You file, you pay your deductible, we do a fair, code-compliant job." Local + licensed + insured (real #), NOT a door-knocker | Storm-damage page + insurance-claim guide; CTA = free inspection |
| **C** | **Planned replacement** | Researching for days/weeks, budget-anxious, comparison-shopping | Real cost ranges, material trade-offs, warranty terms, financing, real project photos + real reviews | Replacement + cost pages; CTA = free quote; nurture-friendly |
| **D** | **New construction / commercial** | Relationship- and spec-driven (builders, GCs, property managers) | Reliability, schedule, volume pricing, code compliance, manufacturer-approved installer status | Commercial / new-build page; CTA = contact / bid request |

Not every company serves all four. A residential-only repair shop might be A + B + C and
skip D. A commercial flat-roof specialist might be mostly D. **Confirm the set with the
owner before building profiles** — one wasted profile is a wasted afternoon.

> **Note on "near me" searchers:** they are not a fifth type. Someone typing
> "roofers near me" is in one of A–D already — the search term is just their entry door.
> Don't build a separate profile for a keyword.

---

## STEP 3–9 — Build each profile (the seven layers)

For every confirmed buyer type, complete all seven layers below. Gather the raw material in
**Batch 2 and Batch 3** of the interview (a few questions at a time), then you assemble it.

### Layer 1 — Who they are (situation, not just demographics)

The situation matters more than the age. A 30-year-old and a 65-year-old are the *same*
buyer if both just found a leak over their kitchen and are calling roofers right now.

Capture:
- Homeowner vs. landlord vs. property manager vs. builder/GC (decides the whole voice)
- Home/building type and rough age *(a 1990s asphalt roof is at end-of-life; a 5-year-old
  roof with a leak is a repair, not a replacement)*
- Where in `[service-area]` they are — and whether that neighborhood skews older homes,
  newer builds, HOAs, higher-value homes, etc.
- Their relationship to the price: is a $12,000 replacement a "write the check" decision or
  a "need financing and three quotes" decision for them?
- **The defining situation:** what is true about their life *right now* that makes them a
  candidate today?

*Roofing example (Journey B, storm/hail):* "Homeowner in `[City]`, owns a 12–20 year old
asphalt-shingle house, just got a hailstorm two weeks ago, saw a competitor's door-knocker
and got a bad feeling, doesn't know if the damage is 'enough' to file a claim, worried about
their premium going up."

### Layer 2 — The job they're hiring you for (JTBD)

Three dimensions — document all three:

- **Functional job** (the practical task): *"Stop the water before it hits the drywall."* ·
  *"Find out what a new roof actually costs before I call anyone."* · *"Get someone who
  won't rip me off on my hail claim."*
- **Emotional job** (how they want to *feel*): *"I want to feel like I got ahead of this
  before it turned into a $20k problem."* · *"I want to feel like I'm not being played."* ·
  *"I want to stop worrying every time it rains."*
- **Social job** (how they want to be *seen*, by themselves or others): *"I want to be the
  responsible homeowner who handled it right, not the one who let it rot."* · *"I don't want
  my spouse thinking I got taken."*

**Job statement** (one sentence, all three dimensions):
> "When `[situation]`, I want to `[functional outcome]`, so I can feel `[emotional outcome]`
> and be seen as `[social/identity outcome]`."

*Roofing example (Journey A, emergency leak):* "When water is dripping through my ceiling
during a storm, I want someone to stop it today, so I can feel like I got the crisis under
control and be the person who handled it fast instead of letting the house get wrecked."

### Layer 3 — The four forces of progress

Buying is a tug-of-war. Document all four so the copy can amplify the right ones and defuse
the wrong ones.

- **PUSH (present frustration):** the trigger, the last straw. *What made today the day?*
  Leak got worse. Adjuster's estimate came in low. Neighbor's roof got replaced and theirs
  looks 20 years old. Rate how urgent: mild dissatisfaction → acute crisis.
- **PULL (future attraction):** what the solution promises. A dry house. A fair claim, fully
  documented. A roof that's handled for 25 years with a real warranty. The identity: *"someone
  who dealt with it properly."*
- **ANXIETY (fear of the new — the most underrated force):** *"Is this another storm-chaser
  who'll disappear?"* · *"Will I get a surprise bill?"* · *"If I fill out this form, will I
  get hammered with calls?"* · *"Are they even licensed?"* · *"What if they damage my house?"*
  Most owners answer anxiety by adding more *pull* (more promises) when the real blocker is an
  unaddressed fear. Kill the fear instead.
- **HABIT (inertia of the present):** the default they'd take instead. *"Just Google it and
  call the first result."* · *"Wait and see if the leak dries up on its own."* · *"Have my
  brother-in-law patch it."* · *"Put it off another year."* What belief keeps them there
  ("it's probably fine," "roofs are all a scam anyway"), and what would they have to give up
  to choose you?

**Force summary table** for each profile:

| Promoting forces | Blocking forces |
|---|---|
| **PUSH:** `[their specific push]` | **ANXIETY:** `[their specific anxiety]` |
| **PULL:** `[their specific pull]` | **HABIT:** `[their specific habit]` |

Then name the **dominant force** and the messaging implication. *Roofing example
(Journey B):* dominant force is **anxiety** (storm-chaser distrust). Implication: the storm
page leads with "local, licensed & insured — real license #, we've worked `[City]` for
`[X]` years, we're not door-knockers," and the insurance guide's honesty (you file, you pay
your deductible) IS the differentiator. Do not lead with urgency there — lead with trust.

### Layer 4 — The decision journey

Map five stages. For each: what they're thinking, what they're feeling, what info they need,
what accelerates them, what makes them bail.

1. **First thought** — the trigger moment. (Leak appears. Hail hits. Home inspection flags
   the roof before a sale.)
2. **Passive looking** — low-urgency early research. What do they search? Where do they go?
3. **Active research** — now serious. What questions? What would make them stop searching and
   commit?
4. **Decision trigger** — the exact moment they pick a roofer. (Second leak. Adjuster's
   check clears. A quote that finally explained the price honestly.)
5. **Post-decision** — how they feel right after, and what would make them refer a neighbor.

The journeys differ sharply: **Journey A collapses stages 1–4 into one phone call** (page
speed and a click-to-call button matter more than content). **Journey C stretches over
days or weeks** (cost pages, photos, reviews, and financing carry the sale). Build the page
to match the journey's pace.

### Layer 5 — Customer language patterns (the most directly usable layer)

**The rule: use the customer's exact words, not the trade's words.** They don't search
"roof deck decking membrane" — they search "water coming through my ceiling." The words they
type into Google are the words they respond to in your copy.

Document four buckets, **minimum 10–15 real phrases each, per profile:**

- **Problem language** — how they describe the situation. *"there's a water stain spreading
  on my ceiling"* · *"my roof is leaking when it rains"* · *"missing shingles after the
  storm"* · *"my roof is 20 years old and I'm scared it's about to go."* (NOT "moisture
  intrusion event.")
- **Goal language** — what they're trying to get. *"just stop the leak"* · *"find out what a
  new roof costs"* · *"get my insurance to pay for it"* · *"a roofer I can actually trust."*
  (NOT "obtain a roofing solution.")
- **Fear language** — what scares them. *"I don't want to get ripped off"* · *"how do I know
  if I even need a whole new roof"* · *"is this company gonna disappear on me"* · *"will my
  premium go up if I file."* (NOT "risk mitigation concerns.")
- **Success language** — how they describe it going right. *"they showed up when they said
  and the bill was exactly what they quoted"* · *"handled the whole insurance thing and I
  paid my deductible, that's it"* · *"no leaks since, and they cleaned up every nail."*
  (NOT "high customer satisfaction.")

**Where to get real language, best first:**
1. The owner's own memory of phone calls and quotes (pull direct quotes out of him)
2. Google / Facebook reviews of competitors in `[service-area]` — 5-star reviews reveal the
   job and what success looks like; 1-star reviews reveal the fears and failure modes
3. Reddit / local Facebook groups where homeowners vent about roofers unprompted
4. Search-query data (Ahrefs / Search Console) — the most unfiltered language there is: the
   exact strings people type

### Layer 6 — Psychographics & identity

What separates a functional profile from a brand-building one.

- **Core values** — what matters most (protecting the home/family investment; not being
  taken advantage of; supporting a local, family-run crew over a faceless franchise)
- **Self-image** — how they see themselves, and how this purchase fits it
- **Worldview about the category** — *"roofers are all scammers"* is the default belief for
  a huge share of homeowners; the site's whole job is to earn trust against that prior
- **Trust signals that work** — real Google review count + rating, manufacturer certification
  badges (GAF Master Elite / Owens Corning Platinum Preferred / CertainTeed SELECT
  ShingleMaster — display **only if actually held**), real license # + "licensed & insured,"
  real crew and real project photos, a service-area map, a written workmanship warranty,
  financing options, transparent pricing
- **Distrust triggers** — vague or hidden pricing, "we cover your deductible" / "no
  out-of-pocket" language (a legal red flag — see the honesty line below), door-knocking
  pressure, stock photos of a roof that clearly isn't a local job, no address or fake address
- **Information style** — do they want the fast answer (Journey A) or the full picture
  (Journey C)? Skim or read? Decide in an hour or research for two weeks?

### Layer 7 — The negative ICP (who this is NOT for)

Defining who you *don't* build for keeps the site sharp. Document:

- Who is specifically not a fit (not just "a different demographic")
- Behavioral signals of a non-customer
- Content you will deliberately **not** create because it serves the wrong audience
- Tone that would alienate the core buyer

*Roofing examples of a negative ICP:*
- **DIY-only searchers** ("how to patch a shingle myself") — they want a tutorial, not a
  crew; write the guide for AI-citation value but don't optimize the money page for them.
- **Bargain-hunters chasing the lowest bid with zero interest in warranty or licensing** —
  they churn to the cheapest quote and generate warranty callbacks; don't shape pricing copy
  to win them.
- **Anyone fishing for a deductible waiver** — if a lead's whole question is "will you cover
  my deductible," that is a request to commit insurance fraud (illegal in ~28 states). Not a
  customer. Copy should never invite them.
- **Out-of-area jobs** beyond `[service-area]` — real windshield time kills margin; the site
  should make the service area unmistakable.

---

## STEP 10 — Cross-profile strategy (if more than one type)

After the individual profiles, add a section that ties them together:

- **What all buyers share** — this is what the *core brand* speaks to (e.g., "an honest,
  licensed, local `[City]` roofer who does it right and stands behind the work").
- **Where they differ** — this drives page bifurcation: same site, different doors. Journey A
  gets a fast phone-first emergency page; Journey C gets deep cost + material + photo pages.
- **Which profile is primary** — usually the one that drives the most revenue. For many
  roofers that's replacement (C) by ticket size and storm/insurance (B) by volume after a
  weather event; confirm with the owner's actual job mix.
- **The honesty split by page type** — money pages (home, service, city, cost) present the
  business fully and confidently; guides and the About page lead resource-first (real
  answers, real cost ranges) with the quote as an honest secondary. Same trust line
  everywhere.

---

## HONESTY & ETHICS LINE (non-negotiable — bake it into every profile)

This is a **real local business** with a real crew, real phone, real address/service area,
and reviews earned over time. Use every real trust signal fully. But:

- **Never fabricate trust you haven't earned.** No fake reviews, no `aggregateRating` /
  `Review` schema for reviews that don't exist yet, no invented certifications or license
  numbers, no fake address, no made-up "20 years in business." A brand-new roofer with zero
  reviews leads with **real** certifications, warranty terms, a workmanship guarantee, and
  real project photos — and builds reviews fast and honestly (embed a review-request step
  after every completed job). The instant a signal is real, use it at full strength.
- **Insurance ethics (state this anywhere the storm/insurance profile touches insurance):**
  - **NEVER** advise, advertise, or imply waiving, rebating, "eating," or absorbing a
    customer's insurance **deductible** — it's insurance fraud, explicitly illegal in ~28
    states (TX, CO, FL, and more), with fines and jail. Copy like "no out-of-pocket" or
    "we cover your deductible" is a red flag; never use it, and treat leads who ask for it as
    a negative ICP.
  - **NEVER** guarantee an insurer's claim decision. The roofer guarantees his **own
    workmanship, pricing transparency, and timeline** — not the insurance company's behavior.
  - **Don't act as an unlicensed public adjuster.** You may document damage, provide an
    estimate, and meet the adjuster on-site; negotiating the claim *on the homeowner's behalf*
    crosses a legal line in many states. The honest, winning line: *"You file with your
    carrier, you pay your deductible, we document everything, meet your adjuster, and do a
    fair, code-compliant job."*

Every profile's trust-signal and fear sections must reflect these rules. If an inference
would require a fabricated signal to be true, cut it.

---

## Output — write `brand/icp.md`

Write a single, well-structured markdown file to **`brand/icp.md`**. Use this skeleton:

```
# ICP — [Company] (filled during onboarding)
Built: [date] · Frameworks: JTBD + Four Forces + ICP Architecture
Service area: [service-area] · Confirmed by owner: [yes/partial] · Inferred items tagged [INFERRED]

## Overview
- What the business does (1–2 sentences)
- The customer types built below, and which is PRIMARY

## Profile A — [Emergency leak] (or the confirmed first type)
1. Who they are (situation)
2. The job (functional / emotional / social + one-sentence job statement)
3. Four forces (Push / Pull / Anxiety / Habit table + dominant force + implication)
4. Decision journey (5 stages: thinking / feeling / info needed / accelerator / bail-out)
5. Customer language (Problem / Goal / Fear / Success — 10–15 real phrases each)
6. Psychographics & identity (values / self-image / worldview / trust signals / distrust triggers / info style)
7. Negative ICP (who this is NOT for)

## Profile B — [Storm / insurance]  ... (repeat layers 1–7)
## Profile C — [Planned replacement]  ... (repeat layers 1–7)
## Profile D — [New construction / commercial]  ... (only if it applies; repeat layers 1–7)

## Cross-profile strategy
- Shared core · key differences · primary profile · honesty split by page type

## Downstream applications (tell the next skills exactly what to do)
- Content strategy: which pages/guides map to which profile
- Keyword strategy: which search terms belong to which profile ([keyword] [city] localized)
- Copy direction: which language phrases go on which pages
- Author persona: who is maximally credible to the PRIMARY profile
- Form & CTA design: CTA speaks to the Pull; form reduces the Anxiety; trust block counters the Distrust triggers; per journey — click-to-call for A, free inspection for B, free quote for C, bid request for D

## Assumptions & open questions
- What was inferred vs. confirmed; what to validate as real jobs come in
```

Every `[INFERRED]` line gets confirmed later against a real customer or a real review. The
ICP is a living document — it gets sharper with every job the crew actually books.

---

## Quality bar (check before you finish)

- [ ] Interview was run **a few questions at a time**, in plain English, not one giant dump
- [ ] A profile exists for **each confirmed buyer type**; unused roofing journeys were
      explicitly ruled out, not silently dropped
- [ ] Every profile names all three job dimensions (functional, emotional, social) + a
      one-sentence job statement
- [ ] All four forces are documented with **specific, concrete** content — not generic filler
- [ ] Customer-language section has **10–15 real phrases per bucket per profile**, in the
      customer's actual words (not trade jargon)
- [ ] The decision journey maps all five stages, and the page pace matches the journey
      (fast/phone-first for A, deep/nurture for C)
- [ ] The negative ICP is specific enough to make real content decisions — and includes the
      deductible-waiver seeker
- [ ] Every trust-signal and insurance reference obeys the honesty & ethics line (no
      fabricated trust; no deductible waiver; no guaranteed claim decision)
- [ ] Inferred claims are tagged `[INFERRED]`; assumptions are stated at the top
- [ ] The downstream-applications section tells the next skills exactly what to do
- [ ] A copywriter could pick up `brand/icp.md` cold and write a page that lands, without a
      single follow-up question
```
