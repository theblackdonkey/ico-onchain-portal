#!/usr/bin/env node
// Generates data/report_summary.md from data/icos.json (totals, completeness, open gaps). Run after build_data.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/icos.json'), 'utf8'));
const R = d.records, N = R.length;
const usd = (v) => (v == null ? '—' : v >= 1e9 ? `US$ ${(v / 1e9).toFixed(2)} bi` : v >= 1e6 ? `US$ ${(v / 1e6).toFixed(1)} mi` : v > 0 ? `US$ ${Math.round(v / 1e3)} mil` : 'US$ 0');
const empty = (v) => v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0);
const GOVPT = { token_voting: 'Votação por token', futarchy: 'Futarquia', multisig: 'Multisig', foundation: 'Fundação', none: 'Sem governança', hybrid: 'Híbrida' };
const group = (keyf) => { const m = new Map(); for (const r of R) { const k = keyf(r) ?? '(não informado)'; const e = m.get(k) || { n: 0, raised: 0, nRaised: 0 }; e.n++; if (r.raise_amount_usd != null) { e.raised += r.raise_amount_usd; e.nRaised++; } m.set(k, e); } return [...m].sort((a, b) => b[1].n - a[1].n || b[1].raised - a[1].raised); };
const table = (title, rows, label = (k) => k) => [`### ${title}`, '', '| Grupo | Projetos | Captado (soma) | Projetos com valor captado |', '|---|---:|---:|---:|', ...rows.map(([k, e]) => `| ${label(k)} | ${e.n} | ${usd(e.raised)} | ${e.nRaised} |`), ''].join('\n');

const L = [];
const today = new Date().toISOString().slice(0, 10);
L.push('# Resumo da base de ICOs on-chain', '', `Gerado em ${d.generated_at} a partir de \`data/icos.json\`. Regerar: \`node scripts/summary.mjs\` (também roda em \`npm run build\`).`, '');
L.push('## Totais', '', `- **Projetos:** ${N}`, `- **Total captado (soma dos valores informados):** ${usd(d.total_raised_usd)} em ${R.filter((r) => r.raise_amount_usd != null).length} projetos com valor. Indicativo, pois os valores não são totalmente comparáveis (ver Metodologia).`, `- **Launchpads/plataformas distintas:** ${new Set(R.map((r) => r._derived.launchpad_main).filter(Boolean)).size} (mais vendas diretas sem launchpad: ${R.filter((r) => !r._derived.launchpad_main).length})`, `- **Com série de preços:** ${R.filter((r) => r._derived.has_prices).length} de ${N}`, `- **Com ROI calculável (preço atual ÷ preço de venda):** ${R.filter((r) => r._derived.roi_x != null).length}`, `- **ROI mediano:** ${(() => { const a = R.map((r) => r._derived.roi_x).filter((x) => x != null).sort((x, y) => x - y); return a.length ? (a.length % 2 ? a[a.length >> 1] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2).toFixed(2) + '×' : '—'; })()}`, `- **Confiança:** ${['high', 'medium', 'low'].map((c) => `${R.filter((r) => r.confidence === c).length} ${{ high: 'alta', medium: 'média', low: 'baixa' }[c]}`).join(', ')}`, '');
L.push('## Distribuições', '');
L.push(table('Por launchpad', group((r) => r._derived.launchpad_main || 'Sem launchpad (venda direta)')));
L.push(table('Por rede', group((r) => r._derived.chain_main)));
L.push(table('Por tipo de governança', group((r) => r.governance_type), (k) => GOVPT[k] || k));
L.push(table('Por ano da venda', group((r) => r._derived.year).sort((a, b) => String(a[0]).localeCompare(String(b[0])))));
L.push(table('Por categoria', group((r) => r.category)));
L.push(table('Por status atual', group((r) => r.current_status)));

const KEY = ['summary_pt', 'summary_en', 'category', 'website', 'x_handle', 'founders', 'chain', 'launchpad', 'sale_type', 'sale_start', 'sale_end', 'tge_date', 'raise_target_usd', 'raise_amount_usd', 'sale_price_usd', 'fdv_at_sale_usd', 'tokens_sold', 'total_supply', 'tokenomics', 'vesting_summary', 'governance_type', 'governance_notes', 'dao_url', 'treasury_controlled_by_dao', 'coingecko_id', 'contract_address', 'current_status', 'timeline', 'sources', 'last_verified', 'confidence'];
L.push('## Completude por campo', '', '| Campo | Preenchido | % |', '|---|---:|---:|');
const comp = KEY.map((k) => [k, R.filter((r) => !empty(r[k])).length]).sort((a, b) => a[1] - b[1]);
for (const [k, n] of comp) L.push(`| ${k} | ${n}/${N} | ${((100 * n) / N).toFixed(0)}% |`);
L.push(`| _série de preços (arquivo)_ | ${R.filter((r) => r._derived.has_prices).length}/${N} | ${((100 * R.filter((r) => r._derived.has_prices).length) / N).toFixed(0)}% |`);
const overall = (100 * comp.reduce((a, [, n]) => a + n, 0)) / (N * KEY.length);
L.push('', `**Completude geral dos campos acima:** ${overall.toFixed(1)}% (campos opcionais como \`dao_url\`, \`launchpad_url\` e \`contract_address\` incluídos).`, '');

const list = (title, rs, extra = () => '') => { L.push(`### ${title} (${rs.length})`, '', rs.length ? rs.map((r) => `- ${r.slug}${extra(r)}`).join('\n') : '_nenhum_', ''); };
L.push('## Lacunas em aberto', '');
list('Sem série de preços', R.filter((r) => !r._derived.has_prices));
list('Governança não determinada (null)', R.filter((r) => !r.governance_type));
list('Sem valor captado (raise_amount_usd)', R.filter((r) => r.raise_amount_usd == null), (r) => (r.raise_target_usd != null ? ` (meta ${usd(r.raise_target_usd)})` : ''));
list('Sem preço de venda (sale_price_usd)', R.filter((r) => r.sale_price_usd == null));
list('Sem fundadores', R.filter((r) => empty(r.founders)));
list('Sem tokenomics', R.filter((r) => empty(r.tokenomics)));
list('Sem rede (chain)', R.filter((r) => !r.chain));
list('Sem coingecko_id', R.filter((r) => !r.coingecko_id));
list('Status desconhecido', R.filter((r) => r.current_status === 'unknown'));
list('Confiança baixa', R.filter((r) => r.confidence === 'low'));
list('Histórico de preço começa mais de 14 dias depois do TGE/venda', R.filter((r) => { const ref = r.tge_date || r.sale_end || r.sale_start; if (!ref || !r._derived.has_prices) return false; const first = JSON.parse(fs.readFileSync(path.join(ROOT, 'site/public/data/prices', r.slug + '.json'), 'utf8'))[0][0]; r._first = first; return first - Date.parse(ref.length === 7 ? ref + '-01' : ref) > 14 * 86400000; }), (r) => ` (série começa em ${new Date(r._first).toISOString().slice(0, 10)}; TGE ${r.tge_date || r.sale_end || r.sale_start})`);
list('Verificação com mais de 90 dias', R.filter((r) => !r.last_verified || (Date.now() - Date.parse(r.last_verified)) / 86400000 > 90));
fs.writeFileSync(path.join(ROOT, 'data/report_summary.md'), L.join('\n') + '\n');
console.log('[summary] -> data/report_summary.md');
