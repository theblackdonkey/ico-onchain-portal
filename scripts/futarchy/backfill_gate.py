"""Backfill pre-365d history from Gate.io public spot candles (USDT pairs, USDT~USD) for tokens whose
CoinGecko free history is truncated. Accept only if Gate close agrees with CoinGecko within 15% on overlap days."""
import json,urllib.request,time,sys
OUT='/workspace/ico-portal/data/prices'
def get(u):
    with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=40) as r: return json.load(r)
jobs=[('jupiter','JUP','2024-01-31'),('zeus-network','ZEUS','2024-04-04'),('sanctum','CLOUD','2024-07-18'),('debridge','DBR','2024-10-17')]
notes=json.load(open(f'{OUT}/_notes_futarchy.json'))
for slug,sym,start in jobs:
    cur=json.load(open(f'{OUT}/{slug}.json')); first=cur[0][0]//1000
    t0=int(time.mktime(time.strptime(start,'%Y-%m-%d')))-86400; rows={}
    t=t0
    while t<first+5*86400:
        to=min(t+900*86400,first+5*86400)
        for c in get(f'https://api.gateio.ws/api/v4/spot/candlesticks?currency_pair={sym}_USDT&interval=1d&from={t}&to={to}'):
            rows[int(c[0])//86400*86400*1000]=float(c[2])
        t=to+86400; time.sleep(1)
    cg={k//86400000*86400000:v for k,v in cur}
    ov=[(rows[k],cg[k]) for k in rows if k in cg]
    ok=ov and all(abs(a/b-1)<0.15 for a,b in ov)
    if ok:
        add=[[k,v] for k,v in rows.items() if k<min(cg)]
        merged=sorted(add+[[k,v] for k,v in cg.items()])
        json.dump(merged,open(f'{OUT}/{slug}.json','w'))
        notes[slug]['notes'].append(f'gate.io {sym}_USDT daily close backfill {len(add)} pts (USDT≈USD; overlap check {len(ov)} days within 15%)')
        notes[slug]['points']=len(merged); notes[slug]['first']=time.strftime('%Y-%m-%d',time.gmtime(merged[0][0]/1000))
    else:
        notes[slug]['notes'].append(f'gate.io {sym} backfill rejected (overlap mismatch or none: {len(ov)} days)')
    print(slug,notes[slug])
json.dump(notes,open(f'{OUT}/_notes_futarchy.json','w'),indent=1)
