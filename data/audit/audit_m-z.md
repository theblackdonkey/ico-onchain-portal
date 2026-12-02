# Audit of ICO records m-z (46 records)

Date: 2026-12-02 (America/Sao_Paulo). Auditor: independent fact-check pass. No record or price file was edited.

## Method

- Read every field of the 46 records in `data/raw/` with slugs m-z and the matching `data/prices/` series.
- Automatic checks on all records: raise vs price x tokens sold, FDV vs price x supply, date order, tokenomics sum, public-sale bucket vs tokens sold, price-series start vs TGE, first price vs sale price, day-to-day jumps over 2x, gaps over 5 days.
- CoinGecko `/coins/{id}` for every coingecko_id: symbol, contract per chain, homepage, X handle, supply, ATH date (homonym check). All contracts matched CoinGecko except where noted; `ranger` and `zklsol` ids return 404.
- Solana RPC `getTokenSupply` for the 20 Solana mints; GeckoTerminal current price for 40 contracts vs the last point of each series.
- 01Resolved project pages for the 14 MetaDAO/Futardio records (price, target, committed, accepted, close date, supply): all core sale numbers match.
- Official docs, blogs, launchpad pages and news for the rest; aggregators (ICO Drops, CoinCarp, CryptoRank, Tokenomics.com) only as secondary and marked as such.

## Totals

- Records checked: 46; fields checked per record: 32 (incl. price series).
- Non-ok items: 94. By verdict: inconsistent 41, wrong 30, unverifiable 23. By severity: low 52, medium 35, high 7.
- Record verdicts: wrong 15, inconsistent 20, unverifiable 3, ok 8.
- Records with no issue found: ordr-trade, solayer, solomon, superclaw, the-inner-table, umbra, umia, world-liberty-financial.

## Known open conflicts

- **mtncapital supply**: 11,000,000 is supported (PANews relaying the mtnDAO announcement: 10M sold + 1M minted to treasury for liquidity; RootData and Solana Compass: fixed 11M). The 12,899,897 figure and the 77.52/22.48 split come from the later MetaDAO template. Caveat: the v1.metadao.fi generic terms mention +2M LP tokens; the original mint history on-chain is the final arbiter. Current supply 5,490,484 after redemptions. Sale window announced Mar 31 to Apr 6, 2025, trading from Apr 9.
- **welf tokenomics 101.66%**: the official docs table itself sums to 50,833,333 WELF against a 50,000,000 max supply. Strategic/KOL is 1,666,666.67 in the docs; secondary sources give 833,333 (1.67%), which would sum to exactly 50M. The record copies the official typo; show the conflict rather than inventing a fix.
- **Stable Jack identities**: primary AMA (Avalaunch) confirms pseudonyms only: CEO 'Caesar Julius', his twin 'Sextus', and 'Solomon'. Real names (Ulvi Kağan and Ulvi Cihan Dağdeviren, Suleyman Hanyyev) come from a Seedify blog that could not be loaded; the record mixes a pseudonym with a real name and omits Sextus. Also JACK had three $0.20 rounds (Seedify, Finceptor, Fjord), not one.
- **p2p-protocol**: all sale numbers match 01Resolved. Only issue: x_handle should be @p2pdotfound (issuer foundation; CoinGecko and MetaDAO) rather than @P2Pdotme (the app).

## High and key medium errors

