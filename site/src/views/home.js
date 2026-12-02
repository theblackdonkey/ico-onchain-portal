import { app, t, f } from '../app.js';
import { esc, median, PALETTE } from '../util.js';
import { mk, destroyCharts } from '../charts.js';

const FILTERS = [['lp', 'launchpad', '_lp'], ['ch', 'chain', '_chain'], ['gv', 'governance', 'governance_type'], ['ct', 'category', 'category'], ['yr', 'year', '_year'], ['st', 'status', 'current_status']];
const state = { q: '', lp: '', ch: '', gv: '', ct: '', yr: '', st: '', view: localStorage.getItem('view') || 'table', sort: 'date', dir: -1 };
const val = (r, k) => (k === '_year' ? r._derived.year : k === '_chain' ? r._derived.chain_main : k === '_lp' ? r._derived.launchpad_main || '__none' : r[k]);
const SORTS = {
  name: (r) => r.name.toLowerCase(), launchpad: (r) => (r._derived.launchpad_main || '~').toLowerCase(), chain: (r) => (r._derived.chain_main || '~').toLowerCase(),
  date: (r) => r.sale_start || r.tge_date || null, raised: (r) => r.raise_amount_usd, price: (r) => r.sale_price_usd, roi: (r) => r._derived.roi_x,
  gov: (r) => r.governance_type || '~', status: (r) => (r.current_status || '~').toLowerCase(),
};

function readHash() {
  const q = new URLSearchParams((location.hash.split('?')[1] || ''));
  for (const k of ['q', 'lp', 'ch', 'gv', 'ct', 'yr', 'st']) state[k] = q.get(k) || '';
  if (q.get('v')) state.view = q.get('v');
}
function writeHash() {
  const q = new URLSearchParams();
  for (const k of ['q', 'lp', 'ch', 'gv', 'ct', 'yr', 'st']) if (state[k]) q.set(k, state[k]);
  history.replaceState(null, '', '#/' + (q.toString() ? '?' + q : ''));
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  return app.data.records.filter((r) => (!q || r._search.includes(q)) && FILTERS.every(([k, , fld]) => !state[k] || String(val(r, fld)) === state[k]));
}
function sorted(list) {
  const fn = SORTS[state.sort] || SORTS.date;
  return list.slice().sort((a, b) => {
    const x = fn(a), y = fn(b);
    if (x == null && y == null) return 0; if (x == null) return 1; if (y == null) return -1; // nulls last
    return (x < y ? -1 : x > y ? 1 : 0) * state.dir;
  });
}

const roiCls = (x) => (x == null ? '' : x >= 1 ? 'pos' : 'neg');
const STALE_MS = 45 * 86400000;
const isStale = (r) => !!(r._derived.has_prices && r._derived.price_as_of && Date.parse(app.data.generated_at) - Date.parse(r._derived.price_as_of) > STALE_MS);
const roiCell = (r, F) => { const v = F.x(r._derived.roi_x); return r._derived.roi_x != null && isStale(r) ? `<span title="${esc(t().stale_tip(F.date(r._derived.price_as_of)))}">${v}*</span>` : v; };
const govBadge = (r) => (r.governance_type ? `<span class="badge g-${esc(r.governance_type)}">${esc(t().gov[r.governance_type])}</span>` : '—');
const stLabel = (v) => (v ? t().st_vals[v] || v : '—');
const lpName = (r) => esc(r._derived.launchpad_main || t().no_launchpad);

