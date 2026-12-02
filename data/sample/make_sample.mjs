// Generates 3 FAKE records + synthetic price series for development only. NOT real data.
import fs from 'node:fs';
const DAY = 86400000;
function series(startISO, days, p0, drift, vol, seed) {
  let s = seed; const rnd = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
  const out = []; let p = p0; const t0 = Date.parse(startISO);
  for (let i = 0; i < days; i++) { p *= Math.exp(drift + (rnd() - 0.5) * vol); out.push([t0 + i * DAY, +p.toPrecision(6)]); }
  return out;
}
const base = { _fake: true, x_handle: '@fake', website: 'https://example.com', coingecko_id: null, contract_address: null, dao_url: null, last_verified: '2026-12-01', confidence: 'low', sources: ['https://example.com/fake'] };
const recs = [
  { ...base, slug: 'fake-alpha', name: '[FAKE] Alpha Protocol', token_symbol: 'ALPHA', category: 'DeFi', chain: 'Ethereum', token_chains: ['Ethereum', 'Arbitrum'], launchpad: 'FakePad', launchpad_url: 'https://example.com/fakepad', sale_type: 'Public sale (ICO)',
    summary_pt: 'REGISTRO FICTÍCIO para desenvolvimento. Protocolo imaginário de empréstimos com venda pública.', summary_en: 'FAKE RECORD for development. Imaginary lending protocol with public sale.',
    founders: [{ name: 'Alice Fictícia', role: 'CEO', x_or_linkedin: '@alicefake' }, { name: 'Bob Imaginário', role: 'CTO', x_or_linkedin: null }],
    sale_start: '2022-03-01', sale_end: '2022-03-05', tge_date: '2022-03-15', raise_target_usd: 5000000, raise_amount_usd: 6200000, sale_price_usd: 0.25, fdv_at_sale_usd: 25000000, tokens_sold: 24800000, total_supply: 100000000,
    tokenomics: [{ bucket: 'Venda pública', pct: 25, vesting: 'Sem vesting' }, { bucket: 'Time', pct: 20, vesting: '12m cliff + 24m linear' }, { bucket: 'Tesouraria', pct: 30, vesting: 'Governança' }, { bucket: 'Comunidade', pct: 25, vesting: '48m linear' }],
    vesting_summary: 'Time: 12 meses de cliff e 24 meses lineares.', governance_type: 'token_voting', governance_notes: 'Votação simples por token (1 token = 1 voto).', treasury_controlled_by_dao: true, current_status: 'Ativo',
    timeline: [{ date: '2022-02-01', event: 'Anúncio da venda', source_url: 'https://example.com/fake' }, { date: '2022-03-01', event: 'Início da venda pública', source_url: null }, { date: '2022-03-15', event: 'TGE e listagem', source_url: null }, { date: '2023-06-10', event: 'Lançamento da v2', source_url: null }], _p: ['2022-03-15', 1500, 0.25 * 1.4, -0.0006, 0.09, 7] },
  { ...base, slug: 'fake-beta', name: '[FAKE] Beta Futarchy', token_symbol: 'BETA', category: 'Governança', chain: 'Solana', token_chains: ['Solana'], launchpad: 'FakeDAOPad', launchpad_url: 'https://example.com/fakedaopad', sale_type: 'Raise com governança por futarquia',
    summary_pt: 'REGISTRO FICTÍCIO. Projeto imaginário governado por mercados de previsão.', summary_en: 'FAKE RECORD. Imaginary project governed by prediction markets.',
    founders: [{ name: 'Carla Teste', role: 'Fundadora', x_or_linkedin: '@carlatest' }],
    sale_start: '2025-10-10', sale_end: '2025-10-14', tge_date: '2025-10-20', raise_target_usd: 2000000, raise_amount_usd: 11000000, sale_price_usd: 0.6, fdv_at_sale_usd: 60000000, tokens_sold: 18333333, total_supply: 100000000,
    tokenomics: [{ bucket: 'Venda', pct: 18, vesting: 'TGE' }, { bucket: 'Tesouraria futarquia', pct: 50, vesting: 'Controle por mercado' }, { bucket: 'Time', pct: 12, vesting: 'Por desempenho' }, { bucket: 'Liquidez', pct: 20, vesting: 'Pool' }],
    vesting_summary: 'Time desbloqueia conforme metas de preço decididas pelo mercado.', governance_type: 'futarchy', governance_notes: 'Propostas decididas por mercados condicionais.', treasury_controlled_by_dao: true, current_status: 'Ativo',
    timeline: [{ date: '2025-10-10', event: 'Venda aberta', source_url: null }, { date: '2025-10-20', event: 'TGE', source_url: null }], _p: ['2025-10-20', 400, 0.6 * 1.8, 0.0008, 0.12, 21] },
  { ...base, slug: 'fake-gamma', name: '[FAKE] Gamma Labs', token_symbol: 'GAMMA', category: 'Infraestrutura', chain: 'Base', token_chains: ['Base'], launchpad: null, launchpad_url: null, sale_type: 'Venda direta (sem launchpad)',
    summary_pt: 'REGISTRO FICTÍCIO. Projeto sem dados de preço e vários campos vazios, para testar estados vazios da interface.', summary_en: 'FAKE RECORD. No price data and many empty fields, to test UI empty states.',
    founders: [], sale_start: '2023-08-01', sale_end: null, tge_date: null, raise_target_usd: null, raise_amount_usd: 3000000, sale_price_usd: null, fdv_at_sale_usd: null, tokens_sold: null, total_supply: null,
    tokenomics: [], vesting_summary: null, governance_type: 'foundation', governance_notes: null, treasury_controlled_by_dao: false, current_status: 'Inativo', timeline: [], confidence: 'low' },
];
fs.mkdirSync('raw', { recursive: true }); fs.mkdirSync('prices', { recursive: true });
for (const r of recs) {
  const p = r._p; delete r._p;
  fs.writeFileSync(`raw/${r.slug}.json`, JSON.stringify(r, null, 2));
  if (p) fs.writeFileSync(`prices/${r.slug}.json`, JSON.stringify(series(p[0], p[1], p[2], p[3], p[4], p[5])));
}
