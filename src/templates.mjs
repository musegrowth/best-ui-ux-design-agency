// Page templates. Every renderer takes `ctx`:
//   ctx.href(routeKey)  -> link to a page ("/agencies/clay/" or "#agency-clay")
//   ctx.logo(file)      -> image src for a logo
// so the same markup builds the real site and the single-file preview.

import { site, nav } from "./data/site.mjs";
import { agencies, bySlug } from "./data/agencies.mjs";
import { disciplines, disciplineBySlug } from "./data/disciplines.mjs";
import {
  problems, soldAs, howToChoose, beforeYouSign, failureModes,
  homeFaqs, guides,
} from "./data/guidance.mjs";
import {
  methodologyUpdated, POINTS_PER_PILLAR, pillars, process, specialisms, commitments, methodologyFaqs,
} from "./data/methodology.mjs";

export const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const host = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const ext = (url, text, cls = "") =>
  `<a${cls ? ` class="${cls}"` : ""} href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;
const inDiscipline = (slug) => agencies.filter((a) => a.disciplines.includes(slug));

// Every page and its route key, used by the build to write files.
export function routes() {
  return [
    { key: "home", render: homePage },
    { key: "agencies", render: agenciesPage },
    ...agencies.map((a) => ({ key: `agency:${a.slug}`, render: (ctx) => agencyPage(ctx, a) })),
    { key: "disciplines", render: disciplinesPage },
    ...disciplines.map((d) => ({ key: `discipline:${d.slug}`, render: (ctx) => disciplinePage(ctx, d) })),
    { key: "guides", render: guidesPage },
    ...guides.map((g) => ({ key: `guide:${g.slug}`, render: (ctx) => guidePage(ctx, g) })),
    { key: "method", render: methodPage },
    { key: "contact", render: contactPage },
  ];
}

// ---------- shared parts ----------

// The page headline, with an optional tilted sticker under it.
function selected(text, badge, tag = "h1") {
  return `<div class="sel">
  <${tag}>${esc(text)}</${tag}>
  ${badge ? `<p class="sticker">${esc(badge)}</p>` : ""}
</div>`;
}

// Which menu item a page belongs to.
export const navSection = (key) =>
  ({ agency: "agencies", discipline: "disciplines", guide: "guides" })[key.split(":")[0]] ?? key;

export function header(ctx, current) {
  const section = navSection(current);
  const items = nav
    .map((n) => {
      const on = section === n.route ? ` aria-current="page"` : "";
      const cls = n.route === "contact" ? ` class="nav-cta"` : "";
      return `<li><a${cls} href="${ctx.href(n.route)}" data-nav="${n.route}"${on}>${esc(n.label)}</a></li>`;
    })
    .join("");
  return `<header class="site-head">
  <div class="wrap head-row">
    <a class="brand" href="${ctx.href("home")}" aria-label="${esc(site.name)}, home">
      <span class="mark" aria-hidden="true"></span>
      <span>${esc(site.wordmark)}</span>
    </a>
    <nav class="main-nav scroll" aria-label="Main"><ul>${items}</ul></nav>
  </div>
</header>`;
}

export function footer(ctx) {
  const col = (title, links) =>
    `<div><h2>${esc(title)}</h2><ul>${links.map(([r, t]) => `<li><a href="${ctx.href(r)}">${esc(t)}</a></li>`).join("")}</ul></div>`;
  return `<footer class="site-foot">
  <div class="wrap foot-grid">
    <div class="foot-brand">
      <p class="foot-name">${esc(site.wordmark)}</p>
      <p>The ${site.year} directory of UI/UX design agencies, compared on the facts buyers need.</p>
      <p>Reviewed ${esc(site.reviewed)}. No agency pays for a place on this site.</p>
    </div>
    ${col("Directory", [["agencies", "All agencies"], ...disciplines.map((d) => [`discipline:${d.slug}`, d.name])])}
    ${col("Read", [["guides", "Guides"], ...guides.map((g) => [`guide:${g.slug}`, g.title.replace(/ in \d{4}\?$/, "?")])])}
    ${col("About", [["method", "Our methodology"], ["contact", "Contact and corrections"]])}
  </div>
  <div class="wrap foot-base"><p>Email <a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p><p>© ${site.year - 1}–${site.year} ${esc(site.name)}</p></div>
</footer>`;
}

function faqBlock(items, heading = "Questions buyers ask") {
  return `<section class="band" aria-labelledby="faq-h"><div class="wrap narrow">
  <h2 id="faq-h">${esc(heading)}</h2>
  <div class="faq">${items
    .map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)
    .join("")}</div>
