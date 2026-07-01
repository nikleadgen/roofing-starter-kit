---
name: brand-strategy
description: >
  Runs the brand and offer discovery interview for a real local roofing
  business, then writes the four source-of-truth files every other skill
  reads. Use once during onboarding (or when the owner says "do my brand,"
  "set up my messaging," "build my offer," or "/brand-strategy") to turn
  the owner's plain answers into a StoryBrand BrandScript, a Hormozi Value
  Equation / Grand Slam Offer, a voice guide, and a soundbites kit —
  written to brand/brandscript.md, brand/offer.md, brand/voice.md, and
  brand/soundbites.md. Asks a few phone-answerable questions at a time,
  never a wall, and enforces two hard guardrails: only real trust signals,
  and never any insurance-deductible-waiving or insurer-outcome guarantees.
---

# Brand Strategy — discovery interview → four brand files

This skill sits down with the roofer, asks a short set of plain questions, and
writes the brand's foundation. Two frameworks do the work:

- **StoryBrand SB7** (Donald Miller, *Building a StoryBrand* 2017 / *Marketing Made Simple* 2020) — makes the message clear enough that a homeowner "gets it" in 5 seconds.
- **Value Equation / Grand Slam Offer** (Alex Hormozi, *$100M Offers* 2021) — makes the offer good enough that the owner never has to be the cheapest roofer.

The owner does not need to know either framework. They answer questions; this skill maps the answers to the right slots and writes the files.

**The full reference + worksheet lives in `docs/BRAND-FRAMEWORKS.md`.** Read it before running this skill — it holds the theory, a filled roofing example for every part, and the exact `writes to` mappings. This SKILL is the *procedure* that operates that worksheet.

Placeholders — `[Company]`, `[City]`, `[State]`, `[service-area]`, `[X]` — are filled from the owner's real answers, never invented. If ICP work (`icp-builder`) already ran, read its output first; it sharpens question 1 (what the customer really wants) and question 2 (what they're afraid of).

---

## When to use

- Onboarding a new roofing site, after `bootstrap-project` fills `CLAUDE.md` and (ideally) after `icp-builder` — before any page copy is written. The `page-builder`, conversion-copy, ad, and outreach skills all read the four files this skill produces, so it must run first.
- When the owner asks to redo or sharpen their message, offer, tagline, or one-liner.
- NOT for writing individual pages (that's the page/conversion skills reading these files), and NOT for the ICP itself (that's `icp-builder`).

**Guard against re-running blindly:** if `brand/brandscript.md` already exists, don't overwrite silently. Show the current controlling idea and one-liner, ask "redo from scratch, or just tune a section?", and edit in place unless told to start over.

---

## The two hard guardrails (enforce on every answer — do not skip)

These are checked *while* you record answers, not after. If an answer trips one, you rewrite it before it touches a file, and you tell the owner why in one plain sentence.

**1. Honesty — only real trust signals.**
- Never write a review count, star rating, certification, license number, "years in business," or "# of roofs" that the owner cannot point to as real. If they're not sure, leave the slot blank and note it, rather than print an unverified number.
- A brand-new roofer with **0 reviews** does not fake reviews. He leads with what IS real: manufacturer certification (GAF, Owens Corning), a written workmanship warranty, licensed/bonded/insured, real crew and job photos — and then builds reviews fast and honestly (ask every happy customer in person, hand them a direct review link). Route new roofers to those signals; never to a fabricated count.
- No `aggregateRating` or `Review` schema for reviews that don't exist yet. (Real reviews later → real schema then.)

**2. Insurance ethics — non-negotiable, appears anywhere insurance comes up.**
- **Never** advise waiving, absorbing, discounting, rebating, or "eating" a customer's insurance deductible. This is illegal in roughly 28 US states and is being added to more. It is not a marketing edge; it's a way to lose a license.
- **Never** guarantee an insurance company's decision — no "we'll get your claim approved," no "we get your roof covered."
- What the owner CAN say: he **documents the damage**, **handles the claim paperwork** so the homeowner doesn't have to, and guarantees **his own workmanship, his pricing transparency (the written price is the price), and his timeline.** Guarantee your work, not the insurer's behavior.
- If any answer contains "waive the deductible," "cover your deductible," "get your claim approved," "we deal with insurance so you pay nothing" — stop, say in one sentence why it can't go on the site, and rewrite to the "we make the paperwork easy / we guarantee our work" version before recording.

---

## How to run the interview (the rule: a few questions at a time, phone-answerable)

