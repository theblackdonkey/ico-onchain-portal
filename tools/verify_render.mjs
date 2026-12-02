// Compares values rendered on the built site against data/raw for a sample of projects.
//   node tools/verify_render.mjs [baseUrl]
import { chromium } from 'playwright';
import fs from 'node:fs';
const base = (process.argv[2] || 'http://127.0.0.1:4173/ico-onchain-portal/').replace(/\/?$/, '/');
const RAW = '/workspace/ico-portal/data/raw/';
const SLUGS = (process.env.SLUGS || 'megaeth,assangedao,moondao,lightlink,kingdomx,galaxy-fight-club,zeus-network,lombard,debridge,world-liberty-financial,aztec,flying-tulip,1609sat,iguverse,mtncapital,monad,pump-fun,zama').split(',');
const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const expDate = (s) => (!s ? '—' : s.length === 7 ? `${M[+s.slice(5) - 1]} ${s.slice(0, 4)}` : `${M[+s.slice(5, 7) - 1]} ${+s.slice(8)}, ${s.slice(0, 4)}`);
const parseNum = (t) => { if (t == null) return null; t = String(t).trim().split(/\s(?=[A-Za-z(÷])/)[0]; const m = t.replace(/[$,×%\s*]/g, '').match(/^(-?[\d.]+)([KMBT]?)$/); if (!m) return NaN; return parseFloat(m[1]) * { '': 1, K: 1e3, M: 1e6, B: 1e9, T: 1e12 }[m[2]]; };
const close = (a, b, tol) => (a == null && b == null) || (a != null && b != null && Math.abs(a - b) <= tol * Math.max(Math.abs(b), 1e-12));
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1360, height: 900 }, locale: 'en-US' })).newPage();
let bad = 0, checks = 0; const rows = [];
const chk = (slug, field, shown, expected, ok) => { checks++; if (!ok) { bad++; rows.push(`MISMATCH ${slug} ${field}: shown=${JSON.stringify(shown)} expected=${JSON.stringify(expected)}`); } };
await p.goto(base); await p.waitForSelector('.tbl tbody tr');
const data = await p.evaluate(async (u) => (await fetch(u + 'data/icos.json')).json(), base);
for (const slug of SLUGS) {
  const r = JSON.parse(fs.readFileSync(RAW + slug + '.json', 'utf8')); const d = data.records.find((x) => x.slug === slug)._derived;
  await p.goto(base + '#/p/' + slug); await p.waitForSelector('.proj-page'); await p.waitForTimeout(300);
  const kv = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('.kv > div')].map((e) => [e.querySelector('dt').textContent, e.querySelector('dd').textContent])));
  const kpis = await p.evaluate(() => [...document.querySelectorAll('.kpis .stat')].map((e) => [e.querySelector('span').textContent.trim(), e.querySelector('b').textContent.trim()]));
  const K = Object.fromEntries(kpis.map(([k, v]) => [k.startsWith('Sale price') ? 'Sale price' : k, v]));
  const tol = 0.006; // compact formats round to 2-3 significant digits
  const exp = r.raise_amount_usd ?? r.raise_target_usd;
  chk(slug, 'KPI raised/target', K['Raised'] ?? K['Raise target'], exp, close(parseNum(K['Raised'] ?? K['Raise target']), exp, exp == null ? 0 : 0.02) || (exp == null && (K['Raised'] ?? K['Raise target']) === '—'));
  chk(slug, 'KPI sale price', K['Sale price'], r.sale_price_usd, r.sale_price_usd == null ? K['Sale price'] === '—' : close(parseNum(K['Sale price']), r.sale_price_usd, 0.01));
  const roiTxt = Object.entries(K).find(([k]) => k.startsWith('ROI'))[1];
  const roiExp = r.sale_price_usd && d.has_prices ? d.current_price_usd / r.sale_price_usd : null;
  chk(slug, 'KPI ROI', roiTxt, roiExp, roiExp == null ? roiTxt === '—' : close(parseNum(roiTxt), roiExp, 0.06));
  const price = (k, v) => chk(slug, k, kv[k], v, v == null ? kv[k] === undefined : close(parseNum(kv[k]), v, 0.01));
  price('Raise target', r.raise_target_usd); price('Raised', r.raise_amount_usd); price('FDV at sale', r.fdv_at_sale_usd);
  price('Sale price', r.sale_price_usd); price('Last price', d.current_price_usd);
  for (const [k, v] of [['Tokens sold', r.tokens_sold], ['Total supply', r.total_supply]]) chk(slug, k, kv[k], v, v == null ? kv[k] === undefined : close(parseNum(kv[k]), v, 0.006));
  for (const [k, v] of [['Sale start', r.sale_start], ['Sale end', r.sale_end], ['TGE', r.tge_date]]) chk(slug, k, kv[k], v, v ? kv[k] === expDate(v) : kv[k] === undefined);
  chk(slug, 'Launchpad', kv['Launchpad'], r.launchpad, kv['Launchpad'] === (r.launchpad || 'No launchpad (direct sale)'));
  const tk = await p.evaluate(() => [...document.querySelectorAll('.tk .tbl tbody tr')].map((tr) => [...tr.children].map((c) => c.textContent.trim())));
  (r.tokenomics || []).forEach((bk, i) => { const row = tk[i]; if (!row) return chk(slug, 'tokenomics row ' + i, null, bk, false); chk(slug, 'tokenomics pct ' + bk.bucket, row[1], bk.pct, bk.pct == null ? row[1] === '—' : close(parseNum(row[1]), bk.pct, 0.005)); });
  chk(slug, 'timeline count', 'n/a', 'n/a', (await p.locator('.timeline li').count()) === (r.timeline || []).length);
  const tdates = await p.evaluate(() => [...document.querySelectorAll('.timeline time')].map((e) => e.textContent));
  const edates = (r.timeline || []).map((e) => expDate(e.date)).sort(); chk(slug, 'timeline dates', tdates.slice().sort(), edates, JSON.stringify(tdates.slice().sort()) === JSON.stringify(edates));
  const txt = await p.textContent('.proj-page'); chk(slug, 'no "NaN/undefined/null/false"', '', '', !/\b(NaN|undefined|null|false)\b/.test(txt));
}
// table rows on the home page
await p.goto(base); await p.waitForSelector('.tbl tbody tr');
for (const slug of SLUGS) {
  const r = JSON.parse(fs.readFileSync(RAW + slug + '.json', 'utf8')); const d = data.records.find((x) => x.slug === slug)._derived;
  const cells = await p.evaluate((s) => { const tr = document.querySelector(`a[href="#/p/${s}"]`)?.closest('tr'); return tr ? [...tr.children].map((c) => c.textContent.trim()) : null; }, slug);
  if (!cells) { chk(slug, 'table row exists', null, null, false); continue; }
  chk(slug, 'table date', cells[3], r.sale_start || r.tge_date, cells[3] === expDate(r.sale_start || r.tge_date));
  chk(slug, 'table raised', cells[4], r.raise_amount_usd, r.raise_amount_usd == null ? cells[4] === '—' : close(parseNum(cells[4]), r.raise_amount_usd, 0.03));
  const roiExp = r.sale_price_usd && d.has_prices ? d.current_price_usd / r.sale_price_usd : null;
  chk(slug, 'table ROI', cells[6], roiExp, roiExp == null ? cells[6] === '—' : close(parseNum(cells[6]), roiExp, 0.06));
}
// sorting by raised: numeric, descending, nulls last
await p.click('th[data-sort=raised] button'); await p.waitForTimeout(200);
const raised = await p.evaluate(() => [...document.querySelectorAll('.tbl tbody tr')].map((tr) => tr.children[4].textContent.trim()));
const nums = raised.map((t) => (t === '—' ? null : parseNum(t))); let okSort = true, seenNull = false;
for (let i = 0; i < nums.length; i++) { if (nums[i] == null) seenNull = true; else if (seenNull || (i && nums[i - 1] != null && nums[i] > nums[i - 1] * 1.0001 && Math.abs(nums[i] - nums[i - 1]) > 0.06 * nums[i - 1])) okSort = false; }
chk('(home)', 'sort by Raised is numeric desc, nulls last', raised.slice(0, 5), '', okSort);
// home totals
const stats = await p.evaluate(() => [...document.querySelectorAll('.hero .stat')].map((e) => [e.querySelector('span').textContent, e.querySelector('b').textContent]));
const tot = data.records.reduce((a, r) => a + (r.raise_amount_usd || 0), 0);
chk('(home)', 'total raised', stats[1][1], tot, close(parseNum(stats[1][1]), tot, 0.006));
chk('(home)', 'project count', stats[0][1], data.records.length, +stats[0][1] === data.records.length);
console.log(`${checks} checks, ${bad} mismatches`); rows.forEach((x) => console.log(x)); console.log('home stats:', JSON.stringify(stats));
await b.close();