- **minterest / sale_price_usd** (wrong, high): current `2.208`; verified `None`. 2.208 = raise/2.5M pool size (ICO Drops figure), not a real price. Official: LBP started at $5.88 and ended at an average price of $5.29 per MNT; CAE participants got lowest average $3.21. Not all 2.5M pool tokens were necessarily sold, so price per token sold is unverifiable; $2.208 is not supported by the project. Source: https://minterest.com/blog/minterest-allocation-event-concluded/
- **mtncapital / total_supply** (wrong, high): current `12899897`; verified `11000000`. 12,899,897 comes from the later MetaDAO template (77.52%/22.48%). mtnCapital used the earlier launchpad terms: PANews (Mar 20 2025, relaying mtnDAO announcement) says 10M MTN sold plus 1M MTN minted to the treasury for liquidity = 11,000,000; RootData/Solana Compass also state fixed 11,000,000. Note v1.metadao.fi generic T&C text says '+2,000,000 tokens paired in a liquidity pool', so on-chain mint history is the final arbiter; current on-chain supply is 5,490,484 after redemptions (Solana RPC getTokenSupply). Source: https://www.panews.io/articles/57tggm69
- **mtncapital / tokenomics** (wrong, high): current `Public 77.52% / Liquidity 22.48%`; verified `Public ~90.9% / Treasury-liquidity ~9.1% (if 11M)`. Buckets copied from the 2025-H2 MetaDAO template and contradict the 10M+1M announcement. 01Resolved shows 77.52/22.48 but that page applies the template to all projects; treat as unverified. Source: https://www.panews.io/articles/57tggm69
- **overlay-protocol / tge_date** (wrong, high): current `2025-04-30`; verified `2025-08-14`. Tokenomics.com TGE August 14, 2025; CoinGecko ATH dated 2025-08-14 and price series starts 2025-08-15. 2025-04-30 unsupported. Source: https://app.tokenomics.com/tokenomics/overlay-protocol
- **ranger-finance / sale_end/tge_date** (wrong, high): current `2026-01-06 / 2026-01-06`; verified `2026-01-10`. Public sale launched January 6 and ran until January 10, 2026 (Foresight/BlockBeats). Price series starts 2026-01-10. 01Resolved 'ICO date' 2026-01-06 reflects the open date. Source: https://en.theblockbeats.news/news/60817
- **the-syndicate / price_series** (wrong, high): current `last 0.00088; drop 0.039 -> 0.0078 on 2026-10-27`; verified `None`. GeckoTerminal (same mint) and 01Resolved both show GANG at ~$0.032 on 2026-12-02 (mcap ~$412K). From 2026-10-27 the series follows CoinGecko 'the-syndicate', which reports ~$0.0008 (40x lower) with ATH $0.0083 on 2026-10-27; CoinGecko's feed for this coin is broken (homepage is the MetaDAO page, no twitter). Portal shows a false -98% collapse. Source: https://api.geckoterminal.com/api/v2/networks/solana/tokens/syQqkspvb2PRr1meJ5pJDmhgxwc4hUou2TMjjrTmeta
- **the-syndicate / coingecko_id** (inconsistent, high): current `the-syndicate`; verified `None`. Contract matches, but CoinGecko price is wrong by ~40x vs on-chain pools. Use GeckoTerminal for this token until CoinGecko fixes it. Source: https://api.coingecko.com/api/v3/coins/the-syndicate
- **megaeth / founders** (wrong, medium): current `Lei Yang (CTO), Shuyao Kong (CBO)`; verified `Yilong Li (Co-founder & CEO), Lei Yang (CTO), Shuyao Kong (CBO)`. CEO and co-founder Yilong Li missing from founders list (MegaLabs docs). Source: https://megaeth-co.gitbook.io/mega-docs/introduction/megalabs
- **minterest / total_supply** (inconsistent, medium): current `65902270`; verified `100000000`. At sale the official post states 2,500,000 MNT = 2.5% of total supply (100M). 65,902,270 is CoinGecko's current max supply (post-change). Record should state which; FDV at sale per official = $514M. Source: https://minterest.com/blog/minterest-lbp-token-event/
- **minterest / fdv_at_sale_usd** (wrong, medium): current `None`; verified `514000000`. Official press release (14 Feb 2022): 'fully diluted valuation stands at $514M' after the LBP. Source: https://minterest.com/blog/minterest-post-lbp-announcement/
- **moondao / founders** (wrong, medium): current `Pablo (first name as cited); Kori (first name as cited)`; verified `Pablo Moncada-Larrotiz; Kori Rogers`. Full names confirmed by Juicebox official blog. Source: https://docs.juicebox.money/blog/moondao-highlight/
- **mori-finance / coingecko_id** (wrong, medium): current `None`; verified `mori-finance-2`. CoinGecko coin mori-finance-2 has Solana platform = MoR1whCWjcLiUqAan4GHLRcn8wK4Jktk2DyDryNmeta (exact match). Source: https://api.coingecko.com/api/v3/coins/mori-finance-2
- **mtncapital / fdv_at_sale_usd** (wrong, medium): current `7429004.24`; verified `6334860`. With 11,000,000 supply x $0.5758964 = $6,334,860. Depends on supply resolution. Source: https://www.panews.io/articles/57tggm69
- **mtncapital / sale_start/sale_end** (inconsistent, medium): current `2025-04-02 / 2025-04-09`; verified `2025-03-31 / 2025-04-06 (announced); trading 2025-04-09`. Announcement: 7-day uncapped sale Mar 31 to Apr 6, 2025; RootData: concluded April 6, trading live April 9. 01Resolved shows 'ICO date (sale closed)' 2025-04-09. Record's 2025-04-02 start is unsupported. Source: https://www.panews.io/articles/57tggm69
- **mtncapital / price_series** (inconsistent, medium): current `starts 2025-05-07, 19 points to 2025-06-08`; verified `None`. Token traded from 2025-04-09 (LBank listing Apr 15) until redemption Sep 2025; series covers only one month (May 7 to Jun 8, gap May 22-Jun 1). Chart misleading; no coingecko_id. Source: https://www.01resolved.com/mtncapital/overview
- **overlay-protocol / tokenomics** (inconsistent, medium): current `Ecosystem 42 / partners 28 / foundation 13 / airdrops 9 / marketing 8`; verified `DAO 30.33 / Pre-seed&seed 28.10 / Foundation 22.48 / CEX 6.67 / Public 4.62 / Users 4.19 / KOL 3.61 (Tokenomics.com)`. Record buckets (from whitepaper) do not match the post-TGE breakdown on Tokenomics.com; public sale 4.62% vs tokens_sold 2.76%. Needs the official final tokenomics. Source: https://app.tokenomics.com/tokenomics/overlay-protocol
- **p2p-protocol / x_handle** (inconsistent, medium): current `P2Pdotme`; verified `p2pdotfound`. CoinGecko and the MetaDAO project page point to @p2pdotfound (P2P Foundation); @P2Pdotme is the product/app account. Use the foundation handle for the token issuer, keep p2p.me as product. Source: https://api.coingecko.com/api/v3/coins/p2p-protocol
- **paystream / price_series** (wrong, medium): current `last 0.0063 (2026-10-15); oscillates 0.006<->0.048 in Sept 2026`; verified `None`. GeckoTerminal and CoinGecko both show ~$0.0435 now; series ends Oct 15 at 0.0063 and flips 7x day-to-day after liquidation (2026-09-08). Also first point 0.122 on 2025-10-27 vs CoinGecko ATH $0.0825 (2025-11-05). Treat post-liquidation data as noise; annotate. Source: https://api.geckoterminal.com/api/v2/networks/solana/tokens/PAYZP1W3UmdEsNLJwmH61TNqACYJTvhXy8SCN4Tmeta
- **pump-fun / raise_amount_usd/tokens_sold** (inconsistent, medium): current `600,000,000 / 150,000,000,000`; verified `500,000,000 / 125,000,000,000 (on-chain public dashboard)`. Pump.fun had announced 150B public at $0.004 ($600M), but the live dashboard showed 125B sold for $500M (DL News, CoinDesk). Other outlets report $600M in 12 min (likely incl. CEX partner sales). Record should note both or use the confirmed public figure; ICO total incl. private (33%) is ~$1.32B. Source: https://www.dlnews.com/articles/markets/pumpfun-ico-raise-500m-minutes-token-allocation-scale-back/
- **ranger-finance / coingecko_id** (wrong, medium): current `ranger`; verified `None`. CoinGecko returns 404 for 'ranger'; search finds no RNGR coin. Price series must come from GeckoTerminal; refresh job will fail on this id. Source: https://api.coingecko.com/api/v3/coins/ranger
- **ranger-finance / price_series** (inconsistent, medium): current `gap 2026-03-04 to 2026-05-07; 0.726 then 0.123`; verified `None`. Liquidation approved 2026-03-05; post-liquidation trading is residual. Chart shows a 6x cliff across a 2-month gap; annotate or truncate at liquidation. Source: None
- **rip-cars / total_supply** (inconsistent, medium): current `25799794`; verified `25,799,794 at launch; 38,699,547 now`. On-chain supply now 38.7M after approved proposal 'Sell up to 12.9M CARS at market price or premium' (2026-09-28). FDV/tokenomics on page are launch-time only; note dilution. Source: https://www.01resolved.com/rip-cars/overview

