# Curated community-sale platforms & standalone on-chain public sales — sources and method

Collector: "curated" (records carry `"_collector": "curated"`). Last verified: 2026-12-01 (America/Sao_Paulo).
Scope: Dec 2021 – Dec 2026; public token sales of crypto protocols, settled on-chain or via curated sale platforms.
Out of scope here (other collectors): MetaDAO/futarchy launchpads; IDO/LBP launchpads (Fjord, Polkastarter, DAO Maker, Seedify). Excluded: private VC rounds, pure memecoins.

## Platforms covered and how they were enumerated

| Platform | Enumeration source(s) | Records |
|---|---|---|
| Sonar (Echo, acquired by Coinbase Oct 2025) | Project announcements (plasma.org, megaeth MiCA white paper, infinex.xyz, ethos.network); The Block coverage; NAUT 2026 launchpad report (https://naut.so/articles/crypto-launchpad-funding-25-token-sales-2026) | plasma, megaeth, infinex, ethos |
| Coinbase Token Sales | Official list https://www.coinbase.com/token-sales (as of 2026-12-01 shows only Monad as a previous sale) | monad |
| Legion (+ Kraken Launch, its exclusive partner) | Legion's own list https://legion.cc/llms.txt ; Kraken Launch past sales https://www.kraken.com/launch | yieldbasis, sport-fun, squid, almanak, intuition |
| Buidlpad | RootData year-end summary, CryptoRank & Coinlaunch platform pages (https://coinlaunch.space/launchpads/buidlpad/, https://cryptorank.io/fundraising-platforms/buidlpad/token-sales) | solayer, sahara-ai, lombard, falcon-finance, momentum |
| Kaito Capital Launchpad | Kaito LinkedIn announcement; Coinlaunch platform page (https://coinlaunch.space/launchpads/kaito-launchpad/); project posts | espresso, theoriq, boundless, openmind |
| CoinList (on-chain sales only) | CoinList 2025 year in review (https://blog.coinlist.co/coinlist-2025-year-in-review/) + CoinList blog announcements; CoinList states Zama (Jan 2026) was its first fully non-custodial on-chain sale | zama, usd-ai, flying-tulip (multi-venue), aztec (CoinList was one frontend of an on-chain Uniswap CCA), intuition (Legion leg on-chain) |
| Binance Wallet Prime Sales (on-chain via Binance Wallet/PancakeSwap) | ICO Drops / The Block | fogo |
| Direct on-chain public sales run by the project | Primary project docs/blogs + The Block/CoinDesk/Reuters | pump-fun, world-liberty-financial, aztec, zama, flying-tulip |

## Notable inclusion / exclusion decisions
- Pump.fun (PUMP) included as a protocol/platform token despite memecoin association (it is the launchpad's own token, not a memecoin); public sale also distributed via CEXs.
- Monad sale ran on Coinbase's custodial platform (USDC), tokens delivered on Monad mainnet; included because it is the flagship Coinbase token sale.
- CoinList sales before its on-chain move (Nov 2025 announcement; Zama = first fully on-chain sale) were excluded as custodial: e.g., WalletConnect, DoubleZero, Pipe, Rainbow (RNBW, Dec 2025, $3M at $0.10), and the other 2025 CoinList sales. Can be added if the portal relaxes the on-chain criterion.
- Fogo: its planned $20M presale was cancelled (Dec 2025); recorded the Binance Wallet Prime Sale ($7M) that replaced it.
- Flying Tulip: raise_amount_usd = total funded capital across all tranches (incl. private seed) as of 2026-02-20 per the project's own update; per-tranche figures are in the timeline. Tokens are redeemable (perpetual put), so "raised" can shrink.
- YieldBasis, Sport.Fun, Squid: joint Legion + Kraken Launch sales; Sport.Fun raise_amount_usd = Legion-side figure only (Kraken side not found).
- Intuition: raise_amount_usd = Legion leg only ($900,481); CoinList leg total not found (and pre-dates CoinList's on-chain move).
- Echo private group deals (non-Sonar) excluded as private rounds.
- Smaller sales seen but not recorded (cap of ~100 overall): Legion — Giza (conflicting dates/figures across sources), Makina, Solstice, Fragmetric, Session; Kaito — Rise Chain, Superfluid, Everlyn; Sonar 2026 — TownSquare, Multipli, AlloX, gno.land; Echo/Sonar 2026 — Atlas Ora, Fluent, Pharos, Printr, blackhaven; Binance Wallet — Sentient (conflicting TGE/sale dates) and many small Prime Sales; Buidlpad — Aria Protocol.
- 2021–2024 coverage gap: the curated platforms in this family (Sonar, Legion, Buidlpad, Kaito, Coinbase) only started selling in 2024–2025, and CoinList sales in 2021–2024 were custodial; the only pre-2025 record here is World Liberty Financial (Oct 2024 start). Earlier on-chain public sales mostly ran on IDO/LBP launchpads (other collector).

## Field conventions
- Numeric fields come from the cited sources; fdv_at_sale_usd for Zama is price x total supply (both sourced). Where a sale had separate "commitments" vs "raised", raise_amount_usd is the amount actually sold (commitments noted in timeline/summary).
- website, x_handle, contract_address and (when missing) token_chains were filled from the CoinGecko coin API (URL in each record's sources).
- governance_type is null where no governance design was found in sources (not guessed).
- Kaito Capital Launchpad sales are recorded with chain = Base (Kaito's launchpad settles on Base per launch coverage); verify if precision matters.

## Price history (data/prices/<slug>.json, [[unix_ms, price_usd], ...])
- CoinGecko free API only serves the last 365 days (days=max and /market_chart/range beyond 365d return error 10012). GeckoTerminal public OHLCV is limited to 180 days. DexScreener has no history endpoint.
- Method: CoinGecko /market_chart?days=365&interval=daily, then for dates before CoinGecko's first point, Binance spot {SYMBOL}USDT daily closes (public klines API; USDT treated as USD), accepted only if the Binance series starts at/after TGE and its price matches CoinGecko's first point within ±20-25%.
- Per-token coverage is listed below (generated).

| slug | points | first date | sources used | note |
|---|---|---|---|---|
| plasma | 434 | 2025-09-25 | coingecko_365d, binance_XPLUSDT_daily_close_before_2025-12-03 |  |
| megaeth | 218 | 2026-04-30 | coingecko_365d |  |
| infinex | 308 | 2026-01-30 | coingecko_365d |  |
| ethos | 57 | 2026-10-08 | coingecko_365d | history truncated: starts 2026-10-08 vs TGE 2026-09-08 |
| monad | 375 | 2025-11-24 | coingecko_365d, bybit_MONUSDT_daily_close_2025-11-24_gapfill |  |
| pump-fun | 507 | 2025-07-14 | coingecko_365d, binance_PUMPUSDT_daily_close_before_2025-12-03, bybit_PUMPUSDT_daily_close_2025-07-14_gapfill | history truncated: starts 2025-07-14 vs TGE 2025-07-12 |
| world-liberty-financial | 458 | 2025-09-01 | coingecko_365d, binance_WLFIUSDT_daily_close_before_2025-12-03 |  |
| solayer | 660 | 2025-02-11 | coingecko_365d, binance_LAYERUSDT_daily_close_before_2025-12-03 |  |
| sahara-ai | 525 | 2025-06-26 | coingecko_365d, binance_SAHARAUSDT_daily_close_before_2025-12-03 |  |
| lombard | 441 | 2025-09-18 | coingecko_365d, binance_BARDUSDT_daily_close_before_2025-12-03 |  |
| falcon-finance | 430 | 2025-09-29 | coingecko_365d, binance_FFUSDT_daily_close_before_2025-12-03 |  |
| momentum | 394 | 2025-11-04 | coingecko_365d, binance_MMTUSDT_daily_close_before_2025-12-03 |  |
| espresso | 295 | 2026-02-12 | coingecko_365d |  |
| theoriq | 353 | 2025-12-16 | coingecko_365d |  |
| boundless | 444 | 2025-09-15 | coingecko_365d, binance_ZKCUSDT_daily_close_before_2025-12-03 |  |
| openmind | 280 | 2026-02-27 | coingecko_365d |  |
| zama | 305 | 2026-02-02 | coingecko_365d |  |
| aztec | 295 | 2026-02-12 | coingecko_365d |  |
| flying-tulip | 284 | 2026-02-23 | coingecko_365d |  |
| usd-ai | 227 | 2026-04-21 | coingecko_365d |  |
| fogo | 323 | 2026-01-15 | coingecko_365d |  |
| yieldbasis | 414 | 2025-10-15 | coingecko_365d, binance_YBUSDT_daily_close_before_2025-12-03 |  |
| sport-fun | 323 | 2026-01-15 | coingecko_365d |  |
| squid | 122 | 2026-08-04 | coingecko_365d |  |
| almanak | 332 | 2025-12-11 | coingecko_365d |  |
| intuition | 366 | 2025-12-03 | coingecko_365d | history truncated: starts 2025-12-03 vs TGE 2025-11-05 |
