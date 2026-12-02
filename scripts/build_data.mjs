#!/usr/bin/env node
// Validates raw ICO records, merges them into data/icos.json, copies price files,
// computes derived metrics and writes a data-quality report.
//   node scripts/build_data.mjs            -> real data (data/raw, data/prices)
//   node scripts/build_data.mjs --sample   -> FAKE dev data (data/sample/*) -> never touches data/icos.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SAMPLE = process.argv.includes('--sample');
const STRICT = process.argv.includes('--strict'); // exit 1 on validation errors
const RAW = path.join(ROOT, 'data', SAMPLE ? 'sample/raw' : 'raw');
const PRICES = path.join(ROOT, 'data', SAMPLE ? 'sample/prices' : 'prices');
const OUT_JSON = path.join(ROOT, 'data', SAMPLE ? 'sample/icos.sample.json' : 'icos.json');
const REPORT = path.join(ROOT, 'data', SAMPLE ? 'sample/report.sample.md' : 'report.md');
const SITE_DATA = path.join(ROOT, 'site', 'public', 'data');

const GOV = ['token_voting', 'futarchy', 'multisig', 'foundation', 'none', 'hybrid'];
const CONF = ['high', 'medium', 'low'];
const str = (v) => typeof v === 'string' && v.trim() !== '';
const num = (v) => typeof v === 'number' && Number.isFinite(v);
const date = (v) => typeof v === 'string' && /^\d{4}-\d{2}(-\d{2})?$/.test(v) && !Number.isNaN(Date.parse(v.length === 7 ? v + '-01' : v));
const url = (v) => typeof v === 'string' && /^https?:\/\//.test(v);
const arr = (v) => Array.isArray(v);
const nullable = (f) => (v) => v === null || v === undefined || f(v);

// field -> [validator, description, required?]  (required => error if absent; otherwise only "missing" is reported)
const SCHEMA = {
  slug: [(v) => str(v) && /^[a-z0-9-]+$/.test(v), 'kebab-case string', true],
  name: [str, 'string', true],
  token_symbol: [str, 'string', true],
  summary_pt: [nullable(str), 'string'],
  summary_en: [nullable(str), 'string'],
  category: [nullable(str), 'string'],
  website: [nullable(url), 'url'],
  x_handle: [nullable(str), 'string'],
  founders: [nullable((v) => arr(v) && v.every((f) => f && str(f.name))), 'array of {name, role, x_or_linkedin}'],
  chain: [nullable(str), 'string'],
  token_chains: [nullable((v) => arr(v) && v.every(str)), 'string[]'],
  launchpad: [nullable(str), 'string'],
  launchpad_url: [nullable(url), 'url'],
  sale_type: [nullable(str), 'string'],
  sale_start: [nullable(date), 'YYYY-MM-DD'],
  sale_end: [nullable(date), 'YYYY-MM-DD'],
  tge_date: [nullable(date), 'YYYY-MM-DD'],
  raise_target_usd: [nullable(num), 'number'],
  raise_amount_usd: [nullable(num), 'number'],
  sale_price_usd: [nullable(num), 'number'],
  fdv_at_sale_usd: [nullable(num), 'number'],
  tokens_sold: [nullable(num), 'number'],
  total_supply: [nullable(num), 'number'],
  tokenomics: [nullable((v) => arr(v) && v.every((b) => b && str(b.bucket) && (b.pct === null || b.pct === undefined || num(b.pct)))), 'array of {bucket, pct, vesting}'],
  vesting_summary: [nullable(str), 'string'],
  governance_type: [nullable((v) => GOV.includes(v)), GOV.join('|')],
  governance_notes: [nullable(str), 'string'],
  dao_url: [nullable(url), 'url'],
  treasury_controlled_by_dao: [nullable((v) => typeof v === 'boolean'), 'boolean'],
  coingecko_id: [nullable(str), 'string'],
  contract_address: [nullable(str), 'string'],
  current_status: [nullable(str), 'string'],
  timeline: [nullable((v) => arr(v) && v.every((e) => e && date(e.date) && str(e.event))), 'array of {date, event, source_url}'],
  sources: [nullable((v) => arr(v) && v.every(url)), 'url[]'],
  last_verified: [nullable(date), 'YYYY-MM-DD'],
  confidence: [nullable((v) => CONF.includes(v)), CONF.join('|')],
};
// fields that should be filled for a "complete" record (drives completeness %)
const KEY_FIELDS = Object.keys(SCHEMA).filter((k) => !['launchpad_url', 'dao_url', 'contract_address', 'coingecko_id', 'tokens_sold', 'raise_target_usd', 'fdv_at_sale_usd', 'token_chains', 'sale_end'].includes(k));
const empty = (v) => v === null || v === undefined || v === '' || (arr(v) && v.length === 0);

