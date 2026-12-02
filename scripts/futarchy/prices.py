"""Fetch daily price history for futarchy/DAO-native collector projects.
CoinGecko free API (365d max per call) first; GeckoTerminal OHLCV (daily, paginated) to backfill
older history or when CoinGecko has no id. Output: data/prices/<slug>.json = [[unix_ms, price], ...]
Notes written to data/prices/_notes_futarchy.json"""
import json,sys,time,urllib.request,os
OUT='/workspace/ico-portal/data/prices'
UA={'User-Agent':'Mozilla/5.0','Accept':'application/json'}
def get(url,tries=4):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url,headers=UA),timeout=40) as r: return json.load(r)
        except Exception as e:
            code=getattr(e,'code',None)
            time.sleep(30 if code==429 else 5)
    return None
def cg_hist(cid):
    d=get(f'https://api.coingecko.com/api/v3/coins/{cid}/market_chart?vs_currency=usd&days=365&interval=daily')
    time.sleep(4)
    return [[int(p[0]),p[1]] for p in (d or {}).get('prices',[])]
def cg_detail(cid):
    d=get(f'https://api.coingecko.com/api/v3/coins/{cid}?localization=false&tickers=false&market_data=false&community_data=false&developer_data=false')
    time.sleep(4); return d
def gt_hist(network,addr):
    pools=get(f'https://api.geckoterminal.com/api/v2/networks/{network}/tokens/{addr}/pools?page=1')
    time.sleep(2.5)
    if not pools or not pools.get('data'): return [],None
    pool=pools['data'][0]['attributes']['address']
    base_is=pools['data'][0]['relationships']['base_token']['data']['id'].split('_',1)[1]
    tok='base' if base_is.lower()==addr.lower() else 'quote'
    rows={}; before=None
    for _ in range(6):
        u=f'https://api.geckoterminal.com/api/v2/networks/{network}/pools/{pool}/ohlcv/day?limit=1000&currency=usd&token={tok}'+(f'&before_timestamp={before}' if before else '')
        d=get(u); time.sleep(2.5)
        L=((d or {}).get('data') or {}).get('attributes',{}).get('ohlcv_list') or []
        if not L: break
        for ts,o,h,l,c,v in L: rows[int(ts)*1000]=c
        mn=min(x[0] for x in L)
        if before and mn>=before: break
        before=mn
        if len(L)<1000: break
    return sorted([[k,v] for k,v in rows.items()]),pool
if __name__=='__main__':
    jobs=json.load(open(sys.argv[1]))  # [{slug, cg, network, address, start}]
    notes={}
    if os.path.exists(f'{OUT}/_notes_futarchy.json'): notes=json.load(open(f'{OUT}/_notes_futarchy.json'))
    for j in jobs:
        slug=j['slug']; series={}; note=[]
        if j.get('cg'):
            h=cg_hist(j['cg'])
            for t,p in h: series[t//86400000*86400000]=p
            if h: note.append(f"coingecko:{j['cg']} last365d ({len(h)} pts)")
            else: note.append(f"coingecko:{j['cg']} failed")
        net,addr=j.get('network'),j.get('address')
        if (not j.get('cg') and False): pass
        if net and addr:
            first_cg=min(series) if series else None
            need = (not series) or (j.get('start_ms') and first_cg and first_cg-j['start_ms']>3*86400000)
            if need:
                g,pool=gt_hist(net,addr)
                added=0
                for t,p in g:
                    k=t//86400000*86400000
                    if first_cg is None or k<first_cg:
                        series[k]=p; added+=1
                note.append(f"geckoterminal:{net}/pool {pool} backfill {added} pts" if pool else 'geckoterminal: no pool')
        s=sorted([[k,v] for k,v in series.items() if v is not None])
        if s:
            json.dump(s,open(f'{OUT}/{slug}.json','w'))
        notes[slug]={'notes':note,'points':len(s),'first':time.strftime('%Y-%m-%d',time.gmtime(s[0][0]/1000)) if s else None,'last':time.strftime('%Y-%m-%d',time.gmtime(s[-1][0]/1000)) if s else None}
        print(slug,notes[slug],flush=True)
        json.dump(notes,open(f'{OUT}/_notes_futarchy.json','w'),indent=1)
