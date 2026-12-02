# Corrections from data/audit/audit_a-l.json, each re-checked against the cited source on 2026-12-02.
from lib_patch import *
CG = lambda i: f'https://api.coingecko.com/api/v3/coins/{i}'
SOL = 'https://api.mainnet-beta.solana.com'
# --- almanak
set_('almanak','current_status','sunset','https://app.almanak.co/sunset')
note('almanak','The Almanak platform was sunset: Edge, Build and Strategy deployments are no longer active and users withdraw funds from their own Safe wallets; the token still trades. Founder name spellings (Michal Herzyk, Lukasz Napiorkowski per the Swiss commercial register) were not re-confirmed here.','https://app.almanak.co/sunset')
# --- assangedao
s='https://assangedao.org/'
set_('assangedao','governance_notes','JUSTICE holders vote on Snapshot after forum discussion; the treasury is a Safe (assangedao.eth, 0x7BE99ca4E6893ef57cf349ab56307628100feA00). Funds raised were used for the winning bid on the Pak x Assange "Clock" NFT and went to the Wau Holland Foundation for Julian Assange\'s defence.',s)
set_('assangedao','total_supply',16899186900,'https://etherscan.io/token/0x59d1e836f7b7210a978b25a855085cc46fd090b5')
timeline_add('assangedao','2022-02-09','Wins the Pak x Assange "Clock" NFT auction with a 16,593 ETH bid (~$52.85M)',s)
note('assangedao','Raise of ~$54M is the 17,422 ETH collected (press); the official site gives 16,593 ETH (~$52.85M) as the winning Clock bid. Issuance was 1,000,000 JUSTICE per ETH, so there is no USD sale price. Current supply 16,899,186,900 JUSTICE (on-chain totalSupply, 2026-12-02). The thin market produces isolated price spikes.',s)
# --- autolayer
note('autolayer','FDV at sale ($20.8M) does not equal sale price × total supply ($0.65 × 30M = $19.5M); the source of the gap is unconfirmed. Community bucket vesting (5 vs 6 years) is unconfirmed by an official page.','https://pad.chaingpt.org/pools/autolayer-160')
# --- avici
set_('avici','x_handle','avici',CG('avici'))
# --- aztec
s='https://sale.aztec.network/auction?view=auction'
set_('aztec','sale_price_usd',0.0473,s); set_('aztec','sale_price_kind','clearing',s)
set_('aztec','raise_amount_usd',59134790,s); set_('aztec','fdv_at_sale_usd',489660000,s)
set_('aztec','sale_start','2025-11-13',s)
r=rec('aztec')
for e in r['timeline']:
    if e['date']=='2025-12-06':
        old=dict(e); e['event']='Auction closes 63% above floor: 19,388.46 ETH ($59.1M at $3,050/ETH) from 16,741 bidders; clearing price 0.00001551 ETH ($0.0473)'; e['source_url']=s
        LOG.append(('aztec','timeline[2025-12-06]',str(old['event']),e['event'],s))