</div></section>`;
}

function facts(a) {
  const rows = [
    ["Base", a.base],
    ["Founded", a.founded ?? "Not published"],
    ["Team", a.team],
    ["Model", a.model],
    ["Rate", a.rate],
    ["Minimum", a.minProject],
    ["Builds it too", a.development],
    ["Clients include", a.clients.join(", ")],
  ];
  if (a.rating) rows.push(["Clutch", `${a.rating.score.toFixed(1)} from ${a.rating.reviews} reviews`]);
  return `<dl class="facts">${rows
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd${/^Not /.test(String(v)) ? ' class="na"' : ""}>${esc(v)}</dd></div>`)
    .join("")}</dl>`;
}

function logoImg(ctx, a, size = 48) {
  return `<img class="logo" src="${ctx.logo(a.logo)}" alt="" width="${size}" height="${size}" loading="lazy">`;
}

function entry(ctx, a, rank, total, note) {
  return `<article class="entry" id="entry-${a.slug}" aria-labelledby="t-${a.slug}">
  <p class="flabel">Rank ${rank} of ${total}</p>
  <div class="frame">
    <header class="ehead">
      ${logoImg(ctx, a)}
      <div class="etitle"><h3 id="t-${a.slug}"><a href="${ctx.href(`agency:${a.slug}`)}">${esc(a.name)}</a></h3><p>${esc(a.tagline)}</p></div>
      ${ext(a.website, `Visit ${host(a.website)}`, "visit")}
    </header>
    <p class="bestfor"><strong>Best for:</strong> ${esc(a.bestFor)}</p>
    <div class="ebody">
      <div class="eprose">
        <p>${esc(a.summary)}</p>
        ${note ? `<p class="dnote">${esc(note)}</p>` : ""}
        <aside class="sticky"><strong>Watch for</strong><p>${esc(a.watchFor)}</p></aside>
        <p class="more"><a href="${ctx.href(`agency:${a.slug}`)}">Read the full ${esc(a.name)} profile</a></p>
      </div>
      ${facts(a)}
    </div>
  </div>
</article>`;
}

function compareTable(ctx, list) {
  const head = ["Agency", "Base", "Founded", "Team", "Rate", "Builds it", "Clutch"];
  const body = list
    .map((a) => {
      const cells = [
        `<a href="#entry-${a.slug}">${esc(a.name)}</a>`,
        esc(a.baseShort),
        esc(a.founded ?? "Not published"),
        esc(a.team),
        esc(a.rate),
        esc(a.developmentShort),
        a.rating ? `${a.rating.score.toFixed(1)} <span class="muted">(${a.rating.reviews})</span>` : `<span class="muted">No profile</span>`,
      ];
      return `<tr>${cells.map((c, i) => `<td data-l="${head[i]}">${c}</td>`).join("")}</tr>`;
    })
    .join("");
  return `<div class="table-frame"><table class="stack compare">
  <thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>
  <tbody>${body}</tbody>
</table></div>`;
}

function chip(ctx, a, toEntry = true) {
  const href = toEntry ? `#entry-${a.slug}` : ctx.href(`agency:${a.slug}`);
  return `<a class="chip" href="${href}">${logoImg(ctx, a, 24)}<span>${esc(a.name)}</span></a>`;
}

// ---------- pages ----------

