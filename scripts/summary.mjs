#!/usr/bin/env node
// Generates data/report_summary.md from data/icos.json (totals, completeness, open gaps). Run after build_data.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/icos.json'), 'utf8'));
const R = d.records, N = R.length;
const usd = (v) => (v == null ? '—' : v >= 1e9 ? `US$ ${(v / 1e9).toFixed(2)}B` : v >= 1e6 ? `US$ ${(v / 1e6).toFixed(1)}M` : v > 0 ? `US$ ${Math.round(v / 1e3)}K` : 'US$ 0');
const empty = (v) => v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0);
const GOVPT = { token_voting: 'Token voting', futarchy: 'Futarchy', multisig: 'Multisig', foundation: 'Foundation', none: 'None', hybrid: 'Hybrid' };
const group = (keyf) => { const m = new Map(); for (const r of R) { const k = keyf(r) ?? '(not provided)'; const e = m.get(k) || { n: 0, raised: 0, nRaised: 0 }; e.n++; if (r.raise_amount_usd != null) { e.raised += r.raise_amount_usd; e.nRaised++; } m.set(k, e); } return [...m].sort((a, b) => b[1].n - a[1].n || b[1].raised - a[1].raised); };
const table = (title, rows, label = (k) => k) => [`### ${title}`, '', '| Group | Projects | Raised (sum) | Projects with a raised amount |', '|---|---:|---:|---:|', ...rows.map(([k, e]) => `| ${label(k)} | ${e.n} | ${usd(e.raised)} | ${e.nRaised} |`), ''].join('\n');

const L = [];
const today = new Date().toISOString().slice(0, 10);
L.push('# On-chain ICO database summary', '', `Generated at ${d.generated_at} from \`data/icos.json\`. Regenerate: \`node scripts/summary.mjs\` (it also runs in \`npm run build\`).`, '');
L.push('## Totals', '', `- **Projects:** ${N}`, `- **Total raised (sum of the reported amounts):** ${usd(d.total_raised_usd)} across ${R.filter((r) => r.raise_amount_usd != null).length} projects with an amount. Indicative only, since the amounts are not fully comparable (see Methodology).`, `- **Distinct launchpads/platforms:** ${new Set(R.map((r) => r._derived.launchpad_main).filter(Boolean)).size} (plus direct sales with no launchpad: ${R.filter((r) => !r._derived.launchpad_main).length})`, `- **With a price series:** ${R.filter((r) => r._derived.has_prices).length} of ${N}`, `- **With a computable ROI (current price ÷ sale price):** ${R.filter((r) => r._derived.roi_x != null).length}`, `- **Median ROI:** ${(() => { const a = R.map((r) => r._derived.roi_x).filter((x) => x != null).sort((x, y) => x - y); return a.length ? (a.length % 2 ? a[a.length >> 1] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2).toFixed(2) + '×' : '—'; })()}`, `- **Confidence:** ${['high', 'medium', 'low'].map((c) => `${R.filter((r) => r.confidence === c).length} ${{ high: 'high', medium: 'medium', low: 'low' }[c]}`).join(', ')}`, '');
L.push('## Distributions', '');
L.push(table('By launchpad', group((r) => r._derived.launchpad_main || 'No launchpad (direct sale)')));
L.push(table('By chain', group((r) => r._derived.chain_main)));
L.push(table('By governance type', group((r) => r.governance_type), (k) => GOVPT[k] || k));
L.push(table('By sale year', group((r) => r._derived.year).sort((a, b) => String(a[0]).localeCompare(String(b[0])))));
L.push(table('By category', group((r) => r.category)));
L.push(table('By current status', group((r) => r.current_status)));

const KEY = ['summary_pt', 'summary_en', 'category', 'website', 'x_handle', 'founders', 'chain', 'launchpad', 'sale_type', 'sale_start', 'sale_end', 'tge_date', 'raise_target_usd', 'raise_amount_usd', 'sale_price_usd', 'fdv_at_sale_usd', 'tokens_sold', 'total_supply', 'tokenomics', 'vesting_summary', 'governance_type', 'governance_notes', 'dao_url', 'treasury_controlled_by_dao', 'coingecko_id', 'contract_address', 'current_status', 'timeline', 'sources', 'last_verified', 'confidence'];
L.push('## Completeness by field', '', '| Field | Filled | % |', '|---|---:|---:|');
const comp = KEY.map((k) => [k, R.filter((r) => !empty(r[k])).length]).sort((a, b) => a[1] - b[1]);
for (const [k, n] of comp) L.push(`| ${k} | ${n}/${N} | ${((100 * n) / N).toFixed(0)}% |`);
L.push(`| _price series (file)_ | ${R.filter((r) => r._derived.has_prices).length}/${N} | ${((100 * R.filter((r) => r._derived.has_prices).length) / N).toFixed(0)}% |`);
const overall = (100 * comp.reduce((a, [, n]) => a + n, 0)) / (N * KEY.length);
L.push('', `**Overall completeness of the fields above:** ${overall.toFixed(1)}% (optional fields such as \`dao_url\`, \`launchpad_url\` and \`contract_address\` included).`, '');

const list = (title, rs, extra = () => '') => { L.push(`### ${title} (${rs.length})`, '', rs.length ? rs.map((r) => `- ${r.slug}${extra(r)}`).join('\n') : '_none_', ''); };
L.push('## Open gaps', '');
list('No price series', R.filter((r) => !r._derived.has_prices));
list('Governance not determined (null)', R.filter((r) => !r.governance_type));
list('No raised amount (raise_amount_usd)', R.filter((r) => r.raise_amount_usd == null), (r) => (r.raise_target_usd != null ? ` (target ${usd(r.raise_target_usd)})` : ''));
list('No sale price (sale_price_usd)', R.filter((r) => r.sale_price_usd == null));
list('No founders', R.filter((r) => empty(r.founders)));
list('No tokenomics', R.filter((r) => empty(r.tokenomics)));
list('No chain', R.filter((r) => !r.chain));
list('No coingecko_id', R.filter((r) => !r.coingecko_id));
list('Unknown status', R.filter((r) => r.current_status === 'unknown'));
list('Low confidence', R.filter((r) => r.confidence === 'low'));
list('Price history starts more than 14 days after the TGE/sale', R.filter((r) => { const ref = r.tge_date || r.sale_end || r.sale_start; if (!ref || !r._derived.has_prices) return false; const first = JSON.parse(fs.readFileSync(path.join(ROOT, 'site/public/data/prices', r.slug + '.json'), 'utf8'))[0][0]; r._first = first; return first - Date.parse(ref.length === 7 ? ref + '-01' : ref) > 14 * 86400000; }), (r) => ` (series starts on ${new Date(r._first).toISOString().slice(0, 10)}; TGE ${r.tge_date || r.sale_end || r.sale_start})`);
list('Verified more than 90 days ago', R.filter((r) => !r.last_verified || (Date.now() - Date.parse(r.last_verified)) / 86400000 > 90));
fs.writeFileSync(path.join(ROOT, 'data/report_summary.md'), L.join('\n') + '\n');
console.log('[summary] -> data/report_summary.md');
