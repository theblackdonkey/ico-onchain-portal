"""Build per-project JSON records (shared schema) for the futarchy / DAO-native launchpad family.
Inputs: 01Resolved parsed overview pages (/tmp/futx/ov_parsed.json), 01Resolved markdown summaries,
Backable agents.md files, plus hand-curated fields in manual.py. Skips slugs already present."""
import json,os,re,time,sys
sys.path.insert(0,os.path.dirname(__file__))
from manual import M, EXTERNAL
RAW='/workspace/ico-portal/data/raw'; FX=os.environ.get('FUTX','/workspace/ico-portal/data/futarchy_snapshots')
TODAY='2026-12-02'
ov=json.load(open(f'{FX}/ov_parsed.json')); mdp=json.load(open(f'{FX}/md_parsed.json')); smap=json.load(open(f'{FX}/slugmap.json'))
def iso(ts): return time.strftime('%Y-%m-%d',time.gmtime(int(ts)))
def num(x):
    if x is None: return None
    f=float(x); return int(f) if f==int(f) else round(f,6)
def bkfile(name):
    for f in os.listdir(f'{FX}/bk'):
        if f[:-3]==name: return open(f'{FX}/bk/{f}').read()
    return None
def bkget(t,key):
    m=re.search(r'^- '+re.escape(key)+r'[^:]*: (.+)$',t,re.M); return m.group(1) if m else None
def money(s):
    m=re.search(r'\$([\d,\.]+)',s or ''); return float(m.group(1).replace(',','')) if m else None
def build_metadao(slug,src):
    r=ov[src]; md=mdp[src]; man=M[slug]; ico=r['ico']; c=r['contrib']
    org=r.get('org') or {}; tok=r.get('token') or {}
    mint=(r.get('mkt') or {}).get('baseMint') or tok.get('publicKey')
    if not mint:
        m=re.search(r'\*\*Token:\*\* \w+ \(`(\w+)`\)',open(f'{FX}/md/{src}.md').read()); mint=m.group(1) if m else None
    start=int(ico['unixTimestampStarted']); price=float(ico['icoPrice'])
    chart=(r.get('supply_chart') or [[]])[0]
    pub=[x['value'] for x in chart if x['name']=='Public Sale/ICO']
    bk=bkfile(man.get('backable_name')) if man.get('backable_name') else None
    if bk:
        ts=bkget(bk,'total supply'); total=float(re.search(r'([\d,]+)\s*$',ts).group(1).replace(',','')) if ts else None ; fdv=money(bkget(bk,'FDV'))
        total=int(total) if total else None
    else:
        total=round(float(ico['icoSupply'])/(pub[0]/100)) if pub else None
        fdv=round(price*total,2) if total else None
    pkg=md.get('pkg'); cliff=md.get('cliff_end')
    tokn=[]
    for x in chart:
        b=x['name']; v=None
        if b=='Public Sale/ICO': v='Unlocked at sale close (pro-rata allocation; excess USDC refunded)'
        elif b=='Liquidity': v='Paired with USDC from the raise in Futarchy AMM / Meteora pools at launch'
        elif b=='Team':
            v=(f'Performance package ({pkg}): unlocks only in tranches at 2x/4x/8x/16x/32x the ICO price measured by 3-month TWAP; cliff ends {cliff}' if cliff else 'Team allocation per 01Resolved distribution; see governance notes')
        elif b=='Investor': v='Pre-existing investors; terms per project disclosure (see sources)'
        elif b=='Additional Allocation Vault': v='Held in a DAO-controlled vault; release requires decision-market approval'
        else: v=None
        tokn.append({'bucket':b,'pct':x['value'],'vesting':v})
    status=man.get('status') or ('liquidated' if md.get('status_line')=='liquidated' else 'active')
    o01=f'https://www.01resolved.com/{src}/overview'
    tl=[{'date':iso(start),'event':'Futarchy ICO opens for USDC commitments','source_url':man['launchpad_url']},
        {'date':md['ico_close'],'event':f"Sale closes: ${num(c['committedAmount']):,} committed by {c['totalContributors']:,} wallets, ${num(c['fundsAccepted']):,} accepted at ${price} per token",'source_url':o01}]
    for p in sorted(md['proposals'],key=lambda p:p['end']):
        tl.append({'date':p['end'],'event':f"Decision market {p['result'].lower()}: {p['title']}",'source_url':p['url']})
    tl+=man.get('timeline',[])
    tl=sorted(tl,key=lambda x:x['date'])
    rec={
     'slug':slug,'name':man.get('name') or org.get('name'),'token_symbol':man['symbol'],
     'summary_pt':man['pt'],'summary_en':man['en'],'category':man['category'],
     'website':man.get('website') or org.get('url') or None,'x_handle':man.get('x'),
     'founders':man.get('founders',[]),'chain':'Solana','token_chains':['Solana'],
     'launchpad':man['launchpad'],'launchpad_url':man['launchpad_url'],
     'sale_type':man.get('sale_type','futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)'),
     'sale_start':iso(start),'sale_end':md['ico_close'],'tge_date':md['ico_close'],
     'raise_target_usd':num(c['minimumRaiseAmount']),'raise_amount_usd':num(c['fundsAccepted']),
     'sale_price_usd':price,'fdv_at_sale_usd':fdv,'tokens_sold':int(float(ico['icoSupply'])),'total_supply':total,
     'tokenomics':tokn,
     'vesting_summary':man.get('vesting') or ('Sale tokens fully unlocked at close. '+(f'Team tokens ({pkg}) sit in a price-gated performance package (2x-32x ICO price, 3-month TWAP), cliff until {cliff}.' if cliff else 'No team performance package recorded at launch on 01Resolved.')),
     'governance_type':'futarchy',
     'governance_notes':man.get('gov','Raised USDC goes to a DAO treasury governed by MetaDAO decision markets (futarchy): proposals pass only if the conditional "pass" market TWAP beats "fail". The team draws a fixed monthly allowance; larger spends, new mints or liquidation require a market-approved proposal.')+f" Committed: ${num(c['committedAmount']):,}; contributors: {c['totalContributors']:,}.",
     'dao_url':f'https://www.01resolved.com/{src}/proposals','treasury_controlled_by_dao':True,
     'coingecko_id':tok.get('coingeckoId') or man.get('cg'),'contract_address':mint,'current_status':status,
     'timeline':tl,
     'sources':list(dict.fromkeys([man['launchpad_url'],o01,f'https://www.01resolved.com/ai/projects/{src}.md']+man.get('sources',[]))),
     'last_verified':TODAY,'confidence':man.get('confidence','high')}
    return rec
def main():
    os.makedirs(RAW,exist_ok=True); written=[]; skipped=[]
    allrecs=[]
    for slug,src in smap.items(): allrecs.append(build_metadao(slug,src))
    for e in EXTERNAL: allrecs.append(e)
    for rec in allrecs:
        p=f"{RAW}/{rec['slug']}.json"
        if os.path.exists(p):
            if not os.path.exists(f'{FX}/written/{rec["slug"]}'):
                skipped.append(rec['slug']); continue
        json.dump(rec,open(p,'w'),indent=1,ensure_ascii=False)
        os.makedirs(f'{FX}/written',exist_ok=True); open(f'{FX}/written/{rec["slug"]}','w').write('1')
        written.append(rec['slug'])
    print('written',len(written),written); print('skipped (exists from other collector)',skipped)
if __name__=='__main__': main()
