#!/usr/bin/env node
// Monthly price sanity check: compares the last point of each price series (CoinGecko / DefiLlama, or the
// record's price_source) with the current on-chain DEX price on GeckoTerminal for the same contract.
// Writes data/price_sanity.json; build_data.mjs adds a "Price sanity check" section to data/report.md.
// A deviation above 3x in either direction is flagged. Network failures are recorded, never fatal.
//   node scripts/price_sanity.mjs [--only a,b]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sleep, readSeries, geckoterminalTokenPrice, GT_NETWORK } from './lib_prices.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RAW = path.join(ROOT, 'data', 'raw'), PRICES = path.join(ROOT, 'data', 'prices');
const args = process.argv.slice(2);
const ONLY = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',') : null;
const LIMIT = 3; // flag when max(a/b, b/a) > 3
const iso = (ms) => new Date(ms).toISOString().slice(0, 10);

const rows = [];
for (const f of fs.readdirSync(RAW).filter((x) => x.endsWith('.json')).sort()) {
  let r; try { r = JSON.parse(fs.readFileSync(path.join(RAW, f), 'utf8')); } catch { continue; }
  if (ONLY && !ONLY.includes(r.slug)) continue;
  const series = readSeries(path.join(PRICES, `${r.slug}.json`));
  if (!series.length) continue;
  if (r.price_source?.provider === 'none') { rows.push({ slug: r.slug, status: 'frozen', note: 'price_source none (series frozen)' }); continue; }
  const network = GT_NETWORK[r.chain];
  if (!network || !r.contract_address) { rows.push({ slug: r.slug, status: 'skipped', note: `no GeckoTerminal network/contract for chain ${r.chain ?? 'null'}` }); continue; }
  const [t, last] = series[series.length - 1];
  const row = { slug: r.slug, network, contract: r.contract_address, series_last: last, series_as_of: iso(t), source: r.price_source?.provider || (r.coingecko_id ? 'coingecko/defillama' : 'unknown') };
  try {
    const dex = await geckoterminalTokenPrice(network, r.contract_address);
    if (dex == null) { row.status = 'no_dex_price'; }
    else {
      row.dex_price = dex;
      row.ratio = +(last / dex).toPrecision(4);
      const dev = Math.max(row.ratio, 1 / row.ratio);
      row.status = dev > LIMIT ? 'FLAG' : 'ok';
      if (Date.now() - t > 45 * 86400000) row.note = 'series older than 45 days; deviation may reflect the gap';
    }
  } catch (e) { row.status = 'error'; row.note = e.message; }
  rows.push(row);
  await sleep(2200); // GeckoTerminal public API: ~30 calls/min
}
const out = { generated_at: new Date().toISOString(), threshold_x: LIMIT, flagged: rows.filter((x) => x.status === 'FLAG').length, rows };
fs.writeFileSync(path.join(ROOT, 'data', 'price_sanity.json'), JSON.stringify(out, null, 1));
console.log(`[price_sanity] checked=${rows.filter((x) => x.dex_price != null).length} flagged=${out.flagged} skipped=${rows.filter((x) => x.status === 'skipped').length} errors=${rows.filter((x) => x.status === 'error').length}`);
for (const x of rows.filter((y) => y.status === 'FLAG')) console.log(`  FLAG ${x.slug}: series ${x.series_last} (${x.series_as_of}) vs DEX ${x.dex_price} -> ratio ${x.ratio}`);
