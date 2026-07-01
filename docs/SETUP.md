# One-Time Technical Setup

**Do this once. About 30–45 minutes. You cannot break anything permanent — every step here is reversible.**

This is the plumbing: the free tools that let your computer build a website and put it live on the internet. You do it one time and forget it exists. After this, you and Claude just talk, and your site gets built.

Read this next line twice, because it's the whole point of the kit: **Claude does the technical work. You do six small things** — install two programs, make one free account, buy your web address, and sign in twice when a browser window pops open. That's it. Each of those is flagged below with **YOU DO THIS**. Everything else is marked **CLAUDE DOES THIS** and happens while you watch.

If a step goes sideways, say so out loud — Claude reads the error and fixes it. Nothing you do here charges you money except buying the domain (about $10 for the year), and Claude asks you first, out loud, before that happens.

---

## What these words mean (30-second glossary)

You'll hear these a few times. One line each, then move on.

| Word | What it actually means |
|---|---|
| **Terminal** | A plain text window where you type commands instead of clicking buttons. Claude does the typing. On a Mac it's the app called "Terminal"; on Windows it's "PowerShell." |
| **Domain** | Your web address — the thing people type to find you, like `boiseroofingpros.com`. You rent it by the year (~$10). |
| **Hosting** | The computer on the internet that keeps your site online 24/7 so people can visit it. Yours is free (Cloudflare). |
| **Deploy** | "Put your site live on the internet" or "push out an update." When Claude says "I'll deploy," it means your changes go live. |
| **Repo** | Short for "repository" — the folder on your computer that holds all your website's files. You'll never touch it by hand. |

That's the whole vocabulary. You don't need more.

---

## Before you start: two things to have ready

1. **Your computer** (Mac or Windows) — not your phone. This part needs a real keyboard.
2. **A credit or debit card** — used once, to buy your web address for about $10.44. Nothing else here costs money at setup.

One heads-up on cost so there are no surprises: **Claude Code requires a paid Claude plan** (Pro, Max, Team, or an API/Console account). The free Claude.ai plan does not include it. If you're reading this, you likely already have that sorted — but if `claude` asks you to upgrade in Step 2, that's why.

---

## Step 1 — Install Node.js (the engine that builds websites)

**~5 minutes. YOU DO THIS (a few clicks), then CLAUDE checks it.**

**What it is:** Node.js is a free program your computer needs so it can build websites. Think of it as the engine under the hood. You install it once and never think about it again. It runs quietly; it doesn't slow anything down.

**What to do — pick your computer:**

**On a Mac:**
1. Open a web browser and go to **https://nodejs.org/en/download**
2. Download the version marked **LTS** (that means "the stable one"). You'll get a file ending in `.pkg`.
3. Double-click the downloaded file and click **Continue → Continue → Agree → Install** through the installer. It may ask for your Mac password — that's normal, it's your computer confirming you allow the install.
4. When it says the install succeeded, you're done. Close the installer.

**On Windows:**
1. Open a web browser and go to **https://nodejs.org/en/download**
2. Download the version marked **LTS**. You'll get a file ending in `.msi`.
3. Double-click it and click **Next → Next → Install** through the installer. Windows may pop up a "Do you want to allow this app to make changes?" box — click **Yes**. That box is just Windows double-checking; it's safe.
4. When it finishes, you're done.

**CLAUDE DOES THIS — the check:** Tell Claude "I installed Node." Claude runs `node --version` and `npm --version` in the terminal. Both should print a number (something like `v22.x.x`). If they do, you're set. If not, Claude troubleshoots — usually just closing and reopening the terminal.

> **Can't break it:** If the install fails or you close it halfway, nothing is harmed. Download it again and re-run. Node installs cleanly every time.

---

## Step 2 — Install Claude Code (so Claude can build for you)

**~5 minutes. CLAUDE'S INSTALLER runs in the terminal; YOU DO THE SIGN-IN.**

**What it is:** Claude Code is the version of Claude that can actually build and change files on your computer, not just chat. This is the tool doing all the real work in this kit.

**The easy path (recommended for you):** There's a **Claude Desktop app** with a normal graphical window — no terminal typing at all. If you want the simplest possible experience, download the Claude Desktop app for Mac or Windows and run Claude Code inside it. It's the friendliest option for someone who'd rather click than type.