const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const ymd = (s) => (s && s.length === 7 ? s + '-01' : s);
const DAY = 86400000;
// Normalised launchpad name for grouping/filters (raw string kept in the record).
function launchpadMain(lp) {
  if (!lp) return null;
  if (/^direct/i.test(lp)) return null; // sold directly by the project (no launchpad)
  if (/^metadao/i.test(lp)) return 'MetaDAO';
  if (/^futardio/i.test(lp)) return 'Futardio / Backable';
  if (/fjord/i.test(lp)) return 'Fjord Foundry'; // incl. Copper (Fjord Foundry)
  if (/^(legion|kraken launch)/i.test(lp)) return 'Legion / Kraken Launch';
  if (/^camelot/i.test(lp)) return 'Camelot Launchpad';
  return lp.replace(/\s*\(.*\)\s*$/, '').trim();
}

fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
const files = fs.existsSync(RAW) ? fs.readdirSync(RAW).filter((f) => f.endsWith('.json')).sort() : [];
const errors = [], warnings = [], records = [], missing = {};
const seen = new Set();

for (const f of files) {
  let r;
  try { r = readJson(path.join(RAW, f)); } catch (e) { errors.push(`${f}: invalid JSON (${e.message})`); continue; }
  const slug = r.slug || f.replace(/\.json$/, '');
  let bad = false;
  for (const [k, [ok, desc, req]] of Object.entries(SCHEMA)) {
    const v = r[k];
    if (req && empty(v)) { errors.push(`${slug}: required field missing: ${k}`); bad = true; continue; }
    if (v !== undefined && !ok(v)) { errors.push(`${slug}: field "${k}" invalid (expected ${desc}); value=${JSON.stringify(v).slice(0, 60)}`); bad = true; }
  }
  for (const k of Object.keys(r)) if (!(k in SCHEMA) && !k.startsWith('_')) warnings.push(`${slug}: field outside the schema: ${k}`);
  if (r.slug && r.slug + '.json' !== f) warnings.push(`${slug}: file name (${f}) differs from the slug`);
  if (seen.has(slug)) { errors.push(`${slug}: duplicate slug`); bad = true; }
  if (bad) { continue; }
  seen.add(slug);
  const miss = KEY_FIELDS.filter((k) => empty(r[k]));
  miss.forEach((k) => (missing[k] = (missing[k] || []).concat(slug)));
  if (r.tokenomics?.length) {
    const s = r.tokenomics.reduce((a, b) => a + (b.pct || 0), 0);
    if (s > 0 && Math.abs(s - 100) > 2) warnings.push(`${slug}: tokenomics sum to ${s.toFixed(1)}% (≠100)`);
  }
  if (r.sale_start && r.sale_end && ymd(r.sale_end) < ymd(r.sale_start)) warnings.push(`${slug}: sale_end is earlier than sale_start`);

  // prices
  let series = null, pricesDeduped = null;
  const pf = path.join(PRICES, `${slug}.json`);
  if (fs.existsSync(pf)) {
    try {
      const p = readJson(pf);
      if (arr(p) && p.every((x) => arr(x) && num(x[0]) && num(x[1]))) {
        // one point per UTC day (a live intraday point can sit next to the day-start point): keep the latest of each day
        const byDay = new Map();
        for (const x of p.slice().sort((a, b) => a[0] - b[0])) byDay.set(Math.floor(x[0] / DAY), x);
        series = [...byDay.values()];
        if (series.length !== p.length) pricesDeduped = series;
      }
      else warnings.push(`${slug}: price file in invalid format`);
    } catch (e) { warnings.push(`${slug}: unreadable prices (${e.message})`); }
  }
  // derived
  const d = {};
  const ref = ymd(r.sale_start || r.sale_end || r.tge_date); // same date the site shows in the "Sale" column
  const saleDay = ymd(r.sale_end || r.sale_start || r.tge_date);
  d.year = ref ? Number(ref.slice(0, 4)) : null;
  d.days_since_sale = saleDay ? Math.floor((Date.now() - Date.parse(saleDay)) / DAY) : null;
  // normalised primary chain for filters ("Ethereum / BNB Chain (Buidlpad)" -> "Ethereum"; custodial-platform strings fall back to the token chain)
  let cm = r.chain ? r.chain.split(/\s+\(/)[0].split(/\s+\/\s+/)[0].trim() : null;
  if (cm && /^coinbase/i.test(cm)) cm = r.token_chains?.[0] || null;
  d.chain_main = cm || r.token_chains?.[0] || null;
  d.launchpad_main = launchpadMain(r.launchpad);
  d.has_prices = !!series?.length;
  d.current_price_usd = null; d.price_as_of = null; d.roi_x = null; d.ath_usd = null; d.ath_roi_x = null; d.price_points = series?.length || 0;
  if (series?.length) {
    const last = series[series.length - 1];
    d.current_price_usd = last[1];
    d.price_as_of = new Date(last[0]).toISOString().slice(0, 10);
    d.ath_usd = Math.max(...series.map((x) => x[1]));
    if (num(r.sale_price_usd) && r.sale_price_usd > 0) {
      // 6 significant digits (toFixed(4) turned a 0.000238x ROI into 0.0002x)
      d.roi_x = +(last[1] / r.sale_price_usd).toPrecision(6);
      d.ath_roi_x = +(d.ath_usd / r.sale_price_usd).toPrecision(6);
    }
    fs.mkdirSync(path.join(SITE_DATA, 'prices'), { recursive: true });
    if (pricesDeduped) fs.writeFileSync(path.join(SITE_DATA, 'prices', `${slug}.json`), JSON.stringify(pricesDeduped));
    else fs.copyFileSync(pf, path.join(SITE_DATA, 'prices', `${slug}.json`));
  }
  d.completeness = +(1 - miss.length / KEY_FIELDS.length).toFixed(2);
  d.missing = miss;
  records.push({ ...r, _derived: d });
}

// clean stale price copies in site dir (only for slugs that no longer exist)
const pdir = path.join(SITE_DATA, 'prices');
if (fs.existsSync(pdir)) for (const f of fs.readdirSync(pdir)) if (!seen.has(f.replace(/\.json$/, '')) || !records.find((x) => x.slug === f.replace(/\.json$/, '') && x._derived.has_prices)) fs.rmSync(path.join(pdir, f));

records.sort((a, b) => (b.sale_start || b.tge_date || '').localeCompare(a.sale_start || a.tge_date || ''));
const sum = (k) => records.reduce((a, r) => a + (num(r[k]) ? r[k] : 0), 0);
const out = {
  generated_at: new Date().toISOString(),
  is_sample: SAMPLE,
  count: records.length,
  total_raised_usd: sum('raise_amount_usd'),
  records,
};
fs.writeFileSync(OUT_JSON, JSON.stringify(out, null, 1));
fs.mkdirSync(SITE_DATA, { recursive: true });
// the published file is English-only: the Portuguese summaries stay in data/raw and data/icos.json
const siteOut = { ...out, records: records.map(({ summary_pt, ...rest }) => rest) };
fs.writeFileSync(path.join(SITE_DATA, 'icos.json'), JSON.stringify(siteOut));

// report
const L = [];
L.push(`# Data quality report${SAMPLE ? ' (FAKE SAMPLE)' : ''}`, '', `Generated at ${out.generated_at}`, '');
L.push(`- Files read: ${files.length}`, `- Valid records: ${records.length}`, `- Validation errors: ${errors.length}`, `- Warnings: ${warnings.length}`, `- With a price series: ${records.filter((r) => r._derived.has_prices).length}`, '');
if (errors.length) L.push('## Errors (records excluded)', ...errors.map((e) => `- ${e}`), '');
if (warnings.length) L.push('## Warnings', ...warnings.map((e) => `- ${e}`), '');
L.push('## Missing fields (by field)');
for (const [k, v] of Object.entries(missing).sort((a, b) => b[1].length - a[1].length)) L.push(`- **${k}**: ${v.length}/${records.length} — ${v.slice(0, 12).join(', ')}${v.length > 12 ? '…' : ''}`);
L.push('', '## Completeness by project');
for (const r of records.slice().sort((a, b) => a._derived.completeness - b._derived.completeness)) L.push(`- ${r.slug}: ${(r._derived.completeness * 100).toFixed(0)}% (${r.confidence || 'n/a'})`);
fs.writeFileSync(REPORT, L.join('\n') + '\n');

console.log(`[build_data] ${SAMPLE ? 'SAMPLE' : 'REAL'}: ${records.length} valid records from ${files.length} files; ${errors.length} errors, ${warnings.length} warnings`);
errors.slice(0, 15).forEach((e) => console.log('  ERROR ' + e));
warnings.slice(0, 10).forEach((e) => console.log('  warn  ' + e));
console.log(`[build_data] -> ${path.relative(ROOT, OUT_JSON)}, site/public/data/, ${path.relative(ROOT, REPORT)}`);
if (STRICT && errors.length) process.exit(1);
