# Schema-wide defaults: sale_price_kind from sale_type when not already set by an audited fix.
import json, glob, os
from lib_patch import *
LOG.clear()
for f in sorted(glob.glob(os.path.join(RAW, '*.json'))):
    slug = os.path.basename(f)[:-5]; r = rec(slug)
    if r.get('sale_price_usd') is None or r.get('sale_price_kind'): continue
    st = (r.get('sale_type') or '').lower()
    if 'futarchy' in st or 'price set by total raised' in st: k = 'derived'
    elif 'lbp' in st: k = 'lbp_close'
    elif 'auction' in st: k = 'clearing'
    elif 'dlmm' in st or 'curve' in st: k = 'curve_floor'
    else: k = 'fixed'
    r['sale_price_kind'] = k
    LOG.append((slug, 'sale_price_kind', 'null', json.dumps(k), '(structural default from sale_type: ' + (r.get('sale_type') or 'null') + ')'))
save()
json.dump(LOG, open('/tmp/log_struct.json', 'w'), ensure_ascii=False)
for x in LOG: print(x[0], x[3], '|', x[4][:90])
