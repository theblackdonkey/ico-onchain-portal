// Shared helpers for price history: DefiLlama (free, full history by CoinGecko id) + CoinGecko.
import fs from 'node:fs';
export const DAY = 86400000;
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const dayStart = (ms) => Math.floor(ms / DAY) * DAY;

async function getJson(u, headers = {}, tries = 4) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(u, { headers: { accept: 'application/json', ...headers }, signal: AbortSignal.timeout(30000) });
      if (res.ok) return res.json();
      if (res.status === 429 || res.status >= 500) { await sleep(5000 * (i + 1)); continue; }
      throw new Error(`HTTP ${res.status}`);
    } catch (e) { if (i === tries - 1 || /HTTP 4/.test(e.message)) throw e; await sleep(3000 * (i + 1)); }
  }
  throw new Error('retries exhausted ' + u);
}

/** First timestamp (ms) DefiLlama has for a CoinGecko id, or null. */
export async function llamaFirst(cgId) {
  const j = await getJson(`https://coins.llama.fi/prices/first/coingecko:${encodeURIComponent(cgId)}`);
  const c = j.coins?.[`coingecko:${cgId}`];
  return c?.timestamp ? c.timestamp * 1000 : null;
}

/** Daily points [[day_ms, price]] from DefiLlama between fromMs and toMs (inclusive), chunked. */
export async function llamaRange(cgId, fromMs, toMs = Date.now()) {
  const out = new Map();
  const CH = 300; // days per request
  for (let s = dayStart(fromMs); s <= toMs; s += CH * DAY) {
    const u = `https://coins.llama.fi/chart/coingecko:${encodeURIComponent(cgId)}?start=${Math.floor(s / 1000)}&span=${CH}&period=1d`;
    const j = await getJson(u);
    for (const p of j.coins?.[`coingecko:${cgId}`]?.prices || []) if (p.price > 0 && p.timestamp * 1000 <= toMs + DAY) out.set(dayStart(p.timestamp * 1000), p.price);
    await sleep(300);
  }
  return [...out].sort((a, b) => a[0] - b[0]);
}

/** Merge by UTC day. Existing points win unless overwrite=true. */
export function mergeSeries(existing, incoming, overwrite = false) {
  const m = new Map();
  for (const [t, p] of existing || []) m.set(dayStart(t), p);
  let added = 0;
  for (const [t, p] of incoming || []) { const d = dayStart(t); if (overwrite || !m.has(d)) { if (!m.has(d)) added++; m.set(d, p); } }
  return { series: [...m].sort((a, b) => a[0] - b[0]).map(([d, p]) => [d, p]), added };
}
export const readSeries = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return []; } };

/** Median relative difference between two series on overlapping days (for sanity checks). */
export function overlapDiff(a, b) {
  const mb = new Map(b.map(([t, p]) => [dayStart(t), p]));
  const d = []; for (const [t, p] of a) { const q = mb.get(dayStart(t)); if (q) d.push(Math.abs(p - q) / q); }
  d.sort((x, y) => x - y); return { n: d.length, median: d.length ? d[d.length >> 1] : null, max: d.length ? d[d.length - 1] : null };
}
