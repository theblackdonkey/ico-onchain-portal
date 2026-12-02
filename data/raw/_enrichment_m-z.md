# Enrichment pass 2: records m-z and digits (47 records) — 2026-12-02

Scope: founders, tokenomics, vesting_summary, total_supply. Every added fact has its URL appended to `sources`; `last_verified` set to 2026-12-02 on edited records.

## Before / after (my half, 47 records)
| Metric | Before | After |
|---|---|---|
| Records without founders | 11 | 1 (superclaw) |
| Records without tokenomics | 12 | 0 |
| Records with tokenomics summing to something other than 100% (±1) | 9 | 1 (welf: 101.66%, see below) |

## Still missing
- **superclaw (founders)**: Backable raise page states "no named, linked team member provided" (disclosure score 2/7); superclaw.org and the @superclaworg X bio (checked via X API) name nobody; 01Resolved page and March 2026 research report only discuss the liquidation vote; CoinCodex has no team. Not found in the sources searched; left empty.

## Conflicts between sources (official kept) and caveats
- **welf**: official docs table sums to ~50.33M tokens against a 50M max supply, so shares add to 101.66%. Shown as printed. CryptoTotem prints Strategic/KOL 1.67% (docs: 1,666,666.67 tokens = 3.33%).
- **okletsplay**: CryptoTotem allocation (community 30, team 18, CEX/liquidity 18, reserve 15.26, private 8.67, ecosystem 4, offering partners 4, public 2.07) conflicts with DropsTab/Chain Broker (30/18/15/12.75/10/6.25/4/4). DropsTab kept (matches the 6.25% public sale already in the record). No official whitepaper found; Medium blocked by Cloudflare, read through Wayback. Vesting for ecosystem and offering partners not found.
- **uprock**: Tokenomics.com/CryptoRank (treasury 15, VC&DAO 4, exchanges&MM 5, token launch 10) vs PANews report of Jupiter's announcement (treasury 10, VC/DAO/angels 10, exchanges 4). Tokenomics.com kept. Official docs only confirm "50% community, 15% team" (via SolanaFloor).
- **overlay-protocol**: total_supply corrected from 100,000,000 to 88,888,888 (official docs; also consistent with $25M FDV at $0.281). Allocation uses the official Aug 2025 Medium post (read via Wayback); Tokenomics.com shows a later post-Binance-Alpha split (listed in vesting_summary).
- **minterest**: total_supply changed from 100,000,000 (inferred earlier) to 65,902,270 per the official April 2024 tokenomics update; the 10 buckets add up exactly to 65,902,270.
- **sanctum**: official filing says 8% LFG pool; a Meteora case study says 100M CLOUD (10%) was offered. 8% (initial target) kept, 10% noted in vesting_summary. The earlier record said 10%; with 10% the list would add up to 102%.
- **spartadex**: original allocation kept (docs via DropsTab, adds the missing DAO 8%). The Medium post of 3 Aug 2024 ("The Troy Event") announced a burn of 60.25M unvested SPARTA; noted in vesting_summary. Official docs.spartadex.io page returned 404.
- **shutter**: 58/22/20 split is from the official blog; the breakdown of the 22% and 20% (brainbot 15, external contributors 7, team 10, others 10) and the vesting come from a community forum thread, not official. Shutter DAO/SHU were deployed by an anonymous community member; brainbot gmbh incubated Shutter Network. Jannik Luhn (lead developer, later Head of Research) was NOT added as a founder because no source calls him one.
- **stable-jack**: names. Avalaunch AMA: "Caesar Julius" is CEO, with a twin brother ("Sextus") and a third co-founder "Solomon". CryptoTotem/LinkedIn list "Ulvi Kağan Dağdeviren", "Ulvi Cihan Dağdeviren" and "Suleyman H.". Mapping Caesar = Ulvi Kağan and Solomon = Suleyman H. is likely but not confirmed in a source, so founders were recorded as Caesar Julius (X @CaesarJulius0, verified via X API), Ulvi Cihan Dağdeviren (LinkedIn post) and "Solomon (Suleyman H.)". Angel round is printed as 8.7% by Avalaunch although 8.6M tokens; printed % kept.
- **mtncapital**: not changed, but RootData says total supply 11,000,000 while the record has 12,899,897 (check; probably includes 1M minted to treasury and liquidity differences).
- **patex**: founders from CoinMarketCap and a KuCoin AMA (Ricardo Da Ros named CEO); the project's own whitepaper does not name the team. Pedro Ribeiro: CMC only. No X handles found.
- **sharky**: tokenomics come from a Coincu review (no official table published). TechFlow says reserve 20% (~8M), which is inconsistent; Coincu's 15% kept. Rea Dulcetta appears as Rea Loretta on LinkedIn/RootData.
- **welf**: Christoph Tunkl added as CEO (non-founder) per CryptoTotem; founders are Welfare Group's founders per welfare.group.
- **usd-ai**: docs pie chart (read from the image) has no ICO slice; the 7% sale is not carved out.
- **storm-trade**: only Denis Vasin is confirmed as co-founder (Hackernoon interview). Tim (CTO), Andrey Kurenkov (COO) are listed by NAUT/CryptoTotem as team, not founders, so were not added.

## Partial-founder additions
momentum (+Jacky Wang, m-safe.io), squid (+Christina "Xtina", Koda; squidrouter.com/about), theoriq (+Arnaud Flament, David Mueller, Ethan Jackson; Theoriq blog), sanctum (+Han Yang, Cleon Wong; Blockworks TTF), plasma (+Christian Angermayer; Tracxn), sport-fun (Adam McIntee X handle). openmind: Boyuan Chen is CTO, not founder per sources, so not added.

## Sites that blocked or failed
Medium (Cloudflare; Wayback used), CryptoRank (Cloudflare), Blockworks Intel app (Vercel checkpoint; the public blockworks.com/token-transparency filings worked), zeusnetwork docs (HTTP 522; Wayback used), icodrops.com (not retried).
