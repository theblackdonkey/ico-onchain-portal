#!/usr/bin/env node
// Re-fetches daily price history for every raw record with a coingecko_id and merges it into data/prices/<slug>.json.
//   node scripts/refresh_prices.mjs [--sample] [--only a,b] [--source auto|coingecko|llama] [--dry]
// Sources:
//   coingecko : CoinGecko market_chart (last 365d on the free/demo tier). Env COINGECKO_API_KEY (demo) / COINGECKO_PRO=1.
//   llama     : DefiLlama coins API (free, no key, FULL history by CoinGecko id) - used to backfill history that
//               CoinGecko's free tier truncates, and to cover the tail if CoinGecko fails.
//   auto      : (default) CoinGecko for the recent tail (when it works), then DefiLlama for any head gap / missing tail.
// Merge is by UTC day. Existing good points are never overwritten by DefiLlama (CoinGecko fresh points do win).
// Junction sanity check: if DefiLlama disagrees with the existing series on overlapping days (median > 35%) the backfill is skipped and logged.
// Per-record override: "price_source" in data/raw/<slug>.json
//   { "provider": "geckoterminal", "network": "solana", "pool": "<pool address>", "from": "YYYY-MM-DD" }
//       -> daily closes from that DEX pool replace every point from "from" on (used when CoinGecko is wrong for a token)
//   { "provider": "llama", "key": "solana:<mint>" } -> DefiLlama by chain:address (no CoinGecko id or a dead one)
//   { "provider": "none" } -> series frozen (token dead / liquidated); never refreshed
// Monthly cross-check against GeckoTerminal lives in scripts/price_sanity.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DAY, sleep, dayStart, llamaFirst, llamaRange, mergeSeries, readSeries, overlapDiff, geckoterminalPoolDaily } from './lib_prices.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const SAMPLE = args.includes('--sample'), DRY = args.includes('--dry');
const ONLY = opt('--only', '') ? opt('--only').split(',') : null;
const SOURCE = opt('--source', 'auto');
const RAW = path.join(ROOT, 'data', SAMPLE ? 'sample/raw' : 'raw');
const PRICES = path.join(ROOT, 'data', SAMPLE ? 'sample/prices' : 'prices');
const KEY = process.env.COINGECKO_API_KEY;
const BASE = process.env.COINGECKO_PRO ? 'https://pro-api.coingecko.com/api/v3' : 'https://api.coingecko.com/api/v3';
const HEAD = KEY ? { [process.env.COINGECKO_PRO ? 'x-cg-pro-api-key' : 'x-cg-demo-api-key']: KEY } : {};
const iso = (ms) => new Date(ms).toISOString().slice(0, 10);

async function coingeckoTail(id) {
  const u = `${BASE}/coins/${encodeURIComponent(id)}/market_chart?vs_currency=usd&days=365&interval=daily`;
  for (let i = 0; i < 4; i++) {
    const res = await fetch(u, { headers: { accept: 'application/json', ...HEAD }, signal: AbortSignal.timeout(30000) });
    if (res.ok) return ((await res.json()).prices || []).filter((p) => p[1] > 0);
    if (res.status === 429) { await sleep(20000 * (i + 1)); continue; }
    throw new Error('HTTP ' + res.status);
  }
  throw new Error('CoinGecko rate-limited');
}

