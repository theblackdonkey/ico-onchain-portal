# Corrections from data/audit/audit_m-z.json, each re-checked against the cited source on 2026-12-02.
from lib_patch import *

CG = lambda i: f'https://api.coingecko.com/api/v3/coins/{i}'
# --- megaeth
s='https://megaeth-co.gitbook.io/mega-docs/introduction/megalabs'
set_('megaeth','founders',[{'name':'Yilong Li','role':'Co-founder & CEO','x_or_linkedin':None}]+rec('megaeth')['founders'],s)
set_('megaeth','chain','MegaETH',CG('megaeth')); set_('megaeth','sale_chain','Ethereum',CG('megaeth'))
# --- minterest
s1='https://minterest.com/blog/minterest-allocation-event-concluded/'; s2='https://minterest.com/blog/minterest-post-lbp-announcement/'; s3='https://minterest.com/blog/minterest-lbp-token-event/'
set_('minterest','sale_price_usd',5.29,s1); set_('minterest','sale_price_kind','lbp_average',s1)
set_('minterest','sale_price_alt',[{'kind':'fixed','usd':3.21,'note':'Community allocation event (CAE) participants received MNT at the lowest average price of $3.21'}],s1)
set_('minterest','tokens_offered',2500000,s3); set_('minterest','tokens_sold',None,s3)
set_('minterest','supply_at_sale',100000000,s3)
set_('minterest','fdv_at_sale_usd',514000000,s2)
note('minterest','Sold as MNT in the Feb 2022 LBP (2.5M MNT pool = 2.5% of a 100M supply); CoinGecko now lists the token as MINTY with a 65.9M max supply. The earlier $2.208 sale price (raise divided by pool size) was not a project figure and was replaced by the official LBP average of $5.29.',s1)
note('minterest','No free price history: CoinGecko and DefiLlama return no prices for this token, so there is no chart or ROI.',CG('minterest'))
# --- momentum
s='https://decrypt.co/343773/momentum-ignites-the-next-wave-of-defi-on-sui-mmt-community-offering-goes-live-on-buidlpad'
set_('momentum','sale_start','2025-10-27',s); set_('momentum','sale_price_kind','derived',s)
set_('momentum','sale_price_alt',[{'kind':'fixed','usd':0.25,'note':'Tier 1 ($250M FDV, Buidlpad HODL stakers)'},{'kind':'fixed','usd':0.35,'note':'Tier 2 ($350M FDV, all verified users)'}],s)
note('momentum','The $0.30 sale price is a blended figure used by trackers; the official offering had two tiers, $0.25 (Tier 1) and $0.35 (Tier 2). Governance is listed as token voting, but the ve(3,3) voting system was not live at the last check.',s)
# --- monad
set_('monad','chain','Monad','https://www.coinbase.com/token-sales/monad')
set_('monad','sale_chain','Coinbase Token Sales (custodial USDC platform)','https://www.coinbase.com/token-sales/monad')
note('monad','Tokenomics buckets sum to 99.95% because of rounding in the official breakdown.')
# --- moondao
s='https://docs.juicebox.money/blog/moondao-highlight/'
set_('moondao','founders',[{'name':'Pablo Moncada-Larrotiz','role':'Co-founder','x_or_linkedin':None},{'name':'Kori Rogers','role':'Co-founder','x_or_linkedin':None}],s)
set_('moondao','raise_amount_usd',8100000,s); set_('moondao','sale_start','2021-12-17',s); set_('moondao','sale_end','2022-01',s)
note('moondao','Juicebox: over 2,600 ETH (~$8.1M) raised by the end of January 2022; the project was created on December 17, 2021.',s)
# --- mori-finance
set_('mori-finance','coingecko_id','mori-finance-2',CG('mori-finance-2')); set_('mori-finance','website','https://mori.finance/',CG('mori-finance-2'))
# --- mtncapital (open conflict: no fix applied)
note('mtncapital','Open conflict on supply: the mtnDAO announcement relayed by PANews (2025-03-20) says 10M MTN sold plus 1M minted to the treasury for liquidity (11M), while the record and 01Resolved use the later MetaDAO template (12,899,897; 77.52%/22.48%). Not changed until the on-chain mint history is checked. On-chain supply today is 5,490,484 after redemptions. The announcement gave a Mar 31 to Apr 6, 2025 window; the recorded dates follow 01Resolved.','https://www.panews.io/articles/57tggm69')
note('mtncapital','Price chart covers only May 7 to Jun 8, 2025 (GeckoTerminal pools); earlier and later trading is not available from a free source.')
set_('mtncapital','confidence','medium','https://www.panews.io/articles/57tggm69')
# --- nostra
s='https://app.fjordfoundry.com/token-sales/0xe9C6FACC1205565d0625407EB55d0236B411730d'
set_('nostra','sale_price_usd',0.1788,s); set_('nostra','sale_price_kind','lbp_average',s)
set_('nostra','sale_price_alt',[{'kind':'lbp_close','usd':0.21765,'note':'LBP closing price (Fjord lastPrice)'}],s)
set_('nostra','supply_at_sale',100000000,s)
set_('nostra','fdv_at_sale_usd',21765000,s)
note('nostra','Sale price is the LBP average ($974,796 raised / 5,452,944 NSTR); FDV at sale uses the LBP closing price of $0.21765. The public LBP tokens came out of the Treasury bucket, so there is no separate public-sale bucket. The price series starts 2024-06-14, three days before the recorded TGE.',s)
# --- okletsplay / patex / stable-jack: aggregator-only
note('okletsplay','Sale figures come only from ICO Drops; no official site, chain, contract or price feed was found.','https://icodrops.com/okletsplay/')
set_('patex','sale_start','2024-02-28','https://daomaker.com/company/patex')
note('patex','Website, X handle, chain and contract were not found in a primary source; no price feed.','https://daomaker.com/company/patex')
# --- omnipair
set_('omnipair','supply_at_sale',12000480,'https://api.mainnet-beta.solana.com',log=True)
set_('omnipair','total_supply',13799973,'https://api.mainnet-beta.solana.com')
note('omnipair','Supply grew from 12,000,480 at launch to 13,799,973 (Solana getTokenSupply, 2026-12-02) after a later strategic mint; tokenomics percentages are launch-time. Price history before 2025-08-20 (first 3 weeks of trading) is not available from a free source.')
# --- openmind
set_('openmind','chain','Ethereum',CG('robo-token-2')); set_('openmind','sale_chain','Base',CG('robo-token-2'))
note('openmind','Recorded contract 0x32b4…f36e is the Ethereum deployment; the Base contract is 0x407a5fb66cb1b3d50004f7091c08a27b42ba6d6f. Raise not stated by the project: the $2M cap was oversubscribed (secondary sources give $2.0M).',CG('robo-token-2'))
# --- overlay-protocol
s='https://app.fjordfoundry.com/token-sales/0x8c5718a7ea0B91385e674fae8Be9161A6d8d27bF'
set_('overlay-protocol','sale_start','2025-01-13',s)
set_('overlay-protocol','chain','BNB Chain','https://api.geckoterminal.com/api/v2/networks/bsc/tokens/0x1f34c87ded863fe3a3cd76fac8ada9608137c8c3')
set_('overlay-protocol','sale_chain','Arbitrum',s)
set_('overlay-protocol','tge_date','2025-08-14','https://app.tokenomics.com/tokenomics/overlay-protocol')
note('overlay-protocol','TGE 2025-08-14 per Tokenomics.com, consistent with the CoinGecko ATH date and the start of the price series. Tokenomics buckets follow the whitepaper and differ from the post-TGE breakdown on Tokenomics.com; not changed until the project publishes final figures.','https://app.tokenomics.com/tokenomics/overlay-protocol')
# --- p2p-protocol
set_('p2p-protocol','x_handle','p2pdotfound',CG('p2p-protocol'))
note('p2p-protocol','Only Sheldon is confirmed as founder/CEO in a primary source (Solana Ownership podcast); the other pseudonyms are unconfirmed. @P2Pdotme is the product account.')
# --- paystream
set_('paystream','launchpad_url','https://metadao.fi/companies/paystream','https://metadao.fi/companies/paystream')
note('paystream','After the 2026-09-08 liquidation the price series is noisy (7x day-to-day swings) and ends 2026-10-15; treat post-liquidation prices as indicative only.')
# --- plasma
note('plasma','XPL is the native gas token of the Plasma chain, so there is no contract address. The sale ended 2025-07-28 after deposits opened in June 2025; the exact start date is not confirmed.','https://www.plasma.org/company/blog/announcing-the-xpl-public-sale-using-sonar-by-echo')
# --- pump-fun
s='https://www.dlnews.com/articles/markets/pumpfun-ico-raise-500m-minutes-token-allocation-scale-back/'
set_('pump-fun','tokens_offered',150000000000,s); set_('pump-fun','tokens_sold',125000000000,s); set_('pump-fun','raise_amount_usd',500000000,s)
note('pump-fun','Pump.fun had announced 150B PUMP for the public sale at $0.004 ($600M); the live dashboard showed 125B sold for $500M (DL News). Some outlets report $600M, which likely includes exchange partner sales.',s)
# --- ranger-finance
s='https://en.theblockbeats.news/news/60817'
set_('ranger-finance','sale_end','2026-01-10',s); set_('ranger-finance','tge_date','2026-01-10',s)
set_('ranger-finance','supply_at_sale',25625000,s)
set_('ranger-finance','total_supply',4658907,'https://api.mainnet-beta.solana.com')
bucket('ranger-finance','Investor',s,bucket='Investors',pct=17.0,vesting='4,356,250 RNGR, linear over 24 months')
r=rec('ranger-finance'); r['tokenomics'].append({'bucket':'Ambassadors & ecosystem partners','pct':3.0,'vesting':'768,750 RNGR: 25% at TGE, rest linear over 6 months'})
set_('ranger-finance','coingecko_id',None,CG('ranger'))
set_('ranger-finance','price_source',{'provider':'llama','key':'solana:RNGRtJMbCveqCp7AC6U95KmrdKecFckaJZiWbPGmeta','note':'CoinGecko id "ranger" returns 404; DefiLlama prices the mint directly'},'https://coins.llama.fi/prices/first/solana:RNGRtJMbCveqCp7AC6U95KmrdKecFckaJZiWbPGmeta')
note('ranger-finance','Announced supply 25,625,000 (10M ICO, 4,356,250 investors, 7.6M team, 768,750 ambassadors, ~2.9M liquidity); on-chain supply is 4,658,907 after the liquidation approved on 2026-03-05. Post-liquidation trading is residual, and the price series has a gap from 2026-03-04 to 2026-05-07.',s)
# --- rip-cars
set_('rip-cars','supply_at_sale',25799794,'https://www.01resolved.com/rip-cars/overview')
set_('rip-cars','total_supply',38699547,'https://api.mainnet-beta.solana.com')
note('rip-cars','On-chain supply is 38,699,547 (2026-12-02) after the proposal to sell up to 12.9M CARS (2026-09-28); FDV at sale and tokenomics are launch-time. CoinGecko lists @ripcarsio, not confirmed on an official page.','https://www.01resolved.com/rip-cars/overview')
# --- rss3
s='https://app.fjordfoundry.com/token-sales/0x02b67e19eec23c4ef40f95735aa522f63c254cd8'
set_('rss3','sale_price_kind','lbp_average',s)
note('rss3','LBP ran 2022-02-12 to 2022-02-15 14:00 UTC (Fjord); $13,427,394 raised for 37,760,163 RSS3 = $0.356 average. The recorded TGE (2022-02-14) is before the LBP close because tokens bought in the LBP were tradable during it.',s)
# --- sahara-ai
set_('sahara-ai','chain','Ethereum',CG('sahara-ai')); set_('sahara-ai','sale_chain','BNB Chain / Ethereum (Buidlpad)',CG('sahara-ai'))
note('sahara-ai','The 1.4167% Buidlpad sale sits inside the Community & ecosystem bucket; there is no separate public-sale bucket.')
# --- sanctum
note('sanctum','The token launched as CLOUD (still CLOUD on GeckoTerminal); CoinGecko now shows the symbol SANC. CoinGecko total supply is 729.96M versus 1B at launch after burns.',CG('sanctum-2'))
set_('sanctum','supply_at_sale',1000000000,'https://sanctum.so/blog/cloud-launch-survival-guide-airdrop',log=True)
set_('sanctum','total_supply',729960752,CG('sanctum-2'))
# --- sharky
set_('sharky','sale_price_kind','curve_floor'); 
note('sharky','The $1.06 sale price comes only from CoinCarp; the token never traded near it on tracked venues (CoinGecko ATH $0.52). The 1% public bucket conflicts with the 5M (5%) LFG launch pool, which may sit in the liquidity bucket.','https://www.coincarp.com/currencies/sharky/project-info/')
# --- shutter
s='https://blog.shutter.network/liquidity-bootstrapping-pool-by-shutter-dao-0x36-has-closed-the-numbers/'
set_('shutter','sale_price_kind','lbp_average',s)
set_('shutter','sale_price_alt',[{'kind':'fixed','usd':0.247,'note':'LBP starting price'}],s)
set_('shutter','tokens_offered',40000000,s)
set_('shutter','fdv_at_sale_usd',222000000,s)
note('shutter','Official: LBP started with 40M SHU, raised 8.31M USDC from 1,996 participants at an average 0.222 USDC; tokens actually sold are not stated. FDV = average price × 1B supply.',s)
# --- spartadex
note('spartadex','The SPARTA contract 0x11f98…ce9a8 trades on Arbitrum (GeckoTerminal SPARTA/USDC pool); CoinGecko labels the same address as Linea. In Aug 2024 the Troy Event burned 60.25M unvested tokens, leaving ~37.85M. The price series has long gaps (2025-02 to 2025-06, 2025-08 to 2026-07) from thin trading. The $0.10 IDO price comes from aggregators.','https://web.archive.org/web/2025/https://spartadex.medium.com/the-troy-event-the-transition-to-sparta-3-0-bc04f9db49c8')
set_('spartadex','supply_at_sale',100000000,'https://web.archive.org/web/2025/https://spartadex.medium.com/the-troy-event-the-transition-to-sparta-3-0-bc04f9db49c8')
set_('spartadex','total_supply',39720896,CG('spartadex'))
# --- sport-fun
set_('sport-fun','tge_date','2026-01-15','https://www.theblock.co/news/markets/2026-01-15-footballdotfun-debuts-fun-token-385736')
note('sport-fun','Raise of $2.31M covers the Legion tranche only (Kraken Launch tranche missing); tokens sold not confirmed by a primary page.','https://legiondotcc.substack.com/p/when-reputation-is-the-filter-inside')
# --- squid
set_('squid','tge_date','2026-08-04','https://www.squidrouter.com/blog/quid-officially-live-announcement')
# --- stable-jack
s='https://blog.avalaunch.app/stable-jack-ama-project-overview-recap/'
set_('stable-jack','founders',[{'name':'Caesar Julius (pseudonym)','role':'Co-founder & CEO','x_or_linkedin':'https://x.com/CaesarJulius0'},{'name':'Sextus (pseudonym)','role':'Co-founder (twin brother of Caesar)','x_or_linkedin':None},{'name':'Solomon (pseudonym)','role':'Co-founder','x_or_linkedin':None}],s)
note('stable-jack','JACK also sold at $0.20 on Finceptor (1.25M) and Fjord Foundry (6.25M) per ICO Drops; the record covers the Seedify round only. Real names of the founders are not confirmed by a primary source.','https://icodrops.com/stable-jack/')
# --- storm-trade
set_('storm-trade','raise_amount_usd',200000,'https://pad.chaingpt.org/pools/storm-trade'); set_('storm-trade','tokens_sold',16666667,'https://pad.chaingpt.org/pools/storm-trade')
# --- the-syndicate
s='https://api.geckoterminal.com/api/v2/networks/solana/tokens/syQqkspvb2PRr1meJ5pJDmhgxwc4hUou2TMjjrTmeta'
set_('the-syndicate','price_source',{'provider':'geckoterminal','network':'solana','pool':'7YktVLcciZ12HnsM2VektRZuxaPE9VRSyYhGBid47b2A','from':'2026-10-11','note':'CoinGecko and DefiLlama price GANG ~40x below the on-chain pools since 2026-10-27; GANG/USDC pool used instead'},s)
note('the-syndicate','Prices come from the main GANG/USDC pool on GeckoTerminal; CoinGecko reports ~40x lower prices for the same mint since 2026-10-27. Only Timothy Williams is confirmed among the founders.',s)
# --- theoriq
set_('theoriq','tge_date','2025-12-16','https://icodrops.com/theoriqai/')
set_('theoriq','chain','Ethereum',CG('theoriq')); set_('theoriq','sale_chain','Base',CG('theoriq'))
note('theoriq','Recorded contract 0xaffbe…8b99 is the Ethereum deployment; the Base contract is 0x0b2558bdbc7ffec0f327fb3579c23dabd1699706. A secondary source says the sale was expanded from $2M to $3M after >$78M pledges (that would mean 40M THQ sold); not confirmed by Kaito or Theoriq.',CG('theoriq'))
# --- uprock
note('uprock','UPT launched 2024-05-30 at $0.04; the price series starts 2024-06-10 because no free source covers the first 11 days. Raise not confirmed by a primary source (Alpha Vault cap $5M).','https://solanafloor.com/news/up-rocks-upt-token-launches-may-30th-airdrop-checker-goes-live-today')
# --- usd-ai
set_('usd-ai','tge_date','2026-04-21','https://usd.ai/blog/chip-is-live')
set_('usd-ai','tokens_offered',700000000,'https://www.tekedia.com/usd-ai-successfully-closed-its-chip-token-sale-raising-over-19-4m/')
set_('usd-ai','tokens_sold',None,'https://www.tekedia.com/usd-ai-successfully-closed-its-chip-token-sale-raising-over-19-4m/')
note('usd-ai','700M CHIP ($21M) was the allocation offered; the reported raise of $19.4M implies about 646.7M sold at $0.03, not confirmed by the project.')
# --- welf (known official error)
note('welf','The official tokenomics table sums to 50,833,333 WELF (101.66%) against a 50M max supply: Strategic/KOL is listed as 1,666,666.67. Secondary sources give 833,333 (1.67%), which would sum to exactly 50M. The record keeps the official figures. The public round totals 972,222 WELF across Polkastarter and Ape Terminal; tokens sold here count Polkastarter only.','https://docs.welf.com/welf-utility-token/tokenomics')
# --- yieldbasis
note('yieldbasis','Kraken Launch tranche opened 2025-10-01 14:00 UTC (Kraken support page); the Legion merit presale start (reported as 2025-09-29) is not confirmed by a primary page.','https://support.kraken.com/articles/yield-basis-token-sale-details')
# --- zama
note('zama','The auction sold 880M ZAMA (8% of supply) at $0.05; the 12% public-sale bucket also covers other sale tranches.','https://www.zama.org/post/118m-committed-for-the-first-encrypted-ico-on-ethereum')
# --- zeus-network
s='https://www.techflowpost.com/en-US/newsletter/44878'
set_('zeus-network','sale_price_kind','curve_floor',s)
set_('zeus-network','sale_price_alt',[{'kind':'curve_floor','usd':0.85,'note':'price-curve ceiling of the LFG launch pool'}],s)
note('zeus-network','Sold through a Jupiter LFG launch pool on a price curve from $0.30 to $0.85 with 50M ZEUS available; $0.30 is the floor, so ROI is measured against the floor price. The $27.5M raise is not confirmed by a primary source.',s)
# --- zklsol
s='https://solanafloor.com/news/zinc-and-zkfg-at-war-over-ownership-and-governance-rights'
set_('zklsol','founders',[{'name':'Shift Boss (pseudonym)','role':'Founder (project later rebranded Turbine Cash, then Zinc)','x_or_linkedin':None}],s)
set_('zklsol','coingecko_id',None,CG('zklsol'))
set_('zklsol','price_source',{'provider':'llama','key':'solana:ZKFHiLAfAFMTcDAuCtjNW54VzpERvoe7PBF9mYgmeta','note':'CoinGecko id "zklsol" returns 404; DefiLlama prices the ZKFG mint directly'},'https://coins.llama.fi/prices/first/solana:ZKFHiLAfAFMTcDAuCtjNW54VzpERvoe7PBF9mYgmeta')
note('zklsol','ZKLSOL raised $969K in a MetaDAO ICO in October 2025 (ticker ZKFG), later rebranded to Turbine Cash and then Zinc (April 2026). The founder is known only by the pseudonym Shift Boss.',s)
# --- governance null records
for sl in ['zeus-network','sharky','uprock']:
    if rec(sl).get('governance_type') is None: note(sl,'Governance type not determined from a primary source.')
save()
import json; json.dump(LOG, open('/tmp/log_mz.json','w'), ensure_ascii=False)
print(len(LOG),'changes')
