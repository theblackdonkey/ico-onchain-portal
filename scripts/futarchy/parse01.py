import re,json,sys,glob,os
def rows(path):
    s=open(path).read()
    chunks=[]
    for m in re.finditer(r'self\.__next_f\.push\(\[1,"(.*?)"\]\)</script>',s,re.S):
        try: chunks.append(json.loads('"'+m.group(1)+'"'))
        except: pass
    t="".join(chunks)
    out=[]
    for line in t.split("\n"):
        m=re.match(r'^([0-9a-f]+):(.*)$',line)
        if not m: continue
        body=m.group(2)
        if body[:1] in '[{':
            try: out.append(json.loads(body))
            except: pass
    return out
def walk(o):
    if isinstance(o,dict):
        yield o
        for v in o.values(): yield from walk(v)
    elif isinstance(o,list):
        for v in o: yield from walk(v)
def extract(path,slug):
    R={'slug':slug}
    for r in rows(path):
        for d in walk(r):
            if 'icoSupply' in d and 'icoPrice' in d: R['ico']=d
            if 'contributorCount' in d and 'contributionCoverage' not in d: pass
            if 'totalContributors' in d: R['contrib']=d
            if 'socials' in d and 'slug' in d and d.get('slug')==slug and 'name' in d: R['org']={k:d.get(k) for k in ['name','slug','url','description','socials','network','version','timestamp','isAccelerated']}
            if d.get('coingeckoId') and d.get('coingeckoId')!='usd-coin' and 'publicKey' in d: R['token']={k:d.get(k) for k in ['publicKey','name','symbol','totalSupply','coingeckoId','usdPrice','holders']}
            if isinstance(d.get('data'),list) and d['data'] and isinstance(d['data'][0],dict) and set(d['data'][0].keys())>={'name','value','color'}:
                R.setdefault('supply_chart',[]).append(d['data'])
            if 'reasonStatus' in d: R['graveyard']=d
            if 'baseMint' in d and 'tokenSymbol' in d and 'tokenPrice' in d: R['mkt']=d
            if 'monthlyAllowance' in d: R['treasury']={k:d.get(k) for k in ['nav','monthlyAllowance']}
            if 'launchAddr' in d and d.get('organizationSlug',slug)==slug: R.setdefault('launches',[]).append({k:v for k,v in d.items() if k not in ('description',)})
    return R
if __name__=='__main__':
    res={}
    for p in sorted(glob.glob('/tmp/futx/ov/*.html')):
        slug=os.path.basename(p)[:-5]
        res[slug]=extract(p,slug)
    json.dump(res,open('/tmp/futx/ov_parsed.json','w'),indent=1)
    for s,r in res.items():
        ico=r.get('ico',{}); c=r.get('contrib',{}); o=r.get('org',{}); t=r.get('token',{})
        print(s,'|',o.get('name'),'|',t.get('symbol'),t.get('coingeckoId'),'|',ico.get('icoPrice'),ico.get('unixTimestampStarted'),ico.get('icoSupply'),ico.get('totalSupply'),'|acc',c.get('fundsAccepted'),'min',c.get('minimumRaiseAmount'),'com',c.get('committedAmount'),'n',c.get('totalContributors'),'|chart',r.get('supply_chart',[[]])[0] if r.get('supply_chart') else None,'|grave',bool(r.get('graveyard')))