function homePage(ctx) {
  const total = agencies.length;
  const layers = agencies
    .map((a, i) => `<li><a href="#entry-${a.slug}"><span class="lr">${i + 1}</span>${logoImg(ctx, a, 28)}<span class="ln">${esc(a.name)}</span><span class="lm">${esc(a.baseShort)}</span></a></li>`)
    .join("");

  const problemRows = problems
    .map((p) => `<li><p>${esc(p.problem)}</p><div class="chips">${p.agencies.map((s) => chip(ctx, bySlug[s])).join("")}</div></li>`)
    .join("");

  const sold = soldAs
    .map((g) => `<div class="sold"><h3>${esc(g.name)}</h3><p>${esc(g.text)}</p><div class="chips">${agencies.filter((a) => a.soldAs === g.key).map((a) => chip(ctx, a)).join("")}</div></div>`)
    .join("");

  const disc = disciplines
    .map((d) => `<li><a href="${ctx.href(`discipline:${d.slug}`)}"><h3>${esc(d.name)}</h3><p>${esc(d.short)}</p><span class="count">${inDiscipline(d.slug).length} agencies</span></a></li>`)
    .join("");

  const main = `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      ${selected(`The ${total} best UI/UX design agencies for ${site.year}`, `Reviewed ${site.reviewed}`)}
      <p class="lede">A short, checked list of the studios worth calling for product UI/UX, websites, mobile apps, design systems and branding. Each one comes with the facts you need to compare them, and the one thing we'd ask about before signing.</p>
      <div class="actions"><a class="btn" href="#list-h">See the ranking</a><a class="btn ghost" href="${ctx.href("method")}">Our methodology</a></div>
      <p class="method-note">Every fact is checked against the agency's own site and public profiles. Where an agency doesn't publish something, we say so. No agency pays for its place.</p>
    </div>
    <nav class="layers" aria-label="Jump to an agency">
      <p class="lhead"><span>The ranking</span><span>${total} agencies</span></p>
      <ol>${layers}</ol>
    </nav>
  </div>
</section>

<section class="band" aria-labelledby="problem-h">
  <div class="wrap">
    <h2 id="problem-h">Start from the problem you have</h2>
    <p class="sub">Most teams hire an agency to fix one specific bottleneck. Find yours, then read those entries first.</p>
    <ul class="problems">${problemRows}</ul>
  </div>
</section>

<section class="canvas" aria-labelledby="list-h">
  <div class="wrap">
    <h2 id="list-h">The ${total} agencies</h2>
    <p class="sub">Ranked on four equally weighted pillars: design taste, process, results and team depth.</p>
    <div class="entries">${agencies.map((a, i) => entry(ctx, a, i + 1, total)).join("")}</div>
  </div>
</section>

<section class="band" aria-labelledby="compare-h">
  <div class="wrap">
    <h2 id="compare-h">The same facts, side by side</h2>
    <p class="sub">"Not published" means the agency doesn't state it on its own site. Clutch scores are out of 5, with the number of reviews in brackets.</p>
    ${compareTable(ctx, agencies)}
    <div class="sold-grid">${sold}</div>
  </div>
</section>

<section class="band tint" aria-labelledby="disc-h">
  <div class="wrap">
    <h2 id="disc-h">Find agencies by the work you need</h2>
    <ul class="disc-list">${disc}</ul>
  </div>
</section>

<section class="band" aria-labelledby="choose-h">
  <div class="wrap">
    <h2 id="choose-h">How to choose between them</h2>
    <div class="choose">${howToChoose.map((c) => `<div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`).join("")}</div>
  </div>
</section>

<section class="band tint" aria-labelledby="sign-h">
  <div class="wrap two">
    <div>
      <h2 id="sign-h">Ask these before you sign</h2>
      <p class="sub">Good agencies answer them without hesitating. Vague answers here usually mean vague work later.</p>
    </div>
    <ul class="questions">${beforeYouSign.map((q) => `<li>${esc(q)}</li>`).join("")}</ul>
  </div>
</section>

<section class="band" aria-labelledby="fail-h">
  <div class="wrap">
    <h2 id="fail-h">How agency projects usually go wrong</h2>
    <div class="fails">${failureModes.map((f) => `<div><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`).join("")}</div>
  </div>
</section>

${faqBlock(homeFaqs)}`;

  return {
    title: `${total} Best UI/UX Design Agencies for ${site.year} | ${site.name}`,
    description: site.description,
    main,
    jsonld: [itemList(ctx, agencies, `Best UI/UX design agencies for ${site.year}`), faqLd(homeFaqs)],
  };
}