function table(list) {
  const cols = [['name', 'col_project'], ['launchpad', 'col_launchpad'], ['chain', 'col_chain'], ['date', 'col_date'], ['raised', 'col_raised'], ['price', 'col_price'], ['roi', 'col_roi'], ['gov', 'col_gov'], ['status', 'col_status']];
  const F = f();
  return `<div class="tablewrap"><table class="tbl"><thead><tr>${cols.map(([k, l]) => `<th data-sort="${k}" class="${state.sort === k ? 'sorted' : ''} ${['raised', 'price', 'roi'].includes(k) ? 'r' : ''}" aria-sort="${state.sort === k ? (state.dir > 0 ? 'ascending' : 'descending') : 'none'}"><button>${esc(t()[l])}<i>${state.sort === k ? (state.dir > 0 ? '▲' : '▼') : ''}</i></button></th>`).join('')}</tr></thead><tbody>${list.map((r) => `<tr>
    <td><a class="pname" href="#/p/${esc(r.slug)}"><strong>${esc(r.name)}</strong><span class="sym">${esc(r.token_symbol)}</span></a></td>
    <td>${lpName(r)}</td><td>${esc(r._derived.chain_main || '—')}</td><td>${F.date(r.sale_start || r.tge_date)}</td>
    <td class="r">${F.money(r.raise_amount_usd)}</td><td class="r">${F.price(r.sale_price_usd)}</td>
    <td class="r ${roiCls(r._derived.roi_x)}">${roiCell(r, F)}</td><td>${govBadge(r)}</td><td>${esc(stLabel(r.current_status))}</td></tr>`).join('')}</tbody></table></div>`;
}
function cards(list) {
  const F = f();
  return `<div class="cards">${list.map((r) => `<a class="card proj" href="#/p/${esc(r.slug)}">
    <div class="ph"><strong>${esc(r.name)}</strong><span class="sym">${esc(r.token_symbol)}</span></div>
    <p class="sm">${esc(r.summary_en || '')}</p>
    <div class="tags">${r.category ? `<span class="badge">${esc(r.category)}</span>` : ''}${r._derived.chain_main ? `<span class="badge">${esc(r._derived.chain_main)}</span>` : ''}${govBadge(r)}</div>
    <dl class="mini"><div><dt>${esc(t().col_launchpad)}</dt><dd>${lpName(r)}</dd></div><div><dt>${esc(t().col_date)}</dt><dd>${F.date(r.sale_start || r.tge_date)}</dd></div>
    <div><dt>${esc(t().col_raised)}</dt><dd>${F.money(r.raise_amount_usd)}</dd></div><div><dt>${esc(t().col_roi)}</dt><dd class="${roiCls(r._derived.roi_x)}">${roiCell(r, F)}</dd></div></dl></a>`).join('')}</div>`;
}

function charts(list) {
  destroyCharts();
  const F = f(), tt = t();
  const sumBy = (keyf) => { const m = new Map(); list.forEach((r) => { const k = keyf(r); if (k == null) return; m.set(k, (m.get(k) || 0) + (r.raise_amount_usd || 0)); }); return m; };
  const yr = [...sumBy((r) => r._derived.year)].sort((a, b) => a[0] - b[0]);
  const lp = [...sumBy((r) => r._derived.launchpad_main || tt.no_launchpad_short)].sort((a, b) => b[1] - a[1]).slice(0, 10);
  const gv = new Map(); list.forEach((r) => { const k = r.governance_type ? tt.gov[r.governance_type] : tt.gov_unknown; gv.set(k, (gv.get(k) || 0) + 1); });
  const tipMoney = (horizontal) => ({ callbacks: { label: (c) => ' ' + F.moneyFull(horizontal ? c.parsed.x : c.parsed.y) } });
  const bar = (id, rows, horizontal) => mk(document.getElementById(id), { type: 'bar', data: { labels: rows.map((x) => x[0]), datasets: [{ data: rows.map((x) => x[1]), backgroundColor: '#1f4e79', borderRadius: 3 }] },
    options: { indexAxis: horizontal ? 'y' : 'x', maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: tipMoney(horizontal) }, scales: { [horizontal ? 'x' : 'y']: { ticks: { callback: (v) => F.money(v) } }, [horizontal ? 'y' : 'x']: { grid: { display: false } } } } });
  bar('c-year', yr, false); bar('c-lp', lp, true);
  mk(document.getElementById('c-gov'), { type: 'doughnut', data: { labels: [...gv.keys()], datasets: [{ data: [...gv.values()], backgroundColor: PALETTE, borderWidth: 2, borderColor: '#fff' }] }, options: { maintainAspectRatio: false, cutout: '58%', plugins: { legend: { position: 'right', labels: { boxWidth: 12 } } } } });
}

