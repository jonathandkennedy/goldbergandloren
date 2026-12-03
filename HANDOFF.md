# Goldberg & Loren Landers — Deploy & Operate

> Cloning this system for a NEW client? Start at **TEMPLATE-HANDOFF.md** —
> the client-agnostic build playbook. Browser test suites live in `tests/`
> (`cd tests && npm i`, then `node form-e2e.mjs`, `kw-e2e.mjs`, `support-e2e.mjs`,
> `austin-test-e2e.mjs` and `tag-landers-e2e.mjs`; set CHROME_PATH if using a
> preinstalled Chromium) — run before every deploy.

## What's here (4 masters × 22 baked cities + hub + thank-you + 404)
- Masters: `car-accident.html` · `truck-accident.html` · `motorcycle-accident.html`
  · `rideshare-accident.html` (added 2026-09-17: Uber/Lyft $1M-coverage angle,
  app-on/app-off who-pays FAQ, passenger FAQ, full EN+ES, case_type
  "rideshare-accident"; footer cross-links added to all masters)
- 88 baked city variants: each master × portland-or, los-angeles-ca, las-vegas-nv,
  fresno-ca, boise-id, fargo-nd, plantation-fl + 15 TX markets
  (austin, san-antonio (added 2026-09-17: GTM-NK6KTLNL, CallRail tracking
  number **(210) 880-6076** on all 3 SA pages — IN CALLRAIL add it to the
  keyword pool's "numbers to swap" list alongside 512/214 or SA ad visitors
  won't get session numbers; verify with ?gclid=test),
  midland, and the DFW set incl. fort-worth-tx, added 2026-08-31 —
  the Fort Worth ads campaign previously had no city page and 404'd)
- `404.html` — branded not-found page (Vercel serves it automatically for bad
  URLs): call CTA + links to the 3 masters, GTM-NK6KTLNL, pushes call_click
  with geo="404" so rescued clicks are visible. Raw Vercel 404 is gone.
- Microsoft Clarity (2026-09-01): project `ybpj42my1c` — session recordings +
  heatmaps on every visitor-facing page (masters, all baked city pages, kw-test
  pages, thank-you, 404). The snippet lives in the 3 masters' head (and
  thank-you/404 directly), so baking carries it everywhere; index.html (internal
  hub) deliberately has NO tag so internal visits don't pollute recordings.
  Dashboard: clarity.microsoft.com.
- Sitelink anchors (2026-09-22): every lander now carries section ids —
  `#case-form`, `#results`, `#how-it-works`, `#attorneys`, `#reviews`, `#faq` —
  so Google Ads sitelinks have real destinations. Ready-to-paste sitelink text,
  descriptions and URLs are in **SITELINKS.md** (character limits already
  enforced: 25 / 35 / 35). Pages use scroll-behavior:smooth, so anchor landings
  animate; all six verified to land in view at 390px.
- Heading copy (2026-09-22): H1 and 4 of the 7 H2s are now case-type-specific
  (process, insider, FAQ, final-CTA), EN + ES. Rideshare H1 reads "Uber or
  Lyft Accident" rather than "Rideshare" for ad message match (ES already
  said "Uber o Lyft"). Three H2s stay shared ON PURPOSE: the form-card
  "What's Your Case Worth?" (measured: it is 1 line at 390px; every
  case-specific variant wraps to 2 and pushes the form down), "Real Results
  — Real Speed" (the grid below it mixes car/trucking/construction/
  pedestrian results — a case-specific claim there would misrepresent), and
  "What Clients Say" (the Google reviews are firm-wide, not case-tagged).
  Editing any H2 means editing its ES op too: .card h2[0], .sec-h[0..4],
  and .final .sec-h[0] (an "ft" op so the "Free/Gratis" span survives).
- ClickCease (2026-09-21): click-fraud detection/blocking on all 102
  visitor-facing pages (4 masters + every baked city page + kw-test pages,
  thank-you, 404, privacy-policy, terms). Async script in the head after the
  Clarity tag; the `<noscript>` iframe sits after `<body>` (not in the head —
  an iframe inside a head `<noscript>` is invalid HTML and browsers relocate
  it), landing right below the GTM noscript on baked pages. index.html
  (internal hub) deliberately has NO tag, same reasoning as Clarity. Account
  id `1c12dbadd579836d7d83166cb5b124b3` (ob.buzzfighter.com is ClickCease's
  CDN). IN CLICKCEASE: connect the Google Ads account (639-774-4725) so it can
  actually add fraudulent IPs to the account's exclusion list — the tag alone
  only detects. The test suites block buzzfighter.com alongside GTM/Clarity.
- KW-TEST landers (2026-09-01): `{car,truck,motorcycle}-accident-{dallas-tx,
  fort-worth-tx}-kw.html` — copies of the baked pages whose headline adapts to
  the ad keyword via `?kw={keyword}` (whitelist only: attorney/lawyer +
  "near me" pick from fixed strings; raw query text never touches the DOM;
  no/unrecognized kw = control page unchanged, so these are safe to send any
  traffic). Leads carry `variant:"kw-test"` + sanitized kw; thank-you redirect
  adds `&variant=kw`; a `kw_variant` dataLayer event fires. noindex. Built by
  `node generate-kw-test.mjs` — RE-RUN IT whenever the Dallas/Fort Worth pages
  are re-baked. Evaluate after 2-3 weeks: QS landing-page-experience + conv
  rate on the test ad groups vs control, then roll wider or delete.
- DFW pages (2026-08-31, per PPC audit): office line no longer shows the
  Lakeway street address to DFW searchers — now "Serving Dallas–Fort Worth ·
  21 offices in 16 states · Intake open 24/7". Austin & Midland keep their
  original office lines.
- DFW number (2026-08-31): all 12 DFW pages display CallRail tracking number
  **(214) 466-2129** (tel links, visible text, office line). All other markets
  still ring (512) 960-3887. IN CALLRAIL: the Google Ads keyword pool's
  "numbers to swap" list must include (214) 466-2129 (alongside 512-960-3887)
  or DFW ad visitors won't get session numbers — verify with ?gclid=test on a
  Dallas page. thank-you.html still says callbacks come from (512) 960-3887 —
  that's intake's outbound caller ID; if intake starts dialing DFW leads from
  the 214 number, make that line geo-aware.
- `index.html` — internal review hub (never send ad traffic here)
- `img/` — optimized assets (~90KB/page mobile) · `generate-geo.mjs` — city baker
- Every page: EN/ES switch (header toggle + "Se Habla Español" benefit chip),
  `?lang=es` deep-link for Spanish campaigns, italic teal city in the headline