function agenciesPage(ctx) {
  const filters = [`<button type="button" data-f="" aria-pressed="true">All</button>`]
    .concat(disciplines.map((d) => `<button type="button" data-f="${d.slug}" aria-pressed="false">${esc(d.name)}</button>`))
    .join("");
  const rows = agencies
    .map((a, i) => `<li class="row" data-d="${a.disciplines.join(" ")}" data-n="${esc([a.name, a.tagline, a.base, ...a.services, ...a.industries, ...a.clients].join(" ").toLowerCase())}">
  <span class="rk">${i + 1}</span>
  ${logoImg(ctx, a, 40)}
  <div class="rmain"><h2><a href="${ctx.href(`agency:${a.slug}`)}">${esc(a.name)}</a></h2><p>${esc(a.bestFor)}</p></div>
  <dl class="rfacts"><div><dt>Base</dt><dd>${esc(a.baseShort)}</dd></div><div><dt>Rate</dt><dd>${esc(a.rate)}</dd></div><div><dt>Builds it</dt><dd>${esc(a.developmentShort)}</dd></div></dl>
</li>`)
    .join("");
  const main = `
<section class="hero small"><div class="wrap">
  ${selected("All agencies", `${agencies.length} agencies`)}
  <p class="lede">Every agency in the directory in rank order. Search by name, service, industry or client, or narrow to one discipline.</p>
</div></section>
<section class="canvas"><div class="wrap">
  <div class="finder frame">
    <label for="q">Search agencies</label>
    <input id="q" type="search" placeholder="Try fintech, Webflow or Stripe" autocomplete="off">
    <div class="filters" role="group" aria-label="Filter by discipline">${filters}</div>
  </div>
  <p class="result-count" id="count" aria-live="polite">${agencies.length} agencies</p>
  <ul class="rows" id="rows">${rows}</ul>
  <p class="empty" id="empty" hidden>No agency matches that search. Try a broader word, or choose All.</p>
</div></section>`;
  return { title: `All UI/UX design agencies | ${site.name}`, description: `Search and filter all ${agencies.length} UI/UX design agencies in the directory by discipline, service, industry and client.`, main };
}

function agencyPage(ctx, a) {
  const i = agencies.indexOf(a);
  const prev = agencies[i - 1];
  const next = agencies[i + 1];
  const discLinks = a.disciplines
    .map((s) => {
      const d = disciplineBySlug[s];
      const r = inDiscipline(s).indexOf(a) + 1;
      return `<li><a href="${ctx.href(`discipline:${s}`)}">${esc(d.name)}</a> <span class="muted">rank ${r} of ${inDiscipline(s).length}</span></li>`;
    })
    .join("");
  const links = [
    ext(a.website, host(a.website)),
    a.rating ? ext(a.rating.url, "Clutch profile") : "",
    a.linkedin ? ext(a.linkedin, "LinkedIn") : "",
  ].filter(Boolean).map((l) => `<li>${l}</li>`).join("");

  const main = `
<section class="hero small"><div class="wrap profile-head">
  ${logoImg(ctx, a, 72)}
  <div>
    <p class="crumbs"><a href="${ctx.href("agencies")}">All agencies</a> / Rank ${i + 1} of ${agencies.length}</p>
    ${selected(a.name, a.tagline)}
  </div>
</div></section>
<section class="canvas"><div class="wrap">
  <div class="frame profile">
    <div class="eprose">
      <p class="bestfor"><strong>Best for:</strong> ${esc(a.bestFor)}</p>
      <p>${esc(a.summary)}</p>
      <aside class="sticky"><strong>Watch for</strong><p>${esc(a.watchFor)}</p></aside>
      <h2>Services</h2>
      <ul class="tags">${a.services.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      <h2>Industries</h2>
      <ul class="tags">${a.industries.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      <h2>Listed in</h2>
      <ul class="plain">${discLinks}</ul>
      <h2>Links</h2>
      <ul class="plain">${links}</ul>
    </div>
    ${facts(a)}
  </div>
  <nav class="pager" aria-label="More agencies">
    ${prev ? `<a href="${ctx.href(`agency:${prev.slug}`)}"><span>Previous</span>${esc(prev.name)}</a>` : "<span></span>"}
    ${next ? `<a class="nx" href="${ctx.href(`agency:${next.slug}`)}"><span>Next</span>${esc(next.name)}</a>` : ""}
  </nav>
</div></section>`;
  return {
    title: `${a.name}: ${a.tagline} | ${site.name}`,
    description: `${a.name} reviewed: ${a.bestFor.toLowerCase()}. Base, team size, rates, clients and what to check before hiring.`,
    main,
  };
}

function disciplinesPage(ctx) {
  const main = `
<section class="hero small"><div class="wrap">
  ${selected("Disciplines", `${disciplines.length} kinds of design work`)}
  <p class="lede">The same agency can be excellent at product UI and average at branding. Pick the work you need and see who does it well.</p>
</div></section>
<section class="band"><div class="wrap">
  <ul class="disc-list">${disciplines
    .map((d) => `<li><a href="${ctx.href(`discipline:${d.slug}`)}"><h2>${esc(d.name)}</h2><p>${esc(d.short)}</p><span class="count">${inDiscipline(d.slug).length} agencies</span></a></li>`)
    .join("")}</ul>
</div></section>`;
  return { title: `UI/UX design disciplines | ${site.name}`, description: "Find UI/UX design agencies by discipline: product design, website design, mobile apps, design systems and branding.", main };
}

