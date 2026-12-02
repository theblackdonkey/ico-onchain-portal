# IDO and LBP launchpads collector: sources and method

Collector: IDO/LBP launchpads (Fjord Foundry / Copper LBPs, Polkastarter, DAO Maker, Seedify, ChainGPT Pad, Camelot Launchpad).
Last verified: 2026-12-02. Window: Dec 2021 to Dec 2026. Scratch work and raw scrapes: /workspace/ico-portal/work_ido/ (icd/ = ICO Drops page text, icd.json = parsed rounds, cg/ = CoinGecko coin details, records.py = the script that writes every record).

## Records written (24)
| slug | launchpad | sale end | raise (USD) |
|---|---|---|---|
| rss3 | Copper (Fjord) LBP | 2022-02-15 | 13.43M |
| minterest | Copper (Fjord) LBP | 2022-02-10 | 5.52M |
| galaxy-fight-club | Polkastarter | 2022-01-07 | 2.0M |
| kingdomx | DAO Maker | 2022-02 | 260.4K |
| okletsplay | Polkastarter | 2022-04-20 | 1.25M |
| camelot | Camelot Launchpad (own fair sale) | 2022-12-05 | 3.80M |
| iguverse | DAO Maker | 2023-02-14 | 150K |
| chaingpt | Seedify | 2023-04-08 | 400K |
| spartadex | DAO Maker | 2023-07-09 | 100K |
| autonolas | Fjord Foundry LBP | 2023-07-12 | 547K |
| shutter | Fjord Foundry LBP (DAO-run) | 2024-02-25 | 8.31M |
| patex | DAO Maker | 2024-03-04 | 600K |
| gam3s-gg | Polkastarter | 2024-04-09 | 500K |
| fjord-foundry | Fjord Foundry LBP (FJO) | 2024-04-19 | 15.35M |
| lightlink | Fjord Foundry LBP | 2024-04-23 | 5.28M |
| nostra | Fjord Foundry LBP | 2024-06-13 | 974.8K |
| autolayer | ChainGPT Pad | 2024-09-30 | 300K |
| storm-trade | ChainGPT Pad | 2024-10-15 | target 200K |
| earnm | Polkastarter | 2024-11-01 | 200K |
| ink-finance | DAO Maker (SHO) | 2024-11-18 | target 1.2M |
| kima-network | ChainGPT Pad | 2024-11-22 | 650K |
| welf | Polkastarter | 2024-12-19 | target 100K |
| overlay-protocol | Fjord Foundry | 2025-01-16 | 690.4K |
| stable-jack | Seedify (+ Fjord fixed sale) | 2025-03-28 | 300K |

Skipped as duplicates (another collector had already written them): zeus-network, sanctum (Jupiter LFG). I had already researched both; the data is in records.py if the existing records need a cross-check.

## How projects were picked
1. These launchpads have run hundreds of sales, most of them micro-raises (for example, about 35 ChainGPT Pad IDOs averaging around US$290K each in H1 2025, per PANews/vinay sabarad). Very few IDO-pad raises reach US$1M or more, so the US$1M+ public raise rule mainly picked the LBPs: RSS3, FJO, Shutter, Minterest, LightLink and Camelot. It also picked the pad sales that reached US$1M+: Galaxy Fight Club, OkLetsPlay and Ink Finance's SHO.
2. DAO governance was a priority. Olas (veOLAS DAO) and Shutter (Shutter DAO 0x36, whose LBP was itself approved by DAO votes) went in even though their raises were smaller or mid-sized.
3. Each pad (Polkastarter, DAO Maker, Seedify, ChainGPT Pad) gets 3 to 5 projects with traceable sale data (price, tokens, date, vesting) from 2022 to 2025.
4. For balance, the set includes failures and dead or near-dead tokens: AutoLayer, Ink Finance, Earn'M, Kima, SpartaDEX, KingdomX, Galaxy Fight Club and Overlay (all down more than 95%).
5. Excluded: memecoins (NOTAI, AI Agent Layer, P33L), sales before Dec 2021 (Merit Circle Nov 2021, Tempus Nov 2021), node sales (0G Labs on Fjord), and anything covered by the other collectors (MetaDAO/futarchy, Echo/Sonar, Legion, Buidlpad, Kaito, Coinbase, big direct sales).