timeline_add('aztec','2025-11-13','CCA auction contract live (Ethereum block 23,790,741)',s)
set_('aztec','founders',[{'name':'Joe Andrews','role':'Co-founder & CEO (Aztec Labs)','x_or_linkedin':None},{'name':'Zac Williamson','role':'Co-founder','x_or_linkedin':None}],'https://aztec-labs.com/team')
note('aztec','Sale ran from block 23,790,741 (2025-11-13) to 23,955,276 (2025-12-06); the public bidding phase opened 2025-12-02. USD values use the final ETH price of the sale ($3,050).',s)
# --- boundless
s='https://www.blockmedia.co.kr/archives/971679'
set_('boundless','tokens_offered',13790000,s)
set_('boundless','chain','Ethereum',CG('boundless')); set_('boundless','sale_chain','Base',CG('boundless'))
note('boundless','The $4M / 13.79M ZKC figures are the original offer. Blockmedia reported $71.5M committed and the sale expanded about 3.4x to over $13.7M (~47.2M ZKC at $0.29); the final figure is not confirmed by the project, so raise and tokens sold keep the original offer.',s)
# --- camelot
s='https://www.kucoin.com/news/flash/camelot-and-cypher-merge-as-frontier-shift-to-uniswap-v4-infrastructure'
set_('camelot','current_status','merged',s)
timeline_add('camelot','2026-09-22','Camelot and Cypher merge under the Frontier brand, moving to Uniswap v4 infrastructure',s)
note('camelot','Camelot merged with Cypher into Frontier in September 2026 (@camelotdex now points to @FrontierLaunch). The price series has a 21-day gap from 2026-09-21 around the migration.',s)
set_('camelot','sale_price_kind','derived')
# --- chaingpt
note('chaingpt','The docs describe a DAO Governance section with CGPTvp voting power from staking and a 9% DAO bucket (54-month vesting); whether token voting controls the treasury is unconfirmed.','https://docs.chaingpt.org/our-ecosystem/cgpt-utility-token/tokenomics')
# --- credible-finance
s='https://metadao.com/companies/credible'
bucket('credible-finance','Additional Allocation Vault',s,bucket='Prior investors',vesting='5,230,709 CRED; 3-year linear vest with 1-year cliff')
# --- debridge
s='https://solanafloor.com/news/debridge-alpha-vault-dbr-airdrop-claim-token-listing-here-what-you-need-know'
set_('debridge','tokens_offered',200000000,s); set_('debridge','tokens_sold',114800000,s)
note('debridge','The Alpha Vault offered 200M DBR at $0.025; deposits of $2.87M (57% of the pool) mean about 114.8M DBR sold, with unused tokens returned to the Community & Launch bucket.',s)
note('debridge','The launch post describes DBR as the governance token, with DBR staking for DAO votes to come later and the Ecosystem bucket held in a governance multisig.','https://debridge.foundation/blog/debridge-launches-dbr-and-airdrops-to-491-000-wallets/')
# --- earnm
s='https://blog.earnm.com/all-posts/staying-safe-with-official-earnm-links-addresses'
set_('earnm','chain','Polygon',s); set_('earnm','token_chains',['Polygon','Ethereum','Base','Arbitrum'],s)
set_('earnm','contract_address','0xaeb3DD897Ade187B9F9e4c491Bc7A81F69F7093E',s)
set_('earnm','website','https://www.earnm.com/',s); set_('earnm','x_handle','earnmrewards',s)
set_('earnm','price_source',{'provider':'llama','key':'polygon:0xaeb3DD897Ade187B9F9e4c491Bc7A81F69F7093E','note':'no CoinGecko listing; DefiLlama prices the Polygon contract'},'https://coins.llama.fi/prices/first/polygon:0xaeb3DD897Ade187B9F9e4c491Bc7A81F69F7093E')
# --- espresso
s='https://paragraph.com/@espressofndn/espresso-s-community-token-sale-oversubscribed-and-building-for-the-long-term'
set_('espresso','sale_price_usd',0.1114,s); set_('espresso','sale_price_kind','derived',s)
set_('espresso','fdv_at_sale_usd',400000000,s); set_('espresso','tokens_sold',35900000,s)
set_('espresso','chain','Ethereum',CG('espresso')); set_('espresso','sale_chain','Base',CG('espresso'))
set_('espresso','governance_notes','The Espresso Foundation decides on the 24.81% future-incentives allocation and runs the 15% foundation-operations bucket; no token voting is described.','https://paragraph.com/@espressofndn/esp-introducing-the-espresso-token')
note('espresso','Sale price derived from the official example ($7,000 allocation = 62,825 ESP, i.e. $0.1114, about $400M FDV on 3.59B supply); tokens sold = $4M / $0.1114.',s)
# --- falcon-finance
s='https://docs.falcon.finance/ff-token/ff-tokenomics/'
set_('falcon-finance','x_handle','falconfinance','https://falcon.finance/')
bucket('falcon-finance','Team & early contributors',s,vesting='1-year cliff, then 3-year vesting')
bucket('falcon-finance','Investors',s,vesting='1-year cliff, then 3-year vesting')
set_('falcon-finance','governance_notes','FF is the governance token; sFF holder governance (proposals and voting) is marked "Coming Soon" in the docs, so no token voting is live.','https://docs.falcon.finance/sff-token/governance/')
set_('falcon-finance','sale_price_alt',[{'kind':'fixed','usd':0.045,'note':'Tier 2 ($450M FDV, all KYC-verified users)'}],'https://falcon.finance/news/falcon-finance-ff-community-sale-on-buidlpad')
note('falcon-finance','Sale had two tiers: $0.035 (Tier 1, $350M FDV) and $0.045 (Tier 2, $450M FDV); price, FDV and ROI use Tier 1.','https://falcon.finance/news/falcon-finance-ff-community-sale-on-buidlpad')
# --- fjord-foundry
s='https://www.dlnews.com/articles/defi/fjord-foundry-raises-15-million-in-fjo-token-sale/'
set_('fjord-foundry','sale_price_kind','lbp_close',s)
note('fjord-foundry','$2.32 is the LBP closing price; raise / tokens gives about $2.05, and DL News reports buyers paid $2.36 to $5.99 on average, so 7.5M may be the offered amount. The price series has gaps (2025-06 to 2026-07).',s)
# --- flying-tulip
s='https://blog.flyingtulip.com/flying-tulip-sale-update/'
set_('flying-tulip','raise_amount_usd',100385809,s)
set_('flying-tulip','summary_en',"Flying Tulip is Andre Cronje's full-stack on-chain exchange (spot, derivatives, lending, ftUSD stablecoin). FT was sold at $0.10 ($1B FDV) wrapped in an on-chain perpetual put letting buyers redeem their contribution at any time. As of Feb 20, 2026 the community rounds had raised $100.4M ($60.4M early access on Impossible and CoinList, $31M whitelist, $9M public sale), on top of $83.5M from private and institutional tranches.",s)
note('flying-tulip','Raise counts the community and public rounds only (as of 2026-02-20, public sale still open); total funded capital including $83.5M private tranches was $183.9M. CoinGecko total supply (514.5M) is below the tokens implied by the raise, possibly because of put redemptions; unconfirmed.',s)
# --- fogo
set_('fogo','chain','Fogo',CG('fogo')); set_('fogo','sale_chain','BNB Chain (Binance Wallet Prime Sale)',CG('fogo'))
set_('fogo','summary_en','Fogo is a high-speed SVM Layer 1 aimed at trading. It cancelled a planned $20M presale on Echo/Sonar and instead sold 2% of supply through an on-chain Binance Wallet Prime Sale in January 2026 at $0.035 ($350M FDV), raising ~$7M.')
# --- futardio-cult
s='https://www.01resolved.com/ai/projects/futardio-cult.md'
set_('futardio-cult','supply_at_sale',17900000,s); set_('futardio-cult','total_supply',26799829,SOL)
timeline_add('futardio-cult','2026-03-10','Burn of 5M tokens and +0.5M mint (performance package 2)',s)
timeline_add('futardio-cult','2026-11-29','+13.39M token mint; supply 26.8M',s)
note('futardio-cult','Supply changed after the sale (mints on 2026-03-10 and 2026-11-29, 5M burned); tokenomics and FDV at sale are launch-time figures.',s)
# --- galaxy-fight-club
s='https://whitepaper.galaxyfightclub.com/economy/usdgcoin/tokenomics'
bucket('galaxy-fight-club','Team',s,vesting='6-month lock-up, then 36 months vesting')
bucket('galaxy-fight-club','Advisory',s,vesting='6-month lock-up, then 36 months vesting')
r=rec('galaxy-fight-club'); r['founders']=[dict(f) for f in r['founders']]
for f in r['founders']:
    if f['name'].startswith('Ado'):
        old=dict(f); f['role']='Marketing & Partnership (core team; no founder title on the team page)'
        LOG.append(('galaxy-fight-club','founders[Ado].role',old['role'],f['role'],'https://whitepaper.galaxyfightclub.com/team')); r['sources'].append('https://whitepaper.galaxyfightclub.com/team')