function disciplinePage(ctx, d) {
  const list = inDiscipline(d.slug);
  const others = disciplines.filter((x) => x !== d);
  const main = `
<section class="hero small"><div class="wrap">
  <p class="crumbs"><a href="${ctx.href("disciplines")}">Disciplines</a> / ${esc(d.name)}</p>
  ${selected(d.title, `${list.length} agencies, reviewed ${site.reviewed}`)}
  <p class="lede">${esc(d.intro)}</p>
</div></section>
<section class="canvas"><div class="wrap">
  <h2>The ${list.length} agencies</h2>
  <div class="entries">${list.map((a, i) => entry(ctx, a, i + 1, list.length)).join("")}</div>
</div></section>
<section class="band"><div class="wrap">
  <h2>Side by side</h2>
  ${compareTable(ctx, list)}
</div></section>
<section class="band tint"><div class="wrap two">
  <div><h2>Ask to see these</h2><p class="sub">Portfolios show the best screens. These show whether the agency can do the rest.</p></div>
  <ul class="questions">${d.askToSee.map((q) => `<li>${esc(q)}</li>`).join("")}</ul>
</div></section>
${faqBlock(d.faqs, `${d.name}: questions buyers ask`)}
<section class="band"><div class="wrap">
  <h2>Other disciplines</h2>
  <ul class="disc-list compact">${others.map((x) => `<li><a href="${ctx.href(`discipline:${x.slug}`)}"><h3>${esc(x.name)}</h3><span class="count">${inDiscipline(x.slug).length} agencies</span></a></li>`).join("")}</ul>
</div></section>`;
  return {
    title: `${d.title} | ${site.name}`,
    description: `${d.short} Compare the ${list.length} best ${d.name.toLowerCase()} agencies on base, team, rates and what to watch for.`,
    main,
    jsonld: [itemList(ctx, list, d.title), faqLd(d.faqs)],
  };
}

function guidesPage(ctx) {
  const main = `
<section class="hero small"><div class="wrap">
  ${selected("Guides", "For teams hiring a design partner")}
  <p class="lede">Short, practical guides for the parts of hiring an agency that nobody explains: pricing, briefs and reading a portfolio.</p>
</div></section>
<section class="band"><div class="wrap">
  <ul class="disc-list">${guides.map((g) => `<li><a href="${ctx.href(`guide:${g.slug}`)}"><h2>${esc(g.title)}</h2><p>${esc(g.summary)}</p></a></li>`).join("")}</ul>
</div></section>`;
  return { title: `Guides to hiring a UI/UX design agency | ${site.name}`, description: "Practical guides to hiring a UI/UX design agency: costs, writing a brief and reading case studies.", main };
}