- Design v2 (mockup-approved 2026-08-13): headline "Hurt in a {City} Car Accident?",
  dark-teal buttons (#0f766e) w/ white text, gold review stars, rounded cards,
  radio-style form options + "Step 1 of 3" labels, icon benefit row, skyline wash,
  client quote in form card, per-market office line in attorney block, process
  section directly after results. Compliance guardrails kept: "cases handled" (not
  "won"), "a real person answers" (not "attorneys answer"), no invented results.
- ALL pages ring one campaign number: **(512) 960-3887** (per Jon 2026-08-13).
  Firm's per-office numbers preserved in ../research/site-dossier.md.

## Deploy — Vercel (recommended)
```bash
cd /Users/jonkennedy/retainer-reach/goldberg-loren/landers && npx vercel --prod
```
First run: log in, accept defaults (no build step — static). Then in the Vercel
dashboard add a custom domain. **Never run ads to *.vercel.app** — Google Ads
display URL must match the final URL domain, and a bare vercel.app subdomain
tanks trust and can trip ad review. Use a subdomain of the firm's domain
(e.g. `cases.goldbergloren.com`, CNAME → `cname.vercel-dns.com`) or one of
their existing campaign domains (e.g. carcrashlawyeridaho.com per their GTM
account naming).

## Form — Formspree (WIRED + TESTED 2026-08-13)
Endpoint `https://formspree.io/f/meajzepz` is live in all 3 masters and all baked
variants; verified 200 OK from the browser flow. Emails arrive with subject
"GoldbergandlorenPPC" (per Jon — likely feeds a mail filter/automation; case type,
market, and form answers are in the email body). TO DO in Formspree settings: route notifications
to an inbox intake watches 24/7, and (recommended) restrict allowed domains to the
production domain(s) once deployed.
Payload: `{name, phone, when, injured, case_type, geo, page, submitted, _subject}` (JSON).
Phone validation (2026-08-25, after junk "0000001"-style leads): the form now
requires a real US number — 10 digits after stripping formatting (a leading "1"
country code is dropped before sending), area code and exchange can't start
with 0/1, no all-same-digit numbers, no N11 codes. NOTE: junk with fewer than
10 digits can't come through the page at all (even the old code blocked it) —
those leads are bots POSTing directly to the public Formspree endpoint,
bypassing the page JS and honeypot. Fix that in the Formspree dashboard:
restrict allowed domains to the production domain(s) and turn on spam
filtering. Diagnostic: real form leads always arrive with subject
"GoldbergandlorenPPC" — direct-bot spam usually comes without it.
Submit flow (2026-08-25): the page now WAITS for Formspree's response
instead of fire-and-forget. Success (2xx) → success card + redirect to
/thank-you.html, so lead_form_submit conversions now count only confirmed
sends. Failure or 12s timeout → visitor stays on the form with a bilingual
"call (512) 960-3887" error, the browser console logs
`Lead form send failed: <status> <body>` (F12 → Console shows Formspree's
exact reason: over quota, domain not allowed, …), and a `lead_form_error`
dataLayer event fires with error_status. The submit button disables while
sending (also kills double-submit dupes). If a test reaches the thank-you
page but never appears in the dashboard, you're likely logged into a
different Formspree account than the one that owns f/meajzepz.
Free tier = 50 subs/mo — enough for launch/testing. Production upgrade: paid
Formspree (webhooks/Zapier) or point formEndpoint straight at a Zapier/Make
webhook → CRM + **instant SMS to intake**. Speed-to-lead is the whole game:
5-min response = 21x qualification (MIT). The page converts; answering makes cases.

## Tracking — GTM (per-market containers)
Pages auto-load GTM and push two events with `case_type` + `geo`:
- `call_click` — any tap on a phone link (fires on the lander)
- `lead_form_submit` — fires on `/thank-you.html` (landers redirect there after a
  successful submit, passing `?geo=&ct=&lang=`; the thank-you page loads the same
  per-market container). Conversion triggers can therefore be EITHER the custom
  event `lead_form_submit` OR a page-path trigger for `/thank-you.html` — both
  work; don't use both on the same conversion action or it double-counts.
  Honeypot bot submissions never redirect and never fire the event.
  Meta ads: fire the pixel `Lead` event on the /thank-you.html pageview.
Container wiring: per-geo `"gtm"` key in the `#geo-data` block (Boise is live:
`GTM-58MTFGGD`), site-wide fallback: `CONFIG.gtmId`. The thank-you page keeps its
own copy of that map (`var GTM` in thank-you.html, plus `"az"` for the Arizona rep
pages): **add a market's container in both places**; `tests/rep-landers-e2e.mjs`
fails if they differ. NEEDED from Jon/client:
container IDs for Oregon, Midland TX, Plantation FL accounts (+ any others).
Inside each container: GA4 tag + Google Ads conversion tags fired on those two
events.

### Call tracking — CallTrackingMetrics (2026-10-16)
The "CallRail" numbers are swapped by **CallTrackingMetrics** (`cdn.calltrk.com`), one account per state.

| State | Account | Snippet lives in |
|---|---|---|
| Texas, all 15 markets incl. Midland | company 689248831 | `"ctm"` key in each Texas market's `#geo-data` record, in all 4 masters |
| Arizona | company 977831359 | `AZ.callTracking` in `generate-rep-landers.mjs` |
| Tennessee | company 664639969 | `STATES.TN.callTracking` in `state-landers.mjs` |
| Georgia | company 518532685 | `STATES.GA.callTracking` in `state-landers.mjs` |

Before this, no swap script ran on any page. The GTM container doesn't load one (it holds only Google Ads AW-18397760758 and GA4 G-E8XSSR3M8Q), so Texas calls were tracked only per number and market.

Where the script loads:
- **Baked pages:** `generate-geo.mjs` bakes the snippet, verbatim, at the end of the body of every Texas lander. The keyword-test, tag (B/C) and rep (D/E) pages copy it from those landers.
- **Sitelink pages:** they load it at runtime when `?geo=` is a Texas market.
- **thank-you.html:** it keeps its own `var CTM` map (tx / az / tn / ga), so a visitor who calls from it is still attributed.
- **Not loaded:** other markets and the national pages without `?geo=`.

`tests/rep-landers-e2e.mjs` sweeps every page for the right block (214 Texas, 70 Arizona, 52 Tennessee, 79 Georgia, none elsewhere) and checks the geo data and the thank-you map against each other. To add a state, give its markets a `"ctm"` and add it to the thank-you map. **Count calls as conversions** — 56% of legal conversions are calls.

## Legal pages + footer (2026-09-14)
- `privacy-policy.html` and `terms.html` — subdomain-specific, written for THESE
  pages (Formspree/Vercel/Google as the actual processors, TCPA consent language
  matching the form, state privacy rights incl. CA/TX/FL/OR, do-not-sell anchor
  at `privacy-policy.html#do-not-sell`). English only, with a Spanish notice
  directing ES speakers to call; translating legal text is a counsel decision.
  ⚠️ **These are drafted documents, not legal advice — the firm's own counsel
  must review and reconcile them with the policy on goldbergloren.com before
  they're relied on.** Governing-law clause (Terms §15) in particular is a
  placeholder ("state where the office handling your inquiry is located").
- Real footer on every lander: firm identity + per-market office line + tap-to-call
  (auto-picks the market's tracking number) + intake email; practice-area
  cross-links (same city, other case types); location cross-links (same case type,
  all other cities, current city rendered as plain text); legal bar with Privacy /
  Terms / Do Not Sell. All footer copy localizes to Spanish.
- Cross-links are deliberately footer-only — every exit link costs conversion
  (Unbounce: 13.5% CVR at 1 link → 10.5% at 5+), and the landers are noindex so
  cross-links earn no SEO. Do NOT add them higher up the page.
- Footer city list regenerates from geo data at bake time; `generate-geo.mjs`
  rewrites `data-xcase` hrefs per city and marks the current city. Nothing to
  maintain by hand when a market is added.
- Legal links also on `thank-you.html` and `404.html`.

## Cookies / privacy stance
No cookie banner: US-only traffic, no state requires EU-style opt-in consent,
and a banner costs conversion. Implemented instead: Privacy Policy + Terms of Use
+ "Do Not Sell or Share My Personal Information" footer links (all on-subdomain),
TCPA consent checkbox on the form, full attorney-advertising disclaimer block.
If they ever target EU/UK traffic (they shouldn't), revisit.

## Geo system
- Baked pages (use for campaigns): zero flash, works without JS.
- Dynamic: `car-accident.html?geo=midland-tx&lang=es` for testing/param routing.
- New market = one JSON entry in `#geo-data` (city, h1city, h1city_es, phone,
  review, serve, office, sol + _es variants, optional gtm) → re-bake all 3.
- Review counts are real per-market numbers — never invent them for a new city.

## New case types
Copy a master → change title/description/og, hero subhead, results order,
2–3 FAQ items (+ their ES entries in `#i18n-es`), `case_type` in the JS payload
and the i18n hero-sub/FAQ ops. Geo JSON carries over unchanged.

## Shared support pages / sitelink destinations (2026-09-22)
Six shared pages exist so Google Ads sitelinks have real destinations instead of
anchors on the ad's own final URL. Built by `node generate-support-pages.mjs`:

| Page | Answers |
|---|---|
| `no-fee.html` | "What's this going to cost me?" |
| `case-review.html` | "What actually happens if I call?" |
| `settlements.html` | "Do they actually recover money?" |
| `reviews.html` | "What do real clients say?" |
| `maximize-settlement.html` | "Do I even need a lawyer?" |
| `our-team.html` | "Who am I actually hiring?" |

**Shared, but geo-aware.** One page serves all 22 markets; it adapts at load:
- `?geo=<city-slug>` — swaps the phone number and loads that market's GTM
  container, so CallRail still attributes the call. **Drop this and calls fall
  back to the national line (512) 960-3887 and stop attributing to the market.**
- `?ct=<case-type>` — points every "back to the case review" CTA at the matching
  lander. Defaults to `car-accident`.
- `?lang=es` — Spanish. Same `gl-lang` localStorage key as the landers, so the
  visitor's choice follows them from lander to support page and back. An explicit
  `?lang=en` overrides a stored preference.

Numbers and GTM containers are read out of `car-accident.html`'s `#geo-data` at
build time — **adding a market there is the only edit needed**, then re-run the
generator. There is no second copy of the phone list to keep in sync.

Deliberate choices:
- **Indexable (`index,follow`) as of 2026-09-22.** Originally shipped `noindex`
  to avoid competing with goldbergloren.com; the client confirmed that isn't a
  concern, and unlike the landers these six are six unique pages rather than 92
  city duplicates, so there is no doorway-page risk. See the SEO section below
  for what indexing them required beyond deleting the meta tag.
- **No form on any of them.** They hand off to the lander's single form, so
  there is exactly one form to maintain, test, and keep TCPA-compliant.
- **Ratings grid on `reviews.html` renders only offices with a real Google
  rating** (Portland 4.6/489, Fresno 4.2/57, Boise 5.0/37, Fargo 5.0/72,
  Plantation 4.4/106) — pulled from geo data, never invented. Markets without a
  rating simply don't get a card.
- **James Loren has no photo in `img/`**, so he renders as a navy "JL" monogram.
  Drop a real headshot at `img/james-loren.jpg` and swap the monogram div for an
  `<img>` when one exists — do not substitute a stock photo.
- Clarity + ClickCease tags on all six, same as every other page.

Tests: `tests/support-e2e.mjs` (39 checks) — geo phone swap, hostile-param
fallback, CTA routing, EN/ES round trip, language persistence, dataLayer payload,
compliance copy, no-duplicate-form, image resolution, hub listing.

### SEO on the support pages (2026-09-22)
Making them indexable needed more than removing `noindex`:

- **Canonical, parameter-free**, e.g. `https://results.goldbergloren.com/no-fee.html`.
  This is the load-bearing one. The pages accept `?geo=` × 22, `?ct=` × 4 and
  `?lang=` × 2 — without a canonical that is ~176 indexable duplicates of every
  page. Ads keep using the parameters; organic consolidates on the clean URL.
- **`LegalService` JSON-LD with `sameAs: goldbergloren.com`** on every page. The
  subdomain is a different host to Google; `sameAs` says "same firm", not
  "competitor". `Person` schema for both partners on `our-team.html`.
- **No `aggregateRating` or `Review` markup, deliberately.** Google does not show
  review rich results for self-serving reviews about a business on its own site,
  and marking them up anyway risks a structured-data manual action. The reviews
  still display to humans — they just aren't marked up. Do not "fix" this.
- **Absolute OG/Twitter URLs.** (The landers' `og:image` is a *relative* path,
  which is invalid for Open Graph — worth fixing there separately.)
- **`robots.txt` + `sitemap.xml`**, generated alongside the pages so they cannot
  drift. robots.txt deliberately **allows everything**: the landers rely on a
  `noindex` meta tag, and a crawler blocked by robots.txt never sees it.
- Titles ≤62 chars, descriptions 110–165, enforced by the test suite.

**The landers stay `noindex`, and that should not change.** 22 cities × 4 case
types of near-identical copy with the city swapped is the textbook doorway-page
pattern Google penalises, and a manual action would hit the whole subdomain.
The six support pages are safe to index precisely because they are unique.

**Spanish is not indexed.** `?lang=es` is a JS toggle on the same URL, and the
canonical points at the English version. Getting Spanish into organic properly
means separate `-es.html` files with hreflang pairs — a real piece of work, not
a config flag. Flagged, not done.

### Bio claims — verified 2026-09-22
Checked against the firm's own published material before using:
- **George Z. Goldberg** — J.D. University of Miami School of Law, 1994, magna
  cum laude. First two years in practice at an aviation defense firm, defending
  airlines and insurance companies in injury litigation; opened his own injury
  firm in 1996. Founding and managing partner.
- **James M. Loren** — Senior partner and the firm's most senior trial lawyer;
  also its CFO. 20+ years in practice, **50+ cases tried to verdict** (this is
  where the firm's "50+ trials to verdict" figure comes from — it is his
  record, so attribute it to him, not to the firm generally). Certified Public
  Accountant. Bar admissions: FL, GA, OR, WA, ME, WI; has tried cases in federal
  court in TX, CO, NM, ND, MI, TN, IL, IN.
- Firm-wide: 20,000+ cases and over half a billion dollars recovered since 1994,
  21 offices in 16 states — all corroborated.

**Two things deliberately NOT used:**
- The firm publishes a **"98% success rate."** Unsubstantiated success-rate
  claims are a bar-complaint risk in attorney advertising in several states, and
  it is not needed — the settlement figures do the same job. Left off every page.
- The firm's **published national number is (888) 522-0335.** Our pages use the
  CallRail tracking lines on purpose; do not swap the published number in or
  call attribution breaks.

**Open item for the client:** neither partner's listed bar admissions include
Texas state bar (both have federal-court practice in Texas). The footer already
carries "Attorneys are licensed by state; not all attorneys are licensed in every
state," which covers the advertising. Worth confirming which Texas-licensed
attorney is responsible for Texas matters, since DFW and San Antonio are where
the ad spend is going.

## Shared pages redesign — goldbergloren.com look (2026-09-22)
The six shared pages were rebuilt to match the firm's own site, from the client's
phone screenshots of goldbergloren.com: deep navy + metallic gold, Playfair
Display headlines with gold italic accents over DM Sans, a gold results ticker,
square gold CTAs with a light sheen, ghosted serif numerals behind each hero,
and a sticky **Call Now / Free Review** bar on phones (the firm's has "Chat with
us"; ours routes to the lander's form, since there is no chat).

- **Fonts are self-hosted** in `fonts/` (Playfair Display + DM Sans variable
  woff2, ~112 KB total, SIL Open Font License — licence files alongside). No
  Google Fonts request, so no third-party dependency and no extra DNS lookup.
  Preloaded; `font-display: swap`, so text never waits on them.
- **Our Team uses the firm's homepage partner portrait** as its hero, and each
  partner now has his own photo. James Loren's headshot (`img/james-loren.jpg`)
  is cropped from that portrait — the left-hand partner. Basis: both George
  Goldberg headshots in this repo's history (the original and the "bio
  headshot" swap) are the right-hand partner, so the left is James.
  **Confirm with the firm before merging** — it is an inference, not a label.
- **The page chrome is otherwise unchanged in behaviour:** `?geo=` swaps phone +
  GTM, `?ct=` routes the CTAs, `?lang=es` swaps language, all 95 support-suite
  checks pass. The geo lookup was also hardened: `?geo=constructor` used to
  resolve to a JavaScript internal and produce `tel:undefined`.
- **Motion respects `prefers-reduced-motion`** (ticker, badge strip and button
  sheen all stop).
- Checked at 320 / 360 / 375 / 390 / 414 / 768 / 1024 / 1440 px in English and
  Spanish: no overflow, clipping or wrapped labels. A 320px sweep now runs in
  the suite — it caught an 11px header overflow that mobile emulation had hidden.

### Results used — sources for every figure
From the firm's own results page (client screenshots, 2026-09-22), verbatim:
- **$8.75 Million** settlement — premises liability, Ben Lomond, CA, Aug 2025
- **$4.5 Million** settlement — auto accident, Bonanza, OR, Apr 2025 (the
  description is truncated at "…requiring multiple surgeries." — the firm's
  full sentence runs on, and it was cut rather than completed from guesswork)
- **$1,750,000** wrongful death (ticker only on the firm's site — no details)

Confirmed by the client, 2026-09-22:
- **$14.6 Million** settlement — construction accident. Lexinter's listing for
  the firm: "$14.6 million for a construction site injury." It now leads the
  settlements page and the ticker.
- **The landers had this as "$14,000,000" — corrected to $14,600,000** in all
  four masters and re-baked: 98 pages (92 city + 6 keyword-test), one line each,
  verified by diff to be the only change. "Settled in 289 days" is unchanged.
- This also resolves the earlier worry: the firm's results page labels $8.75M
  its "largest settlement", but that page is "a selection of recent" results —
  the $14.6M case evidently predates it.

From the landers: $2.5M pedestrian (settled in 193 days) and the $1,025,000
policy-limits story.

**Still open:**
- **"$8,700,000 trucking" (landers only) — not used on the shared pages.** It is
  suspiciously close to the $8.75M *premises liability* case and no source
  confirms a trucking case at that figure. Needs the firm's word.
- **Pedestrian figures:** Lexinter also lists "$3.5 million for a pedestrian
  accident"; the landers show $2,500,000 pedestrian. May be two different cases
  — worth one question to the firm while confirming the trucking figure.

The support suite holds an allowlist of sourced dollar figures and fails on any
other, so a new number cannot slip onto these pages unverified.

### Copy dropped
The "You talk to lawyers, not phone trees" chip is gone from the shared pages:
it conflicts with the rule that intake copy says *a real person answers*, not
*an attorney answers*. **It is still on every lander** — worth the same fix there.

## Austin heading-outline test (2026-09-22)
The client asked for a separate Austin car-accident page, built to an exact
H1/H2/H3 outline, to test against the current Austin lander.
`austin-car-accident-attorneys.html` is built from the baked control
(`car-accident-austin-tx.html`): same design, hero, form and tracking, rebuilt
below the hero around his outline. *(Since 2026-09-29 it is built by
`generate-tag-landers.mjs` along with the other 87 NEW TAGs landers — see below.
The page itself is unchanged.)* **Setup, the outline and how to read results:
`NEW-TAGS-LANDERS.md`.**

- **Exact outline, enforced.** The page has exactly his 15 headings and no
  others. The form title, success message and footer column titles are styled
  paragraphs on this page. The build fails on any drift, and the suite checks
  it in English and Spanish.
- **Spanish rebuilt safely.** The landers' Spanish is positional, so 48 entries
  aimed at removed sections were dropped and 69 new ones added, targeted by ID.
  A test proves every entry lands on a real element. Call buttons translate
  around the number, so CallRail's swapped number survives a language change.
- **Tagged for the split:** `variant: "austin-headings"` on leads,
  `&variant=austin-headings` on the thank-you URL, and a `page_variant` GTM event.
- `noindex`, like every lander.
- Listed in the hub under its own section, **NEW TAGs Landers**.
- **"Over $500 Million Won" is the client's wording, kept as he wrote it.** The firm
  says *recovered* everywhere else. It was flagged, and "Recovered" is a one-word
  change if he ever wants it.

## "Maximize Your Compensation" → "Maximize Your Settlement" (2026-09-22)
The page's H1 is now **Maximize your *settlement*** (Spanish: *Maximice su
acuerdo*), and its URL moved to match: `maximize-settlement.html`.

- **The old URL still works.** `maximize-compensation.html` is now a tiny
  `noindex` redirect to the new page. It carries the query string and hash
  across, so `?geo=` and `gclid` survive and CallRail keeps attributing. It is
  generated by the same script (`RENAMED` in `generate-support-pages.mjs`).
- **Update the sitelink in Google Ads** to the new URL and the new text,
  **Maximize Your Settlement** (24 chars). `SITELINKS.md` is updated. The
  redirect covers the gap, but a direct URL saves visitors a hop.
- In GA4/GTM the `support_page` value for this page changes from
  `maximize-compensation` to `maximize-settlement` from today. Combine the two
  values when comparing periods across the rename.

## NEW TAGs landers — every market × case type (2026-09-29)
The client's Austin heading outline now covers **all 22 markets × 4 case types:
88 variant pages**, named `{city}-{case}-attorneys.html` (for example
`dallas-truck-accident-attorneys.html`). Each is a split-test variant of the live
lander for the same city and case type. **Setup, the outline per case type,
state-law notes and how to read results: `NEW-TAGS-LANDERS.md`. Every control →
variant pair: `CAMPAIGN-URLS-NEW-TAGS.md`.**

- **One generator:** `node generate-tag-landers.mjs` builds all 88 and rewrites
  `CAMPAIGN-URLS-NEW-TAGS.md`. It replaces `generate-austin-test.mjs`, and the
  Austin car page it builds is byte-for-byte the one approved on 2026-09-22, so a
  running Austin experiment is undisturbed. *(It stayed that way until the
  two-step form, 2026-09-29, and the Spanish fixes, 2026-09-30. Both reached
  every group identically.)* Re-run it, then `node build-hub.mjs`, after
  re-baking any master.
- **Same outline everywhere:** `{City} {Case} Attorneys`, with five case-type
  H3s per case. The client wrote the car list; **the truck, motorcycle and
  rideshare H3s are ours** and worth his sign-off.
- **State law per state:** filing window, fault rule, dram shop and rideshare
  coverage, stated generally, across seven states. Each page's copy names only
  its own state.
  Where a state largely shields bars (CA, NV, FL), the drunk-driver card points
  to UM/UIM coverage instead. Local roads and county come from a `MARKETS` table;
  a new market fails the build until it has a row.
- **Tagging:** leads carry `variant: "{city}-headings"` plus `case_type`; the
  thank-you URL gains `&variant=`; `page_variant` fires in GTM. Austin keeps
  `austin-headings`.
- **Same phone number and GTM container as each control**, `noindex`, and
  Spanish throughout. The ES headline reads *Abogados de Accidentes de Camión en
  Dallas*.
- Hub: the **NEW TAGs Landers** section lists all 88, by case type.
- Tests: `tests/tag-landers-e2e.mjs`. It covers all 88 pages in EN and ES:
  - exact outline, and every heading and new block translated
  - control's number, no overflow at 320px
  - state-law consistency, no other state or market named
  - sourced dollar figures only
  - real form submissions on a sample

## Group C — the partners' photo (2026-09-29)
Every NEW TAGs page now has a twin with the partners' photo:
`{city}-{case}-attorneys-photo.html`, 88 more pages. **Group C is group B plus the
photo, nothing else.** The test suite strips the photo out of each C page and checks
that the rest is byte-for-byte the B page. So B vs C measures the photo alone.

- **The photo:** the cutout of James M. Loren (left) and George Z. Goldberg (right),
  arms crossed, with name tags (*Senior Partner* / *Founding Partner*; Spanish
  *Socio Sénior* / *Socio Fundador*).
  - Files: `img/partners-480/720/960.webp`, 17–35 KB.
  - Fixed dimensions, so no layout shift; loaded with high priority.
- **Placement:**
  - Phones: right under the call buttons, so the faces are in the first screen and
    the headline and buttons don't move.
  - Desktop: in the form column beside the headline, standing behind the form card.
- **Tagging:** `variant: "{city}-headings-photo"` on leads, the thank-you URL and the
  `page_variant` event.
- **Built by the same generator** (`node generate-tag-landers.mjs` → all 176 test
  pages). The hub's NEW TAGs section lists Group B and Group C separately.
  `CAMPAIGN-URLS-NEW-TAGS.md` has A / B / C columns.
- **Running it:** Google Ads experiments are two-way, so run pairs. B vs C is the
  clean read on the photo; details in `NEW-TAGS-LANDERS.md`.
- **Found while testing:** in Spanish on screens 350px wide or narrower, every
  lander's hero was clipped on the right. The trust-badge row ("Evaluación
  Gratis"…) can't shrink below ~330px. This affected all groups, including the
  live controls. **Fixed 2026-09-30 in every group at once** — see "Spanish
  fixes" below.

## Two-step form (2026-09-29)
The lead form is now **two steps instead of three**, on every lander:
- **Step 1:** one tap on "Were you injured?" (Yes — I've seen a doctor / Yes — but not
  treated yet / I'm not sure).
- **Step 2:** name, mobile phone and consent.

The "When did the accident happen?" step is gone.

- **Every page changed together** — the national masters, all 88 city pages, the
  keyword pages, and NEW TAGs groups B and C. Group A (the live controls) and the
  test groups keep the same form, so the running comparisons stay fair. The NEW TAGs
  suite checks that every B and C page carries its control's form byte-for-byte.
- **Leads no longer carry `when`.** Formspree emails show name, phone, `injured`,
  case type, market and page. Intake can ask when it happened on the call. If a
  Zapier or CRM mapping reads `when`, it will now be blank.
- Phone validation, the consent checkbox, the honeypot, response-aware submit,
  the thank-you redirect and all tracking are unchanged. Spanish is fully
  translated ("Paso 1 de 2").
- Rebuilt with the usual pipeline, in order:
  1. `node generate-geo.mjs <master>.html --all` for each master
  2. `node generate-kw-test.mjs`
  3. `node generate-tag-landers.mjs`
  4. `node build-hub.mjs`

  The diff was verified to contain only the form change.

## Spanish fixes — small-phone hero and tab title (2026-09-30)
Two Spanish-only bugs on every lander, fixed in the four masters and re-baked
once with the pipeline above. All 274 pages — the four national masters, 88
city pages, 6 keyword pages and NEW TAGs groups B and C — get the same five
lines, so the A / B / C tests stay even. `austin-car-accident-attorneys.html`
changes again (after the two-step form), in Spanish only.

- **Hero clipped at ≤350px.** The Spanish badges need 330px; a 320px screen
  has 280px between the gutters. The hero's grid column grew to fit the badges,
  and `.hero{overflow:hidden}` cut off the headline, buttons and badges.
  - Now the column can shrink to the screen (`min-width:0` on the grid items).
  - At ≤374px the badges tighten to fit: 20px icons, less padding, `.72rem` text.
  - Both rules only match `html[lang="es"]`, so English renders as approved.
- **Tab title used the English city name** ("…en Los Angeles |"). It now uses
  the same Spanish phrase as the H1 (`h1city_es`): *en Los Ángeles*, *en el
  centro de Dallas*. National pages keep the title without a city unless
  `?geo=` names one.
- **Tests:** `scrollWidth` can't see what `overflow:hidden` clips, so the suites
  now also check that nothing inside `.hero-in` runs past the screen edge:
  - `tag-landers-e2e`: every B and C page, its control, and the national
    masters, at 320px in EN and ES, plus the 390/1440 sample
  - `austin-test-e2e` at 320/390/1440, and `kw-e2e` on the six kw pages at 320px
  - Spanish titles are checked on controls, B/C pages and the `?geo=` path.
- **Left alone on purpose:** English at 320–335px runs 16px into the right
  gutter (its badges need 296px against 280px). Nothing is clipped, and a fix
  would change the approved English layout.

## "Ask Us About Our Rental Car" heading on every lander (2026-10-09)
An H2, **Ask Us About Our Rental Car** (Spanish: *Pregúntenos Sobre Nuestro Auto
de Renta*), in the hero right under the call buttons, with a small car icon. Added
to the four masters and re-baked once with the pipeline above, so all 274 pages
— national masters, 88 city pages, 6 keyword pages and NEW TAGs groups B and C —
get the same five lines and every test group changes the same way.
`austin-car-accident-attorneys.html` changes for the third time since its
approval (after the two-step form and the Spanish fixes), equally across groups.

- **NEW TAGs outline:** the heading comes from the shared hero, so it is the
  second heading on every B and C page, between the H1 and "Types of Cases…".
  The generator's outline check and the test suites expect it there.
- **Group C on phones:** the partners' photo now sits under the heading instead
  of directly under the buttons; the faces are still in the first screen.
- **Tests:** `tag-landers-e2e` checks the heading on every B/C page, its control
  and the national masters (EN + ES, under the call buttons); `kw-e2e` on the six
  keyword pages; `austin-test-e2e` has it in the expected outline.

## Google Search Console verification file (2026-10-09)
`google7f4eb01d83939e39.html` at the site root is Google's HTML-file ownership
check for Search Console. It must stay at `https://results.goldbergloren.com/google7f4eb01d83939e39.html`
with its one line unchanged. If it is deleted, Search Console un-verifies the
site. It isn't a page: don't add it to the sitemap or the hub.

## PPC rep landers — groups D and E (2026-10-13)
The PPC rep's two paid-search designs, 14 Texas pages each (12 car, 2 truck), made
ad-ready by `node generate-rep-landers.mjs` from the rep's review builds in
`rep-landers/` (kept out of the deployment). Each is tested against the live lander
for the same city and case type (A); every URL is in `CAMPAIGN-URLS-PPC-REP.md`, and
the hub has a "PPC Rep Landers" section.

| Group | URL | Lead tag |
|---|---|---|
| **D · long** | `/car-accident-lawyer-dallas-tx/` (the rep's own URLs) | `variant: {city}-ppc-long` |
| **E · simple** | `/car-accident-lawyer-dallas-tx-simple/` | `variant: {city}-ppc-simple` |

The rep's design and copy are kept. What the build changes:
- **Review notes and unverified claims removed:**
  - every yellow VERIFY / PLACEHOLDER / "Legal review" note and the review-build comments. The rep's JSON-LD is rebuilt from the cleaned page (since 2026-10-14, below); its FAQ text carried the notes.
  - D's review-site badge row (Google rating, Avvo, Martindale-Hubbell, Super Lawyers)
  - the empty "Texas result" card; the results grid is two columns now
  - "home or hospital" visits; "by phone or video" stays
  - D's Prosper ER list
  - the unverified Denton County courthouse address. "Denton County district courts, Denton" stays.
- **Kept, because the live landers already say the same:**
  - the four stats ($550M+, 20,000+, 30+ years, 50+ trials)
  - the three client reviews, word for word
  - the two published results ($1,025,000 and $4,500,000)
  - the Texas two-year filing deadline and 50% fault rule
- **Forms send leads:**
  - Every form posts to the live landers' Formspree inbox (`_subject` GoldbergandlorenPPC) and lands on `/thank-you.html`, which fires the conversion.
  - D's bottom form gained the consent box it was missing. D's consent box is required, as on the live landers. D's "Were you injured?" answer is no longer pre-selected.
  - E keeps the rep's consent-by-submitting wording.
  - Phone numbers must match the control's, or the build stops.
- **Tracking:** GTM, Microsoft Clarity and ClickCease, copied from the control.
- **Added:** the partners' photo in the hero. In D the partners stand behind the form; in E the photo replaces George's headshot. Both groups also get the "Ask Us About Our Rental Car" H2 under the call buttons.
- **Small fixes:**
  - D's dead "ES" link is removed. The pages are English only.
  - "Attorney-client confidential" now reads "Confidential", because a web form isn't privileged.
  - Images moved to `/img/`, including `img/gl-logo.svg`.

**Still the firm's call before ads run:** the rep's note asking whether these pages
need Texas Rule 7.02/7.04 review or filing with the State Bar Advertising Review
Committee. The rep also flagged items that are on the **live** landers today:
- the $8,700,000 trucking and $14,600,000 construction results, which aren't on goldbergloren.com/case-results
- "Avvo 5.0" (the main site says 10.0)
- "Martindale-Hubbell Distinguished" (vs AV Preeminent)
- George's bio: "defending insurance companies" vs the main site's "airlines and corporations"

**Rebuilding:** if the rep sends new drafts, replace the files in `rep-landers/long/`
and `rep-landers/simple/` and re-run `node generate-rep-landers.mjs`, then
`node build-hub.mjs`. Each removal expects what it removes. If the rep changed
something, the build stops and names it, so the new wording gets checked by hand
before it publishes.

**Tests:** `tests/rep-landers-e2e.mjs` covers all 28 pages (and Arizona's 70 since 2026-10-14):
- no note or unverified claim left
- noindex and canonical
- the control's phone number and tracking
- no overflow or clipping at 320 and 390px
- photo, name tags and rental-car heading
- both forms on every page: payload fields, variant tag, thank-you redirect
- validation and a failed send on a sample

## PPC rep fixes and the Arizona pages (2026-10-14)
**The rep's (Igor's) three asks, on all 28 Texas pages:**
- **Titles fit in 60 characters.** The "| Goldberg & Loren" tail is dropped wherever the title would be longer.
  - D keeps the rep's title, e.g. "Dallas Car Accident Lawyer | Free Case Review 24/7".
  - E is titled from its own headline, e.g. "Car Accident Lawyer in Dallas, TX | Free Case Review 24/7".
- **No shared titles or descriptions.** E has its own meta description. The build stops if two of the 98 rep pages share a title or a description.
- **Schema is back.**
  - Every page carries the rep's LegalService block, with the page's own phone number.
  - Pages with an FAQ also carry FAQPage markup, generated from the questions and answers shown on the page.
  - The rep's version was removed earlier because its FAQ text carried the VERIFY notes; generating it from the page keeps the schema and the page identical.

**Arizona: 70 pages from the rep's AZ set** (`rep-landers/az/`, E's design):
- 63 keyword pages, one per ad-group keyword, at `/az/{area}/{keyword}/`. The areas: Flagstaff, Mohave County, Pinal County, Prescott Area, Tucson Metro, West Valley, Yuma.
- 7 sitelink pages at `/az/{page}/`: About, Arizona FAQs, Free Case Review, Injuries We Handle, No Fee Unless We Win, Truck Accident Claims, What To Do After a Crash.
- Calls go to (520) 376-2425 (confirmed as the firm's number).
- Leads go to the same Formspree inbox, tagged `geo: az-{area}` (sitelinks: `az`) and `variant: az-{area}-{keyword}`.
- Every URL and lead tag is in `CAMPAIGN-URLS-PPC-REP.md`. The hub lists them by area.

Decisions the firm made (2026-10-14):
- **James M. Loren** is named as the attorney responsible for the ads and for Arizona cases. This assumes he is admitted in Arizona.
- **The three client reviews stay, labelled "Texas client".** They are real reviews from the live site, word for word, but from Texas clients.
- **Arizona law statements and ADOT crash counts stay.** Every ADOT figure was checked against ADOT's 2024 Crash Facts (county Table 2-2, city Table 2-5) and matches; West Valley's 4,518 is the sum of its six cities.
  - Yuma's "among the highest rates per resident in Arizona" is removed, because ADOT's report doesn't say it.

The build removes the same unverified claims as in Texas: "home or hospital" visits and the review-site badge row. The About page's facts ($550M+ and 20,000+ cases since 1994, George Goldberg as founding partner, the Lakeway office) match the live landers and stay.

**Tracking:**
- Arizona has no live lander of its own. Its pages carry the Dallas lander's GTM, Clarity and ClickCease blocks, so the GTM container is **GTM-NK6KTLNL**, the one the rep's Texas pages use.
- If the Arizona ads run in a different Google Ads account with its own container, change `AZ.gtm`/`AZ.trackFrom` in `generate-rep-landers.mjs` and the `"az"` entry in thank-you.html.
- **Call tracking (2026-10-16):**
  - Every Arizona page loads the firm's Arizona CallTrackingMetrics number-swap script (company 977831359), verbatim, at the end of the body so it doesn't hold up the page.
  - Texas pages load Texas's own account; see "Call tracking — CallTrackingMetrics" under Tracking.
  - The number on the page is (520) 376-2425. The script replaces it with tracking numbers for visitors as CallTrackingMetrics is configured, and anyone it doesn't load for still calls (520) 376-2425.
  - The snippet is `AZ.callTracking` in `generate-rep-landers.mjs`.
  - The thank-you page doesn't load it.

**Thank-you page conversion fix (all landers, not only the rep's):**
- thank-you.html loaded a GTM container for only 6 markets. The landers' geo data assigns containers to 17.
- Since 2026-08-18, form leads from San Antonio, Downtown Dallas, Arlington, Dallas–Fort Worth, Fort Worth, Grapevine, Rockwall, Frisco, Plano, Celina, Prosper and McKinney reached a thank-you page with no container. Their `lead_form_submit` conversion never reached GTM. Calls (`call_click`) were tracked on the landers and are unaffected.
- The map is now complete. Markets with no container (Los Angeles, Las Vegas, Fresno, Fargo, the national pages) still load none.
- Expect form conversions in those 12 markets to rise from here. That's tracking, not a change in lead volume.

**Still the firm's call before the Arizona ads run:**
- a review against the Arizona Rules of Professional Conduct ER 7.1–7.3 and Ariz. R. Sup. Ct. 42 (the rep's note)
- confirming Arizona admission for the named attorney
- the "No Arizona office" wording, which the rep wrote into every page and footer

**Rebuilding** works as before: replace the drafts in `rep-landers/az/` and run `node generate-rep-landers.mjs`, then `node build-hub.mjs`.

**Tests:** `tests/rep-landers-e2e.mjs` now covers all 98 pages. On top of the Texas checks:
- titles ≤60 characters, and no shared title or description
- one valid JSON-LD block: LegalService with the page's number, and FAQPage matching the visible FAQ word for word
- one GTM container per page: the market's
- Arizona: phone, responsible attorney, "Texas client" labels, every form's lead tags
- the thank-you map matches the landers' containers, and the page loads the right container for sample geos


## Tennessee and Georgia landers in the rep's Arizona design (2026-10-29)
131 new pages, built by `generate-rep-landers.mjs` with the Arizona ones. The drafts come from `state-landers.mjs` instead of the rep's files.

| State | Areas | Pages |
|---|---|---|
| Tennessee | Nashville, Memphis, Knoxville, Chattanooga, Rutherford County | 52 |
| Georgia | Atlanta, Cobb, Gwinnett, North Fulton, Augusta, Macon, Savannah, Athens | 79 |

- **Keywords:** each area gets the rep's 9-keyword Arizona set at `/{st}/{area}/{keyword}/`:
  - auto accident lawyer {city}
  - car accident attorney {city}
  - car accident lawyer {city}
  - car accident lawyer {second city}
  - semi truck accident lawyer {city}
  - truck accident lawyer {city}
  - car accident attorney near me, car accident lawyer near me, truck accident attorney near me
- **Sitelinks:** 7 per state at `/{st}/{page}/`.
- **Why these areas:** chosen from search-volume research (OpenSEO, US volumes, 2026-10-29), monthly "car accident lawyer/attorney" searches:
  - Georgia: Atlanta 6,600, Augusta 1,900, Macon 1,300, Savannah 720, Alpharetta 590, Marietta 480, Athens 390.
  - Tennessee: Nashville 1,000, Memphis 390, Knoxville 320, Chattanooga 210, Murfreesboro 210.
  - Clarksville, Kingsport and Hendersonville showed no measurable volume.
- **Built for Quality Score (ad relevance):**
  - The H1 is the keyword plus the city, e.g. "Car Accident Attorney in Nashville, TN".
  - The keyword's case type and the city run through six H2s: the hero form, "Do You Have a Nashville Car Accident Case?", "What to Do After a Car Accident in Nashville", "Car Accidents Our Nashville Attorneys Handle", the closing form and the FAQ.
  - The title starts with the H1, and every meta description is the page's own.
  - The tests check that the H1 carries every word of the keyword and that at least 5 H2s name the city.
- **Same as Arizona:** design, partners' photo, rental-car heading, forms (Formspree, `variant: {st}-{area}-{keyword}`), GTM-NK6KTLNL (the thank-you map has `tn` and `ga`), JSON-LD, and Texas-client review labels.
- **Responsible attorney (both states require one, with contact information):**
  - Tennessee: George Z. Goldberg (TN BPR 024218, active).
  - Georgia: James M. Loren (State Bar of Georgia, active).
  - Every legal statement cites its statute or case in the footer.
- **Offices:** the copy doesn't claim or deny a local office. goldbergloren.com lists Knoxville (9111 Cross Park Dr.) and Atlanta (3355 Lenox Rd), but its Georgia page shows Augusta (823 Broad St). Confirm with the firm before adding an address.
- **Phone numbers (2026-11-02):** Tennessee (615) 880-6348, Georgia (404) 795-7921. Each is set as `phone`/`display` in `state-landers.mjs`; to change one, edit both and re-run `node generate-rep-landers.mjs` and `node build-hub.mjs`. Add each number to its state's swap list in CallTrackingMetrics so the script can replace it with a tracking number.
- **Statewide pages (2026-11-02):** `/tn/statewide/{keyword}/` and `/ga/statewide/{keyword}/`, 9 per state.
  - They serve the "near me" ad groups and the statewide ad groups, which used to land on the national pages.
  - Same design and checks as the city pages. The H1 names the state, e.g. "Car Accident Lawyer Near Me in Tennessee", and the state runs through the H2s.
  - Keywords: auto accident lawyer, car accident attorney, car accident lawyer, semi truck accident lawyer, truck accident attorney and truck accident lawyer {state}; plus car accident attorney / car accident lawyer / truck accident attorney near me.
  - Statewide crash figures:
    - Tennessee: 44,079 injury crashes in 2025, preliminary (the same state PDF as the county counts).
    - Georgia: 371,130 police-reported crashes and 1,403 deaths in 2024 (GOHS, "Georgia Traffic Safety Facts: Overview of Motor Vehicle Crashes in 2024").
  - Search volume (OpenSEO, US): "car accident lawyer/attorney georgia" about 1,300 a month, "auto accident lawyer georgia" 1,600, "tennessee car accident lawyer/attorney" 320.
- **Athens URLs (2026-11-02):** Athens now uses the other cities' pattern, e.g. `/ga/athens/car-accident-lawyer-athens/`.
  - The five old `-athens-ga` URLs redirect to the new ones and keep the query string and hash (`RENAMED` in `state-landers.mjs`).
  - This is the same pattern as `maximize-compensation.html`. An ad still pointing at an old URL keeps its gclid.
- **Call tracking (2026-11-02):** each state has its own CallTrackingMetrics account, set as `callTracking` in `state-landers.mjs`. Tennessee is company 664639969 and Georgia is 518532685. The thank-you page loads the matching one for leads from each state.

## Tennessee and Georgia landing-page fixes for Quality Score (2026-12-03)
Goal: raise Google Ads "Landing page experience" from Below average on the GA and TN statewide
campaigns' keywords. All 149 TN/GA pages change (`state-landers.mjs` drafts, built by
`generate-rep-landers.mjs`); URLs, phone numbers, call tracking, GTM, forms, noindex and the
attorney-advertising lines don't. Texas and Arizona pages are untouched.

- **Rental-car line:** no longer an H2. On TN/GA it is a bold line (`<p class="rental">`) after the
  crash-facts paragraph, so it no longer reads as that paragraph's heading. Wording unchanged.
- **Reviews:** the three reviews (from Texas clients) show the client's name only. No state, no
  relabelling; the word "Texas" no longer appears on any TN/GA page. If the firm prefers, the
  section can be removed instead (one block in `keywordDraft`).
- **Statewide H1s** use the keyword's own word order: "Georgia Car Accident Lawyer" (was "Car
  Accident Lawyer in Georgia"). Near-me and city H1s are unchanged.
- **First paragraph** (every keyword page) names the place and says the firm meets clients
  anywhere in the state by phone or video. No office is claimed or implied.
- **City pages:** a new section, "{Case} {Lawyers|Attorneys} Serving {City} and {County}", with
  three cards: who files the crash report, the court a suit is usually heard in (TN: the county's
  Circuit Court, filed where the crash happened, Tenn. Code Ann. § 20-4-101; GA: the county's State
  Court, or its Superior Court where it has none (Columbia, Oconee), generally where the at-fault
  driver lives, Ga. Const. art. VI, § II, ¶ VI) and the
  state's deadline (TN one year, GA two years, as in the ads).
- **Statewide and near-me pages:** a new section, "… Serving All of {State}" (city near-me pages:
  "Serving Clients Anywhere in {State}"), with roads, crash-report agency and court for the big
  metros (GA: Atlanta, Macon, Augusta, Savannah, Columbus; TN: Nashville, Memphis, Knoxville,
  Chattanooga, Murfreesboro, Clarksville), the deadline and the counties served.
- **Both words:** the new section's H2 uses the other word ("Lawyers" on an attorney page, and the
  reverse), and a new FAQ, "Is a car accident lawyer the same as a car accident attorney?",
  mentions auto accident and car wreck searches (truck pages: 18-wheeler, semi-truck).
- **Phones:** headline, call button and form come first; checklist, rental line, partners' photo
  and crash facts follow the form. The form's first field is on the first screen above the sticky
  call bar at 360×640, 375×667, 390×664 and 412×839, and a call button is always visible (header
  and sticky bar). Desktop layout is unchanged apart from the rental line.
- **Speed:** Lighthouse 12 mobile (simulated slow 4G, tracking scripts blocked): score 99, LCP
  1.7–1.8 s, CLS 0. Re-run PageSpeed Insights on the live pages after deploy; GTM, Clarity,
  ClickCease and CallTrackingMetrics add blocking time there.
- **Tests:** `tests/rep-landers-e2e.mjs` checks each of the above on every TN/GA page.
- **Not done here (needs Google Ads access):** confirming each keyword's final URL (handoff step 0)
  and finding the GA "hit and run lawyer" lander used as the model.
- **Sources checked (2026-12-03):** each court against its county's or clerk's site (Columbia and
  Oconee have no State Court), Tenn. Code Ann. §§ 20-4-101 and 16-15-501 (General Sessions up to
  $25,000), Ga. Const. art. VI, § II, ¶ VI, and the crash-report agencies' own pages (Columbus PD,
  Bibb and Richmond County Sheriff's Offices, Savannah PD, Chatham County PD, Clarksville PD).
- **Needs the firm's approval before ads rely on it:** the new court, venue and crash-report
  statements (all cited), and the review treatment.
