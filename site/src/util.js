export const asset = (p) => `${import.meta.env.BASE_URL}${String(p).replace(/^\//, '')}`;
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const safeUrl = (u) => (typeof u === 'string' && /^https?:\/\//i.test(u) ? u : null);
export const link = (u, label) => { const s = safeUrl(u); return s ? `<a href="${esc(s)}" target="_blank" rel="noopener noreferrer">${esc(label ?? s)}</a>` : esc(label ?? ''); };
export const xUrl = (v) => { if (!v) return null; if (/^https?:/.test(v)) return v; return 'https://x.com/' + String(v).replace(/^@/, ''); };
export const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };

export function fmt(lang) {
  const loc = lang === 'pt' ? 'pt-BR' : 'en-US';
  const usdC = new Intl.NumberFormat(loc, { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 });
  const usdB = new Intl.NumberFormat(loc, { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 2 });
  const usd = new Intl.NumberFormat(loc, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const numC = new Intl.NumberFormat(loc, { notation: 'compact', maximumFractionDigits: 2 });
  const dec = new Intl.NumberFormat(loc, { maximumFractionDigits: 2 });
  const dmy = new Intl.DateTimeFormat(loc, { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const my = new Intl.DateTimeFormat(loc, { month: 'short', year: 'numeric', timeZone: 'UTC' });
  return {
    money: (v) => (v == null ? '—' : usdC.format(v)),
    moneyBig: (v) => (v == null ? '—' : usdB.format(v)),
    moneyFull: (v) => (v == null ? '—' : usd.format(v)),
    num: (v) => (v == null ? '—' : numC.format(v)),
    price: (v) => {
      if (v == null) return '—';
      const d = v >= 1 ? 2 : v >= 0.01 ? 4 : v >= 0.0001 ? 6 : 8;
      return new Intl.NumberFormat(loc, { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: d }).format(v);
    },
    x: (v) => (v == null ? '—' : dec.format(v) + '×'),
    pct: (v) => (v == null ? '—' : dec.format(v) + '%'),
    date: (s) => { if (!s) return '—'; const d = new Date(s.length === 7 ? s + '-01' : s); if (isNaN(d)) return s; return (s.length === 7 ? my : dmy).format(d); },
    iso: (s) => dmy.format(new Date(s)),
    int: (v) => (v == null ? '—' : new Intl.NumberFormat(loc).format(v)),
  };
}
export const median = (a) => { const s = a.filter((x) => x != null).sort((x, y) => x - y); if (!s.length) return null; const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
export const PALETTE = ['#1f4e79', '#c8553d', '#2a9d8f', '#e9b44c', '#6a4c93', '#4f772d', '#d1495b', '#00798c', '#8d99ae', '#9c6644'];
