import { T } from './i18n.js';
import { fmt } from './util.js';
const saved = localStorage.getItem('lang');
export const app = { lang: saved || ((navigator.language || 'pt').toLowerCase().startsWith('en') ? 'en' : 'pt'), data: null };
export const t = () => T[app.lang];
export const f = () => fmt(app.lang);
