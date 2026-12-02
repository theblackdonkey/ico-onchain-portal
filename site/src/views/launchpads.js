import { app, t, f } from '../app.js';
import { esc, link, median } from '../util.js';

export function renderLaunchpads(root) {
  const tt = t(), F = f();
  const g = new Map();
  for (const r of app.data.records) { const k = r._derived.launchpad_main || '__none'; (g.get(k) || g.set(k, []).get(k)).push(r); }
  const rows = [...g].map(([k, rs]) => ({ k, rs, raised: rs.reduce((a, r) => a + (r.raise_amount_usd || 0), 0), roi: median(rs.map((r) => r._derived.roi_x)), url: k === '__none' ? null : rs.find((r) => r.launchpad_url)?.launchpad_url })).sort((a, b) => b.raised - a.raised);
  root.innerHTML = `<section class="hero slim"><h1>${esc(tt.lp_title)}</h1><p>${esc(tt.lp_sub)}</p></section>
  ${rows.length ? `<div class="cards lp">${rows.map((x) => `<div class="card"><h2>${esc(x.k === '__none' ? tt.no_launchpad : x.k)}</h2>
    <dl class="mini"><div><dt>${esc(tt.lp_projects)}</dt><dd>${x.rs.length}</dd></div><div><dt>${esc(tt.lp_raised)}</dt><dd>${F.money(x.raised || null)}</dd></div><div><dt>${esc(tt.lp_avg)}</dt><dd>${F.x(x.roi)}</dd></div></dl>
    ${x.url ? `<p class="links">${link(x.url, tt.lp_visit + ' ↗')}</p>` : ''}
    <ul class="plist">${x.rs.map((r) => `<li><a href="#/p/${esc(r.slug)}">${esc(r.name)}</a> <span class="muted">${esc(r.token_symbol)} · ${F.date(r.sale_start || r.tge_date)}</span></li>`).join('')}</ul>
    ${x.k !== '__none' ? `<a class="btn ghost sm" href="#/?lp=${encodeURIComponent(x.k)}">${esc(tt.nav_home)} →</a>` : ''}</div>`).join('')}</div>` : `<p class="muted pad">${esc(tt.lp_n)}</p>`}`;
}
