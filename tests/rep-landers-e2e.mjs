// E2E for the PPC rep's landers: Texas groups D (long, {slug}/) and E (simple, {slug}-simple/),
// and the rep-style state pages (/{st}/{area}/{keyword}/, sitelinks at /{st}/{page}/): Arizona
// from the rep's drafts, Tennessee and Georgia from state-landers.mjs. Each Texas page is checked
// against its control ({case}-{geo}.html, group A), each state page against its state's
// settings, and all of them against the promise generate-rep-landers.mjs makes: none of the
// rep's review notes or unverified claims survive, titles are short and every title and
// description is the page's own, the schema matches the page, every form sends a tagged lead
// to the live landers' inbox and thank-you page (which loads the market's GTM container), the
// live landers' tracking is in place, the partners' photo and the rental-car line are in
// the hero. Tennessee and Georgia also get the landing-page fixes of 2026-12-03: no state on the
// (Texas) reviews, the rental-car line not a heading, a section with the city's (or the state's)
// courts, crash reports and deadline, both "lawyer" and "attorney", and on a phone the form on
// the first screen. Formspree mocked, third parties blocked.
import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { allPages, AZ, REP_STATES, TITLE_MAX, decode, text } from "../generate-rep-landers.mjs";
import { RENAMED } from "../state-landers.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url)).replace(/\/$/, "");
process.chdir(ROOT); // the generator's helpers read rep-landers/ relative to the repo
const TYPES = { webp: "image/webp", jpg: "image/jpeg", png: "image/png", svg: "image/svg+xml", woff2: "font/woff2" };
const server = createServer(async (req, res) => {
  let path = decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "");
  if (path === "" || path.endsWith("/")) path += "index.html";
  try {
    const body = await readFile(ROOT + "/" + path);
    res.writeHead(200, { "content-type": TYPES[path.split(".").pop()] || "text/html" });
    res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(8961, r));
const HOST = "http://localhost:8961/";
const BASE = "https://results.goldbergloren.com/";

const results = new Map();
const expect = (label, file, ok, detail = "") => {
  const r = results.get(label) || { n: 0, bad: [] };
  r.n++; if (!ok) r.bad.push(detail ? `${file}: ${detail}` : file);
  results.set(label, r);
};

const PAGES = allPages();
const TX = PAGES.filter(p => !REP_STATES[p.group]), AZP = PAGES.filter(p => p.group === "AZ");
const NEW = PAGES.filter(p => REP_STATES[p.group] && p.group !== "AZ"); // the states state-landers.mjs drafts
const ZIP = { AZ: "85701", TN: "37203", GA: "30303" };
const RENTAL = "Ask Us About Our Rental Car";
// what the rep marked, and the claims nobody could verify
const BANNED = [/VERIFY/, /PLACEHOLDER/, /Legal review/, /class="ph"/, /TEXAS RESULT/, /Avvo/, /Super Lawyers/, /Martindale-Hubbell/,
  /hospital room/, /home or (?:the )?hospital/, /Attorney-client confidential/, /\.\.\/assets\//, /href="#"/, /onsubmit/,
  /highest rates per resident/, /Goldberg &amp; Loren \| Goldberg &amp; Loren/];
const TRACKING = [/<!-- Google Tag Manager -->[\s\S]*?<!-- End Google Tag Manager -->/, /<!-- Microsoft Clarity -->[\s\S]*?<!-- End Microsoft Clarity -->/,
  /<!-- ClickCease\.com tracking-->[\s\S]*?<!-- ClickCease\.com tracking-->/, /<!-- Google Tag Manager \(noscript\) -->[\s\S]*?<!-- End ClickCease\.com tracking \(noscript\) -->/];

// ---- static: files, sources, hub, markup
expect(`${PAGES.length} pages built (14 × D and E, 70 Arizona, ${NEW.length} more states)`, "-", TX.length === 28 && AZP.length === 70 && NEW.length > 0 && PAGES.every(p => existsSync(`${ROOT}/${p.dir}/index.html`)),
  PAGES.filter(p => !existsSync(`${ROOT}/${p.dir}/index.html`)).map(p => p.dir).join(", "));
expect("the rep's review builds never deploy", ".vercelignore", /^rep-landers\/$/m.test(readFileSync(`${ROOT}/.vercelignore`, "utf8")));
const hub = readFileSync(`${ROOT}/index.html`, "utf8").split("<h2>PPC Rep Landers</h2>")[1]?.split("</section>")[0] || "";
const hubLinks = [...hub.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
expect("hub lists every D, E and state page", "index.html", PAGES.every(p => hubLinks.includes(p.url)) && hubLinks.length === PAGES.length, `${hubLinks.length} links`);

// the thank-you page loads the container each market's landers load (the "gtm" keys in the
// masters' geo data) and the Arizona pages' container, or none
const tyGtm = JSON.parse(readFileSync(`${ROOT}/thank-you.html`, "utf8").match(/var GTM = (\{[\s\S]*?\});/)[1]);
const geoGtm = Object.fromEntries(Object.values(REP_STATES).map(st => [st.slug, st.gtm]));
for (const m of ["car-accident", "truck-accident", "motorcycle-accident", "rideshare-accident"]) {
  const geos = JSON.parse(readFileSync(`${ROOT}/${m}.html`, "utf8").match(/<script type="application\/json" id="geo-data">([\s\S]*?)<\/script>/)[1]);
  for (const [g, v] of Object.entries(geos)) if (v.gtm) {
    if (geoGtm[g] && geoGtm[g] !== v.gtm) expect("thank-you GTM map matches the landers' containers", m, false, `${g}: ${geoGtm[g]} vs ${v.gtm}`);
    geoGtm[g] = v.gtm;
  }
}
const sortKeys = o => JSON.stringify(Object.keys(o).sort().map(k => [k, o[k]]));
expect("thank-you GTM map matches the landers' containers", "thank-you.html", sortKeys(tyGtm) === sortKeys(geoGtm),
  Object.keys({ ...tyGtm, ...geoGtm }).filter(k => tyGtm[k] !== geoGtm[k]).map(k => `${k}: ${tyGtm[k]} vs ${geoGtm[k]}`).join(", "));

// call tracking: the Texas markets' CallTrackingMetrics account is the "ctm" in the masters' geo
// data, on every Texas market and no other; Arizona's is the generator's
const ctmBlock = src => `<!-- CallTrackingMetrics -->\n<script type="text/javascript" src="${src}"></script>\n<!-- End CallTrackingMetrics -->`;
const ctmSrcs = new Set(), ctmWrong = [];
for (const m of ["car-accident", "truck-accident", "motorcycle-accident", "rideshare-accident"]) {
  const geos = JSON.parse(readFileSync(`${ROOT}/${m}.html`, "utf8").match(/<script type="application\/json" id="geo-data">([\s\S]*?)<\/script>/)[1]);
  for (const [g, v] of Object.entries(geos)) {
    if (v.ctm) ctmSrcs.add(v.ctm);
    if (!!v.ctm !== g.endsWith("-tx")) ctmWrong.push(`${m} ${g}`);
  }
}
expect("every Texas market, and no other, has the Texas CallTrackingMetrics account", "geo data", ctmSrcs.size === 1 && !ctmWrong.length, `${[...ctmSrcs]} ${ctmWrong.join(", ")}`);
const TX_CTM = [...ctmSrcs][0], TX_CTM_ID = (TX_CTM || "").match(/companies\/(\d+)\//)?.[1];
// each rep-style state's own account (its settings' snippet), by state slug
const ctmSrc = st => (st.callTracking.match(/src="([^"]+)"/) || [])[1] || "";
const ctmId = src => (src.match(/companies\/(\d+)\//) || [])[1] || "";
const STATE_CTM = Object.fromEntries(Object.values(REP_STATES).filter(st => st.callTracking).map(st => [st.slug, ctmSrc(st)]));
const AZ_CTM_ID = ctmId(STATE_CTM.az);
expect("every rep-style state has its own CallTrackingMetrics account", "-", Object.values(REP_STATES).every(st => STATE_CTM[st.slug])
  && new Set([TX_CTM, ...Object.values(STATE_CTM)].map(ctmId)).size === 1 + Object.keys(STATE_CTM).length, JSON.stringify(STATE_CTM));
const tyCtm = JSON.parse(readFileSync(`${ROOT}/thank-you.html`, "utf8").match(/var CTM = (\{[\s\S]*?\});/)[1]);
expect("thank-you call-tracking map matches the landers'", "thank-you.html", JSON.stringify(tyCtm) === JSON.stringify({ tx: TX_CTM, ...STATE_CTM }), JSON.stringify(tyCtm));
// every deployable page: Texas pages (baked for a Texas market, or a Texas rep page) carry the Texas
// block once, each rep-style state's pages that state's, every other page none
{
  const files = [];
  const walk = d => { for (const e of readdirSync(`${ROOT}/${d}`, { withFileTypes: true })) {
    const rel = d ? `${d}/${e.name}` : e.name;
    if (e.isDirectory()) { if (!/^(rep-landers|tests|node_modules|img|fonts|\..*)$/.test(rel)) walk(rel); }
    else if (e.name.endsWith(".html")) files.push(rel);
  } };
  walk("");
  const n = { tx: 0, none: 0 };
  for (const f of files) {
    const html = readFileSync(`${ROOT}/${f}`, "utf8");
    const rp = PAGES.find(p => `${p.dir}/index.html` === f);
    const state = rp ? (REP_STATES[rp.group]?.slug || "tx") : /data-baked="[a-z-]+-tx"/.test(html) ? "tx" : "none";
    n[state] = (n[state] || 0) + 1;
    const blocks = (html.match(/<!-- CallTrackingMetrics -->/g) || []).length;
    const ok = state === "none" ? blocks === 0 : blocks === 1 && html.includes(ctmBlock(state === "tx" ? TX_CTM : STATE_CTM[state]));
    expect("site-wide: each state's pages carry that state's CallTrackingMetrics, no other page any", f, ok, `${state}, ${blocks} block(s)`);
  }
  const want = { tx: 214, ...Object.fromEntries(Object.entries(REP_STATES).map(([g, st]) => [st.slug, PAGES.filter(p => p.group === g).length])) };
  expect("site-wide call-tracking sweep saw every state's pages", "-", Object.entries(want).every(([k, v]) => n[k] === v), JSON.stringify(n));
}

const seen = { title: new Map(), desc: new Map() };

for (const p of PAGES) {
  const file = p.url;
  const html = readFileSync(`${ROOT}/${p.dir}/index.html`, "utf8");
  const st = REP_STATES[p.group];
  const ctl = readFileSync(`${ROOT}/${p.control || st.trackFrom}`, "utf8");
  const ctlTel = p.control ? ctl.match(/class="btn btn-teal cta-call js-tel" href="(tel:\+\d+)"/)[1] : `tel:${st.phone}`;
  const left = BANNED.filter(re => re.test(html)).map(String);
  expect("no review note or unverified claim left", file, !left.length, left.join(" "));
  expect("noindex", file, html.includes('<meta name="robots" content="noindex,nofollow">'));
  expect("canonical is the page's own URL", file, html.includes(`<link rel="canonical" href="${BASE}${p.url}">`));
  const tels = [...new Set([...html.matchAll(/href="(tel:[^"]+)"/g)].map(m => m[1]))];
  expect("every call link dials the control's number (Arizona: its own)", file, tels.length === 1 && tels[0] === ctlTel, `${tels} vs ${ctlTel}`);
  // the control's tracking, byte-for-byte (Arizona: the container named in the generator)
  expect("GTM, Clarity and ClickCease exactly as on the control", file, TRACKING.every(re => { const c = ctl.match(re); return c && html.includes(c[0]); }));
  const gtms = [...new Set(html.match(/GTM-[A-Z0-9]+/g))];
  expect("one GTM container: the market's", file, gtms.length === 1 && gtms[0] === (p.control ? geoGtm[p.geo] : st.gtm), gtms.join());
  const ctm = (html.match(/<!-- CallTrackingMetrics -->/g) || []).length;
  const ctmWant = st ? st.callTracking : ctmBlock(TX_CTM);
  expect("the state's CallTrackingMetrics, once, or none where the state has no account (Texas: as on the control)", file,
    ctmWant ? ctm === 1 && html.includes(ctmWant) : ctm === 0, `${ctm} found`);

  // titles short enough not to be cut off; every title and description the page's own
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [, ""])[1]);
  const desc = decode((html.match(/<meta name="description" content="([^"]*)">/) || [, ""])[1]);
  expect(`title ≤${TITLE_MAX} characters`, file, title.length > 0 && title.length <= TITLE_MAX, `${title.length}: ${title}`);
  for (const [k, v] of [["title", title], ["desc", desc]]) {
    expect(`no two pages share a ${k === "title" ? "title" : "meta description"}`, file, !!v && !seen[k].has(v), `same as ${seen[k].get(v)}: ${v}`);
    seen[k].set(v, file);
  }
  // schema: the firm's LegalService with this page's number, and the FAQ exactly as shown
  const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  let graph = [];
  try { graph = JSON.parse(lds[0][1])["@graph"]; } catch { /* reported below */ }
  const legal = graph.find(g => g["@type"] === "LegalService"), faq = graph.find(g => g["@type"] === "FAQPage");
  expect("one JSON-LD block, valid", file, lds.length === 1 && graph.length > 0, `${lds.length} blocks`);
  expect("LegalService: the firm, with the page's phone number", file, !!legal && legal.name === "Goldberg & Loren, Personal Injury Attorneys" && `tel:${legal.telephone}` === ctlTel && legal.address?.addressLocality === "Lakeway",
    JSON.stringify(legal || {}).slice(0, 160));
  const shown = [...html.matchAll(/<details\b[^>]*>\s*<summary\b[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map(m => [text(m[1]), text(m[2])]);
  const marked = (faq?.mainEntity || []).map(q => [q.name, q.acceptedAnswer?.text]);
  expect("FAQPage: the questions and answers on the page, word for word", file,
    JSON.stringify(shown) === JSON.stringify(marked) && (!shown.length || !!faq), `${shown.length} shown, ${marked.length} marked up`);
  expect("schema carries no review note", file, !/VERIFY|PLACEHOLDER/.test(lds[0]?.[1] || ""));

  if (st) {
    expect("state pages: attorney responsible for the ad named", file, html.includes(`Attorney responsible for this advertisement: ${st.attorney}.`));
    const labels = (html.match(/ · Texas client<\/small>/g) || []).length;
    if (p.group === "AZ") expect("Arizona: every review labelled as a Texas client's", file, (p.kind === "sitelink" || labels === 3) && !html.includes("· Client review<"), `${labels} labels`);
    else {
      const revs = [...html.matchAll(/<div class="rev">[\s\S]*?<small>([^<]*)<\/small>/g)].map(m => m[1]);
      expect("Tennessee, Georgia: the reviews carry a name and no state, and the page never says Texas", file,
        (p.kind === "sitelink" ? !revs.length : revs.length === 3 && revs.every(r => /^[A-Z][a-z]+ [A-Z][a-z]+$/.test(r))) && !/Texas/.test(html), revs.join(" | "));
    }
  }
  // ad relevance: the keyword in the headline, the city in the section headings
  if (st && p.group !== "AZ" && p.kind === "keyword") {
    const h1 = text((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/) || [, ""])[1]);
    const norm = s => s.toLowerCase().replace(/[^a-z ]+/g, " ").replace(/\s+/g, " ");
    const missing = p.keyword.split("-").filter(w => !norm(h1).split(" ").includes(w));
    expect("new states: the H1 carries every word of the page's keyword", file, !missing.length, `${h1} lacks ${missing}`);
    const city = p.area === "statewide" ? st.name : h1.match(/ in ([^,]+?)(?:, [A-Z]{2})?$/)?.[1]; // the city, or the state on a statewide page
    if (p.area === "statewide" && !/near-me$/.test(p.keyword)) expect("statewide: the H1 in the keyword's word order", file, h1 === `${st.name} ${p.keyword.replace(/-(georgia|tennessee)$/, "").split("-").map(w => w[0].toUpperCase() + w.slice(1)).join(" ").replace("Semi Truck", "Semi-Truck")}`, h1);
    const h2s = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map(m => text(m[1]));
    const withCity = h2s.filter(h => city && h.includes(city)).length;
    expect("new states: the city in at least 5 H2s, the H1 in the title", file, withCity >= 5 && decode((html.match(/<title>([^<]*)/) || [, ""])[1]).startsWith(h1), `${withCity} of ${h2s.length} H2s name ${city}`);
    // both words people search with, in a heading and in the copy
    const heads = [h1, ...h2s].join(" ").toLowerCase();
    const body = text(html.replace(/<h[12]\b[\s\S]*?<\/h[12]>/g, "").replace(/<head>[\s\S]*?<\/head>/, "").replace(/<script\b[\s\S]*?<\/script>/g, "")).toLowerCase();
    expect("new states: \"lawyer\" and \"attorney\" both in the headings and both in the copy", file,
      /lawyer/.test(heads) && /attorney/.test(heads) && /lawyer/.test(body) && /attorney/.test(body) && /car wreck|18-wheeler/.test(body));
    // the first paragraph names the place and says no office visit is needed, anywhere in the state
    const sub = text((html.match(/<p class="sub">([\s\S]*?)<\/p>/) || [, ""])[1]);
    expect("new states: the first paragraph names the place and offers phone or video anywhere in the state", file,
      sub.includes(city) && new RegExp(`anywhere(?: else)? in ${st.name} by phone or video`).test(sub), sub);
    // the deadline in the page's copy, not only in the (collapsed) FAQ
    const open = text(html.replace(/<section class="s faq">[\s\S]*?<\/section>/, ""));
    expect("new states: the state's filing deadline on the page outside the FAQ", file,
      st.abbr === "TN" ? /one year (?:from|of) the crash/i.test(open) : /two years (?:from|of) the crash/i.test(open));
    // the city's courts, crash reports and deadline (city pages), the state's cities and counties
    // (statewide and near-me pages)
    const h2Local = h2s.find(h => / Serving /.test(h) && !/Anywhere|All of/.test(h));
    const h2State = h2s.find(h => /Serving (?:All of|Clients Anywhere in) /.test(h));
    if (p.area !== "statewide") {
      const sec = html.split(/<h2 class="h">[^<]* Serving (?!All of|Clients Anywhere)/)[1]?.split("</section>")[0] || "";
      expect("city pages: a section with the city and its county, its crash report, court and deadline", file,
        !!h2Local && h2Local.includes(city) && / County$/.test(h2Local) && /The crash report/.test(sec) && /Where your case is heard/.test(sec)
        && /Your deadline/.test(sec) && (st.abbr === "TN" ? /Circuit Court/ : /(?:State|Superior) Court of/).test(sec), h2Local || "no section");
    }
    if (p.area === "statewide" || /near-me$/.test(p.keyword)) {
      const sec = html.split(/<h2 class="h">[^<]*Serving (?:All of|Clients Anywhere in) /)[1]?.split("</section>")[0] || "";
      const cards = (sec.match(/<div class="card">/g) || []).length, counties = (sec.match(/<li>[^<]* County<\/li>/g) || []).length;
      expect("statewide and near-me pages: the state's cities (roads, reports, courts), deadline and counties", file,
        !!h2State && h2State.includes(st.name) && cards >= 6 && counties >= 8 && /Deadline:/.test(sec) && /by phone or video/.test(sec), `${h2State} ${cards} cards ${counties} counties`);
    }
  }
  const rel = [...html.matchAll(/href="(\.\.\/[^"#]+)"/g)].map(m => m[1]).filter(h => !existsSync(`${ROOT}/${p.dir}/${h}index.html`));
  expect("links to other rep pages resolve", file, !rel.length, rel.join(", "));
  const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map(m => m[1]).filter(id => !html.includes(`id="${id}"`));
  expect("in-page anchors resolve", file, !anchors.length, anchors.join(", "));
  const imgs = [...html.matchAll(/(?:src|href)="\/(img\/[^"]+)"/g)].map(m => m[1]).filter(f => !existsSync(`${ROOT}/${f}`));
  expect("every image file exists", file, !imgs.length, imgs.join(", "));
}

// ---- browser
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type,Accept" };
let posts = [], formspreeStatus = 200, gtmRequests = [], ctmRequests = [];
const newCtx = async width => {
  // non-mobile on purpose: mobile emulation widens the layout viewport and hides overflow
  const ctx = await browser.newContext({ viewport: { width, height: 800 } });
  await ctx.route(/formspree\.io/, async route => {
    if (route.request().method() === "OPTIONS") return route.fulfill({ status: 204, headers: CORS });
    posts.push(JSON.parse(route.request().postData()));
    return route.fulfill({ status: formspreeStatus, headers: CORS, contentType: "application/json", body: formspreeStatus === 200 ? '{"ok":true}' : '{"error":"x"}' });
  });
  await ctx.route(/googletagmanager\.com|clarity\.ms|buzzfighter\.com|calltrk\.com/, r => {
    const u = r.request().url();
    if (/gtm\.js/.test(u)) gtmRequests.push(u);
    if (/calltrk\.com\/.*\/swap\.js$/.test(u)) ctmRequests.push(u);
    return r.abort();
  });
  return ctx;
};
// .hero{overflow:hidden} would hide clipping from scrollWidth: check the hero's own boxes
const heroClip = () => {
  const vw = document.documentElement.clientWidth;
  let worst = null, px = 0.5;
  for (const e of document.querySelectorAll("section.hero *")) {
    const over = e.getBoundingClientRect().right - vw;
    if (over > px) { worst = e; px = over; }
  }
  return worst ? `${worst.tagName.toLowerCase()}${worst.getAttribute("class") ? "." + worst.getAttribute("class").split(" ")[0] : ""} +${Math.round(px)}px` : "";
};
const snapshot = pg => pg.evaluate(() => {
  const r = document.querySelectorAll(".rental"), h = r[0];
  const above = document.querySelector(".cta-row") || document.querySelector(".hero ul.checks");
  const img = document.querySelector(".hero-team img");
  return {
    rental: r.length !== 1 ? `${r.length} found` : !h.closest("section.hero") ? "not in the hero" : h.getBoundingClientRect().top < above.getBoundingClientRect().bottom ? "above the call buttons" : h.textContent.trim(),
    rentalTag: h ? h.tagName.toLowerCase() : "",
    // after the crash-facts paragraph (Tennessee, Georgia), not over it
    rentalAfterLocal: !!(h && document.querySelector(".hero .local") && document.querySelector(".hero .local").compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING),
    // the form's first field and a call link, on an iPhone 14's first screen (390 × 664 under the
    // browser's bars) above the sticky call bar
    fold: (() => { const inp = document.querySelector("#case-form input:not(.hp)"), bar = document.querySelector(".mbar"), call = document.querySelector(".hcall");
      const barH = bar && getComputedStyle(bar).display !== "none" ? bar.getBoundingClientRect().height : 0;
      return { field: inp ? Math.round(inp.getBoundingClientRect().bottom + scrollY) : 9999, limit: Math.round(664 - barH),
        call: !!call && getComputedStyle(call).display !== "none" && call.getBoundingClientRect().bottom + scrollY <= 664 }; })(),
    photo: img ? img.complete && img.naturalWidth > 0 : false,
    tags: [...document.querySelectorAll(".hero-team .tn b")].map(b => b.textContent),
    dl: (window.dataLayer || []).filter(e => e.event === "page_variant").map(e => e.variant),
    over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    text: document.body.innerText,
  };
});
const PHONE = "(214) 555-0147";
const zipFor = p => ZIP[p.group] || "75201";
async function submit(pg, p, form) {
  if (p.design === "long" && form === "hero") {
    await pg.click('#case-form label.opt:nth-child(2)');
    await pg.fill("#n", "Pat Tester"); await pg.fill("#p", PHONE); await pg.check("#c1");
    await pg.click('#case-form button[type="submit"]');
  } else if (p.design === "long") {
    await pg.fill("#n2", "Pat Tester"); await pg.fill("#p2", PHONE); await pg.check("#c2");
    await pg.click('#case-form-2 button[type="submit"]');
  } else {
    const pre = form === "hero" ? "#case-form-" : "#case-form-2-";
    await pg.fill(pre + "fn", "Pat"); await pg.fill(pre + "ln", "Tester"); await pg.fill(pre + "ph", PHONE);
    await pg.fill(pre + "zip", zipFor(p)); await pg.fill(pre + "em", "pat@example.com"); await pg.fill(pre + "d", "Rear-ended on I-35E");
    await pg.click(`${form === "hero" ? "#case-form" : "#case-form-2"} button[type="submit"]`);
  }
}

const t0 = Date.now();
for (const width of [320, 390]) {
  const ctx = await newCtx(width);
  const pg = await ctx.newPage();
  const missing = [];
  pg.on("response", r => { if (r.url().startsWith(HOST) && r.status() >= 400) missing.push(r.url()); });
  for (const p of PAGES) {
    const file = p.url;
    missing.length = 0; ctmRequests = [];
    await pg.goto(HOST + p.url);
    await pg.waitForFunction(() => { const i = document.querySelector(".hero-team img"); return i && i.complete; }, null, { timeout: 5000 }).catch(() => {});
    const s = await snapshot(pg);
    const clip = await pg.evaluate(heroClip);
    expect(`${width}px: no horizontal overflow`, file, s.over <= 0, `${s.over}px`);
    expect(`${width}px: nothing in the hero runs past the screen edge`, file, !clip, clip);
    if (width === 320) continue;
    expect("nothing on the page 404s", file, !missing.length, missing.join(", "));
    const drafted = !!p.draft;
    expect("rental-car line under the call buttons (an H2; Tennessee and Georgia: a line after the crash facts, not a heading)", file,
      s.rental === RENTAL && (drafted ? s.rentalTag === "p" && s.rentalAfterLocal : s.rentalTag === "h2"), `${s.rental} <${s.rentalTag}>${drafted && !s.rentalAfterLocal ? " before the crash facts" : ""}`);
    if (drafted) expect("Tennessee, Georgia on a phone: a call button and the form's first field on the first screen", file,
      s.fold.call && s.fold.field <= s.fold.limit, `field ends at ${s.fold.field}px, limit ${s.fold.limit}px, call ${s.fold.call}`);
    expect("partners' photo loads, name tags James M. Loren and George Z. Goldberg", file, s.photo && s.tags.join() === "James M. Loren,George Z. Goldberg", `${s.photo} ${s.tags}`);
    expect("page_variant pushed once, with the group's tag", file, s.dl.length === 1 && s.dl[0] === p.variant, JSON.stringify(s.dl));
    expect("no review note in the rendered text", file, !/VERIFY|PLACEHOLDER|Legal review/.test(s.text));
    const ctmGot = ctmRequests.map(u => u.match(/companies\/(\d+)\//)[1]).join();
    expect("loads its state's CallTrackingMetrics number swap", file, ctmGot === (REP_STATES[p.group] ? ctmId(STATE_CTM[REP_STATES[p.group].slug]) : TX_CTM_ID), ctmGot || "none");

    // both forms send a tagged lead and land on the thank-you page
    for (const form of p.kind === "sitelink" ? ["hero"] : ["hero", "bottom"]) {
      posts = [];
      await pg.goto(HOST + p.url);
      await submit(pg, p, form);
      const landed = await pg.waitForURL(/thank-you\.html/, { timeout: 8000 }).then(() => pg.url(), () => pg.url());
      const d = posts[0] || {};
      const want = { phone: "2145550147", case_type: p.cs, geo: p.geo, variant: p.variant, form, _subject: "GoldbergandlorenPPC" };
      const bad = Object.entries(want).filter(([k, v]) => d[k] !== v).map(([k, v]) => `${k}=${d[k]} want ${v}`);
      if (p.design === "long" && form === "hero") { if (d.injured !== "Yes, but I haven't been treated yet") bad.push(`injured=${d.injured}`); if (!d.when) bad.push("no when"); }
      if (p.design === "long" && d.consent !== "checkbox") bad.push(`consent=${d.consent}`);
      if (p.design === "simple" && (d.zip !== zipFor(p) || d.email !== "pat@example.com" || !d.case_type_selected || d.details !== "Rear-ended on I-35E")) bad.push("E fields");
      if (!(d.name || "").includes("Pat")) bad.push(`name=${d.name}`);
      expect(`${form} form: one lead, tagged, with every field`, file, posts.length === 1 && !bad.length, `${posts.length} posts ${bad.join(" ")}`);
      expect(`${form} form: lands on the thank-you page with geo, case type and variant`, file,
        landed.includes(`/thank-you.html?geo=${p.geo}&ct=${p.cs}&variant=${p.variant}`), landed);
    }
  }
  await ctx.close();
}

// the thank-you page loads the market's container, and fires the conversion into it
{
  const ctx = await newCtx(390);
  const pg = await ctx.newPage();
  const CASES = { "fort-worth-tx": "GTM-NK6KTLNL", "mckinney-tx": "GTM-NK6KTLNL", "boise-id": "GTM-58MTFGGD", "az-tucson-metro": AZ.gtm, az: AZ.gtm,
    "tn-nashville": REP_STATES.TN.gtm, ga: REP_STATES.GA.gtm,
    "los-angeles-ca": "", "": "" };
  const CTM_CASES = { "fort-worth-tx": TX_CTM_ID, "mckinney-tx": TX_CTM_ID, "boise-id": "", "az-tucson-metro": AZ_CTM_ID, az: AZ_CTM_ID, "tn-nashville": ctmId(STATE_CTM.tn), ga: ctmId(STATE_CTM.ga), "los-angeles-ca": "", "": "" };
  for (const [geo, want] of Object.entries(CASES)) {
    gtmRequests = []; ctmRequests = [];
    await pg.goto(`${HOST}thank-you.html?geo=${geo}&ct=car-accident&variant=x`);
    await pg.waitForTimeout(150);
    const got = gtmRequests.map(u => new URL(u).searchParams.get("id")).join();
    const conv = await pg.evaluate(() => (window.dataLayer || []).filter(e => e.event === "lead_form_submit").length);
    expect("thank-you page: the market's GTM container (or none), then lead_form_submit", `geo=${geo || "(none)"}`, got === want && conv === 1, `${got || "no container"} want ${want || "none"}, ${conv} events`);
    const ctmGot = ctmRequests.map(u => u.match(/companies\/(\d+)\//)[1]).join();
    expect("thank-you page: the state's CallTrackingMetrics number swap (or none)", `geo=${geo || "(none)"}`, ctmGot === CTM_CASES[geo], `${ctmGot || "none"} want ${CTM_CASES[geo] || "none"}`);
  }
  await ctx.close();
}

// moved pages: the old URL lands on the new page with the ad's query string and hash intact
{
  const ctx = await newCtx(390);
  const pg = await ctx.newPage();
  for (const [from, to] of Object.entries(RENAMED)) {
    expect("moved pages: the new page exists, the old URL is a noindex redirect", from, existsSync(`${ROOT}/${to}/index.html`)
      && /noindex/.test(readFileSync(`${ROOT}/${from}/index.html`, "utf8")) && PAGES.some(p => p.dir === to) && !PAGES.some(p => p.dir === from));
    await pg.goto(`${HOST}${from}/?gclid=test-123&kw=x#case-form`);
    await pg.waitForURL(u => u.pathname === `/${to}/`, { timeout: 5000 }).catch(() => {});
    const u = new URL(pg.url());
    expect("moved pages: the old URL redirects with the query string and hash", from,
      u.pathname === `/${to}/` && u.search === "?gclid=test-123&kw=x" && u.hash === "#case-form", pg.url());
  }
  await ctx.close();
}

// a sample, deeper: validation and a failed send
{
  const ctx = await newCtx(390);
  const pg = await ctx.newPage();
  for (const p of PAGES.filter(p => p.slug === "car-accident-lawyer-dallas-tx" || p.variant === "az-tucson-metro-car-accident-lawyer-tucson" || p.variant === "tn-nashville-car-accident-lawyer-nashville")) {
    const file = p.url;
    posts = [];
    await pg.goto(HOST + p.url);
    await pg.click('#case-form button[type="submit"]');
    const err = await pg.$eval("#case-form .ferr", e => !e.hidden && e.textContent);
    expect("empty form: an error, and nothing sent", file, !!err && !posts.length, `${err} ${posts.length}`);
    if (p.design === "long") {
      await pg.click('#case-form label.opt:nth-child(1)'); await pg.fill("#n", "Pat"); await pg.fill("#p", PHONE);
      await pg.click('#case-form button[type="submit"]');
      const e2 = await pg.$eval("#case-form .ferr", e => !e.hidden && e.textContent);
      expect("D: consent box required, as on the live landers", file, /consent/.test(e2 || "") && !posts.length, e2);
    }
    await pg.goto(HOST + p.url);
    formspreeStatus = 500;
    await submit(pg, p, "hero");
    await pg.waitForFunction(() => { const e = document.querySelector("#case-form .ferr"); return e && !e.hidden; }, null, { timeout: 5000 }).catch(() => {});
    const fail = await pg.evaluate(() => [document.querySelector("#case-form .ferr").textContent, document.querySelector('#case-form button[type="submit"]').disabled, location.pathname]);
    formspreeStatus = 200;
    expect("failed send: says so, offers the phone number, keeps the visitor on the page", file,
      fail[0].includes(REP_STATES[p.group]?.display || "(214) 466-2129") && !fail[1] && !fail[2].includes("thank-you"), JSON.stringify(fail));
  }
  await ctx.close();
}
const secs = ((Date.now() - t0) / 1000).toFixed(0);
await browser.close();
server.close();

let failures = 0;
for (const [label, r] of results) {
  const ok = !r.bad.length;
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"} ${label} (${r.n - r.bad.length}/${r.n})`);
  for (const b of r.bad.slice(0, 6)) console.log(`     ${b}`);
  if (r.bad.length > 6) console.log(`     …and ${r.bad.length - 6} more`);
}
console.log(`\n${PAGES.length} PPC rep pages (Texas groups D and E, ${Object.values(REP_STATES).map(st => st.name).join(", ")}), at 320 and 390px, every form on each, in ${secs}s`);
console.log(failures ? `${failures} FAILING CHECK(S)` : "ALL PASS");
process.exit(failures ? 1 : 0);
