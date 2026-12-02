import { chromium } from 'playwright';
const base = 'http://127.0.0.1:4173/', out = '/workspace/ico-portal/screens/';
const b = await chromium.launch(); const errs = [];
const mk = async (w, h) => { const p = await (await b.newContext({ viewport: { width: w, height: h }, locale: 'pt-BR' })).newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); p.on('requestfailed', (r) => errs.push('REQFAIL ' + r.url())); return p; };
let p = await mk(1360, 900);
await p.goto(base); await p.waitForSelector('.tbl tbody tr'); await p.waitForTimeout(900);
await p.screenshot({ path: out + 'real-home-desktop.png', fullPage: false });
await p.screenshot({ path: out + 'real-home-desktop-full.png', fullPage: true });
console.log('rows', await p.locator('.tbl tbody tr').count());
await p.goto(base + '#/p/jupiter'); await p.waitForSelector('#c-price'); await p.waitForTimeout(1500);
await p.screenshot({ path: out + 'real-project-jupiter.png', fullPage: true });
await p.goto(base + '#/p/megaeth'); await p.waitForSelector('#c-price'); await p.waitForTimeout(1500);
await p.screenshot({ path: out + 'real-project-megaeth.png', fullPage: true });
await p.goto(base + '#/p/intuition'); await p.waitForSelector('#c-price'); await p.waitForTimeout(1500);
await p.screenshot({ path: out + 'real-project-intuition.png', fullPage: true });
await p.goto(base + '#/launchpads'); await p.waitForTimeout(600); await p.screenshot({ path: out + 'real-launchpads.png', fullPage: true });
await p.goto(base + '#/sobre'); await p.waitForTimeout(600); await p.screenshot({ path: out + 'real-sobre.png', fullPage: true });
// filter + EN smoke
await p.goto(base + '#/?gv=futarchy'); await p.waitForSelector('.tbl tbody tr'); console.log('futarchy rows', await p.locator('.tbl tbody tr').count());
await p.goto(base + '#/?q=jupiter'); await p.waitForTimeout(500); console.log('q jupiter rows', await p.locator('.tbl tbody tr').count());
let m = await mk(390, 844);
await m.goto(base); await m.waitForSelector('.tbl'); await m.waitForTimeout(1000); await m.screenshot({ path: out + 'real-home-mobile.png' });
await m.goto(base + '#/p/jupiter'); await m.waitForSelector('#c-price'); await m.waitForTimeout(1200); await m.screenshot({ path: out + 'real-project-mobile.png', fullPage: true });
// every project page renders without JS errors
const slugs = await p.evaluate(async () => (await (await fetch('./data/icos.json')).json()).records.map((r) => r.slug));
for (const s of slugs) { await p.goto(base + '#/p/' + s); await p.waitForSelector('.proj-page h1'); }
console.log('visited', slugs.length, 'project pages; errors:', errs);
await b.close();
