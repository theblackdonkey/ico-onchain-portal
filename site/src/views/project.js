import { app, t, f } from '../app.js';
import { esc, link, safeUrl, xUrl, hostOf, PALETTE, asset } from '../util.js';
import { mk, destroyCharts } from '../charts.js';

const safeDecode = (x) => { try { return decodeURIComponent(x); } catch { return x; } };
const kv = (k, v) => (v == null || v === false || v === '' || v === '—' ? '' : `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`);

export async function renderProject(root, slug) {
  const tt = t(), F = f();
  const r = app.data.records.find((x) => x.slug === slug);
  if (!r) { root.innerHTML = `<p class="pad">${esc(tt.not_found)} <a href="#/">${esc(tt.back)}</a></p>`; return; }
  const d = r._derived;
  const summary = r.summary_en || '';
  const stale = d.roi_x != null && d.price_as_of && Date.parse(app.data.generated_at) - Date.parse(d.price_as_of) > 45 * 86400000;
  const tk = (r.tokenomics || []).filter((b) => b.pct != null);
  const tkSum = tk.reduce((a, b) => a + b.pct, 0);
  const roiCls = d.roi_x == null ? '' : d.roi_x >= 1 ? 'pos' : 'neg';
  const addr = r.contract_address ? `<code class="addr">${esc(r.contract_address)}</code>` : null;
  const vest = (r.tokenomics || []).filter((b) => b.vesting);
  const tl = (r.timeline || []).slice().sort((a, b) => a.date.localeCompare(b.date));
  const src = r.sources || [];
  root.innerHTML = `
  <p class="crumb"><a href="#/">${esc(tt.back)}</a></p>
  <article class="proj-page">
    <header class="ph-head">
      <div><h1>${esc(r.name)} <span class="sym">${esc(r.token_symbol)}</span></h1>
        <div class="tags">${r.category ? `<span class="badge">${esc(r.category)}</span>` : ''}${d.chain_main ? `<span class="badge">${esc(d.chain_main)}</span>` : ''}${r.governance_type ? `<span class="badge g-${esc(r.governance_type)}">${esc(tt.gov[r.governance_type])}</span>` : ''}${r.current_status ? `<span class="badge">${esc(tt.st_vals[r.current_status] || r.current_status)}</span>` : ''}</div></div>
      <div class="kpis">
        <div class="stat"><b>${r.raise_amount_usd == null && r.raise_target_usd != null ? F.money(r.raise_target_usd) : F.money(r.raise_amount_usd)}</b><span>${esc(r.raise_amount_usd == null && r.raise_target_usd != null ? tt.target_label : tt.f_raised)}</span></div>
        <div class="stat"><b>${F.price(r.sale_price_usd)}</b><span>${esc(tt.f_price)}${r.sale_price_kind && r.sale_price_kind !== 'fixed' ? ` <span class="muted" title="${esc(tt.price_kind_tip[r.sale_price_kind] || '')}">(${esc(tt.price_kind[r.sale_price_kind])})</span>` : ''}</span></div>
        <div class="stat"><b class="${roiCls}">${F.x(d.roi_x)}</b><span>${esc(tt.f_roi)}${stale ? ` <span title="${esc(tt.stale_tip(F.date(d.price_as_of)))}">*</span>` : ''}</span></div>
      </div>
    </header>
    <div class="cols">
      <div class="main-col">
        <section class="card"><h2>${esc(tt.p_summary)}</h2><p class="lead">${esc(summary) || '<span class="muted">—</span>'}</p>
          <p class="links">${r.website ? link(r.website, '🌐 ' + hostOf(r.website)) : ''} ${r.x_handle ? link(xUrl(r.x_handle), '𝕏 ' + r.x_handle) : ''} ${r.launchpad_url ? link(r.launchpad_url, '🚀 ' + (r.launchpad || hostOf(r.launchpad_url))) : ''} ${r.dao_url ? link(r.dao_url, '🏛 DAO') : ''}</p></section>
        <section class="card"><div class="sechead"><h2>${esc(tt.p_price)}</h2>${d.has_prices ? `<button id="scale" class="btn ghost sm">${esc(tt.scale_log)}</button>` : ''}</div>
          ${d.has_prices ? `<div class="cv tall"><canvas id="c-price" role="img" aria-label="${esc(tt.p_price)}"></canvas></div><p class="muted sm">${esc(tt.price_asof)}: ${F.iso(d.price_as_of)} · ${F.price(d.current_price_usd)}${d.ath_roi_x ? ` · ${esc(tt.f_ath)}: ${F.x(d.ath_roi_x)}` : ''}${stale ? ` · ${esc(tt.stale_tip(F.date(d.price_as_of)))}` : ''}</p>` : `<p class="muted">${esc(tt.price_none)}</p>`}</section>
        ${(r.data_notes || []).length ? `<section class="card notes"><h2>${esc(tt.p_notes)}</h2><ul>${r.data_notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></section>` : ''}
        <section class="card"><h2>${esc(tt.p_timeline)}</h2>
          ${tl.length ? `<ol class="timeline">${tl.map((e) => `<li><time>${F.date(e.date)}</time><div>${esc(e.event)}${safeUrl(e.source_url) ? ` <a class="src" href="${esc(e.source_url)}" target="_blank" rel="noopener noreferrer">[${esc(tt.source)}]</a>` : ''}</div></li>`).join('')}</ol>` : `<p class="muted">${esc(tt.none_tl)}</p>`}</section>
        <section class="card"><h2>${esc(tt.p_tokenomics)}</h2>
          ${tk.length ? `<div class="tk"><div class="cv pie"><canvas id="c-tk" role="img" aria-label="${esc(tt.p_tokenomics)}"></canvas></div>
            <table class="tbl small"><thead><tr><th>${esc(tt.t_bucket)}</th><th class="r">${esc(tt.t_pct)}</th><th>${esc(tt.t_vest)}</th></tr></thead><tbody>${(r.tokenomics || []).map((b, i) => `<tr><td><i class="dot" style="background:${PALETTE[i % PALETTE.length]}"></i>${esc(b.bucket)}</td><td class="r">${b.pct == null ? '—' : F.pct(b.pct)}</td><td>${esc(b.vesting || '—')}</td></tr>`).join('')}</tbody></table></div>` : `<p class="muted">${esc(tt.none_t)}</p>`}
          ${tk.length && Math.abs(tkSum - 100) > 2 ? `<p class="muted sm">${esc(tt.tk_sum(+tkSum.toFixed(1)))}</p>` : ''}
          ${r.vesting_summary ? `<h3>${esc(tt.p_vesting)}</h3><p>${esc(r.vesting_summary)}</p>` : ''}</section>
      </div>
      <aside class="side-col">
        <section class="card"><h2>${esc(tt.p_sale)}</h2><dl class="kv">
          ${kv(tt.f_launchpad, esc(r.launchpad || tt.no_launchpad))}${kv(tt.f_saletype, esc(r.sale_type))}${kv(tt.f_start, r.sale_start && F.date(r.sale_start))}${kv(tt.f_end, r.sale_end && F.date(r.sale_end))}${kv(tt.f_tge, r.tge_date && F.date(r.tge_date))}
          ${kv(tt.f_target, r.raise_target_usd != null && F.moneyFull(r.raise_target_usd))}${kv(tt.f_raised, r.raise_amount_usd != null && F.moneyFull(r.raise_amount_usd))}${kv(tt.f_price, r.sale_price_usd != null && `${F.price(r.sale_price_usd)}${r.sale_price_kind ? ` <span class="muted sm" title="${esc(tt.price_kind_tip[r.sale_price_kind] || '')}">${esc(tt.price_kind[r.sale_price_kind])}</span>` : ''}`)}${kv(tt.f_price_alt, (r.sale_price_alt || []).length ? r.sale_price_alt.map((a) => `${F.price(a.usd)} <span class="muted sm">${esc(a.note || tt.price_kind[a.kind] || '')}</span>`).join('<br>') : null)}${kv(tt.f_fdv, r.fdv_at_sale_usd != null && F.moneyFull(r.fdv_at_sale_usd))}
          ${kv(tt.f_offered, r.tokens_offered != null && F.num(r.tokens_offered))}${kv(tt.f_sold, r.tokens_sold != null && F.num(r.tokens_sold))}${kv(tt.f_supply_sale, r.supply_at_sale != null && F.num(r.supply_at_sale))}${kv(r.supply_at_sale != null ? tt.f_supply_now : tt.f_supply, r.total_supply != null && F.num(r.total_supply))}${kv(tt.f_cur, d.current_price_usd != null && F.price(d.current_price_usd))}${kv(tt.f_days, d.days_since_sale != null && `${F.int(d.days_since_sale)} ${tt.days}`)}
          ${kv(tt.f_chain, r.chain && esc(r.chain))}${kv(tt.f_salechain, r.sale_chain && esc(r.sale_chain))}${kv(tt.f_tokenchains, (r.token_chains || []).length ? esc(r.token_chains.join(', ')) : null)}${kv(tt.f_contract, addr)}${kv(tt.f_price_src, r.price_source && `${esc(tt.price_src[r.price_source.provider] || r.price_source.provider)}${r.price_source.note ? ` <span class="muted sm">(${esc(r.price_source.note)})</span>` : ''}`)}</dl></section>
        <section class="card"><h2>${esc(tt.p_gov)}</h2>
          ${r.governance_type ? `<p><span class="badge g-${esc(r.governance_type)}">${esc(tt.gov[r.governance_type])}</span></p>` : '<p class="muted">—</p>'}
          ${r.governance_notes ? `<p>${esc(r.governance_notes)}</p>` : ''}
          ${r.treasury_controlled_by_dao != null ? `<p class="sm">${esc(tt.f_treasury)}: <b>${esc(r.treasury_controlled_by_dao ? tt.yes : tt.no)}</b></p>` : ''}</section>
        <section class="card"><h2>${esc(tt.p_founders)}</h2>
          ${(r.founders || []).length ? `<ul class="founders">${r.founders.map((p) => `<li><strong>${esc(p.name)}</strong>${p.role ? `<span class="muted"> · ${esc(p.role)}</span>` : ''}${p.x_or_linkedin ? ` <a href="${esc(safeUrl(xUrl(p.x_or_linkedin)) || '#')}" target="_blank" rel="noopener noreferrer">${esc(p.x_or_linkedin)}</a>` : ''}</li>`).join('')}</ul>` : `<p class="muted">${esc(tt.none_f)}</p>`}</section>
        <section class="card"><h2>${esc(tt.p_sources)}</h2>
          ${src.length ? `<ol class="sources">${src.map((u) => `<li>${link(u, hostOf(u) + (safeDecode(new URL(u).pathname).slice(0, 40) || '/'))}</li>`).join('')}</ol>` : `<p class="muted">${esc(tt.none_s)}</p>`}
          <p class="sm muted">${esc(tt.verified)}: ${r.last_verified ? F.date(r.last_verified) : '—'} · ${esc(tt.confidence)}: ${esc(r.confidence ? tt.conf[r.confidence] : '—')} · ${Math.round(d.completeness * 100)}% ${esc(tt.completeness)}</p></section>
      </aside>
    </div>
  </article>`;

  if (tk.length) mk(document.getElementById('c-tk'), { type: 'doughnut', data: { labels: (r.tokenomics || []).filter((b) => b.pct != null).map((b) => b.bucket), datasets: [{ data: tk.map((b) => b.pct), backgroundColor: (r.tokenomics || []).map((b, i) => PALETTE[i % PALETTE.length]).filter((_, i) => r.tokenomics[i].pct != null), borderWidth: 2, borderColor: '#fff' }] }, options: { maintainAspectRatio: false, cutout: '45%', plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => ` ${c.label}: ${F.pct(c.parsed)}` } } } } });

  if (d.has_prices) {
    try {
      const res = await fetch(asset(`data/prices/${encodeURIComponent(slug)}.json`));
      const series = await res.json();
      if (!document.getElementById('c-price')) return; // navigated away
      const labels = series.map((p) => F.iso(p[0]));
      const sets = [{ label: tt.price_label, data: series.map((p) => p[1]), borderColor: '#1f4e79', backgroundColor: 'rgba(31,78,121,.08)', fill: true, pointRadius: 0, borderWidth: 1.8, tension: 0.1 }];
      if (r.sale_price_usd) sets.push({ label: tt.price_sale, data: series.map(() => r.sale_price_usd), borderColor: '#c8553d', borderDash: [6, 4], borderWidth: 1.5, pointRadius: 0, fill: false });
      const chart = mk(document.getElementById('c-price'), { type: 'line', data: { labels, datasets: sets }, options: { maintainAspectRatio: false, interaction: { mode: 'index', intersect: false }, plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { label: (c) => ` ${c.dataset.label}: ${F.price(c.parsed.y)}` } } }, scales: { x: { ticks: { maxTicksLimit: 8, autoSkip: true }, grid: { display: false } }, y: { type: 'linear', ticks: { callback: (v) => F.price(v) } } } } });
      let log = false; const btn = document.getElementById('scale');
      btn.addEventListener('click', () => { log = !log; chart.options.scales.y.type = log ? 'logarithmic' : 'linear'; chart.options.scales.y.ticks.callback = log ? (v) => ([1, 2, 5].includes(+(v / 10 ** Math.floor(Math.log10(v))).toFixed(6)) ? F.price(v) : '') : (v) => F.price(v); chart.update(); btn.textContent = log ? tt.scale_lin : tt.scale_log; });
    } catch (e) { const c = document.getElementById('c-price'); if (c) c.parentElement.innerHTML = `<p class="muted">${esc(tt.price_none)}</p>`; }
  }
}