**The terminal path (if you're already in a terminal):** As of early 2026, the recommended way to install is the built-in installer. (The old method using `npm` is now deprecated — if an old tutorial tells you to run `npm install -g @anthropic-ai/claude-code`, ignore it and use the command below instead.) This installer is a standalone program that updates itself automatically, so you never have to reinstall.

- **Mac / Linux:** open Terminal and paste this one line, then press Enter:
  ```
  curl -fsSL https://claude.ai/install.sh | bash
  ```
- **Windows:** open PowerShell and paste this one line, then press Enter:
  ```
  irm https://claude.ai/install.ps1 | iex
  ```

**Check it worked:** type `claude --version` and press Enter — it should print a version number. If anything looks off, type `claude doctor` and it runs a self-check.

**YOU DO THIS — the sign-in:** type `claude` and press Enter. A browser window opens asking you to log in to your Claude account. Sign in and approve it. This is the one moment only you can do — it's tied to your identity and your paid plan, so Claude can't do it for you.

> **Windows tip:** installing **Git for Windows** (free, from https://git-scm.com/downloads/win) gives Claude Code a better command environment. Optional, but it smooths a few rough edges. Claude will tell you if you need it.

> **Can't break it:** The installer only adds a program. If the sign-in doesn't take, just run `claude` again.

---

## Step 3 — Create a free Cloudflare account (your web home)

**~2 minutes. YOU DO THIS — Claude waits.**

**What it is:** Cloudflare is the company that will (a) host your website for free, (b) sell you your web address at cost, and (c) handle the security certificate so your site shows the little padlock. One company for all of it means far fewer things to go wrong. This is why we use Cloudflare and not a patchwork of separate services.

**What to do:**
1. Go to **https://dash.cloudflare.com/sign-up**
2. Enter your email and a password. Click **Sign Up**.
3. Cloudflare emails you a verification link — open your email, click it. Done.

The free plan is all you need to start. No credit card is required just to make the account.

**Then tell Claude "Cloudflare account done."** Claude picks up from there. This step can't be automated because it's your identity and your email — only you can verify it.

> **Can't break it:** It's a free account. If you fat-finger something, you can always reset the password or make a fresh one.

---

## Step 4 — Buy your web address through Cloudflare (about $10.44/year)

**~5 minutes. YOU CLICK BUY — Claude helps you pick the name first.**

**What it is:** Your domain — the address people type to reach you. You rent it by the year.

**Why Cloudflare, and only Cloudflare, for this:** Cloudflare sells domains **at cost — the wholesale price, with zero markup and no upsells.** A `.com` runs about **$10.44/year** (that's $10.26 to the registry + $0.18 the required ICANN fee), and it's **the same price every year you renew** — no cheap first-year teaser that jumps to $40 later, which is how most domain sellers get you. Just as important: because your web address, your hosting, and your security certificate all live in the same Cloudflare account, connecting them in the next steps is nearly automatic. Buying your domain somewhere else (GoDaddy, Namecheap, etc.) means copying settings between two companies by hand — the single most common place non-technical owners get stuck. So: Cloudflare, at cost, one account. That's the move.

**Pick a good name (Claude helps):** the best names are short, real, and say what you do and where. Examples for a roofer:
- `boiseroofingpros.com`
- `summitroofingboise.com`
- `[city]roofing.com` or `[company][city].com` *(filled during onboarding)*

Avoid hyphens, numbers, and cutesy spellings — they're hard to say over the phone and hard to remember. Claude will suggest a few and check which ones are actually available.

**What to do:**
1. Go to **https://domains.cloudflare.com/** (or in the Cloudflare dashboard: **Domain Registration → Register Domains**).
2. Search the name you and Claude picked. Cloudflare shows what's available and the exact price.
3. **Before you click buy, Claude reads the name and price back to you** — e.g. *"I'm about to register `boiseroofingpros.com` for about $10.44 for the year. Good to go?"* You say yes.
4. Click **buy**, enter your card, confirm. This is the one paid step in the whole setup.

> **Can't break it:** You're renting one address for a year. If you later want a different name, you buy that one too — the old one just lapses. Nothing is locked in forever.

---

## Step 5 — Build the site and put it live (Claude does the heavy lifting)

**~10 minutes. CLAUDE DOES THIS — you sign in once when a browser pops up.**

This is the step where a real website appears on the internet. You mostly watch. Here's what Claude runs, in plain terms, so you know what you're seeing scroll by:

1. **Claude scaffolds the site.** "Scaffold" just means "create the starter files." Claude runs the current Cloudflare setup command:
   ```
   npm create cloudflare@latest -- my-roofing-site --framework=astro
   ```
   This builds an **Astro** website (Astro is the website-building system — fast, and free to run) that's **pre-configured for Cloudflare**. Claude sets it up as a **static site**, which for a roofing website means it's fast, cheap, and has nothing that can crash.

   *One correctness note Claude follows so your site lands on the right foundation:* Cloudflare now uses **Workers**, not the older "Pages," for all new sites — and the Astro Cloudflare adapter dropped Pages support entirely. Lots of older tutorials still point at the dead Pages path. The kit and Claude use **Workers**. You don't need to remember this; it's here so nobody talks you onto the wrong track later.

2. **Claude builds and deploys it.** Claude runs:
   ```
   npx astro build && npx wrangler deploy
   ```
   "Build" packages the site; "deploy" pushes it live. **`wrangler`** is just Cloudflare's tool for putting sites online.

3. **YOU DO THIS — sign in once.** The very first deploy pops open a browser window asking you to log in to Cloudflare and approve. Click approve. This is a security check — Cloudflare confirming it's really your account before it puts something online. It happens once; after this, Claude deploys on its own.

4. **The win:** your site is now **live on the internet** at a free temporary address that looks like `https://my-roofing-site.something.workers.dev`. Type it into your phone — it's real, it's on the internet, and your custom domain isn't even connected yet. That's the moment to feel good about this working.

> **Can't break it:** Deploying doesn't overwrite anything or charge anything. If a deploy fails, Claude reads the error and re-runs. You can deploy a hundred times; each one just replaces the last.

---

## Step 6 — Connect your custom domain (the address you bought)

**~5 minutes. CLAUDE-GUIDED — near-automatic because everything's on Cloudflare.**

**What it is:** Right now your site lives at that long `.workers.dev` address. This step points your real domain (`boiseroofingpros.com`) at it, so that's what customers see.

Because you bought the domain in the same Cloudflare account, this is almost nothing — Cloudflare **automatically creates the connection and issues the security certificate (the padlock).** No copying settings between companies, no certificate to manage. This is the payoff for keeping everything in one account.

**What happens:**
1. In the Cloudflare dashboard: **Workers & Pages → click your site → Settings → Domains & Routes → Add → Custom Domain.**
2. Enter your domain (`boiseroofingpros.com`) and also add the `www.` version. Cloudflare sets up the rest itself.
3. **CLAUDE DOES THIS — the check:** Claude verifies the site answers at your real address and shows the padlock. When it's green, Claude tells you: *"Your site is live at your own address. Try it on your phone."*

Give it a few minutes after adding the domain — the internet takes a short while to catch up. If it's not live instantly, that's normal; wait five minutes and check again.

> **Can't break it:** Connecting a domain is fully reversible. If something's off, Claude removes it and re-adds it. Your site keeps working at the `.workers.dev` address the whole time regardless.

---

## The whole thing at a glance: who does what

Six moments need you. Everything else is Claude. Here's the split:

| Step | YOU do 🧍 | Claude does 🤖 |
|---|---|---|
| **1. Install Node.js** | Click through the installer; approve the OS prompt | Check it installed correctly |
| **2. Install Claude Code** | Sign in to your Claude account in the browser | Run the installer, verify it works |
| **3. Cloudflare account** | Sign up, click the email verification link | Wait for your "done" |
| **4. Buy the domain** | Click buy, enter your card | Suggest names, check availability, confirm price with you first |
| **5. Build + go live** | Sign in to Cloudflare once when the browser pops up | Scaffold, configure, build, and deploy the whole site |
| **6. Connect your domain** | (Optional) click through the dashboard | Guide it, verify the site is live and secure |

**In total, only six things ever truly need you:** the Node install prompt, your Claude sign-in, the Cloudflare signup, buying the domain, and two quick browser sign-ins during setup. Claude handles the other 95%.

---

## If something doesn't work

Don't try to fix technical errors yourself — you don't need to, and there's nothing you can break by leaving it be. Just **tell Claude exactly what you see**: read the error message out loud, or copy-paste it. Claude reads it and either fixes it directly or walks you through the one thing it needs from you.

Two quick self-checks Claude may have you run:
- `claude doctor` — Claude Code's own health check.
- Close the terminal and open a fresh one — fixes a surprising number of "it's not finding Node" hiccups, because the new window picks up the freshly installed programs.

**Remember the through-line of this whole page: nothing here is permanent, everything is reversible, and the paid stuff is one $10 domain that Claude asks you about first.** Once this is done, you never do it again — from here on, you and Claude just talk, and your roofing site grows.
