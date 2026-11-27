// DealHound's router and controls. Hash routes, no page reloads:
//
//   #/                the finder: search, filters, sort, all deals
//   #/deal/<id>       one deal, with its price math and store comparison
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture. A query string in
// the hash (for example #/?q=dyson) presets the search box — the second
// screenshot uses it to show a search that visibly works.

import { CHECKED_LABEL, deals } from "./data.js";
import { dealPage, home, missing } from "./views.js";

const app = document.getElementById("app");
document.getElementById("checked-note").textContent =
  `All ${deals.length} prices checked ${CHECKED_LABEL} · Sources named on every deal`;

const state = { query: "", category: "All", store: "All", discount: 0, sort: "save" };

function readHash() {
  const [path, query] = location.hash.slice(1).split("?");
  const params = new URLSearchParams(query || "");
  state.query = params.get("q") || "";
  state.category = params.get("cat") || "All";
  state.store = params.get("store") || "All";
  state.discount = Number(params.get("off") || 0);
  state.sort = params.get("sort") || "save";
  return path || "/";
}

function writeHash() {
  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.category !== "All") params.set("cat", state.category);
  if (state.store !== "All") params.set("store", state.store);
  if (state.discount) params.set("off", String(state.discount));
  if (state.sort !== "save") params.set("sort", state.sort);
  const qs = params.toString();
  history.replaceState(null, "", "#/" + (qs ? "?" + qs : ""));
}

function render() {
  window.__shotReady = false;
  const path = readHash();
  const match = path.match(/^\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | DealHound`;
    app.innerHTML = found ? dealPage(found) : missing(match[1]);
  } else {
    document.title = "DealHound — Black Friday deals checked today";
    app.innerHTML = home(state);
    wireControls();
    // A searched or filtered view jumps to the results, so the filtered
    // deals are what a deep link shows — not the hero above them.
    if (state.query || state.category !== "All" || state.store !== "All" || state.discount !== 0 || state.sort !== "save") {
      const jump = () => { const finder = app.querySelector(".finder"); if (finder) window.scrollTo(0, finder.offsetTop); };
      jump();
      requestAnimationFrame(jump);
      setTimeout(jump, 100);
    }
  }
  window.__shotReady = true;
}

function wireControls() {
  const q = document.getElementById("q");
  const sort = document.getElementById("sort");
  if (q) q.addEventListener("input", () => { state.query = q.value; writeHash(); rerenderList(); });
  if (sort) sort.addEventListener("change", () => { state.sort = sort.value; writeHash(); render(); });
  app.querySelectorAll("[data-filter]").forEach((b) => b.addEventListener("click", () => {
    const key = b.dataset.filter;
    state[key] = key === "discount" ? Number(b.dataset.value) : b.dataset.value;
    writeHash();
    render();
  }));
}

function rerenderList() {
  // Re-render only the finder section on each keystroke, keeping focus.
  const pos = document.getElementById("q").selectionStart;
  render();
  const q = document.getElementById("q");
  q.focus();
  q.setSelectionRange(pos, pos);
}

addEventListener("hashchange", render);
render();