export function renderHome(root) {
  readHash();
  const tt = t(), F = f(), recs = app.data.records;
  if (!recs.length) { root.innerHTML = `<section class="hero"><h1>${esc(tt.hero_title)}</h1><p>${esc(tt.hero_sub)}</p></section><p class="muted pad">${esc(tt.no_data)}</p>`; return; }
  const opts = (k, fld) => {
    const vs = [...new Set(recs.map((r) => val(r, fld)).filter((v) => v != null && v !== ''))];
    vs.sort((a, b) => (typeof a === 'number' ? b - a : String(a).localeCompare(String(b))));
    const label = (v) => (fld === '_lp' && v === '__none' ? tt.no_launchpad : fld === 'governance_type' ? tt.gov[v] || v : fld === 'current_status' ? tt.st_vals[v] || v : v);
    return `<option value="">${esc(tt.all)}</option>` + vs.map((v) => `<option value="${esc(v)}" ${String(v) === state[k] ? 'selected' : ''}>${esc(label(v))}</option>`).join('');
  };
  const lpCount = new Set(recs.map((r) => r._derived.launchpad_main).filter(Boolean)).size;
  const rois = median(recs.map((r) => r._derived.roi_x));
  const nRaised = recs.filter((r) => r.raise_amount_usd != null).length, nRoi = recs.filter((r) => r._derived.roi_x != null).length;
  root.innerHTML = `
  <section class="hero"><h1>${esc(tt.hero_title)}</h1><p>${esc(tt.hero_sub)}</p>
    <div class="stats">
      <div class="stat"><b>${F.int(recs.length)}</b><span>${esc(tt.st_projects)}</span></div>
      <div class="stat" title="${esc(tt.st_raised_tip(nRaised, recs.length))}"><b>${F.moneyBig(app.data.total_raised_usd)}</b><span>${esc(tt.st_raised)}</span></div>
      <div class="stat"><b>${lpCount}</b><span>${esc(tt.st_launchpads)}</span></div>
      <div class="stat" title="${esc(tt.st_roi_tip(nRoi, recs.length))}"><b>${F.x(rois)}</b><span>${esc(tt.st_roi)}</span></div>
    </div></section>
  <section class="filters" aria-label="Filters">
    <input id="q" type="search" placeholder="${esc(tt.search)}" value="${esc(state.q)}" aria-label="${esc(tt.search)}" />
    <div class="selects">${FILTERS.map(([k, l, fld]) => `<label><span>${esc(tt[l])}</span><select data-f="${k}">${opts(k, fld)}</select></label>`).join('')}</div>
    <div class="row"><span id="count" class="muted"></span><span class="grow"></span>
      <button class="btn ghost" id="reset">${esc(tt.reset)}</button>
      <div class="seg" role="group"><button data-v="table" class="${state.view === 'table' ? 'on' : ''}">${esc(tt.view_table)}</button><button data-v="cards" class="${state.view === 'cards' ? 'on' : ''}">${esc(tt.view_cards)}</button></div></div>
  </section>
  <section class="charts">
    <div class="card"><h3>${esc(tt.ch_year)}</h3><div class="cv"><canvas id="c-year" role="img" aria-label="${esc(tt.ch_year)}"></canvas></div></div>
    <div class="card"><h3>${esc(tt.ch_launchpad)}</h3><div class="cv"><canvas id="c-lp" role="img" aria-label="${esc(tt.ch_launchpad)}"></canvas></div></div>
    <div class="card"><h3>${esc(tt.ch_gov)}</h3><div class="cv"><canvas id="c-gov" role="img" aria-label="${esc(tt.ch_gov)}"></canvas></div></div>
  </section>
  <section id="list"></section>`;

  const update = (redrawCharts = true) => {
    const list = sorted(filtered());
    root.querySelector('#count').textContent = tt.results(list.length, recs.length) + (list.some((r) => r._derived.roi_x != null && isStale(r)) ? ' · ' + tt.stale_note : '');
    root.querySelector('#list').innerHTML = list.length ? (state.view === 'table' ? table(list) : cards(list)) : `<p class="muted pad">${esc(tt.no_results)}</p>`;
    if (redrawCharts) charts(list);
    writeHash();
  };
  update();
  let tm; root.querySelector('#q').addEventListener('input', (e) => { state.q = e.target.value; clearTimeout(tm); tm = setTimeout(() => update(), 150); });
  root.querySelectorAll('select[data-f]').forEach((s) => s.addEventListener('change', () => { state[s.dataset.f] = s.value; update(); }));
  root.querySelector('#reset').addEventListener('click', () => { Object.assign(state, { q: '', lp: '', ch: '', gv: '', ct: '', yr: '', st: '' }); renderHome(root); });
  root.querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => { state.view = b.dataset.v; localStorage.setItem('view', state.view); root.querySelectorAll('.seg button').forEach((x) => x.classList.toggle('on', x === b)); update(false); }));
  root.querySelector('#list').addEventListener('click', (e) => {
    const th = e.target.closest('th[data-sort]'); if (!th) return;
    const k = th.dataset.sort; if (state.sort === k) state.dir *= -1; else { state.sort = k; state.dir = ['name', 'launchpad', 'chain', 'gov', 'status'].includes(k) ? 1 : -1; }
    update(false);
  });
}
