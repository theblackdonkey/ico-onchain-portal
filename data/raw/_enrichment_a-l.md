# Second-pass enrichment, slugs a-l (2026-12-02)

Scope: 37 records a-l. Before: 13 without founders, 16 without tokenomics and 5 with partial/incorrect tokenomics (chaingpt 91.6%, fjord-foundry 100.25%, gam3s-gg 1.25%, kingdomx 55.09%, lightlink 5%). After: 1 without founders (futardio-cult), 0 without tokenomics; every a-l record sums to 100% except fjord-foundry (100.25%, because the official Fjord docs publish "~" approximate figures).

## Filled (all URLs are appended to each record's `sources`)
| slug | founders | tokenomics | main sources |
|---|---|---|---|
| almanak | 3 added | 7 buckets | almanak.co token-economy PDF (primary), Tokenomics.com, CoinDesk, RootData, Dealroom |
| assangedao | 7 added | 1 bucket (100% contributors) | assangedao.org (primary), Artnet, AssangeDAO Substack |
| autolayer | 4 added | 8 buckets (sum 99.96, project's own rounding) | AutoLayer Medium "Inside the LAY3R token launch" (primary), Arbitrum LTIPP forum, ChainGPT Pad |
| autonolas | (had 3) | 4 buckets | olas.network/faq (primary) |
| aztec | (had 2) | 10 buckets | AztecProtocol/circulating-supply-api (whitepaper mapping), Tokenomics.com |
| boundless | +2 (RISC Zero founders) | 6 buckets | BingX article reproducing Boundless blog, PANews, Tokenomics.com |
| camelot | 3 pseudonymous | (had 10) | NAUT, Arbitrum forum |
| chaingpt | (had 1) | replaced 11 buckets with 12 official ones | docs.chaingpt.org tokenomics (primary) |
| debridge | (had 2) | 6 buckets | docs.debridge.foundation (primary) |
| earnm | 2 added | 6 buckets | Tokenomics.com, legacy.earnm.com, SEC Mode Mobile filing (founders) |
| espresso | +2 | 8 buckets | Espresso Foundation post on Paragraph (primary), espressosys.com/about |
| ethos | +1 | 8 buckets | Ethos token whitepaper v1.1 (primary), Ethos founders blog post |
| flying-tulip | (had 1) | 2 buckets (derived) | docs.flyingtulip.com, Flying Tulip sale update |
| fogo | 2 added | 9 buckets | fogo.io tokenomics post (primary), CoinGecko Learn |
| fjord-foundry | (had 1) | unchanged, note added | help.fjordfoundry.com |
| gam3s-gg | 2 added | 11 buckets | greenpaper.games.gg (primary), games.gg/Forbes ME |
| galaxy-fight-club | 4 added | (had 9) | GFC whitepaper team page, GFC Medium |
| ink-finance | 2 added | 9 buckets | Ink Finance whitepaper gitbook (founders), Tokenomics.com |
| intuition | (had 1) | 7 buckets | Intuition Medium "TRUST Tokenomics" (primary) |
| iguverse | 2 added | (had 9) | CoinDesk |
| jupiter | 2 added | 5 buckets | meow.bio "JUP: CATS & PIE" (primary), docs.jup.ag, CoinGecko Learn |
| kima-network | (had 3) | 13 buckets | Tokenomics.com, DropsTab, CryptoRank |
| kingdomx | 1 added (COO "Wilson", surname not disclosed) | 9 buckets | HTX listing page (project-provided), Synapse AMA |
| lightlink | (had 2) | 8 buckets | lightlink.io/token and tokenomics blog (primary) |

## Still missing
- futardio-cult: founders. No individual is named anywhere reviewed. Searched: 01Resolved overview and .md, Backable raise page and agents.md (supply split only says "team 5,000,000"), MetaDAO project page, pump.fun page, X account @thefutardiocult. A search summary says it was created or proposed by Proph3t (MetaDAO co-founder), but the only source (blog.metadao.fi) returned 403 and nothing else confirms it, so it was NOT recorded. Reason: team is pseudonymous or anonymous.
- x_or_linkedin is still null for most added founders. I only recorded handles or links that appeared in a source (Ink Finance LinkedIns, Jupiter Meow X, Siong Ong LinkedIn, Bruestle/Retford/Espresso X). A follow-up pass can fill in the rest with a logged-in browser.
- records that already had one or two founders (chaingpt, final, flying-tulip, infinex, intuition, laso-finance, lombard, fjord-foundry, etc.) were not expanded unless noted above.

## Conflicts and judgment calls to review
- chaingpt: the previous record came from ICO Drops (team 10%, reserve 11.25%, KOLs 4.5%, private 2 4.45%). The official ChainGPT docs differ (team 9%, reserve 9.85%, KOLs 6.25%, private B 4.5%, public 9%). Official docs were used and the old numbers were replaced.
- kingdomx: the previous partial list (ICO Drops) was replaced by the allocation the project published on HTX in Feb 2022. IGO/IEO tokens (DAO Maker, Huobi, Gate) fall under the single 1% "IGO" row.
- boundless: official allocation is 31/18/20/3.5/21.5/6 per the project's blog. Tokenomics.com redistributes this into 23.6/18/8.3/5.1 and gives a different Strategic Growth Fund vesting (36 months vs 12 months in the blog). The blog version was used and the discrepancy is noted in the bucket text.
- lightlink: the old record listed an "LBP 5%" bucket; the official table lists "Token Generation Event 6%". The official table was used.
- jupiter: shows the original 2023 allocation. The docs mention a later community-approved supply reduction, which is not reflected in the percentages.
- flying-tulip: there is no conventional allocation. 18.39% is derived (funded capital 183.9M / 0.10 / 10B) and 81.61% is unallocated per the docs. The record flags both as derived.
- assangedao: the official site says 16,593 ETH went into the Clock NFT bid, while the existing record's raise note says 17,422 ETH (total raised). Left unchanged, but worth a check.
- autolayer: the project's blog has two versions of the allocation (pre-TGE: community 25.4%, team 14%...; post-launch Oct 2024: community 20%, ecosystem 25%, team 10%...). The later version was used. The post-launch buckets sum to 99.96%.
- ethos: token is WHUF (record's token_symbol is correct). Sale tokens are non-transferable until 2026-10-08.

## Method
WebSearch for multiple sources per project, then primary pages via curl/WebFetch (project docs, official blogs/Medium, whitepaper PDFs, SEC filing). Tokenomics.com, CryptoRank, DropsTab, RootData and Dealroom were used as secondary cross-checks only. Blocked or unavailable: Blockworks (Cloudflare), CryptoRank news, TheBlock (Cloudflare), GitHub (rate limit), Medium via curl (worked via WebFetch). Scratch files are in /workspace/ico-portal/work_enrich_al/.
