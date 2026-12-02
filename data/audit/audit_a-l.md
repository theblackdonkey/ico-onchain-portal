# Audit a–l (fact-check, 2026-12-02, pass 1 + pass 2)

Scope: 38 records in data/raw whose slug starts with 0-9 or a–l (1609sat included because the m–z checker does not cover a digit slug). No record or price file was edited. Findings are in audit_a-l.json (same schema: non-ok items plus one `_record` entry per record).

## Method

- Pass 1: internal consistency on all 38; CoinGecko /coins/{id} for the 28 records with an id; 01Resolved + Solana RPC for the 11 MetaDAO/Futardio records; official blogs/docs/launchpad pages for sale fields of the 27 non-futarchy records; all X handles looked up on X.
- Pass 2 (this update): founders for all 38 against team pages, project filings (Blockworks Token Transparency), Backable/MetaDAO pages, company registers and press where no official page exists; tokenomics buckets and vesting text checked line by line against official tokenomics pages, whitepapers (including the image-only charts for Galaxy Fight Club and Ink Finance, read from the image), docs and filings; governance_type/notes against governance docs; every timeline event checked against its source, with missing post-sale events listed; open items retried (Aztec, Boundless, Jupiter, Ink, Earn'M).
- Pass 2 corrections to my own pass-1 findings: (a) LightLink 6% TGE bucket downgraded to inconsistent/low, because the official token page says "Token Generation Event 6% (60m)", so only the LBP label is off; (b) Almanak vesting finding removed, because the official almanak-token-economy.pdf matches the record word for word; (c) Aztec tokens_sold finding removed, because 1.547B equals the official 14.95% Open Auction bucket and the sale page rounds to 1.5B; (d) Aztec sale_price and Earn'M null fields moved from unverifiable to wrong now that primary values exist.

## Counts

- Findings (non-ok): 90 (pass 1 had 54). By verdict: wrong 45, inconsistent 32, unverifiable 13. By severity: high 12, medium 29, low 49.
- Records by worst verdict: wrong 22, inconsistent 8, unverifiable 2, ok 6.
- New or changed in pass 2: 45 findings.

## High severity

- **almanak / current_status** (inconsistent, high): now `active`; verified `sunset (platform discontinued; token still trades)`. Official sunset page: Edge, Build and Strategy deployments no longer active; vaults withdraw-only. Record governance_notes itself says sunset but current_status="active". Token is -98.7% vs sale price. Source: https://app.almanak.co/sunset
- **boundless / raise_amount_usd** (wrong, high): now `4000000`; verified `>$13.7M (expanded from $4M target; $71.5M committed)`. Pass 2: Boundless Foundation results announcement of 2025-09-03 (reported by Blockmedia 2025-09-05): $71.5M committed vs $4M target; sale expanded ~3.4x to "over $13.7M"; refunds for bidders who opted out of partial fills. The official X post itself could not be opened from here, so the exact final figure is still not confirmed. Record keeps the $4M target as the raise. Source: https://www.blockmedia.co.kr/archives/971679
- **boundless / tokens_sold** (wrong, high): now `13790000`; verified `~47.2M ZKC (derived: $13.7M / $0.29)`. Pass 2: derived from the expanded sale size at the fixed $0.29 price; secondary trackers also report ~47.2M ZKC. Record 13.79M is the pre-expansion offer ($4M/$0.29). Source: https://www.blockmedia.co.kr/archives/971679
- **camelot / current_status** (wrong, high): now `active`; verified `migrated (Camelot merged with Cypher into Frontier; GRAIL/xGRAIL migration window closed 2026-10-21)`. Camelot and Cypher merged into Frontier in Sep 2026; GRAIL holders chose FRONT allocation or USDC buyback; @camelotdex bio now says "find us on @frontierlaunch". Status should not be "active"; summary/timeline need the merger. Price series has a 21-day hole from 2026-09-21, consistent with this. Source: https://www.kucoin.com/news/flash/camelot-and-cypher-merge-as-frontier-shift-to-uniswap-v4-infrastructure
- **debridge / tokens_sold** (wrong, high): now `200000000`; verified `114800000`. 200M DBR was the vault size; deposits were $2.87M (57% of the $5M cap) at a fixed $0.025 -> ~114.8M DBR sold; unused tokens returned to Community & Launch (deBridge statement to SolanaFloor). Record raise $2.87M is right, so raise != price*tokens_sold. Source: https://solanafloor.com/news/debridge-alpha-vault-dbr-airdrop-claim-token-listing-here-what-you-need-know
- **espresso / sale_price_usd** (wrong, high): now `None`; verified `0.1114`. Missing (null). Official example: $7,000 allocation = 62,825 ESP -> $0.1114/ESP, i.e. $400M FDV on 3.59B supply. Without it the portal cannot show ROI. Source: https://paragraph.com/@espressofndn/espresso-s-community-token-sale-oversubscribed-and-building-for-the-long-term
- **infinex / sale_price_usd** (wrong, high): now `None`; verified `0.009999`. Missing. Official: 5% of 10B INX (500M) at $99.99M FDV -> $0.009999. Record already has fdv and tokens_sold, so the null price breaks ROI. Source: https://infinex.xyz/news/sonar-sale-is-here
- **intuition / chain** (wrong, high): now `Ethereum`; verified `Base (token contract on Base; Intuition mainnet is an Arbitrum Orbit L3 settling to Base)`. Contract 0x6cd9...d6a3 is listed by CoinGecko only on Base; record says Ethereum. Source: https://api.coingecko.com/api/v3/coins/intuition
- **kingdomx / raise_amount_usd** (wrong, high): now `260400`; verified `150000`. Official announcement: 12.5M KT at $0.012 across 2 platforms = $150K (DAO Maker $115K + $5K community; Gamestarter $30K). Record $260,400 / 21.7M tokens not supported by the project; DAO Maker only = $120K. Source: https://medium.com/@kingdomxgame/announcing-sho-on-dao-maker-and-igo-on-gamestarter-f7e4398cce3d
- **kingdomx / tokens_sold** (wrong, high): now `21700000`; verified `12500000`. Official allocation across DAO Maker + Gamestarter is 12.5M KT. Source: https://medium.com/@kingdomxgame/announcing-sho-on-dao-maker-and-igo-on-gamestarter-f7e4398cce3d
- **lightlink / sale_price_usd** (inconsistent, high): now `0.209`; verified `0.209 is the LBP closing price; average realised price = 5.28M/49.82M = ~$0.106`. BlockApex: final on-chain price ~$0.209 but raised $5.28M for 49.82M LL; it also says actual price "settled at ~$0.12". Record px*sold = $10.4M vs raised $5.28M (2x). FDV $209M is derived from the closing price. Label as closing price or use average. Source: https://blockapex.io/lightlink-case-study/
- **lombard / sale_price_usd** (wrong, high): now `0.675`; verified `0.45`. Official terms: $6.75M round, 1.5% of 1B supply (15M BARD), $450M FDV -> $0.45/BARD. Record $0.675 (from CoinRank) gives $10.1M raise and $675M FDV, contradicting both official figures. ROI on the portal is overstated/understated by 1.5x. Source: https://www.lombard.finance/blog/lombard-announces-bard-and-pre-launch-community-sale/

## Most important pass-2 findings

- **assangedao / raise_amount_usd** (inconsistent, medium): now `54000000`; verified `winning Clock bid 16,593 ETH (~$52.85M); 17,422 ETH (~$54M) total collected`. Official site: community "raised 16,593 ETH (~$52.85M)" for the Clock bid (Reuters: 16,593 ETH winning bid). Record uses the 17,422 ETH collected total (press). The figure needs a label. Source: https://assangedao.org/
- **aztec / sale_price_usd** (wrong, medium): now `None`; verified `0.0473 (0.00001551 ETH clearing price, at the sale-final ETH price of $3,050)`. Null. Official sale page: clearing price 0.00001551 ETH = $0.0473, 63% above floor; 1.5B AZTEC sold; 19,388.46 ETH ($59,134,790); 16,741 unique bidders. Without a price the portal cannot show ROI. Source: https://sale.aztec.network/auction?view=auction
- **aztec / raise_amount_usd** (wrong, medium): now `61300000`; verified `59134790`. Official sale page: 19,388.46 ETH = $59,134,790 at $3,050/ETH; Uniswap case study says $59M; Aztec blog (2025-12-06) said 19,476 ETH. Record $61.3M (press figure) is not supported by a primary source. Source: https://sale.aztec.network/auction?view=auction
- **aztec / sale_start** (inconsistent, medium): now `2025-12-02`; verified `auction contract live from Ethereum block 23,790,741 = 2025-11-13 13:59 UTC`. Official page: sale ran from block 23,790,741 (2025-11-13) to 23,955,276 (2025-12-06 17:21 UTC), timestamps from Ethereum RPC. Uniswap blog says the sale was "in November 2025". 2025-12-02 is probably when the public phase opened (The Block); record and timeline should name the earlier start or label the phase. Source: https://sale.aztec.network/auction?view=auction
- **boundless / raise_amount_usd** (wrong, high): now `4000000`; verified `>$13.7M (expanded from $4M target; $71.5M committed)`. Pass 2: Boundless Foundation results announcement of 2025-09-03 (reported by Blockmedia 2025-09-05): $71.5M committed vs $4M target; sale expanded ~3.4x to "over $13.7M"; refunds for bidders who opted out of partial fills. The official X post itself could not be opened from here, so the exact final figure is still not confirmed. Record keeps the $4M target as the raise. Source: https://www.blockmedia.co.kr/archives/971679
- **boundless / tokens_sold** (wrong, high): now `13790000`; verified `~47.2M ZKC (derived: $13.7M / $0.29)`. Pass 2: derived from the expanded sale size at the fixed $0.29 price; secondary trackers also report ~47.2M ZKC. Record 13.79M is the pre-expansion offer ($4M/$0.29). Source: https://www.blockmedia.co.kr/archives/971679
- **credible-finance / tokenomics** (wrong, medium): now `Additional Allocation Vault 23.08% - Held in a DAO-controlled vault; release requires decision-market approval`; verified `Prior investors 5,230,709 (3-year linear vest, 1-year cliff); Team performance package 4,532,678; ICO 10,000,000; AMM liquidity 2,900,000`. Bucket "Additional Allocation Vault 23.08% (DAO vault, release needs decision-market approval)" does not exist on the official MetaDAO page. 23.08% of 22.66M = 5.23M, the prior-investor allocation, which vests on a fixed 3-year schedule with a 1-year cliff, not by market approval. Source: https://metadao.com/companies/credible
- **debridge / governance_notes** (inconsistent, medium): now `Selected by a Jupiter DAO (JUP token) vote for the LFG Launchpad; the Jupiter DAO received 0.75% of the token supply. Token ecosystem stewarded by the deBridge Foundation.`; verified `DBR is the governance token; holders stake DBR to vote in deBridge DAO governance (staking "available at a later point"); the Ecosystem bucket (26%) is in a governance multisig and spent only with governance approval`. Notes cover only the Jupiter DAO vote and the "foundation" label. Official launch post and tokenomics docs describe progressive DAO governance by DBR stakers. Type "foundation" can stay while staking is not live, but notes should say so. Source: https://debridge.foundation/blog/debridge-launches-dbr-and-airdrops-to-491-000-wallets/
- **earnm / chain** (wrong, medium): now `None`; verified `Polygon`. Null. Official Earn'M blog "Staying safe with official EARNM links & addresses" lists the EARNM token on Polygon, contract 0xaeb3DD897Ade187B9F9e4c491Bc7A81F69F7093E. Source: https://blog.earnm.com/all-posts/staying-safe-with-official-earnm-links-addresses
- **earnm / contract_address** (wrong, medium): now `None`; verified `0xaeb3DD897Ade187B9F9e4c491Bc7A81F69F7093E`. Null; official address list. Source: https://blog.earnm.com/all-posts/staying-safe-with-official-earnm-links-addresses
- **galaxy-fight-club / tokens_sold** (inconsistent, medium): now `4000000`; verified `6,000,000 GCOIN offered in the public sale at $0.50 (whitepaper); 4M may be the Polkastarter share`. Official whitepaper graphic: "Tokens offered in public sale 6,000,000", price $0.50, initial supply 3,375,000, total 150M. Record tokens_sold 4M, raise $2M and IDO bucket 3.12% (4.68M) all differ. Either the record covers Polkastarter only (then label it) or the numbers are off. Source: https://whitepaper.galaxyfightclub.com/economy/usdgcoin/tokenomics
- **intuition / tokenomics** (wrong, medium): now `Foundation Treasury 20.56% - 12-month cliff then 36 months linear`; verified `Foundation/Treasury 20.56%: 24.3% (50M TRUST) unlocked at TGE, no cliff, 48 months linear`. Project-filed Blockworks Token Transparency filing (v1.4, filed 2026-12-01), Initial Allocation table. Record says "12-month cliff then 36 months linear (per Tokenomics.com)". Source: https://app.blockworks.com/token-transparency/intuition
- **jupiter / total_supply** (inconsistent, medium): now `10000000000`; verified `10B original; current total ~6.86B after the community-approved supply reduction`. Official tokenomics page confirms a community-approved supply reduction and ~134M JUP burned by the Litterbox Trust. Record total_supply 10B is the original figure; FDV and supply-based metrics on the portal will be overstated. The vesting summary already notes this. Source: https://dev.jup.ag/docs/jup-token/tokenomics

## Structural patterns

1. Offered vs sold confusion: tokens_sold (and sometimes raise) holds the offered amount or original target, not the result (deBridge, Boundless, KingdomX, Galaxy Fight Club, maybe Fjord).
2. Closing price vs average price in LBPs/auctions: sale_price_usd for LBPs (LightLink, Fjord) is the closing price. Aztec has a real uniform clearing price ($0.0473) that is missing.
3. Missing sale_price when FDV and tokens are known (Espresso, Infinex, Aztec, Intuition-Legion).
4. Sale venue in the chain field (Boundless=Base, Fogo=BNB Chain, Intuition=Ethereum); null chain/contract where the project publishes them (Earn'M on Polygon).
5. Status not refreshed after sunset or merger (Almanak, Camelot→Frontier).
6. Supply drift: futarchy DAOs mint after launch (Futardio Cult, Jurassic), and Jupiter cut its supply by community vote, but total_supply keeps the launch value. Store supply at sale and current supply separately, and add mint/burn events to the timeline.
7. Vesting left empty: buckets match the official tables, but vesting text is null even where the official page gives a schedule (Falcon, Infinex, Galaxy Fight Club). Some vesting comes from Tokenomics.com and contradicts the project's own filing (Intuition Foundation and Labs).
8. Bucket names invented by the enrichment step: Credible's 23.08% "Additional Allocation Vault" is really a prior-investor allocation on a fixed 3-year vest. The enrichment applied the generic futarchy template without reading the project page.
9. Governance notes thin or stale: null for Espresso and Falcon; deBridge and ChainGPT leave out the token-voting design described in their docs; Infinex notes may predate the TGE move of Patron rights to INX.
10. Price-series holes in GameFi/IDO-era series (Galaxy Fight Club, KingdomX, GAM3S, Fjord, LightLink), and stale X handles (5 of 34).

## Per-record coverage (pass 1 + pass 2)

Legend: **P** = checked against a primary source (official site/docs/whitepaper/filing/on-chain/launchpad page); **S** = only secondary sources (press, aggregators, launchpad trackers); **U** = no source could confirm it; a trailing `*` means there is a finding for that area in the JSON. Sale = price/raise/tokens/FDV/dates; IDs = website, X, chain, contract, CoinGecko id, supply.

| record | worst verdict | sale | IDs | founders | tokenomics/vesting | governance | timeline | still unverifiable / secondary only |
|---|---|---|---|---|---|---|---|---|
| 1609sat | ok | P | P | P | P | P | P | — |
| almanak | inconsistent | P | P* | P (register) / S (roles)* | P | P | P | founder roles; TGE date (ICO Drops) |
| assangedao | wrong | P* | P* | S (press) / P (Shipton) | P | P* | P* | founder roles of individual members |
| autolayer | inconsistent | P* | P | S | S* | S | S | founders, tokenomics, governance, timeline: no official pages found |
| autonolas | ok | P | P | P | P | P | P | — |
| avici | wrong | P | P* | P | P | P | P | — |
| aztec | wrong | P* | P | P* | P | P | P* | — |
| boundless | wrong | S* | P* | P / S* | S | P | S | final raise and tokens sold (only via press of the Foundation post); allocation %; Retford departure |
| camelot | wrong | S | P* | S | P | P | S | founders (pseudonymous); sale dates/raise (secondary) |
| chaingpt | inconsistent | P | P | S | P | P* | S | founder (press); IDO/TGE dates (ICO Drops); DAO-governance scope |
| cope | ok | P | P | P | P | P | P | — |
| credible-finance | wrong | P | P | P | P* | P | P* | — |
| debridge | wrong | P* | P | P | P | P* | P | whether DBR staking/voting is live |
| earnm | wrong | S | P* | P | S | S | S | tokenomics (official page is an image chart), sale dates, governance |
| espresso | wrong | P* | P | P | P | P* | P | — |
| ethos | ok | P | P | P | P | P | P | — |
| falcon-finance | wrong | P* | P* | P / S* | P* | P* | P | other founding partners |
| final | unverifiable | P | P* | P | P | P | P | x_handle |
| fjord-foundry | inconsistent | P* | P* | S | P | S | S | founders; governance (Dealroom); seed-round date |
| flying-tulip | inconsistent | P* | P | P | P | U | P | governance_notes null; current supply after redemptions |
| fogo | wrong | P | P* | S | P | P | S | founders; cancelled-presale date (The Block) |
| futardio-cult | wrong | P | P* | P | P | P | P* | — |
| galaxy-fight-club | wrong | S* | P* | P* | P* | S | S | raise and sale split by launchpad; governance |
| gam3s-gg | wrong | P* | P* | S | P | S | S | founders; x_handle; governance |
| hivebits | unverifiable | P | P | P | P | P | P* | — |
| iguverse | inconsistent | S | S* | S* | U | S | S | tokenomics (whitepaper returns HTTP 500); status; all sale fields only via ICO Drops/DAO Maker trackers |
| infinex | wrong | P* | P | S | P* | P* | P | founder (only press) |
| ink-finance | inconsistent | P* | P | P | P* | P | S | final fill of the refundable IDO; SHO/TGE dates (ICO Drops) |
| intuition | wrong | P* | P* | P | P* | P | S | sale dates (Legion June 2025, secondary) |
| jupiter | inconsistent | P* | P* | S | P | P | P | raise in USDC (no primary figure exists); founders (press) |
| jurassic-finance | wrong | P | P* | S | P | P | P* | founders (LinkedIn/filing) |
| kima-network | wrong | S* | P | S | S | S | S | tokenomics and team only from Tokenomics.com/DropsTab; TGE date secondary |
| kimia | ok | P | P | P | P | P | P | founder surnames (first names only) |
| kingdomx | wrong | P* | P* | S | P | S | P | founders (AMA, one COO only); governance |
| laso-finance | wrong | P | P* | P | P | P | P | — |
| lightlink | wrong | P* | P* | P | P* | P | P | average LBP price (BlockApex) |
| lombard | wrong | P* | P | P* | P | P | P | other co-founders |
| loyal | ok | P | P | P | P | P | P | — |

## All findings by record

### 1609sat (ok, 33 fields)
- no findings

### almanak (inconsistent, 33 fields)
- **almanak / current_status** (inconsistent, high): now `active`; verified `sunset (platform discontinued; token still trades)`. Official sunset page: Edge, Build and Strategy deployments no longer active; vaults withdraw-only. Record governance_notes itself says sunset but current_status="active". Token is -98.7% vs sale price. Source: https://app.almanak.co/sunset
- **almanak / founders** (inconsistent, low): now `Michael Herzyk / Lukas Napiorkowski`; verified `Michal Herzyk; Lukasz Napiorkowski (Swiss commercial register spelling)`. Record spells "Michael Herzyk" and "Lukas Napiorkowski". CEO/CTO/COO roles come only from secondary sources (CoinDesk/RootData). Source: https://www.zefix.ch/

### assangedao (wrong, 33 fields)
- **assangedao / total_supply** (wrong, medium): now `None`; verified `17346149507`. Null; official JUSTICE page: fixed supply 17,346,149,507 (1,000,000 JUSTICE per ETH). CoinGecko 17,351,539,507. Source: https://assangedao.org/dao/JUSTICE.html
- **assangedao / sale_price_usd** (unverifiable, low): now `None`; verified `1,000,000 JUSTICE per ETH (~$0.0031 at Feb-2022 ETH)`. Null; issuance rate is official, USD price depends on ETH rate, so left as note. Source: https://assangedao.org/dao/JUSTICE.html
- **assangedao / price_series** (inconsistent, low): now `data/prices/assangedao.json`; verified `isolated spike/dip 2026-03-21 (8.2e-5 -> 1.6e-5 -> 8.2e-5) and 5x jumps 2026-03-28, 2026-09-18`. Illiquid token; bad prints. Consider filtering or log-scale chart.
- **assangedao / governance_notes** (wrong, low): now `Funds held by the DAO and used to bid on the Pak x Assange NFT; JUSTICE described as governance token. Exact governance stack (Snapshot/multisig) not verified in sources reviewed. Raise counted in ETH (17,422 ETH); USD is the press-reported value at close.`; verified `Snapshot voting with JUSTICE plus a Safe treasury (assangedao.eth)`. Notes say "governance stack not verified"; the official site and Snapshot space show it. Source: https://assangedao.org/
- **assangedao / raise_amount_usd** (inconsistent, medium): now `54000000`; verified `winning Clock bid 16,593 ETH (~$52.85M); 17,422 ETH (~$54M) total collected`. Official site: community "raised 16,593 ETH (~$52.85M)" for the Clock bid (Reuters: 16,593 ETH winning bid). Record uses the 17,422 ETH collected total (press). The figure needs a label. Source: https://assangedao.org/
- **assangedao / timeline** (wrong, low): now `2 events (fundraise open/close)`; verified `2021-12-10 DAO forms via Telegram; 2022-02-09 wins the Clock auction (16,593 ETH)`. Timeline has only the Juicebox open/close; misses formation and the auction win, the DAO's purpose. Source: https://assangedao.org/

### autolayer (inconsistent, 33 fields)
- **autolayer / fdv_at_sale_usd** (inconsistent, low): now `20800000`; verified `19500000`. 0.65 x 30M supply = $19.5M; record $20.8M. Source: https://pad.chaingpt.org/pools/autolayer-160
- **autolayer / tokenomics** (inconsistent, low): now `Community 20% - released over 5 years`; verified `Community 20%: 6-year vesting (dewhales, secondary)`. Record says 5 years. No official AutoLayer tokenomics page found; both are secondary, so this stays open. Source: https://dewhales.com/autolayer

### autonolas (ok, 33 fields)
- no findings

### avici (wrong, 33 fields)
- **avici / x_handle** (wrong, medium): now `AviciMoney`; verified `avici`. @AviciMoney does not exist on X; @avici (46K followers, "go fully onchain for your banking needs") is the project account, also listed by CoinGecko. Source: https://api.coingecko.com/api/v3/coins/avici

### aztec (wrong, 33 fields)
- **aztec / sale_price_usd** (wrong, medium): now `None`; verified `0.0473 (0.00001551 ETH clearing price, at the sale-final ETH price of $3,050)`. Null. Official sale page: clearing price 0.00001551 ETH = $0.0473, 63% above floor; 1.5B AZTEC sold; 19,388.46 ETH ($59,134,790); 16,741 unique bidders. Without a price the portal cannot show ROI. Source: https://sale.aztec.network/auction?view=auction
- **aztec / raise_amount_usd** (wrong, medium): now `61300000`; verified `59134790`. Official sale page: 19,388.46 ETH = $59,134,790 at $3,050/ETH; Uniswap case study says $59M; Aztec blog (2025-12-06) said 19,476 ETH. Record $61.3M (press figure) is not supported by a primary source. Source: https://sale.aztec.network/auction?view=auction
- **aztec / fdv_at_sale_usd** (wrong, low): now `None`; verified `489660000`. Null. Sale page shows FDV $489.66M at the clearing price. Source: https://sale.aztec.network/auction?view=auction
- **aztec / sale_start** (inconsistent, medium): now `2025-12-02`; verified `auction contract live from Ethereum block 23,790,741 = 2025-11-13 13:59 UTC`. Official page: sale ran from block 23,790,741 (2025-11-13) to 23,955,276 (2025-12-06 17:21 UTC), timestamps from Ethereum RPC. Uniswap blog says the sale was "in November 2025". 2025-12-02 is probably when the public phase opened (The Block); record and timeline should name the earlier start or label the phase. Source: https://sale.aztec.network/auction?view=auction
- **aztec / timeline** (inconsistent, low): now `2025-12-06 Auction closes ~59% above floor, 19,476 ETH`; verified `"Auction closes 63% above floor, 19,388.46 ETH" (sale page) / 19,476 ETH (Aztec blog)`. Timeline event 2025-12-06 says "~59% above floor, 19,476 ETH" (The Block). Official sale page: 63% above floor, 19,388.46 ETH. Source: https://sale.aztec.network/auction?view=auction
- **aztec / founders** (inconsistent, low): now `Zac Williamson - Co-founder & CEO`; verified `Zac Williamson co-founder (now Chief Scientist/ex-CEO); Joe Andrews co-founder and current CEO of Aztec Labs`. Record has Zac as "Co-founder & CEO"; the Aztec Labs team page lists Joe Andrews as CEO. Roles may be out of date. Source: https://aztec-labs.com/team

### boundless (wrong, 33 fields)
- **boundless / raise_amount_usd** (wrong, high): now `4000000`; verified `>$13.7M (expanded from $4M target; $71.5M committed)`. Pass 2: Boundless Foundation results announcement of 2025-09-03 (reported by Blockmedia 2025-09-05): $71.5M committed vs $4M target; sale expanded ~3.4x to "over $13.7M"; refunds for bidders who opted out of partial fills. The official X post itself could not be opened from here, so the exact final figure is still not confirmed. Record keeps the $4M target as the raise. Source: https://www.blockmedia.co.kr/archives/971679
- **boundless / tokens_sold** (wrong, high): now `13790000`; verified `~47.2M ZKC (derived: $13.7M / $0.29)`. Pass 2: derived from the expanded sale size at the fixed $0.29 price; secondary trackers also report ~47.2M ZKC. Record 13.79M is the pre-expansion offer ($4M/$0.29). Source: https://www.blockmedia.co.kr/archives/971679
- **boundless / chain** (wrong, medium): now `Base`; verified `Ethereum (ZKC contract 0x0000...5555 on Ethereum; BNB Chain bridged); sale was run on Kaito (Base, USDC)`. Token is not on Base per CoinGecko platforms; record contract is the Ethereum one. Source: https://api.coingecko.com/api/v3/coins/boundless
- **boundless / x_handle** (unverifiable, low): now `boundless_xyz`; verified `None`. @boundless_xyz does not resolve on X today (not found). CoinGecko still lists boundless_xyz; account may have been renamed. Source: https://api.x.com (users lookup)
- **boundless / founders** (unverifiable, low): now `[{'name': 'Shiv Shankar', 'role': 'CEO', 'x_or_linkedin': None}, {'name': 'Jeremy Bruestle', 'role': 'Co-founder of RISC Zero (Boundless originator) and RISC Zero CEO', 'x_or_linkedin': 'https://x.com/BruestleJeremy'}, {'name': 'Brian Retford', 'role': 'Co-founder of RISC Zero (Boundless originator); left in 2024', 'x_or_linkedin': 'https://x.com/BrianRetford'}]`; verified `Brian Retford "left in 2024" not confirmed by any primary source`. RISC Zero co-founders are Bruestle, Retford and Frank Laub; Laub is missing and the departure claim has no source. Source: https://risczero.com/

### camelot (wrong, 33 fields)
- **camelot / current_status** (wrong, high): now `active`; verified `migrated (Camelot merged with Cypher into Frontier; GRAIL/xGRAIL migration window closed 2026-10-21)`. Camelot and Cypher merged into Frontier in Sep 2026; GRAIL holders chose FRONT allocation or USDC buyback; @camelotdex bio now says "find us on @frontierlaunch". Status should not be "active"; summary/timeline need the merger. Price series has a 21-day hole from 2026-09-21, consistent with this. Source: https://www.kucoin.com/news/flash/camelot-and-cypher-merge-as-frontier-shift-to-uniswap-v4-infrastructure
- **camelot / x_handle** (inconsistent, low): now `camelotdex`; verified `FrontierLaunch (post-merger)`. @camelotdex still exists but redirects users to @FrontierLaunch. Source: https://x.com/FrontierLaunch
- **camelot / price_series** (inconsistent, low): now `data/prices/camelot.json`; verified `gap of 21 days from 2026-09-21 (merger/migration)`. See status finding.

### chaingpt (inconsistent, 33 fields)
- **chaingpt / governance_notes** (inconsistent, low): now `Company-led; tokenomics include a DAO bucket but no on-chain DAO controlling the treasury was verified.`; verified `Docs have a "DAO Governance" section and CGPTvp (voting power) from staking; DAO bucket 9% (54-month vesting)`. Record says no on-chain DAO was verified. The docs do describe staking-based voting power; whether it controls the treasury is still unconfirmed. Type "foundation" is OK, but notes are incomplete. Source: https://docs.chaingpt.org/our-ecosystem/cgpt-utility-token/tokenomics

### cope (ok, 33 fields)
- no findings

### credible-finance (wrong, 33 fields)
- **credible-finance / tokenomics** (wrong, medium): now `Additional Allocation Vault 23.08% - Held in a DAO-controlled vault; release requires decision-market approval`; verified `Prior investors 5,230,709 (3-year linear vest, 1-year cliff); Team performance package 4,532,678; ICO 10,000,000; AMM liquidity 2,900,000`. Bucket "Additional Allocation Vault 23.08% (DAO vault, release needs decision-market approval)" does not exist on the official MetaDAO page. 23.08% of 22.66M = 5.23M, the prior-investor allocation, which vests on a fixed 3-year schedule with a 1-year cliff, not by market approval. Source: https://metadao.com/companies/credible
- **credible-finance / timeline** (unverifiable, low): now `resolved proposals only`; verified `second $500K proposal (status Initiated, unresolved) not listed`. All resolved proposals match. Unresolved proposals are left out, which is fine if that is the policy. Source: https://www.01resolved.com/ai/projects/credible.md

### debridge (wrong, 33 fields)
- **debridge / tokens_sold** (wrong, high): now `200000000`; verified `114800000`. 200M DBR was the vault size; deposits were $2.87M (57% of the $5M cap) at a fixed $0.025 -> ~114.8M DBR sold; unused tokens returned to Community & Launch (deBridge statement to SolanaFloor). Record raise $2.87M is right, so raise != price*tokens_sold. Source: https://solanafloor.com/news/debridge-alpha-vault-dbr-airdrop-claim-token-listing-here-what-you-need-know
- **debridge / governance_notes** (inconsistent, medium): now `Selected by a Jupiter DAO (JUP token) vote for the LFG Launchpad; the Jupiter DAO received 0.75% of the token supply. Token ecosystem stewarded by the deBridge Foundation.`; verified `DBR is the governance token; holders stake DBR to vote in deBridge DAO governance (staking "available at a later point"); the Ecosystem bucket (26%) is in a governance multisig and spent only with governance approval`. Notes cover only the Jupiter DAO vote and the "foundation" label. Official launch post and tokenomics docs describe progressive DAO governance by DBR stakers. Type "foundation" can stay while staking is not live, but notes should say so. Source: https://debridge.foundation/blog/debridge-launches-dbr-and-airdrops-to-491-000-wallets/

### earnm (wrong, 33 fields)
- **earnm / chain** (wrong, medium): now `None`; verified `Polygon`. Null. Official Earn'M blog "Staying safe with official EARNM links & addresses" lists the EARNM token on Polygon, contract 0xaeb3DD897Ade187B9F9e4c491Bc7A81F69F7093E. Source: https://blog.earnm.com/all-posts/staying-safe-with-official-earnm-links-addresses
- **earnm / contract_address** (wrong, medium): now `None`; verified `0xaeb3DD897Ade187B9F9e4c491Bc7A81F69F7093E`. Null; official address list. Source: https://blog.earnm.com/all-posts/staying-safe-with-official-earnm-links-addresses
- **earnm / website** (wrong, low): now `None`; verified `https://www.earnm.com/`. Null; official link list. Source: https://blog.earnm.com/all-posts/staying-safe-with-official-earnm-links-addresses
- **earnm / x_handle** (wrong, low): now `None`; verified `earnmrewards`. Null; official link list gives @earnmrewards. Source: https://blog.earnm.com/all-posts/staying-safe-with-official-earnm-links-addresses
- **earnm / coingecko_id** (unverifiable, low): now `None`; verified `None`. Still null; no CoinGecko listing found for the Polygon contract, so there is no price series. With the contract known, a DEX price (GeckoTerminal, Polygon) could be pulled.

### espresso (wrong, 33 fields)
- **espresso / sale_price_usd** (wrong, high): now `None`; verified `0.1114`. Missing (null). Official example: $7,000 allocation = 62,825 ESP -> $0.1114/ESP, i.e. $400M FDV on 3.59B supply. Without it the portal cannot show ROI. Source: https://paragraph.com/@espressofndn/espresso-s-community-token-sale-oversubscribed-and-building-for-the-long-term
- **espresso / fdv_at_sale_usd** (wrong, medium): now `None`; verified `400000000`. Missing; derived from official price example (0.1114 x 3.59B ~ $400M). Secondary: tokenomics.com. Source: https://paragraph.com/@espressofndn/espresso-s-community-token-sale-oversubscribed-and-building-for-the-long-term
- **espresso / tokens_sold** (wrong, medium): now `None`; verified `35900000`. Missing; $4M / $0.1114 ~ 35.9M ESP (1% of supply, matches the record's own 1% tokenomics bucket). Source: https://paragraph.com/@espressofndn/espresso-s-community-token-sale-oversubscribed-and-building-for-the-long-term
- **espresso / governance_notes** (wrong, low): now `None`; verified `Espresso Foundation decides the 24.81% future-incentives allocation and runs 15% foundation operations; no token voting described`. Notes are null; tokenomics post assigns allocation decisions to the Espresso Foundation. Type "foundation" is OK. Source: https://paragraph.com/@espressofndn/esp-introducing-the-espresso-token

### ethos (ok, 33 fields)
- no findings

### falcon-finance (wrong, 33 fields)
- **falcon-finance / x_handle** (wrong, medium): now `FalconStable`; verified `falconfinance`. @FalconStable does not exist on X; @falconfinance (106K followers) is the official account. Source: https://falcon.finance/
- **falcon-finance / sale_price_usd** (inconsistent, low): now `0.035`; verified `two tiers: $0.035 (Tier 1, $350M FDV) and $0.045 (Tier 2, $450M FDV)`. Record keeps only Tier-1 price/FDV; tokens_sold null (cannot be derived without tier split). ROI shown is against the cheaper tier. Source: https://falcon.finance/news/falcon-finance-ff-community-sale-on-buidlpad
- **falcon-finance / tokenomics** (wrong, low): now `vesting None for all buckets`; verified `Core Team & Early Contributors 20%: 1-year cliff + 3-year vesting; Investors 4.5%: 1-year cliff + 3-year vesting`. Bucket percentages match the docs, but vesting is null for every bucket; the docs give the team and investor schedules. Source: https://docs.falcon.finance/ff-token/ff-tokenomics/
- **falcon-finance / governance_notes** (wrong, low): now `None`; verified `FF is the governance token; sFF holder governance "Coming Soon" (in development)`. Notes are null; official docs say governance rights are not live yet. Type "foundation" is confirmed. Source: https://docs.falcon.finance/sff-token/governance/
- **falcon-finance / founders** (inconsistent, low): now `[{'name': 'Andrei Grachev', 'role': 'Managing Partner', 'x_or_linkedin': None}]`; verified `Andrei Grachev (founding partner); Heng Lee also a founding partner (secondary)`. Record lists only Grachev as "Managing Partner" and may be incomplete; no official team page found. Source: https://falcon.finance/

### final (unverifiable, 33 fields)
- **final / x_handle** (unverifiable, low): now `final_wallet`; verified `None`. @final_wallet not found on X. Source: https://api.x.com (users lookup)

### fjord-foundry (inconsistent, 33 fields)
- **fjord-foundry / sale_price_usd** (inconsistent, low): now `2.32`; verified `2.32 = LBP closing price; average = 15.35M/7.5M = ~$2.05`. DL News: buyers paid $2.36-$5.99 on average depending on timing, which is above $2.05, so tokens_sold 7.5M may be the offered amount, not sold. Label sale_price as closing price. Source: https://www.dlnews.com/articles/defi/fjord-foundry-raises-15-million-in-fjo-token-sale/
- **fjord-foundry / price_series** (inconsistent, medium): now `data/prices/fjord-foundry.json`; verified `gaps of 18, 78, 185, 47 days (2025-06 .. 2026-07)`. Holes; CoinGecko also shows a bad ATL print (1.6e-7 on 2026-03-29) not present in our series, good.

### flying-tulip (inconsistent, 33 fields)
- **flying-tulip / raise_amount_usd** (inconsistent, medium): now `183897578.66`; verified `public on-chain sale ~$9M (+~$9M CoinList early access); $183.9M is total funded capital incl. private seed/follow-on tranches`. Record's own summary says public sale was $9M; raise_amount uses all-rounds total (includes private rounds, which the methodology excludes). CoinGecko total supply today 514.5M vs record's derived 1.839B sold: redemptions via the perpetual put may have burned supply; unverified. Source: https://blog.flyingtulip.com/flying-tulip-sale-update/

### fogo (wrong, 33 fields)
- **fogo / chain** (wrong, medium): now `BNB Chain (Binance Wallet / PancakeSwap)`; verified `Fogo (own SVM L1); the Prime Sale was paid in BNB on BNB Chain`. FOGO is the native asset of the Fogo L1 (CoinGecko has no contract platforms). "BNB Chain" describes the sale venue, not the token chain. Source: https://api.coingecko.com/api/v3/coins/fogo

### futardio-cult (wrong, 33 fields)
- **futardio-cult / total_supply** (wrong, medium): now `17900000`; verified `26799828`. On-chain supply (Solana RPC getTokenSupply) = 26,799,828; mints: 17.9M (2026-03-03), +0.5M PP2 (2026-03-10), +13.39M (2026-11-29), with ~5M burned. Record 17.9M is stale; tokenomics pct are computed on a ~13.4M base (10M/13.4M=74.6%), so supply, tokenomics and FDV ($89.5K = 0.005*17.9M) are mutually inconsistent. Source: https://www.01resolved.com/ai/projects/futardio-cult.md
- **futardio-cult / x_handle** (unverifiable, low): now `thefutardiocult`; verified `None`. @thefutardiocult exists ("first futarchy-governed memecoin", 561 followers); CoinGecko lists @futardiocult3 (a personal account, 7 followers). Record handle looks right; CoinGecko is stale. Source: https://api.coingecko.com/api/v3/coins/futardio-cult
- **futardio-cult / timeline** (wrong, low): now `no mint/burn events`; verified `2026-03-10 +0.5M PP2 mint; 2026-11-29 +13.39M mint; ~5M burned`. Post-sale mints/burn missing from the timeline. Source: https://www.01resolved.com/ai/projects/futardio-cult.md

### galaxy-fight-club (wrong, 33 fields)
- **galaxy-fight-club / sale_end** (inconsistent, low): now `2022-01-07`; verified `2022-01-06`. IDO held 2022-01-06; record 2022-01-07 (that is TGE/listing). Source: https://galaxyfightclub.medium.com/galaxyfightclub-ido-x-polkastarter-ido-whitelist-winners-1a96f5fff1a2
- **galaxy-fight-club / price_series** (inconsistent, medium): now `data/prices/galaxy-fight-club.json`; verified `gaps of 40, 344 and 323 days (2024-08-06 -> 2025-08-25 -> 2026-09-19)`. Daily series has ~2 years of holes; chart interpolates straight lines across them. Source: https://api.llama.fi/
- **galaxy-fight-club / tokenomics** (wrong, low): now `vesting None for 6 of 9 buckets`; verified `Team and Advisory: 6-month lock-up then 36 months vesting; Marketing: 1.5-month cliff then 18 months; Treasury 100% at TGE; Liquidity 100% at TGE`. Record vesting is null for Team, Treasury, Liquidity, Marketing, Advisory and Gaming issuance; official whitepaper text and vesting chart give the schedules. Source: https://whitepaper.galaxyfightclub.com/economy/usdgcoin/tokenomics
- **galaxy-fight-club / tokens_sold** (inconsistent, medium): now `4000000`; verified `6,000,000 GCOIN offered in the public sale at $0.50 (whitepaper); 4M may be the Polkastarter share`. Official whitepaper graphic: "Tokens offered in public sale 6,000,000", price $0.50, initial supply 3,375,000, total 150M. Record tokens_sold 4M, raise $2M and IDO bucket 3.12% (4.68M) all differ. Either the record covers Polkastarter only (then label it) or the numbers are off. Source: https://whitepaper.galaxyfightclub.com/economy/usdgcoin/tokenomics
- **galaxy-fight-club / founders** (wrong, low): now `Ado (single name) - Founder`; verified `Ado = "Marketing & Partnership" (whitepaper team page); no founder named`. Record calls Ado "Founder (pseudonymous; leads business and marketing)". The official team page gives a role but no founder title. Source: https://whitepaper.galaxyfightclub.com/team

### gam3s-gg (wrong, 33 fields)
- **gam3s-gg / x_handle** (unverifiable, low): now `GAM3Sgg_`; verified `None`. @GAM3Sgg_ not found on X (also not @GAM3SGG); CoinGecko still lists GAM3Sgg_. Account may be renamed/deleted. Source: https://api.x.com (users lookup)
- **gam3s-gg / fdv_at_sale_usd** (wrong, low): now `None`; verified `40000000`. Null; $0.04 x 1B supply = $40M (derived). Source: https://icodrops.com/gam3s-gg/
- **gam3s-gg / price_series** (inconsistent, medium): now `data/prices/gam3s-gg.json`; verified `gaps of 18, 239 and 29 days; 6x one-day drop 2026-07-14 (0.00178 -> 0.00029) right after a gap`. Likely splice between two sources at different levels; verify against CoinGecko daily.

### hivebits (unverifiable, 33 fields)
- **hivebits / timeline** (unverifiable, low): now `resolved proposals only`; verified `"Reduce monthly spending limit" proposal (Initiated, unresolved) not listed`. Same as credible: resolved proposals match; open one missing. Source: https://www.01resolved.com/ai/projects/hivebits.md

### iguverse (inconsistent, 33 fields)
- **iguverse / current_status** (unverifiable, low): now `unknown`; verified `likely dead (no price data after 2025-02-20; removed from CoinGecko)`. Price series ends 2025-02-20; status "unknown".
- **iguverse / founders** (inconsistent, low): now `[{'name': 'Andriy Tkachiv', 'role': 'Co-founder & CEO', 'x_or_linkedin': None}, {'name': 'Alex Kalinkov', 'role': 'Co-founder', 'x_or_linkedin': None}]`; verified `Co-founders: Andriy Tkachiv (CEO), Alex Kalinkov (CMO), Filip Gajda`. Kalinkov's role is CMO (co-founder) and Filip Gajda is missing (project team page / LinkedIn, secondary). Whitepaper returns HTTP 500, so the primary source is unavailable. Source: https://iguverse.com/

### infinex (wrong, 33 fields)
- **infinex / sale_price_usd** (wrong, high): now `None`; verified `0.009999`. Missing. Official: 5% of 10B INX (500M) at $99.99M FDV -> $0.009999. Record already has fdv and tokens_sold, so the null price breaks ROI. Source: https://infinex.xyz/news/sonar-sale-is-here
- **infinex / tokenomics** (wrong, low): now `vesting None for 5 of 6 buckets`; verified `Team 20%: locked until Oct 2026; Treasury 16.2%: fully unlocked; Patron sale 44.04%: locked tier 12-month cliff (ended 2025-10-24) + 24 months daily vesting; Previous incentives 4.76%: unlocked`. Bucket percentages match the official "Road to TGE" guide (2026-01-19); vesting is null for five of six buckets. Source: https://infinex.xyz/news/road-to-inx-tge
- **infinex / governance_notes** (inconsistent, low): now `"Broad input, narrow execution" model: a project lead decides day to day; Patron (NFT) holders vote on meta-governance referendums (IR) and can replace the lead by majority. Referendum IR-7 "Establish Patron NFT Governance" is recorded as approved. Governance is by Patron NFT, not by direct voting with the INX token.`; verified `At TGE "all Patron NFT benefits transfer to INX"; IR-8 "Edit Patron NFT Governance" is in draft`. Notes say governance is by Patron NFT, not INX. The official TGE guide moves Patron benefits to INX and a draft IR edits Patron governance, so the description may be out of date after 2026-01-30. Source: https://infinex.xyz/news/road-to-inx-tge

### ink-finance (inconsistent, 33 fields)
- **ink-finance / raise_amount_usd** (unverifiable, low): now `None`; verified `None`. Null. Official DAO Maker terms: Total Raise $1,200,000 (2M QUILL at $0.60, refundable IDO with 4-day refund window). Secondary trackers report it filled, but refunds could reduce the final amount; no primary post-sale figure found. Source: https://app.daomaker.com/project/inkfinance
- **ink-finance / tokenomics** (inconsistent, low): now `Advisors & Team 20% - Linear vesting every 6 months (x60 per Tokenomics.com)`; verified `Advisors & Team 20%: "5 year total lockup, 10% unlocked semiannually"`. The other eight buckets match the whitepaper chart. Team text "Linear vesting every 6 months (x60 per Tokenomics.com)" is garbled; the official wording is 10% every 6 months over 5 years. Source: https://ink-finance.gitbook.io/ink-finance-white-paper-v2.0/business-model-and-tokenomics/allocation-and-vesting

### intuition (wrong, 33 fields)
- **intuition / chain** (wrong, high): now `Ethereum`; verified `Base (token contract on Base; Intuition mainnet is an Arbitrum Orbit L3 settling to Base)`. Contract 0x6cd9...d6a3 is listed by CoinGecko only on Base; record says Ethereum. Source: https://api.coingecko.com/api/v3/coins/intuition
- **intuition / sale_price_usd** (inconsistent, medium): now `0.075`; verified `CoinList 0.075 (vested) / 0.085 (unlocked); Legion = $900,481 / 13,333,333 TRUST = $0.0675`. Record mixes venues: raise_amount is Legion only ($900,481) while price/FDV are CoinList terms. tokens_sold null (Legion 13.33M; CoinList offered 25M). sale_start/sale_end null (Legion June 2025). Source: https://legion.cc/llms.txt
- **intuition / tokens_sold** (wrong, medium): now `None`; verified `13333333`. Null; Legion round sold 13,333,333 TRUST (secondary confirmation via search synthesis of legion.cc/llms.txt). Source: https://legion.cc/llms.txt
- **intuition / tokenomics** (wrong, medium): now `Foundation Treasury 20.56% - 12-month cliff then 36 months linear`; verified `Foundation/Treasury 20.56%: 24.3% (50M TRUST) unlocked at TGE, no cliff, 48 months linear`. Project-filed Blockworks Token Transparency filing (v1.4, filed 2026-12-01), Initial Allocation table. Record says "12-month cliff then 36 months linear (per Tokenomics.com)". Source: https://app.blockworks.com/token-transparency/intuition
- **intuition / tokenomics** (wrong, low): now `Labs & Strategic Reserves 14.51% - 12-month cliff then 36 months linear`; verified `Labs & Strategic Reserves 14.51% = Protocol Development 12.51% (12-month cliff + 48 months linear) + Advisors 2% (12-month cliff + 36 months)`. Record gives a single "12-month cliff then 36 months linear" for the 14.51% bucket; filing shows 48 months for the 12.51% protocol-development part. Other buckets match the filing: investors 20.49% (pre-seed 7.13% + seed 11.43% + KOL 1.94%, 12m cliff + 24m), team 14% (12m + 36m), liquidity 2.5% unlocked, marketing 7.94% unlocked. Source: https://app.blockworks.com/token-transparency/intuition

### jupiter (inconsistent, 33 fields)
- **jupiter / raise_amount_usd** (unverifiable, low): now `None`; verified `None`. Null. Meteora case study (official, Apr 2025): 250M JUP single-sided DLMM pool, 0.4032 to 0.6987 USDC, 5% fee, >10M USDC fees to Jupiter DAO. No primary source states total USDC taken in by the pool; this was a liquidity pool, not a fixed sale, so a raise figure may not exist. Source: https://meteoraag.medium.com/dlmm-case-study-the-jup-launch-cf1d34d366a9
- **jupiter / total_supply** (inconsistent, medium): now `10000000000`; verified `10B original; current total ~6.86B after the community-approved supply reduction`. Official tokenomics page confirms a community-approved supply reduction and ~134M JUP burned by the Litterbox Trust. Record total_supply 10B is the original figure; FDV and supply-based metrics on the portal will be overstated. The vesting summary already notes this. Source: https://dev.jup.ag/docs/jup-token/tokenomics

### jurassic-finance (wrong, 33 fields)
- **jurassic-finance / total_supply** (wrong, medium): now `25800000`; verified `37798398`. On-chain supply 37,798,398 after a +12M mint on 2026-11-14 (01Resolved mint log; Solana RPC). Record 25.8M and tokenomics reflect launch state only; add mint to timeline. Source: https://www.01resolved.com/ai/projects/jurassic-finance.md
- **jurassic-finance / timeline** (wrong, low): now `no mint event`; verified `2026-11-14 +12M token mint (01Resolved mint log)`. The post-sale mint behind the supply change is missing from the timeline. Source: https://www.01resolved.com/ai/projects/jurassic-finance.md

### kima-network (wrong, 33 fields)
- **kima-network / tge_date** (wrong, medium): now `None`; verified `2024-11-26`. Null; TGE 2024-11-26 13:00 UTC per announcements (secondary; ICO Drops agrees). Source: https://ourcryptotalk.com/news/kima-network-announces-tge-on-november-26th

### kimia (ok, 33 fields)
- no findings

### kingdomx (wrong, 33 fields)
- **kingdomx / raise_amount_usd** (wrong, high): now `260400`; verified `150000`. Official announcement: 12.5M KT at $0.012 across 2 platforms = $150K (DAO Maker $115K + $5K community; Gamestarter $30K). Record $260,400 / 21.7M tokens not supported by the project; DAO Maker only = $120K. Source: https://medium.com/@kingdomxgame/announcing-sho-on-dao-maker-and-igo-on-gamestarter-f7e4398cce3d
- **kingdomx / tokens_sold** (wrong, high): now `21700000`; verified `12500000`. Official allocation across DAO Maker + Gamestarter is 12.5M KT. Source: https://medium.com/@kingdomxgame/announcing-sho-on-dao-maker-and-igo-on-gamestarter-f7e4398cce3d
- **kingdomx / sale_end** (wrong, low): now `2022-02`; verified `2022-02-04 (DAO Maker merit round end); Gamestarter IGO ended 2022-02-06`. Record "2022-02" only; sale_start null -> 2022-02-02. Source: https://medium.com/@kingdomxgame/announcing-sho-on-dao-maker-and-igo-on-gamestarter-f7e4398cce3d
- **kingdomx / price_series** (inconsistent, medium): now `data/prices/kingdomx.json`; verified `gaps of 384 and 323 days (2024-08-06 -> 2025-08-24 -> 2026-09-14)`. Same backfill-hole pattern. Source: https://api.llama.fi/

### laso-finance (wrong, 33 fields)
- **laso-finance / x_handle** (wrong, low): now `None`; verified `LasoFinance`. Null; @LasoFinance exists (6.3K followers, "agent-native financial stack") and is listed by CoinGecko. Source: https://api.coingecko.com/api/v3/coins/laso-finance

### lightlink (wrong, 33 fields)
- **lightlink / sale_price_usd** (inconsistent, high): now `0.209`; verified `0.209 is the LBP closing price; average realised price = 5.28M/49.82M = ~$0.106`. BlockApex: final on-chain price ~$0.209 but raised $5.28M for 49.82M LL; it also says actual price "settled at ~$0.12". Record px*sold = $10.4M vs raised $5.28M (2x). FDV $209M is derived from the closing price. Label as closing price or use average. Source: https://blockapex.io/lightlink-case-study/
- **lightlink / tokenomics** (inconsistent, low): now `Token Generation Event (public LBP on Fjord Foundry) 6%`; verified `Official token page: "Token Generation Event 6% (60m)"; the Fjord LBP itself used 5% (50M LL)`. Corrected in pass 2: 6% bucket matches the official token page. Only the label "(public LBP on Fjord Foundry)" is off: LBP was 5% of supply, the rest of the TGE bucket was other TGE circulation. Source: https://lightlink.io/token
- **lightlink / price_series** (inconsistent, low): now `data/prices/lightlink.json`; verified `gap of 89 days from 2026-04-15, 29 days from 2026-09-14`. Holes.
- **lightlink / tokenomics** (wrong, low): now `Ecosystem Growth Fund 40% - 2 months after TGE, then linear over 60 months`; verified `Ecosystem Growth Fund 40%: initial unlock 2%, lock-up 0 months, vesting 60 months`. Record vesting "2 months after TGE, then linear over 60 months" does not match the official token page (2% at TGE, no lock-up, 60 months). Source: https://lightlink.io/token

### lombard (wrong, 33 fields)
- **lombard / sale_price_usd** (wrong, high): now `0.675`; verified `0.45`. Official terms: $6.75M round, 1.5% of 1B supply (15M BARD), $450M FDV -> $0.45/BARD. Record $0.675 (from CoinRank) gives $10.1M raise and $675M FDV, contradicting both official figures. ROI on the portal is overstated/understated by 1.5x. Source: https://www.lombard.finance/blog/lombard-announces-bard-and-pre-launch-community-sale/
- **lombard / fdv_at_sale_usd** (inconsistent, medium): now `450000000`; verified `450000000`. FDV is correct, but inconsistent with the record's sale_price (0.675*1B=675M). Fix price, not FDV. Source: https://www.lombard.finance/blog/lombard-announces-bard-and-pre-launch-community-sale/
- **lombard / founders** (unverifiable, low): now `[{'name': 'Jacob Phillips', 'role': 'Co-founder', 'x_or_linkedin': None}]`; verified `Jacob Phillips co-founder; other co-founders not listed`. Only one co-founder is in the record; the official site gives no full founder list. Source: https://www.lombard.finance/

### loyal (ok, 33 fields)
- no findings
