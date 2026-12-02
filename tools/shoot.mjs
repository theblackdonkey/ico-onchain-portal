// Screenshots and smoke checks of the built portal (English UI).
//   node tools/shoot.mjs [baseUrl] [outDir]    default: http://127.0.0.1:4173/ico-onchain-portal/  ->  screens/
import { chromium } from 'playwright';
import fs from 'node:fs';
const base = (process.argv[2] || 'http://127.0.0.1:4173/ico-onchain-portal/').replace(/\/?$/, '/');
const out = (process.argv[3] || '/workspace/ico-portal/screens/').replace(/\/?$/, '/');
const prefix = process.env.SHOT_PREFIX || '';
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch();
const errs = [];
const mk = async (w, h) => { const p = await (await b.newContext({ viewport: { width: w, height: h }, locale: 'en-US' })).newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); return p; };
let p = await mk(1360, 900);
await p.goto(base); await p.waitForSelector('.tbl tbody tr'); await p.waitForTimeout(1000);
await p.screenshot({ path: out + prefix + 'home.png', fullPage: true });
console.log('h1:', await p.textContent('h1'), '| lang attr:', await p.getAttribute('html', 'lang'), '| title:', await p.title());
console.log('lang toggle present:', await p.locator('#lang').count());
await p.click('.seg button[data-v=cards]'); await p.waitForTimeout(300);
await p.screenshot({ path: out + prefix + 'home-cards.png' });
const slug = process.env.SHOT_SLUG || 'megaeth';
await p.goto(base + '#/p/' + slug); await p.waitForSelector('#c-price'); await p.waitForTimeout(1500);
await p.screenshot({ path: out + prefix + 'project.png', fullPage: true });
await p.goto(base + '#/launchpads'); await p.waitForTimeout(400); await p.screenshot({ path: out + prefix + 'launchpads.png', fullPage: true });
await p.goto(base + '#/about'); await p.waitForTimeout(400); await p.screenshot({ path: out + prefix + 'about.png', fullPage: true });
await p.goto(base + '#/'); await p.waitForSelector('#q'); await p.click('.seg button[data-v=table]'); await p.fill('#q', 'futarchy'); await p.waitForTimeout(400);
console.log('rows after search "futarchy":', await p.locator('.tbl tbody tr').count());
console.log('console/page errors:', errs);
await b.close();