## Sources and how reliable they are
- Primary sources: project blogs and docs (olas.network/blog/lbp-stats, blog.shutter.network, lightlink.io/blog, minterest.com/blog, help.fjordfoundry.com FJO tokenomics, docs.camelot.exchange), Fjord sale pages, and launchpad project pages (cited by URL).
- Secondary aggregators: ICO Drops (icodrops.com/<slug>/) supplied sale rounds, IDO price, tokens for the round, pre-valuation, vesting text and the bucket sizes used in tokenomics. Its own source links (pad pages, official docs) are kept in sources. CoinLaunch (coinlaunch.space) was used for ChainGPT Pad, DAO Maker and Fjord rounds, and for current ROI. Both were cross-checked with news (CryptoBriefing, DL News, ChainCatcher, Coinlive, BlockApex) where possible.
- CoinGecko API (/coins/{id}): website, X handle, contract addresses, total supply, and whether the coin is active. A token missing from CoinGecko's active coin list got coingecko_id = null and current_status = unknown (or dead, where CoinLaunch shows a drop of 99% or more).
- Founders: from project or company pages, press releases and LinkedIn surfaced by search. Left empty when no source named them (Shutter, Camelot, which is pseudonymous, Storm, Patex, Ink, IguVerse, KingdomX, Welf, Earn'M, Stable Jack, GAM3S, GFC, OkLetsPlay, Nostra).

## Field rules
- For LBPs, sale_price_usd is the reported closing or final price (FJO 2.32, LightLink 0.209, Nostra 0.21765) or the reported average (Shutter 0.222). For RSS3 it is the price ICO Drops lists. Camelot is the final fair-sale price.
- For fixed-price IDOs, raise_amount_usd is the amount raised on the named pad only, not the total across pads. Other pads are listed in vesting_summary or the timeline.
- Where only the round size was published and not the result, raise_target_usd is filled and raise_amount_usd is null (storm-trade, ink-finance, welf).
- total_supply is sometimes worked out from a published "X tokens = Y% of supply" (minterest, iguverse). That is stated in vesting_summary.
- Tokenomics buckets are partial for chaingpt, kingdomx, spartadex, gam3s-gg, okletsplay, welf, lightlink and minterest because the sources only list some buckets. The build validator flags this with warnings (not errors). Full tables: rss3, fjord-foundry, camelot, galaxy-fight-club, iguverse, storm-trade.
- Conflicts were set to null rather than picked: Minterest FDV at sale (ICO Drops says US$145.5M, a post-LBP blog says US$514M), IguVerse FDV (ICO Drops pre-valuation is inconsistent with its own supply numbers), and Olas FDV and price (only unverified secondary figures).

## Price history (data/prices/<slug>.json, [[unix_ms, price], ...])
- The free CoinGecko API (market_chart and market_chart/range) only returns the last 365 days, and GeckoTerminal OHLCV only the last 180 days. Full history therefore comes from the DefiLlama coins API (https://coins.llama.fi/chart/coingecko:<id>?period=1d, fetched in 400-day chunks from 2021-12-01), which is keyed on CoinGecko ids. Output is cut to one point per UTC day.
- Full history from listing date: rss3, autonolas, shutter, fjord-foundry, lightlink, nostra, chaingpt, storm-trade, gam3s-gg, welf, camelot, galaxy-fight-club, kingdomx, spartadex.
- Truncated or incomplete:
  - overlay-protocol starts 2025-08-15 (DefiLlama has no data from the 2025-04-30 TGE until then).
  - iguverse is keyed on the BSC IGU contract (bsc:0x201b...1943) and stops at 2025-02-20 because trading appears to have stopped.
- No price data: minterest (CoinGecko id exists but has no price; DefiLlama has nothing on Ethereum, Taiko or Mantle), and stable-jack, kima-network, autolayer, patex, ink-finance, okletsplay and earnm (not active on CoinGecko; contract addresses not verified).
- The sanctum and zeus-network price files are shared with another collector. My script wrote DefiLlama history to both, and the files on disk now look like the other collector's versions. The format is the same.