## Structural findings

- Price series built from CoinGecko can be wrong even when the contract matches: `the-syndicate` is about 40x too low from 2026-10-27; `paystream` is noise after liquidation. A monthly cross-check of the last price against GeckoTerminal would catch this.
- `coingecko_id` values `ranger` and `zklsol` return 404, so the monthly refresh cannot use them. `mori-finance` has a valid id (`mori-finance-2`) that is missing.
- Several series start weeks after trading began (`uprock`, `omnipair`, `overlay-protocol` (TGE date also wrong), `mtncapital` covers 1 month only); `spartadex` is stitched across an 11-month gap and probably two contracts.
- `contract_address` and `chain` disagree for `openmind`, `theoriq` (Ethereum contracts, chain Base), `megaeth` (MegaETH contract, chain Ethereum) and `spartadex` (Linea contract, chain Arbitrum). `chain` holds prose for `monad` and `sahara-ai`.
- MetaDAO records state launch-time supply; on-chain supply changed later for `rip-cars` (25.8M to 38.7M), `omnipair` (12.0M to 13.8M), `ranger`, `zklsol`, `mtncapital` (redemptions). FDV and tokenomics should be labelled 'at sale'.
- `sale_price_usd` means different things across LBPs and curves (closing price for nostra, curve floor for zeus, pool-size derived for minterest). A `sale_price_basis` field (average/closing/floor/fixed) would remove most raise vs price x sold mismatches.
- Missing TGE dates that are now confirmed: sport-fun 2026-01-15, squid 2026-08-04, theoriq 2025-12-16, usd-ai 2026-04-21, overlay 2025-08-14 (wrong, not missing).
- No price file for okletsplay, patex, stable-jack; empty file for minterest.