const files = fs.existsSync(RAW) ? fs.readdirSync(RAW).filter((f) => f.endsWith('.json')) : [];
fs.mkdirSync(PRICES, { recursive: true });
let ok = 0, skipped = 0, fail = 0; const notes = [];
for (const f of files) {
  let r; try { r = JSON.parse(fs.readFileSync(path.join(RAW, f), 'utf8')); } catch { continue; }
  const ps = r.price_source || null;
  if ((!r.coingecko_id && !ps) || ps?.provider === 'none' || (ONLY && !ONLY.includes(r.slug))) { skipped++; continue; }
  const llamaId = ps?.provider === 'llama' && ps.key ? ps.key : r.coingecko_id;
  const out = path.join(PRICES, `${r.slug}.json`);
  const log = [];
  try {
    let series = readSeries(out);
    const before = series.length;
    const expected = [r.tge_date, r.sale_end, r.sale_start].filter(Boolean).map((d) => Date.parse(d.length === 7 ? d + '-01' : d))[0] ?? null;
    if (DRY) { console.log(`→ ${r.slug} (${ps ? JSON.stringify(ps) : r.coingecko_id}) existing=${before} source=${SOURCE}`); continue; }
    if (ps?.provider === 'geckoterminal') {
      const from = ps.from ? Date.parse(ps.from) : 0;
      const gt = await geckoterminalPoolDaily(ps.network, ps.pool, from);
      if (!gt.length) throw new Error('geckoterminal: no data');
      // the DEX pool is authoritative from "from" on: drop older-source points in that window, then merge
      const kept = series.filter(([t]) => t < dayStart(from) || t < gt[0][0]);
      series = mergeSeries(kept, gt, true).series;
      log.push(`geckoterminal ${ps.network}/${ps.pool.slice(0, 6)}… ${gt.length}d (override)`);
      fs.writeFileSync(out, JSON.stringify(series));
      console.log(`✓ ${r.slug}: ${before} → ${series.length} points (${iso(series[0][0])} … ${iso(series[series.length - 1][0])}) | ${log.join('; ')}`);
      ok++; await sleep(2500); continue;
    }
    let cgOk = false;
    if (r.coingecko_id && ps?.provider !== 'llama' && (SOURCE === 'auto' || SOURCE === 'coingecko')) {
      try { const fresh = await coingeckoTail(r.coingecko_id); series = mergeSeries(series, fresh, true).series; cgOk = true; log.push(`coingecko +${fresh.length}d`); }
      catch (e) { log.push(`coingecko failed (${e.message})`); }
      await sleep(KEY ? 2500 : 7000);
    }
    if (SOURCE === 'llama' || SOURCE === 'auto') {
      const first = await llamaFirst(llamaId);
      if (!first) log.push('llama: no data');
      else {
        const lo = Math.max(dayStart(first), expected ? dayStart(expected) - 2 * DAY : 0);
        const headGap = !series.length || series[0][0] - lo > 4 * DAY;
        if (headGap) {
          const to = series.length ? series[0][0] + 14 * DAY : Date.now();
          const l = await llamaRange(llamaId, dayStart(first), to);
          const ov = series.length ? overlapDiff(series, l) : { n: 0 };
          if (ov.n >= 3 && ov.median > 0.35) log.push(`llama head SKIP: inconsistent with the existing series (median ${(ov.median * 100).toFixed(0)}%)`);
          else { const m = mergeSeries(series, l); series = m.series; log.push(`llama head +${m.added}d (overlap ${ov.n}d, median deviation ${ov.median == null ? 'n/a' : (ov.median * 100).toFixed(1) + '%'})`); }
        }
        const last = series.length ? series[series.length - 1][0] : 0;
        if (!cgOk && Date.now() - last > 2 * DAY) { const l = await llamaRange(llamaId, Math.max(dayStart(first), last - 3 * DAY)); const m = mergeSeries(series, l); series = m.series; log.push(`llama tail +${m.added}d`); }
      }
    }
    if (series.length !== before || !fs.existsSync(out)) fs.writeFileSync(out, JSON.stringify(series));
    console.log(`✓ ${r.slug}: ${before} → ${series.length} points (${series.length ? iso(series[0][0]) + ' … ' + iso(series[series.length - 1][0]) : 'empty'}) | ${log.join('; ')}`);
    ok++;
  } catch (e) { console.log(`✗ ${r.slug}: ${e.message}`); fail++; }
}
console.log(`[refresh_prices] ok=${ok} skipped(no source or frozen)=${skipped} failures=${fail}`);
process.exit(fail ? 1 : 0);
