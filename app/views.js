// HTML for each page, built from the deal data. Every value is escaped before
// it goes into the page. Views are pure functions of (deals, state).

import { CHECKED_LABEL, comparisons, deals, discountOf, money, saveOf } from "./data.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const iconFor = (category) => ({
  "Audio": "M4 10v4h3l4 4V6L7 10H4z M14 9a4 4 0 0 1 0 6 M16.5 6.5a8 8 0 0 1 0 11",
  "Wearables": "M9 3h6v3H9z M8 6h8l1 4-1 8H8l-1-8 1-4z M12 10v2",
  "Laptops": "M5 6h14v8H5z M3 17h18v2H3z",
  "TVs": "M3 5h18v11H3z M9 20h6",
  "Phones": "M8 3h8v18H8z M11 18h2",
  "Home": "M4 11l8-6 8 6v9h-6v-5h-4v5H4z",
  "Smart home": "M12 3l7 6v3h-2v8h-4v-5h-2v5H7v-8H5v-3z",
  "Accessories": "M6 3l12 12-3 3L3 6z M14 7l3 3",
}[category] || "M12 4l8 5-8 5-8-5z");

function icon(category) {
  return `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${iconFor(category)}"/></svg>`;
}

function verdictClass(v) { return v === "NEW LOW" ? "newlow" : v === "STRONG" ? "strong" : "routine"; }

export function dealCard(d) {
  return `<article class="card">
  <div class="card-top"><span class="cat">${icon(d.category)}${escape(d.category)}</span><span class="store">${escape(d.store)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <div class="price-row"><span class="price">${money(d.price)}</span><s class="was">${money(d.was)}</s><span class="off">-${discountOf(d)}%</span></div>
  <div class="save">You save ${money(saveOf(d))}</div>
  <div class="verdict ${verdictClass(d.verdict)}">${escape(d.verdict)} — ${escape(d.evidence)}</div>
  <div class="meta">Checked ${CHECKED_LABEL} · Source: ${escape(d.source)}</div>
  <a class="buy" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a>
</article>`;
}

function statsBar() {
  const totalSave = deals.reduce((s, d) => s + saveOf(d), 0);
  const biggest = deals.reduce((a, b) => (discountOf(b) > discountOf(a) ? b : a));
  const newLows = deals.filter((d) => d.verdict === "NEW LOW").length;
  return `<section class="stats" aria-label="Board totals">
  <div><b>${deals.length}</b><span>verified deals</span></div>
  <div><b>3</b><span>stores checked</span></div>
  <div><b>${money(totalSave)}</b><span>total savings</span></div>
  <div><b>-${discountOf(biggest)}%</b><span>biggest cut</span></div>
  <div><b>${newLows}</b><span>all-time lows</span></div>
</section>`;
}

function bestStrip() {
  const top = [...deals].sort((a, b) => saveOf(b) - saveOf(a)).slice(0, 3);
  return `<section class="best"><h2>Best of the day — biggest dollar savings</h2><ol>${top.map((d, i) => `<li><span class="rank">#${i + 1}</span><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a><span class="best-price">${money(d.price)} <s>${money(d.was)}</s> · save ${money(saveOf(d))}</span><span class="store">${escape(d.store)}</span></li>`).join("")}</ol></section>`;
}

function compareTable() {
  return `<section class="compare"><h2>Same product, compared across stores</h2><p class="sub">Prices read today from the same deal sources. A tie means no store wins on price.</p>${comparisons.map((c) => `<div class="cmp"><h3>${escape(c.product)}</h3><table><tbody>${c.rows.map((r) => `<tr><td>${escape(r.store)}</td><td class="r">${money(r.price)}</td></tr>`).join("")}</tbody></table><p class="note">${escape(c.note)}</p></div>`).join("")}</section>`;
}

