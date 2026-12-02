# Helpers to apply audited corrections to data/raw/*.json and log them to data/audit/CHANGELOG.md.
import json, os, copy
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, 'data', 'raw')
TODAY = '2026-12-02'
LOG = []      # (slug, field, old, new, source)
_cache = {}

def rec(slug):
    if slug not in _cache:
        _cache[slug] = json.load(open(os.path.join(RAW, slug + '.json'), encoding='utf-8'))
    return _cache[slug]

def _short(v):
    s = json.dumps(v, ensure_ascii=False)
    return s if len(s) <= 140 else s[:137] + '...'

def _touch(r, src):
    if src and src.startswith('http'):
        r.setdefault('sources', [])
        if r['sources'] is None: r['sources'] = []
        if src not in r['sources']: r['sources'].append(src)
    r['last_verified'] = TODAY

def set_(slug, field, new, src=None, log=True):
    r = rec(slug); old = copy.deepcopy(r.get(field))
    if old == new: return
    r[field] = new
    _touch(r, src)
    if log: LOG.append((slug, field, _short(old), _short(new), src or '(structural)'))

def note(slug, text, src=None):
    r = rec(slug)
    notes = r.get('data_notes') or []
    if text in notes: return
    notes.append(text); r['data_notes'] = notes
    _touch(r, src)
    LOG.append((slug, 'data_notes', '', _short(text), src or '(audit note)'))

def bucket(slug, name, src, **kw):
    """Edit one tokenomics bucket matched by exact name; kw may hold bucket/pct/vesting."""
    r = rec(slug)
    for b in r['tokenomics']:
        if b['bucket'] == name:
            old = copy.deepcopy(b); b.update(kw)
            _touch(r, src)
            LOG.append((slug, f'tokenomics[{name}]', _short(old), _short(b), src))
            return
    raise KeyError(f'{slug}: bucket {name} not found')

def timeline_add(slug, date, event, src):
    r = rec(slug); tl = r.get('timeline') or []
    if any(e['date'] == date and e['event'] == event for e in tl): return
    tl.append({'date': date, 'event': event, 'source_url': src}); tl.sort(key=lambda e: e['date'])
    r['timeline'] = tl; _touch(r, src)
    LOG.append((slug, 'timeline', '', _short({'date': date, 'event': event}), src))

def save():
    for slug, r in _cache.items():
        with open(os.path.join(RAW, slug + '.json'), 'w', encoding='utf-8') as f:
            json.dump(r, f, ensure_ascii=False, indent=1); f.write('\n')