## Verified as correct (selected)

- megaeth / timeline/tge_date: TGE 2026-04-30 matches official blog; note MiCA white paper calls Nov 5 2025 allocation the 'TGE' (allocation date, not token live). Keep 2026-04-30. (https://www.megaeth.com/blog-news/mega-is-live)
- momentum / price_series: First daily price 2.64 (8.8x sale) is real: CoinGecko ATH $4.03 on 2025-11-04 at Binance listing. Not a data error. (https://api.coingecko.com/api/v3/coins/momentum-3)
- monad / raise_amount_usd: Accepted $187.5M; commitments $269M (1.43x per The Block) / 276.05M USDC (1.47x per Coinbase page). Sale closed 2025-11-23 02:00 UTC. (https://www.coinbase.com/token-sales/monad)
- moondao / sale_type: Official: contributors received 500,000 MOONEY per ETH plus 500,000 to community wallet. Consistent. (https://docs.juicebox.money/blog/moondao-highlight/)
- p2p-protocol / core sale fields: Price $0.60, target $6M, accepted $6M, committed $7.155M, 759 wallets, close 2026-04-01, supply 25.8M, team package 7.74M (30%), investors 20% all match 01Resolved. Open conflict resolved: no discrepancy found in sale data. (https://www.01resolved.com/p2p-protocol/overview)
- welf / price_series: Consistent with CoinGecko ATH $4.99 on 2024-12-22 and GeckoTerminal current price; not a unit error. (https://api.coingecko.com/api/v3/coins/welf)
- pump-fun / total_supply: Current on-chain supply is lower due to buyback burns; genesis 1T is correct for sale FDV. (https://api.mainnet-beta.solana.com)
- solayer / core sale fields: 30M LAYER (3%) at $0.35, $10.5M, TGE 2025-02-11 verified. (https://solayer.org/resources/blog/solayer-community-sale-solayer-emerald-card-and-the-first-public-layer-distribution)
- umia / core sale fields: 17.3M at $0.36 clearing, $6.11M, $18M FDV, close 2026-09-02 verified. (https://www.theblock.co/news/business/2026-10-05-umia-raises-6-1-million-at-18-million-fdv-to-help-crypto-projects-launch-tokens-417717)
- usd-ai / founders: Roles can be made specific. (https://usd.ai/team)
- world-liberty-financial / core sale fields: 20B @ $0.015 ($300M) + 5B @ $0.05 ($250M) = 25B / $550M; token sale bucket 33.893% verified. (https://docs.worldlibertyfinancial.com/wlfi-token/tokenomics)
- mori-finance / core sale fields: MetaDAO-family core fields (price, target, accepted, close date, supply, contract) match 01Resolved for mori-finance, omnipair, ordr-trade, p2p-protocol, paystream, rip-cars, solomon, superclaw, the-inner-table, the-syndicate, umbra, zklsol. (https://www.01resolved.com/mori-finance/overview)
- umbra / founders: Kru Shah CEO, Calisto Mathias CTO, Pranay Bagde CPO confirmed; $154.9M committed, $3M accepted. (https://www.theblock.co/news/ecosystems/2025-10-10-solana-arcium-privacy-protocol-umbra-ico-metadao-373997)
- omnipair / founders: Optional: add real name. (https://www.rootdata.com/projects/detail/omnipair?k=MTg5MzI%3D)
- umbra / total_supply: Reduction from burns/buybacks; fine. (https://api.mainnet-beta.solana.com)

## All non-ok items

| slug | field | verdict | severity | current | verified | source |
|---|---|---|---|---|---|---|
| megaeth | founders | wrong | medium | Lei Yang (CTO), Shuyao Kong (CBO) | Yilong Li (Co-founder & CEO), Lei Yang (CTO), Shuyao Kong (CBO) | https://megaeth-co.gitbook.io/mega-docs/introduction/megalabs |
| megaeth | chain | inconsistent | low | Ethereum | MegaETH (token contract); sale settled on Ethereum via Sonar | https://api.coingecko.com/api/v3/coins/megaeth |
| minterest | sale_price_usd | wrong | high | 2.208 | None | https://minterest.com/blog/minterest-allocation-event-concluded/ |
| minterest | tokens_sold | unverifiable | medium | 2500000 | None | https://minterest.com/blog/minterest-lbp-token-event/ |
| minterest | total_supply | inconsistent | medium | 65902270 | 100000000 | https://minterest.com/blog/minterest-lbp-token-event/ |
| minterest | fdv_at_sale_usd | wrong | medium | None | 514000000 | https://minterest.com/blog/minterest-post-lbp-announcement/ |
| minterest | price_series | unverifiable | medium | empty | None | https://api.coingecko.com/api/v3/coins/minterest |
| minterest | token_symbol | inconsistent | low | MINTY | MNT (at sale), MINTY (current) | https://minterest.com/blog/minterest-lbp-token-event/ |
| minterest | tge_date | unverifiable | low | None | None | https://minterest.com/blog/minterest-allocation-event-concluded/ |
| momentum | sale_start | wrong | low | None | 2025-10-27 | https://decrypt.co/343773/momentum-ignites-the-next-wave-of-defi-on-sui-mmt-community-offering-goes-live-on-buidlpad |
| momentum | sale_price_usd | inconsistent | low | 0.3 | None | https://decrypt.co/343773/momentum-ignites-the-next-wave-of-defi-on-sui-mmt-community-offering-goes-live-on-buidlpad |
| momentum | governance_type | inconsistent | low | token_voting | planned token_voting (ve(3,3) not live) | None |
| monad | chain | inconsistent | low | Coinbase (USDC, custodial platform; tokens distributed on Monad) | Monad | https://www.coinbase.com/token-sales/monad |
| monad | tokenomics | inconsistent | low | sum 99.95% | None | https://www.theblock.co/news/business/2025-11-24-monad-token-climbs-after-early-dip-coinbase-sale-buyers-receive-allocations-380246 |
| moondao | founders | wrong | medium | Pablo (first name as cited); Kori (first name as cited) | Pablo Moncada-Larrotiz; Kori Rogers | https://docs.juicebox.money/blog/moondao-highlight/ |
| moondao | raise_amount_usd | inconsistent | low | 8300000 | 8100000 | https://docs.juicebox.money/blog/moondao-highlight/ |
| moondao | sale_start | wrong | low | 2021-12 | 2021-12-17 | https://docs.juicebox.money/blog/moondao-highlight/ |
| mori-finance | coingecko_id | wrong | medium | None | mori-finance-2 | https://api.coingecko.com/api/v3/coins/mori-finance-2 |
| mori-finance | website | wrong | low | None | https://mori.finance/ | https://api.coingecko.com/api/v3/coins/mori-finance-2 |
| mori-finance | x_handle | unverifiable | low | None | morifinance_ | https://api.coingecko.com/api/v3/coins/mori-finance-2 |
| mtncapital | total_supply | wrong | high | 12899897 | 11000000 | https://www.panews.io/articles/57tggm69 |
| mtncapital | tokenomics | wrong | high | Public 77.52% / Liquidity 22.48% | Public ~90.9% / Treasury-liquidity ~9.1% (if 11M) | https://www.panews.io/articles/57tggm69 |
| mtncapital | fdv_at_sale_usd | wrong | medium | 7429004.24 | 6334860 | https://www.panews.io/articles/57tggm69 |
| mtncapital | sale_start/sale_end | inconsistent | medium | 2025-04-02 / 2025-04-09 | 2025-03-31 / 2025-04-06 (announced); trading 2025-04-09 | https://www.panews.io/articles/57tggm69 |
| mtncapital | price_series | inconsistent | medium | starts 2025-05-07, 19 points to 2025-06-08 | None | https://www.01resolved.com/mtncapital/overview |
| nostra | sale_price_usd | inconsistent | low | 0.21765 | 0.1788 | https://app.fjordfoundry.com/token-sales/0xe9C6FACC1205565d0625407EB55d0236B411730d |
| nostra | fdv_at_sale_usd | inconsistent | low | 21010000 | 21765000 | https://app.fjordfoundry.com/token-sales/0xe9C6FACC1205565d0625407EB55d0236B411730d |
| nostra | price_series | inconsistent | low | starts 2024-06-14 | None | https://api.coingecko.com/api/v3/coins/nostra |
| nostra | sale_type/tokenomics | inconsistent | low | no public-sale bucket | None | None |
| okletsplay | website/x_handle/chain | unverifiable | medium | None | None | https://icodrops.com/okletsplay/ |
| okletsplay | price_series | unverifiable | low | no file | None | None |
| omnipair | total_supply | inconsistent | low | 12000480 | 12,000,480 at launch; 13,799,973 now (on-chain) | https://api.mainnet-beta.solana.com |
| omnipair | price_series | inconsistent | low | starts 2025-08-20 | None | None |
| openmind | raise_amount_usd | wrong | low | None | 2000000 | https://topicdigg.com/x/FabricFND/2019653215516823671 |
| openmind | chain/contract_address | inconsistent | low | Base / 0x32b4...f36e | Ethereum for 0x32b4...f36e; Base contract is 0x407a5fb66cb1b3d50004f7091c08a27b42ba6d6f | https://api.coingecko.com/api/v3/coins/robo-token-2 |
| overlay-protocol | tge_date | wrong | high | 2025-04-30 | 2025-08-14 | https://app.tokenomics.com/tokenomics/overlay-protocol |
| overlay-protocol | tokenomics | inconsistent | medium | Ecosystem 42 / partners 28 / foundation 13 / airdrops 9 / marketing 8 | DAO 30.33 / Pre-seed&seed 28.10 / Foundation 22.48 / CEX 6.67 / Public 4.62 / Users 4.19 / KOL 3.61 (Tokenomics.com) | https://app.tokenomics.com/tokenomics/overlay-protocol |
| overlay-protocol | sale_start | wrong | low | None | 2025-01-13 | https://app.fjordfoundry.com/token-sales/0x8c5718a7ea0B91385e674fae8Be9161A6d8d27bF |
| overlay-protocol | chain | wrong | low | None | BNB Chain | https://api.geckoterminal.com/api/v2/networks/bsc/tokens/0x1f34c87ded863fe3a3cd76fac8ada9608137c8c3 |
| p2p-protocol | x_handle | inconsistent | medium | P2Pdotme | p2pdotfound | https://api.coingecko.com/api/v3/coins/p2p-protocol |
| p2p-protocol | founders | unverifiable | low | Sheldon, Bytes, Gitchad, Donkey (pseudonyms) | None | https://solana.com/podcasts/ownership/episodes/ownership-podcast-s1-e5-sheldon-p2p-me-e3gs8a3 |
| patex | website/x_handle/chain/coingecko_id | unverifiable | low | None | None | https://daomaker.com/company/patex |
| patex | price_series | unverifiable | low | no file | None | None |
| paystream | price_series | wrong | medium | last 0.0063 (2026-10-15); oscillates 0.006<->0.048 in Sept 2026 | None | https://api.geckoterminal.com/api/v2/networks/solana/tokens/PAYZP1W3UmdEsNLJwmH61TNqACYJTvhXy8SCN4Tmeta |
| paystream | launchpad_url | wrong | low | https://icodrops.com/paystream/ | https://metadao.fi/companies/paystream | https://metadao.fi/companies/paystream |
| plasma | sale_start | unverifiable | low | None | None | https://www.plasma.org/company/blog/announcing-the-xpl-public-sale-using-sonar-by-echo |
| plasma | contract_address | unverifiable | low | None | None | https://api.coingecko.com/api/v3/coins/plasma |
| pump-fun | raise_amount_usd/tokens_sold | inconsistent | medium | 600,000,000 / 150,000,000,000 | 500,000,000 / 125,000,000,000 (on-chain public dashboard) | https://www.dlnews.com/articles/markets/pumpfun-ico-raise-500m-minutes-token-allocation-scale-back/ |
| ranger-finance | sale_end/tge_date | wrong | high | 2026-01-06 / 2026-01-06 | 2026-01-10 | https://en.theblockbeats.news/news/60817 |
| ranger-finance | coingecko_id | wrong | medium | ranger | None | https://api.coingecko.com/api/v3/coins/ranger |
| ranger-finance | price_series | inconsistent | medium | gap 2026-03-04 to 2026-05-07; 0.726 then 0.123 | None | None |
| ranger-finance | total_supply | inconsistent | low | 25627883 | 25625000 | https://en.theblockbeats.news/news/60817 |
| ranger-finance | tokenomics | inconsistent | low | Investor 20% | Investors 17.0% (4,356,250) + Ambassadors/ecosystem 3.0% (768,750) | https://en.theblockbeats.news/news/60817 |
| rip-cars | total_supply | inconsistent | medium | 25799794 | 25,799,794 at launch; 38,699,547 now | https://www.01resolved.com/rip-cars/overview |
| rip-cars | x_handle | unverifiable | low | None | ripcarsio | https://api.coingecko.com/api/v3/coins/rip-cars |
| rss3 | tge_date | inconsistent | low | 2022-02-14 | sale_end 2022-02-15 later than TGE | https://app.fjordfoundry.com/token-sales/0x02b67e19eec23c4ef40f95735aa522f63c254cd8 |
| sahara-ai | sale_start | unverifiable | low | None | None | https://ourcryptotalk.com/news/sahara-ai-token-sale-8-june |
| sahara-ai | tokenomics | inconsistent | low | no public-sale bucket | None | None |
| sahara-ai | chain | inconsistent | low | BNB Chain / Ethereum (Buidlpad) | Ethereum (contract 0xfdff...1111, also on BNB Chain) | https://api.coingecko.com/api/v3/coins/sahara-ai |
| sanctum | token_symbol | inconsistent | low | CLOUD | CLOUD (CoinGecko now shows 'SANC') | https://api.coingecko.com/api/v3/coins/sanctum-2 |
| sharky | sale_price_usd | unverifiable | medium | 1.06 | None | https://www.coincarp.com/currencies/sharky/project-info/ |
| sharky | tokenomics vs tokens_sold | inconsistent | medium | Public 1% vs tokens_sold 5,000,000 (5%) | None | None |
| shutter | tokens_sold | wrong | medium | None | 39710000 | https://blog.shutter.network/liquidity-bootstrapping-pool-by-shutter-dao-0x36-has-closed-the-numbers/ |
| shutter | fdv_at_sale_usd | wrong | low | None | 222000000 | https://blog.shutter.network/liquidity-bootstrapping-pool-by-shutter-dao-0x36-has-closed-the-numbers/ |
| shutter | sale_end/tge_date | unverifiable | low | 2024-02-25 / null | LBP lasted 4.5 days; blog of 2024-02-28 reports it closed | https://blog.shutter.network/liquidity-bootstrapping-pool-by-shutter-dao-0x36-has-closed-the-numbers/ |
| spartadex | contract_address/chain | inconsistent | medium | 0x11f98c7e...ce9a8 / Arbitrum | Contract is on Linea per CoinGecko | https://api.coingecko.com/api/v3/coins/spartadex |
| spartadex | price_series | inconsistent | medium | first 0.817 (8.2x sale), gaps up to 11 months | None | https://api.coingecko.com/api/v3/coins/spartadex |
| sport-fun | tge_date | wrong | medium | None | 2026-01-15 | https://www.theblock.co/news/markets/2026-01-15-footballdotfun-debuts-fun-token-385736 |
| sport-fun | tokens_sold | unverifiable | low | None | None | https://www.kraken.com/launch/fun |
| sport-fun | raise_amount_usd/summary | inconsistent | low | $2.31M from 4,504 participants (Legion) | None | https://legiondotcc.substack.com/p/when-reputation-is-the-filter-inside |
| squid | tge_date | wrong | medium | None | 2026-08-04 | https://www.squidrouter.com/blog/quid-officially-live-announcement |
| stable-jack | founders | unverifiable | medium | Caesar Julius (CEO); Ulvi Cihan Dağdeviren; Solomon (Suleyman H.) | Caesar (pseudonym, CEO), Sextus (pseudonym, twin brother of Caesar), Solomon (pseudonym, CTO-type co-founder) | https://blog.avalaunch.app/stable-jack-ama-project-overview-recap/ |
| stable-jack | launchpad/tokens_sold | inconsistent | medium | Seedify / 1,460,000 | Seedify 1.46M ($300K) + Finceptor 1.25M + Fjord public sale 6.25M, all at $0.20 | https://icodrops.com/stable-jack/ |
| stable-jack | website/x_handle | unverifiable | low | None | https://stablejack.xyz / StableJack_xyz | https://icodrops.com/stable-jack/ |
| stable-jack | price_series/coingecko_id | unverifiable | low | no file / null | None | None |
| storm-trade | raise_amount_usd | wrong | low | None | 200000 | https://pad.chaingpt.org/pools/storm-trade |
| the-syndicate | price_series | wrong | high | last 0.00088; drop 0.039 -> 0.0078 on 2026-10-27 | None | https://api.geckoterminal.com/api/v2/networks/solana/tokens/syQqkspvb2PRr1meJ5pJDmhgxwc4hUou2TMjjrTmeta |
| the-syndicate | coingecko_id | inconsistent | high | the-syndicate | None | https://api.coingecko.com/api/v3/coins/the-syndicate |
| the-syndicate | x_handle/website | unverifiable | low | syndicategameHQ / thesyndicate.games | None | https://colosseum.com/companies/the-syndicate |
| theoriq | tge_date | wrong | medium | None | 2025-12-16 | https://icodrops.com/theoriqai/ |
| theoriq | raise_amount_usd/tokens_sold | unverifiable | medium | null / 26,670,000 | sale expanded from $2M to $3M after >$78M pledges (secondary) | https://web3.bitget.com/en/academy/what-is-theoriqai-thq-decentralized-ai-agennt-project-with-78m-raise-explained |
| theoriq | chain/contract_address | inconsistent | low | Base / 0xaffbe9...8b99 | Ethereum for 0xaffbe9...; Base contract 0x0b2558bdbc7ffec0f327fb3579c23dabd1699706 | https://api.coingecko.com/api/v3/coins/theoriq |
| uprock | price_series | inconsistent | medium | starts 2024-06-10 | None | https://solanafloor.com/news/up-rocks-upt-token-launches-may-30th-airdrop-checker-goes-live-today |
| uprock | raise_amount_usd | unverifiable | low | None | None | https://cryptorank.io/ico/uprock |
| usd-ai | tge_date | wrong | medium | None | 2026-04-21 | https://usd.ai/blog/chip-is-live |
| usd-ai | tokens_sold | inconsistent | medium | 700000000 | ~646,666,667 (if $19.4M raised at $0.03) | https://www.tekedia.com/usd-ai-successfully-closed-its-chip-token-sale-raising-over-19-4m/ |
| welf | tokenomics | inconsistent | medium | sum 101.66% (Strategic/KOL 3.33%) | None | https://docs.welf.com/welf-utility-token/tokenomics |
| welf | tokens_sold | inconsistent | low | 277780 | 277,778 (Polkastarter) of 972,222 public total | https://docs.welf.com/welf-utility-token/tokenomics |
| yieldbasis | sale_start | wrong | low | None | 2025-09-29 | https://support.kraken.com/articles/yield-basis-token-sale-details |
| zama | tokenomics/tokens_sold | inconsistent | low | Public sale 12% vs 880M sold (8%) | None | https://www.zama.org/post/118m-committed-for-the-first-encrypted-ico-on-ethereum |
| zeus-network | sale_price_usd/raise_amount_usd | inconsistent | low | 0.30 / 27,500,000 | price curve $0.30 to $0.855; 50M sold | https://www.techflowpost.com/en-US/newsletter/44878 |
| zeus-network | governance_type | unverifiable | low | None | None | None |
| zklsol | coingecko_id | wrong | medium | zklsol | None | https://api.coingecko.com/api/v3/coins/zklsol |
| zklsol | founders | wrong | medium | Ohad Dahan (Founder) | Founder pseudonym 'Shift Boss' (project rebranded as Zinc) | https://solanafloor.com/news/zinc-and-zkfg-at-war-over-ownership-and-governance-rights |