The owner reads this on a phone between jobs. Never paste all the questions at once. Ask **one block at a time** (2–4 short questions), wait for the reply, reflect it back in one line, then move to the next block. Plain English only. If a question stalls, offer the roofing example from the worksheet as a starting point and let him edit it — a good example he tweaks beats a blank he stares at.

There are **five blocks** covering the 11 core questions. Blocks 1–3 fill the BrandScript; blocks 4–5 fill the offer. Voice and soundbites are derived from the answers plus two tiny extra prompts at the end — no separate slog.

### Block 1 — The customer and the fear (SB7 #1–3)

> "Three quick ones about your customer, then we'll talk about how you're different."
>
> 1. **Beyond 'a new roof,' what does your customer actually want?** (Think: dry house, no stress, not getting ripped off, home holds its value.)
> 2. **When a homeowner is about to hire a roofer, what are they afraid of?** (Hidden costs? Shoddy work? A guy who takes the money and vanishes?)
> 3. **Who or what is the 'bad guy' in this story** — a storm, an old worn-out roof, or the storm-chaser contractor who disappears after the check clears?

Map: Q1 → `character_want` + the Value Equation `dream_outcome`. Q2 → `problem_internal` (the money layer — how it makes them feel). Q3 → `villain`. From Q2 also derive `problem_external` (the physical thing: leaking / hail-damaged / end of life) and `problem_philosophical` (the "you shouldn't have to gamble on your biggest investment to get an honest roof" line) — you can draft these two from the answer and confirm with him rather than asking separately.

### Block 2 — Why you (the guide: empathy + REAL authority) (SB7 #3)

> 4. **Prove you can help — but only what's true.** Tell me any of these you actually have: your real Google review count and star rating, years in business, certifications (GAF, Owens Corning, etc.), roughly how many roofs you've done, and whether you're licensed, bonded, and insured. Skip anything you don't have yet — we'll never make one up.

Map: → `authority_signals`. Run guardrail 1 here hard. If he's brand new, ask specifically: "Are you manufacturer-certified? Do you offer a written workmanship warranty? Licensed, bonded, insured?" and build authority from those. Draft the one-line **empathy** sentence yourself from Block 1's fear ("A leaking roof over your family is stressful, and most homeowners have been burned before — we get it") and confirm → `empathy_line`.

### Block 3 — The plan and the ask (SB7 #4–5)

