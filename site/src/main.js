import './style.css';
import { esc, asset } from './util.js';
import { app, t } from './app.js';
import { destroyCharts } from './charts.js';
import { renderHome } from './views/home.js';
import { renderProject } from './views/project.js';
import { renderLaunchpads } from './views/launchpads.js';
import { renderAbout } from './views/about.js';


const $ = (s) => document.querySelector(s);
const main = $('#main');

async function load() {
  main.innerHTML = `<p class="muted pad">${esc(t().loading)}</p>`;
  try {
    const r = await fetch(asset('data/icos.json'), { cache: 'no-cache' });
    if (!r.ok) throw new Error(r.status);
    app.data = await r.json();
    const dr = app.data.records;
    for (const x of dr) x._search = [x.name, x.token_symbol, x.summary_pt, x.summary_en, x.category, x.chain, x._derived.chain_main, x.launchpad, x._derived.launchpad_main, ...(x.founders || []).map((y) => y.name)].filter(Boolean).join(' ').toLowerCase();
  } catch (e) { main.innerHTML = `<p class="err pad">${esc(t().error)} (${esc(e.message)})</p>`; throw e; }
}

function chrome() {
  const tt = t();
  document.documentElement.lang = app.lang === 'pt' ? 'pt-BR' : 'en';
  const route = location.hash.split('?')[0];
  const cur = route.startsWith('#/launchpads') ? 'lp' : route.startsWith('#/sobre') ? 'about' : 'home';
  $('#nav').innerHTML = [['home', '#/', tt.nav_home], ['lp', '#/launchpads', tt.nav_launchpads], ['about', '#/sobre', tt.nav_about]].map(([k, h, l]) => `<a href="${h}" class="${cur === k ? 'on' : ''}">${esc(l)}</a>`).join('');
  $('#lang').textContent = tt.lang_btn;
  $('#banner').innerHTML = app.data?.is_sample ? `<div class="sample">⚠ ${esc(tt.sample_banner)}</div>` : '';
  $('#footer').innerHTML = `<p>${esc(tt.foot)}</p>`;
  document.title = app.lang === 'pt' ? 'Portal de ICOs On-chain · UDESC/ESAG' : 'On-chain ICO Portal · UDESC/ESAG';
}

export function route() {
  if (!app.data) return;
  destroyCharts();
  chrome();
  const h = location.hash || '#/';
  const path = h.split('?')[0];
  const m = path.match(/^#\/p\/([\w-]+)/);
  if (m) renderProject(main, m[1]);
  else if (path.startsWith('#/launchpads')) renderLaunchpads(main);
  else if (path.startsWith('#/sobre')) renderAbout(main);
  else renderHome(main);
  if (!window.__keepScroll) window.scrollTo(0, 0);
}

$('#lang').addEventListener('click', () => { app.lang = app.lang === 'pt' ? 'en' : 'pt'; localStorage.setItem('lang', app.lang); window.__keepScroll = true; route(); window.__keepScroll = false; });
window.addEventListener('hashchange', route);
load().then(route);