function guidePage(ctx, g) {
  const body = g.sections
    .map((s) => `<h2>${esc(s.h)}</h2>${(s.p || []).map((p) => `<p>${esc(p)}</p>`).join("")}${s.list ? `<ul>${s.list.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}`)
    .join("");
  const main = `
<section class="hero small"><div class="wrap narrow">
  <p class="crumbs"><a href="${ctx.href("guides")}">Guides</a></p>
  ${selected(g.title, `Updated ${site.reviewed}`)}
  <p class="lede">${esc(g.summary)}</p>
</div></section>
<section class="band"><div class="wrap narrow article">${body}
  <div class="next-step"><p>Ready to compare agencies?</p><a class="btn" href="${ctx.href("home")}">See the ${agencies.length} best UI/UX design agencies</a></div>
</div></section>`;
  return { title: `${g.title} | ${site.name}`, description: g.summary, main };
}

function methodPage(ctx) {
  const pillarCards = pillars
    .map((p) => `<article class="pillar">
    <header><h3>${esc(p.name)}</h3><span class="pts">${POINTS_PER_PILLAR} points</span></header>
    <p class="pq">${esc(p.question)}</p>
    <p class="ps">${esc(p.summary)}</p>
    <h4>What we check</h4>
    <ul class="checks">${p.checks.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
    <h4>Where we look</h4>
    <ul class="tags">${p.evidence.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>
    <h4>What doesn't count</h4>
    <ul class="nope">${p.excluded.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>
  </article>`)
    .join("");
  const weights = pillars
    .map((p) => `<div class="w-row"><span>${esc(p.name)}</span><span class="w-bar"><i style="width:${POINTS_PER_PILLAR}%"></i></span><b>${POINTS_PER_PILLAR}</b></div>`)
    .join("");
  const spec = disciplines
    .map((d) => `<li><a href="${ctx.href(`discipline:${d.slug}`)}"><h3>${esc(d.name)}</h3><p>${esc(specialisms[d.slug] || "")}</p></a></li>`)
    .join("");
  const main = `
<section class="hero small"><div class="wrap">
  ${selected("Our methodology", `Updated ${methodologyUpdated}`)}
  <p class="lede">Every agency is scored on four equally weighted pillars: design taste, process, results and team depth. Each score comes from checks anyone can repeat, and no agency can pay to change its place.</p>
</div></section>

<section class="band" aria-labelledby="w-h"><div class="wrap two">
  <div>
    <h2 id="w-h">Four pillars, equal weight</h2>
    <p class="sub">Each pillar is scored out of 10 and carries ${POINTS_PER_PILLAR} of 100 points, so the total is simply the average of the four scores.</p>
  </div>
  <div class="weights">${weights}<p class="w-total"><span>Total</span><b>100</b></p></div>
</div></section>

<section class="canvas" aria-labelledby="p-h"><div class="wrap">
  <h2 id="p-h">What each pillar measures</h2>
  <p class="sub">The question each pillar answers, the checks behind its score, the sources we use and the evidence we ignore.</p>
  <div class="pillars">${pillarCards}</div>
</div></section>

<section class="band" aria-labelledby="s-h"><div class="wrap two">
  <div>
    <h2 id="s-h">From first look to published ranking</h2>
    <p class="sub">The same four steps for every agency, whether it applied or our editors found it.</p>
  </div>
  <ol class="steps">${process.map((s) => `<li><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p></li>`).join("")}</ol>
</div></section>

<section class="band tint" aria-labelledby="d-h"><div class="wrap">
  <h2 id="d-h">What each discipline adds</h2>
  <p class="sub">The four pillars and their weights never change. Within each discipline, we look harder at the evidence that matters most for that kind of work.</p>
  <ul class="disc-list">${spec}</ul>
</div></section>

<section class="band" aria-labelledby="c-h"><div class="wrap">
  <h2 id="c-h">Our commitments</h2>
  <div class="choose commit">${commitments.map((c) => `<div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`).join("")}</div>
  <p class="sub corr">Spotted something out of date? <a href="${ctx.href("contact")}">Send us the evidence</a> and we'll correct it within 48 hours of verifying it.</p>
</div></section>

${faqBlock(methodologyFaqs, "Questions about our methodology")}`;
  return {
    title: `Our methodology: how we rank UI/UX design agencies | ${site.name}`,
    description: "How we research, verify and score UI/UX design agencies on four equally weighted pillars: design taste, process, results and team depth.",
    main,
    jsonld: [faqLd(methodologyFaqs)],
  };
}

function contactPage(ctx) {
  const main = `
<section class="hero small"><div class="wrap narrow">
  ${selected("Contact", "We reply within two working days")}
  <p class="lede">One inbox for corrections, agency suggestions and questions from teams choosing a partner.</p>
</div></section>
<section class="band"><div class="wrap narrow article">
  <div class="mail frame"><p>Email us at</p><a class="big" href="mailto:${esc(site.email)}">${esc(site.email)}</a></div>
  <h2>Correcting a listing</h2>
  <p>Send the agency name, the fact that's wrong, and a link to where the right one is published. We update listings at each review and correct clear errors sooner.</p>
  <h2>Suggesting an agency</h2>
  <p>Send its website and two or three case studies of shipped work. We review suggestions at the next review date. Listing is free and can't be bought.</p>
  <h2>Help choosing an agency</h2>
  <p>Tell us what you're building, your timeline and budget range, and we'll point you to the entries worth reading first.</p>
</div></section>`;
  return { title: `Contact | ${site.name}`, description: "Contact the Best UI/UX Design Agency directory to correct a listing, suggest an agency or get help choosing.", main };
}

export function notFoundPage(ctx) {
  const main = `
<section class="hero small"><div class="wrap narrow">
  ${selected("This page isn't on the canvas", "404")}
  <p class="lede">The link may be old or mistyped. Start from the full list, or pick a discipline.</p>
  <p><a class="btn" href="${ctx.href("home")}">See the ${agencies.length} best agencies</a></p>
</div></section>`;
  return { title: `Page not found | ${site.name}`, description: site.description, main };
}

// ---------- structured data ----------

function itemList(ctx, list, name) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: list.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.name, url: ctx.abs(`agency:${a.slug}`) })),
  };
}

function faqLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