> "Now the easy part — how you actually work, and what you want people to do."
>
> 5. **Walk me through your steps from the first call to a finished roof — just 3 or 4 of them.** (E.g. 1) free inspection, 2) written estimate, 3) install + clean up, 4) warranty.)
> 6. **What promises make a nervous homeowner relax?** (Show up on time, no surprise charges, protect the yard, sweep every nail, make it right if it's not.)
> 7. **What's the ONE thing you want a website visitor to do** — call, or book a free inspection?
> 8. **What free thing could you give a homeowner who's not ready to book yet?** (A "7 questions to ask before you hire a roofer" checklist, a roof-age guide, financing info.)

Map: Q5 → `process_plan_steps` (and give the plan a **name** — ask "want to call it something, like 'The [Company] 4-Step Roof Plan'?" → `plan_name`). Q6 → `agreement_plan`. Q7 → `direct_cta` (pick ONE dominant CTA sitewide; don't let him list five). Q8 → `transitional_cta`.

### Block 4 — Speed and hassle (Value Equation denominator — the biggest lever)

> "Two quick ones about speed and hassle — this is where most roofers win or lose the job."
>
> 9. **How fast can you inspect, get a written quote out, and install?** (24-hour inspection? Same-day estimate? Most roofs in a day? Emergency tarping?)
> 10. **What headaches do you take off the homeowner's plate?** (Handle the claim paperwork, protect landscaping, haul all debris, magnet-sweep nails, financing so there's no big check upfront, one point of contact.)

Map: Q9 → Value Equation `time_delay` levers. Q10 → `effort_sacrifice` levers. **Insurance guardrail fires here:** "handle the claim paperwork" and "document the damage" are fine; "waive/cover the deductible" or "get the claim approved" are not — rewrite on the spot.

### Block 5 — The guarantee (offer + trust) (offer)

> 11. **What do you guarantee in writing — and what would you call it?** (Your workmanship warranty and how many years. Maybe an on-time-start promise, a clean-site promise, a no-surprise-price promise.)

Map: → `guarantee_stack` + `guarantee_name`. Recommend the roofing stack if he's unsure: **No-Surprise Pricing + On-Time Start + Clean-Site + Written Workmanship Warranty**, named (e.g. "The [Company] Ironclad Promise"). Guardrail: the warranty covers **his** work — never an insurer's decision or a deductible.

### Two small extras (for voice + soundbites — ask after Block 5)

> A. **How do you actually talk to a homeowner on a roof?** Straight and plain, a little folksy, all business? Give me one sentence the way you'd really say it.
> B. **Is there a line you already say a lot** — on your truck, to customers, on the phone — that you'd want on the site?

Extra A seeds `brand/voice.md`. Extra B seeds the tagline / a differentiator in `brand/soundbites.md`.

---

## Turning answers into each file

After the blocks, you have every slot. Now assemble. Draft the derived pieces (one-liner, controlling idea, soundbites, voice rules) yourself from the answers, then show the owner the one-liner and tagline for a thumbs-up before writing — those two he'll say out loud a thousand times.

### 1 → `brand/brandscript.md` (the message spine — write this first; everything else pulls from it)

Fill all 7 SB7 parts from Blocks 1–3, then derive:

- **One-liner** (problem → solution → result, **lead with the problem** — Miller: "if you're not talking about their problem, they're not listening"). Formula: `[fear from Q2] + [what you do, from Q5/Q7] + [result from Q1]`. Example: *"Most homeowners dread hiring a roofer because they're scared of hidden costs and shoddy work. We give you a free inspection and an upfront, written price — so you get a roof done right the first time, with zero surprises."*
- **Controlling idea** (the brand logline — one sentence holding customer + problem + plan + positive stakes; every page ladders back to it). Example: *"Honest roofing, done right — a free inspection, a fair written price, and a roof your family can count on."*
- **Success state** (paint the after: *"A roof you never think about — no buckets in the attic, no stress when the storm rolls in, a 25-year warranty in the drawer."*) and **stakes**, stated ONCE (*"A small leak becomes rotted decking, mold, and a collapsed ceiling — a $600 fix turns into a $15,000 emergency."*). Keep stakes to 1–2 mentions total; more reads as fear-mongering.
- Include the **SB7 → website map** at the bottom so page-builder knows which slot feeds which page element (Hero H1 = want + promise; sub-head = one-liner; Section 2 = internal problem first; Section 3 = empathy + real proof row; Section 4 = named plan; CTAs = one direct + one transitional; results = success + real before/after photos; body footer = stakes once).

### 2 → `brand/offer.md` (the irresistible offer)

- **Value Equation diagnostic:** score each of the four variables 1–10 for the current offer, then attack the **weakest denominator variable first**. Roofers almost always score lowest on Effort & Sacrifice (mess, paperwork, big check) and Perceived Likelihood (trust) — fix those two before touching price. Record scores + the top lever for each.
- **Grand Slam Offer table** (problem → solution → delivery vehicle) built from Blocks 4–5. Trim low-value/high-cost extras; stack high-value/low-cost ones into one named package so the total value dwarfs the price. Compete on value — **do not be the cheapest roofer.**
- **Guarantee stack + name** from Block 5. Roofing-safe only: workmanship warranty, on-time start, clean-site, no-surprise pricing. Insurance guardrail restated here in one line.
- **Offer name** via MAGIC (Magnet · Avatar · Goal · Interval · Container). Example: *"The Free 24-Hour Storm-Damage Roof Inspection for [City] Homeowners."*

### 3 → `brand/voice.md` (how the brand talks — so every skill sounds like one person)

Derive from Extra A + the tone across all answers. Write:
- **Voice in one line** (e.g. "Straight-talking [City] roofer — plain, confident, no fluff, treats the homeowner like a neighbor").
- **We say / we don't say** table: 4–6 real phrasings the owner uses vs. corporate-speak to avoid.
- **Banned filler** (inherit the kit ban list): "in today's world," "look no further," "rest assured," "peace of mind," "when it comes to," "trusted and reliable" as an empty phrase, "elevate," "unlock," "leverage" as a verb, "seamless," and em-dash-heavy AI cadence. Add any the owner flags.
- **Reading level:** 6th–8th grade, short sentences. **Person:** "we"/"our" (the real crew), "you" (the homeowner as hero). Never cast the company as the hero.

### 4 → `brand/soundbites.md` (repeatable sticky lines for homepage, truck, ads, outreach)

- **Tagline** (from Extra B or derived): *"Honest roofing, done right."*
- **One-liner** — identical to the BrandScript one-liner (keep them the same word-for-word).
- **5–10 differentiators**, filled with **REAL numbers only** — keep the true ones, cut the rest. Templates: *"[187] five-star reviews from [City] homeowners — read every one." · "The price we write down is the price you pay. No surprises, guaranteed." · "Free inspection in 24 hours — even if it's not us who fixes it." · "GAF Master Elite certified — the top [2%] of roofers nationwide" (verify the stat before printing). · "We treat your yard like our own: every nail swept, every plant protected." · "We document the damage and handle the claim paperwork so you don't have to" (NEVER "we waive your deductible" / "we get your claim approved"). · "Licensed, bonded, and insured — ask any roofer to show you all three. Most can't." · "Our written [10]-year workmanship warranty means we own the fix, not you." · "We answer the phone. Try calling three roofers and see who calls back."*
- **Villain line** (for ads / the stakes moment): *"Storm chasers roll in, take the check, and vanish. We're the roofer that's still here in five years to honor the warranty."*

---

## Worked example — a brand-new roofer with 0 reviews

Shows the honesty line in action (this is the harder case; an established roofer just fills the numbers in).

**Owner's answers (Blocks 1–5):** Customer wants *a dry house and to not get ripped off* · afraid of *shady contractors and surprise bills* · villain = *the storm-chaser who vanishes* · authority: *no reviews yet, but GAF-certified, licensed/bonded/insured, offers a written 10-yr workmanship warranty* · steps: *free inspection → written estimate → 1-day install + cleanup → warranty* · promises: *on time, no surprise charges, sweep every nail* · direct CTA: *book a free inspection* · transitional: *"7 questions to ask before you hire a roofer" PDF* · speed: *inspect within 24h, most roofs in a day* · hassles removed: *handle claim paperwork, protect landscaping, haul debris, financing* · guarantee: *"Ironclad Promise" — 10-yr workmanship, on-time start, clean site, no-surprise price.*

**What gets written:**
- `brandscript.md` **authority row** (honest, still strong): *"GAF-certified installer. Every roof backed by a written 10-year workmanship warranty. Licensed, bonded, and insured — we'll show you all three."* No review count, no rating (none exist yet). Note in the file: *"Add real Google review count + rating here once earned; do not add `aggregateRating` schema until real reviews exist."*
- `offer.md` **Value Equation:** Perceived Likelihood scores low (no reviews) → top lever = **the written guarantee + GAF cert** (the fastest trust builders when reviews are absent). Effort & Sacrifice lever = paperwork handled + financing + magnet-sweep.
- `offer.md` **guarantee:** "The [Company] Ironclad Promise = No-Surprise Pricing + On-Time Start + Clean-Site + 10-Year Written Workmanship Warranty." Insurance note: *guarantees [Company]'s work only — never an insurer's decision or a deductible.*
- `soundbites.md`: keeps *"Our written 10-year workmanship warranty means we own the fix, not you," "Licensed, bonded, and insured — ask any roofer to show all three," "We answer the phone…"* Drops the *"[187] five-star reviews"* line entirely (not real yet) and adds a note to add it once he's earned reviews.

**Insurance guardrail catch (illustrative):** owner says in Q10, *"we deal with the insurance company so you don't pay a thing."* You stop and reply in one line: *"I can't put that on the site — promising the deductible or the claim outcome is illegal in a lot of states and can cost you your license. Here's the version that's just as strong and totally clean:"* → record *"We document the storm damage and handle the claim paperwork so you don't have to."*

---

## Done means

- All four files written: `brand/brandscript.md`, `brand/offer.md`, `brand/voice.md`, `brand/soundbites.md` (`mkdir -p brand` first).
- Every trust number in them is real (or the slot is blank with a "add when real" note). No `aggregateRating`/`Review` schema promised for reviews that don't exist.
- Zero deductible-waiving and zero insurer-outcome language anywhere; all guarantees are workmanship / pricing / timeline.
- The one-liner and tagline were shown to the owner and approved.
- A closing line to the owner: which file feeds what next — *"page-builder and the copy skills now read these four files as the single source of truth. Change your message once, here, and it flows to every page."*

---

## Sources

- Donald Miller, *Building a StoryBrand* (2017) & *Marketing Made Simple* (2020) — SB7, BrandScript, one-liner, controlling idea, grunt test.
- Alex Hormozi, *$100M Offers* (2021) — Value Equation, Grand Slam Offer, guarantee types, MAGIC naming.
- Full reference + worksheet with a filled roofing example for every slot: `docs/BRAND-FRAMEWORKS.md`.
- Insurance ethics: waiving/rebating/absorbing a customer's deductible is illegal or restricted in ~28 US states, and guaranteeing an insurer's claim decision is prohibited. Confirm current law for the owner's [State] before writing any insurance or guarantee copy. Guarantee workmanship, pricing, and timeline — never the insurer's decision or a deductible.