note('galaxy-fight-club','The whitepaper lists 6,000,000 GCOIN offered in the public sale at $0.50; the record (4M, $2M) may cover the Polkastarter round only. The price series has gaps of 40, 344 and 323 days.',s)
# --- gam3s-gg
set_('gam3s-gg','fdv_at_sale_usd',40000000,'https://icodrops.com/gam3s-gg/')
note('gam3s-gg','FDV at sale = $0.04 × 1B supply. @GAM3Sgg_ was not found on X. The price series has gaps and a 6x one-day drop on 2026-07-14 after a gap.')
# --- iguverse
note('iguverse','Price data stops on 2025-02-20 and the token is no longer listed on CoinGecko; status left as unknown.')
# --- infinex
s='https://infinex.xyz/news/road-to-inx-tge'
set_('infinex','sale_price_usd',0.009999,'https://infinex.xyz/news/sonar-sale-is-here'); set_('infinex','sale_price_kind','fixed','https://infinex.xyz/news/sonar-sale-is-here')
bucket('infinex','Patron sale',s,vesting='Unlocked Patrons: 100,000 INX each at TGE; locked Patrons ($125M FDV tier): 12-month cliff ended 2025-10-24, then 24 months daily vesting to 2027-10-24')
bucket('infinex','Team',s,vesting='Locked until Oct 2026')
bucket('infinex','Treasury',s,vesting='Fully unlocked at TGE')
bucket('infinex','Craterun vouchers (up to)',s,vesting='Claimable as vouchers are redeemed; vouchers expire 2027-01-30')
bucket('infinex','Sonar sale',s,vesting='Locked 12 months from TGE (unlock 2027-01-30); paid early-unlock option')
bucket('infinex','Previous incentives',s,vesting='Fully unlocked at TGE')
note('infinex','At TGE (2026-01-30) all Patron NFT benefits moved to INX, so governance notes based on Patron NFTs may be out of date.',s)
# --- intuition
set_('intuition','chain','Base',CG('intuition'))
note('intuition','Price and FDV are CoinList terms ($0.075 vested, $0.085 unlocked) while the raise ($900,481) is the Legion round (13,333,333 TRUST, ~$0.0675). Vesting for the Foundation and Labs buckets differs in the project filing on Blockworks Token Transparency; that page could not be reopened, so the record is unchanged.','https://legion.cc/llms.txt')
# --- jupiter
set_('jupiter','supply_at_sale',10000000000,CG('jupiter-exchange-solana'))
set_('jupiter','total_supply',6861485487,CG('jupiter-exchange-solana'))
set_('jupiter','sale_price_kind','curve_floor')
note('jupiter','JUP was sold through a single-sided DLMM launch pool with prices from $0.4032 to $0.6987; $0.4032 is the floor. Total supply was cut from 10B to ~6.86B by community vote. No primary source states the USDC total taken in by the pool.','https://meteoraag.medium.com/dlmm-case-study-the-jup-launch-cf1d34d366a9')
# --- jurassic-finance
s='https://www.01resolved.com/ai/projects/jurassic-finance.md'
set_('jurassic-finance','supply_at_sale',25800000,s); set_('jurassic-finance','total_supply',37798399,SOL)
timeline_add('jurassic-finance','2026-11-14','+12M token mint; supply 37.8M',s)
note('jurassic-finance','Tokenomics and FDV at sale are launch-time figures; a 12M mint on 2026-11-14 raised supply to 37.8M.',s)
# --- kima-network
set_('kima-network','tge_date','2024-11-26','https://ourcryptotalk.com/news/kima-network-announces-tge-on-november-26th')
# --- kingdomx
s='https://medium.com/@kingdomxgame/announcing-sho-on-dao-maker-and-igo-on-gamestarter-f7e4398cce3d'
set_('kingdomx','raise_amount_usd',150000,s); set_('kingdomx','tokens_sold',12500000,s)
set_('kingdomx','sale_start','2022-02-02',s); set_('kingdomx','sale_end','2022-02-06',s)
note('kingdomx','Official allocation: 12.5M KT at $0.012 across DAO Maker ($115K + $5K community round, merit round Feb 2-4, 2022) and Gamestarter ($30K, IGO Feb 5-6, 2022). The price series has gaps of 384 and 323 days.',s)
# --- laso-finance
set_('laso-finance','x_handle','LasoFinance',CG('laso-finance'))
# --- lightlink
s='https://blockapex.io/lightlink-case-study/'
set_('lightlink','sale_price_usd',0.106,s); set_('lightlink','sale_price_kind','lbp_average',s)
set_('lightlink','sale_price_alt',[{'kind':'lbp_close','usd':0.209,'note':'final on-chain LBP price'}],s)
bucket('lightlink','Ecosystem Growth Fund','https://lightlink.io/token',vesting='2% initial unlock, no lock-up, 60 months vesting')
bucket('lightlink','Token Generation Event (public LBP on Fjord Foundry)','https://lightlink.io/token',bucket='Token Generation Event (incl. the 5% Fjord LBP)')
note('lightlink','Sale price is the LBP average ($5.28M raised / 49.82M LL ≈ $0.106); the LBP closed at ~$0.209, and FDV at sale ($209M) uses the closing price. The price series has gaps of 89 and 29 days.',s)
# --- lombard
s='https://www.lombard.finance/blog/lombard-announces-bard-and-pre-launch-community-sale/'
set_('lombard','sale_price_usd',0.45,s); set_('lombard','sale_price_kind','fixed',s)
set_('lombard','chain','Ethereum',s); set_('lombard','sale_chain','BNB Chain / Ethereum (Buidlpad; paid in USD1, BNB, LBTC)',s)
note('lombard','Official terms: $6.75M round, 1.5% of supply (15M BARD), $450M FDV, which gives $0.45 per BARD; the earlier $0.675 came from an aggregator.',s)
# --- falcon chain normalisation
set_('falcon-finance','chain','Ethereum','https://falcon.finance/news/falcon-finance-ff-community-sale-on-buidlpad'); set_('falcon-finance','sale_chain','BNB Chain / Ethereum (Buidlpad)','https://falcon.finance/news/falcon-finance-ff-community-sale-on-buidlpad')
save()
import json; json.dump(LOG, open('/tmp/log_al.json','w'), ensure_ascii=False)
print(len(LOG),'changes')