export function home(state) {
  const q = state.query.trim().toLowerCase();
  let shown = deals.filter((d) =>
    (state.category === "All" || d.category === state.category) &&
    (state.store === "All" || d.store === state.store) &&
    (state.discount === 0 || discountOf(d) >= state.discount) &&
    (q === "" || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)));
  const sorts = {
    save: (a, b) => saveOf(b) - saveOf(a),
    pct: (a, b) => discountOf(b) - discountOf(a),
    low: (a, b) => a.price - b.price,
    az: (a, b) => a.title.localeCompare(b.title),
  };
  shown = [...shown].sort(sorts[state.sort] || sorts.save);
  const chips = (pairs, key, label) => `<div class="chips" role="group" aria-label="${label}">${pairs.map(([v, t]) => `<button type="button" data-filter="${key}" data-value="${escape(v)}" class="${String(state[key]) === String(v) ? "on" : ""}" aria-pressed="${String(state[key]) === String(v)}">${escape(t)}</button>`).join("")}</div>`;
  const catPairs = ["All", "Audio", "Wearables", "Laptops", "TVs", "Phones", "Home", "Smart home", "Accessories"].map((v) => [v, v]);
  const storePairs = ["All", "Amazon", "Best Buy", "Walmart"].map((v) => [v, v]);
  const discPairs = [[0, "Any discount"], [20, "−20% or more"], [30, "−30% or more"], [40, "−40% or more"], [50, "−50% or more"]];
  return `<section class="hero"><p class="kicker">BLACK FRIDAY · 27 NOVEMBER 2026 · EVERY PRICE CHECKED TODAY</p>
<h1>Real Black Friday deals, checked today — not last week's prices.</h1>
<p class="lede">26 deals at Amazon, Best Buy and Walmart. Every price was read today from a named deals source, and every card says whether it is really a deal.</p></section>
${statsBar()}${bestStrip()}
<section class="finder" aria-label="Find a deal">
<div class="controls">
<label class="search">Search deals <input id="q" type="search" placeholder="Try “dyson”, “airpods”, “tv”…" value="${escape(state.query)}" autocomplete="off"></label>
<label>Sort by <select id="sort"><option value="save"${state.sort === "save" ? " selected" : ""}>Biggest saving ($)</option><option value="pct"${state.sort === "pct" ? " selected" : ""}>Biggest discount (%)</option><option value="low"${state.sort === "low" ? " selected" : ""}>Lowest price</option><option value="az"${state.sort === "az" ? " selected" : ""}>Name A–Z</option></select></label>
</div>
${chips(catPairs, "category", "Category")}
${chips(storePairs, "store", "Store")}
${chips(discPairs, "discount", "Minimum discount")}
<p class="count" id="count">${shown.length} of ${deals.length} deals${q ? ` matching “${escape(state.query)}”` : ""}${state.category !== "All" ? ` · ${escape(state.category)}` : ""}${state.store !== "All" ? ` · ${escape(state.store)}` : ""}${state.discount ? ` · −${state.discount}% or more` : ""}</p>
<div class="grid">${shown.length ? shown.map(dealCard).join("") : `<p class="empty">No deal matches those filters. Clear the search or pick a lower discount.</p>`}</div>
</section>
${compareTable()}
<section class="how"><h2>How a deal earns its badge</h2><p><b class="verdict newlow">NEW LOW</b> — the source calls it an all-time low, the cheapest price ever tracked. <b class="verdict strong">STRONG</b> — the deepest cut on that product this season. <b class="verdict routine">ROUTINE</b> — a standard seasonal cut, not a record. Prices are read from the named source on the day shown; a deal that has sold out or moved since then is still the price that was checked.</p></section>`;
}

export function dealPage(d) {
  const others = comparisons.find((c) => c.product === d.title);
  return `<section class="detail"><p class="crumb"><a href="#/">&larr; All deals</a></p>
<div class="detail-top"><span class="cat">${icon(d.category)}${escape(d.category)}</span><span class="store">${escape(d.store)}</span><span class="verdict ${verdictClass(d.verdict)}">${escape(d.verdict)}</span></div>
<h1>${escape(d.title)}</h1>
<div class="price-block"><span class="price big">${money(d.price)}</span><s class="was big">${money(d.was)}</s><span class="off big">-${discountOf(d)}%</span></div>
<p class="save-line">You save <b>${money(saveOf(d))}</b> off the usual price of ${money(d.was)}.</p>
<p class="evidence"><b>Is it really a deal?</b> ${escape(d.evidence)}</p>
<a class="buy big" href="${escape(d.url)}" target="_blank" rel="noopener">Buy at ${escape(d.store)} &rarr;</a>
<dl class="facts"><div><dt>Store</dt><dd>${escape(d.store)}</dd></div><div><dt>Checked</dt><dd>${CHECKED_LABEL}</dd></div><div><dt>Source</dt><dd>${escape(d.source)}</dd></div><div><dt>Category</dt><dd>${escape(d.category)}</dd></div></dl>
${others ? `<section class="compare"><h2>Same product elsewhere</h2><div class="cmp"><table><tbody>${others.rows.map((r) => `<tr><td>${escape(r.store)}</td><td class="r">${money(r.price)}</td></tr>`).join("")}</tbody></table><p class="note">${escape(others.note)}</p></div></section>` : ""}
<p class="back"><a href="#/">&larr; Back to all ${deals.length} deals</a></p></section>`;
}

export function missing(id) {
  return `<section class="detail"><h1>No deal “${escape(id)}”</h1><p><a href="#/">Back to all deals</a></p></section>`;
}
