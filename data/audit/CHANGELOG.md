# Audit changelog

Corrections applied on 2026-12-02 (America/Sao_Paulo) from the record-by-record audits in `audit_a-l.json` / `audit_m-z.json`.
Each value change was re-checked against the source listed here before it was applied. Items the audit marked unverifiable, and conflicts that could not be resolved from a reopened source, were not changed; they appear as `data_notes` entries (shown on the project page under "Data notes").

Format: slug | field | old → new | source.

## Schema changes (all optional fields, backward compatible)

- `sale_price_kind`: fixed | lbp_average | lbp_close | curve_floor | derived | clearing. ROI is always computed against `sale_price_usd`; for LBPs the average price is used when a source gives it.
- `sale_price_alt`: other reference prices `[{kind, usd, note}]` (LBP close, tiers, curve ceiling).
- `tokens_offered` (offer size) separate from `tokens_sold` (actually sold).
- `supply_at_sale` (basis of FDV at sale) separate from `total_supply` (current supply).
- `chain` = canonical token chain name (validated; non-canonical names warn); `sale_chain` = where the sale settled when different.
- `price_source` override per record (geckoterminal pool | llama key | none), honoured by `scripts/refresh_prices.mjs`.
- `data_notes`: audit caveats shown on the project page.
- `current_status` now validated: active | dead | unknown | liquidated | merged | sunset.
- New `scripts/price_sanity.mjs` (monthly): last series price vs GeckoTerminal, flags > 3x in `data/report.md`.

## Records a–l and 1609sat (111 entries)

| slug | field | old | new | source |
| --- | --- | --- | --- | --- |
| almanak | current_status | "active" | "sunset" | https://app.almanak.co/sunset |
| almanak | data_notes |  | "The Almanak platform was sunset: Edge, Build and Strategy deployments are no longer active and users withdraw funds from their own Safe ... | https://app.almanak.co/sunset |
| assangedao | governance_notes | "Funds held by the DAO and used to bid on the Pak x Assange NFT; JUSTICE described as governance token. Exact governance stack (Snapshot/... | "JUSTICE holders vote on Snapshot after forum discussion; the treasury is a Safe (assangedao.eth, 0x7BE99ca4E6893ef57cf349ab56307628100fe... | https://assangedao.org/ |
| assangedao | total_supply | null | 16899186900 | https://etherscan.io/token/0x59d1e836f7b7210a978b25a855085cc46fd090b5 |
| assangedao | timeline |  | {"date": "2022-02-09", "event": "Wins the Pak x Assange \"Clock\" NFT auction with a 16,593 ETH bid (~$52.85M)"} | https://assangedao.org/ |
| assangedao | data_notes |  | "Raise of ~$54M is the 17,422 ETH collected (press); the official site gives 16,593 ETH (~$52.85M) as the winning Clock bid. Issuance was... | https://assangedao.org/ |
| autolayer | data_notes |  | "FDV at sale ($20.8M) does not equal sale price × total supply ($0.65 × 30M = $19.5M); the source of the gap is unconfirmed. Community bu... | https://pad.chaingpt.org/pools/autolayer-160 |
| avici | x_handle | "AviciMoney" | "avici" | https://api.coingecko.com/api/v3/coins/avici |
| aztec | sale_price_usd | null | 0.0473 | https://sale.aztec.network/auction?view=auction |
| aztec | sale_price_kind | null | "clearing" | https://sale.aztec.network/auction?view=auction |
| aztec | raise_amount_usd | 61300000 | 59134790 | https://sale.aztec.network/auction?view=auction |
| aztec | fdv_at_sale_usd | null | 489660000 | https://sale.aztec.network/auction?view=auction |
| aztec | sale_start | "2025-12-02" | "2025-11-13" | https://sale.aztec.network/auction?view=auction |
| aztec | timeline[2025-12-06] | Auction closes ~59% above floor, 19,476 ETH | Auction closes 63% above floor: 19,388.46 ETH ($59.1M at $3,050/ETH) from 16,741 bidders; clearing price 0.00001551 ETH ($0.0473) | https://sale.aztec.network/auction?view=auction |
| aztec | timeline |  | {"date": "2025-11-13", "event": "CCA auction contract live (Ethereum block 23,790,741)"} | https://sale.aztec.network/auction?view=auction |
| aztec | founders | [{"name": "Zac Williamson", "role": "Co-founder & CEO", "x_or_linkedin": null}, {"name": "Joe Andrews", "role": "Co-founder", "x_or_linke... | [{"name": "Joe Andrews", "role": "Co-founder & CEO (Aztec Labs)", "x_or_linkedin": null}, {"name": "Zac Williamson", "role": "Co-founder"... | https://aztec-labs.com/team |
| aztec | data_notes |  | "Sale ran from block 23,790,741 (2025-11-13) to 23,955,276 (2025-12-06); the public bidding phase opened 2025-12-02. USD values use the f... | https://sale.aztec.network/auction?view=auction |
| aztec | data_notes |  | "In a continuous clearing auction bids are filled block by block, so many bidders paid less than the final clearing price; raise / cleari... | https://blog.uniswap.org/aztec-cca |
| boundless | tokens_offered | null | 13790000 | https://www.blockmedia.co.kr/archives/971679 |
| boundless | chain | "Base" | "Ethereum" | https://api.coingecko.com/api/v3/coins/boundless |
| boundless | sale_chain | null | "Base" | https://api.coingecko.com/api/v3/coins/boundless |
| boundless | data_notes |  | "The $4M / 13.79M ZKC figures are the original offer. Blockmedia reported $71.5M committed and the sale expanded about 3.4x to over $13.7... | https://www.blockmedia.co.kr/archives/971679 |
| camelot | current_status | "active" | "merged" | https://www.kucoin.com/news/flash/camelot-and-cypher-merge-as-frontier-shift-to-uniswap-v4-infrastructure |
| camelot | timeline |  | {"date": "2026-09-22", "event": "Camelot and Cypher merge under the Frontier brand, moving to Uniswap v4 infrastructure"} | https://www.kucoin.com/news/flash/camelot-and-cypher-merge-as-frontier-shift-to-uniswap-v4-infrastructure |
| camelot | data_notes |  | "Camelot merged with Cypher into Frontier in September 2026 (@camelotdex now points to @FrontierLaunch). The price series has a 21-day ga... | https://www.kucoin.com/news/flash/camelot-and-cypher-merge-as-frontier-shift-to-uniswap-v4-infrastructure |
| camelot | sale_price_kind | null | "derived" | (structural) |
| chaingpt | data_notes |  | "The docs describe a DAO Governance section with CGPTvp voting power from staking and a 9% DAO bucket (54-month vesting); whether token v... | https://docs.chaingpt.org/our-ecosystem/cgpt-utility-token/tokenomics |
| credible-finance | tokenomics[Additional Allocation Vault] | {"bucket": "Additional Allocation Vault", "pct": 23.08, "vesting": "Held in a DAO-controlled vault; release requires decision-market appr... | {"bucket": "Prior investors", "pct": 23.08, "vesting": "5,230,709 CRED; 3-year linear vest with 1-year cliff"} | https://metadao.com/companies/credible |
| debridge | tokens_offered | null | 200000000 | https://solanafloor.com/news/debridge-alpha-vault-dbr-airdrop-claim-token-listing-here-what-you-need-know |
| debridge | tokens_sold | 200000000 | 114800000 | https://solanafloor.com/news/debridge-alpha-vault-dbr-airdrop-claim-token-listing-here-what-you-need-know |
| debridge | data_notes |  | "The Alpha Vault offered 200M DBR at $0.025; deposits of $2.87M (57% of the pool) mean about 114.8M DBR sold, with unused tokens returned... | https://solanafloor.com/news/debridge-alpha-vault-dbr-airdrop-claim-token-listing-here-what-you-need-know |
| debridge | data_notes |  | "The launch post describes DBR as the governance token, with DBR staking for DAO votes to come later and the Ecosystem bucket held in a g... | https://debridge.foundation/blog/debridge-launches-dbr-and-airdrops-to-491-000-wallets/ |
| earnm | chain | null | "Polygon" | https://blog.earnm.com/all-posts/staying-safe-with-official-earnm-links-addresses |
| earnm | token_chains | [] | ["Polygon", "Ethereum", "Base", "Arbitrum"] | https://blog.earnm.com/all-posts/staying-safe-with-official-earnm-links-addresses |
| earnm | contract_address | null | "0xaeb3DD897Ade187B9F9e4c491Bc7A81F69F7093E" | https://blog.earnm.com/all-posts/staying-safe-with-official-earnm-links-addresses |
| earnm | website | null | "https://www.earnm.com/" | https://blog.earnm.com/all-posts/staying-safe-with-official-earnm-links-addresses |
| earnm | x_handle | null | "earnmrewards" | https://blog.earnm.com/all-posts/staying-safe-with-official-earnm-links-addresses |
| earnm | price_source | null | {"provider": "llama", "key": "polygon:0xaeb3DD897Ade187B9F9e4c491Bc7A81F69F7093E", "note": "no CoinGecko listing; DefiLlama prices the Po... | https://coins.llama.fi/prices/first/polygon:0xaeb3DD897Ade187B9F9e4c491Bc7A81F69F7093E |
| espresso | sale_price_usd | null | 0.1114 | https://paragraph.com/@espressofndn/espresso-s-community-token-sale-oversubscribed-and-building-for-the-long-term |
| espresso | sale_price_kind | null | "derived" | https://paragraph.com/@espressofndn/espresso-s-community-token-sale-oversubscribed-and-building-for-the-long-term |
| espresso | fdv_at_sale_usd | null | 400000000 | https://paragraph.com/@espressofndn/espresso-s-community-token-sale-oversubscribed-and-building-for-the-long-term |
| espresso | tokens_sold | null | 35900000 | https://paragraph.com/@espressofndn/espresso-s-community-token-sale-oversubscribed-and-building-for-the-long-term |
| espresso | chain | "Base" | "Ethereum" | https://api.coingecko.com/api/v3/coins/espresso |
| espresso | sale_chain | null | "Base" | https://api.coingecko.com/api/v3/coins/espresso |
| espresso | governance_notes | null | "The Espresso Foundation decides on the 24.81% future-incentives allocation and runs the 15% foundation-operations bucket; no token votin... | https://paragraph.com/@espressofndn/esp-introducing-the-espresso-token |
| espresso | data_notes |  | "Sale price derived from the official example ($7,000 allocation = 62,825 ESP, i.e. $0.1114, about $400M FDV on 3.59B supply); tokens sol... | https://paragraph.com/@espressofndn/espresso-s-community-token-sale-oversubscribed-and-building-for-the-long-term |
| falcon-finance | x_handle | "FalconStable" | "falconfinance" | https://falcon.finance/ |
| falcon-finance | tokenomics[Team & early contributors] | {"bucket": "Team & early contributors", "pct": 20, "vesting": null} | {"bucket": "Team & early contributors", "pct": 20, "vesting": "1-year cliff, then 3-year vesting"} | https://docs.falcon.finance/ff-token/ff-tokenomics/ |
| falcon-finance | tokenomics[Investors] | {"bucket": "Investors", "pct": 4.5, "vesting": null} | {"bucket": "Investors", "pct": 4.5, "vesting": "1-year cliff, then 3-year vesting"} | https://docs.falcon.finance/ff-token/ff-tokenomics/ |
| falcon-finance | governance_notes | null | "FF is the governance token; sFF holder governance (proposals and voting) is marked \"Coming Soon\" in the docs, so no token voting is li... | https://docs.falcon.finance/sff-token/governance/ |
| falcon-finance | sale_price_alt | null | [{"kind": "fixed", "usd": 0.045, "note": "Tier 2 ($450M FDV, all KYC-verified users)"}] | https://falcon.finance/news/falcon-finance-ff-community-sale-on-buidlpad |
| falcon-finance | data_notes |  | "Sale had two tiers: $0.035 (Tier 1, $350M FDV) and $0.045 (Tier 2, $450M FDV); price, FDV and ROI use Tier 1." | https://falcon.finance/news/falcon-finance-ff-community-sale-on-buidlpad |
| falcon-finance | chain | "Ethereum / BNB Chain (Buidlpad)" | "Ethereum" | https://falcon.finance/news/falcon-finance-ff-community-sale-on-buidlpad |
| falcon-finance | sale_chain | null | "BNB Chain / Ethereum (Buidlpad)" | https://falcon.finance/news/falcon-finance-ff-community-sale-on-buidlpad |
| fjord-foundry | sale_price_kind | null | "lbp_close" | https://www.dlnews.com/articles/defi/fjord-foundry-raises-15-million-in-fjo-token-sale/ |
| fjord-foundry | data_notes |  | "$2.32 is the LBP closing price; raise / tokens gives about $2.05, and DL News reports buyers paid $2.36 to $5.99 on average, so 7.5M may... | https://www.dlnews.com/articles/defi/fjord-foundry-raises-15-million-in-fjo-token-sale/ |
| flying-tulip | raise_amount_usd | 183897578.66 | 100385809 | https://blog.flyingtulip.com/flying-tulip-sale-update/ |
| flying-tulip | summary_en | "Flying Tulip is Andre Cronje's full-stack on-chain exchange (spot, derivatives, lending, ftUSD stablecoin). FT was sold at $0.10 ($1B FD... | "Flying Tulip is Andre Cronje's full-stack on-chain exchange (spot, derivatives, lending, ftUSD stablecoin). FT was sold at $0.10 ($1B FD... | https://blog.flyingtulip.com/flying-tulip-sale-update/ |
| flying-tulip | data_notes |  | "Raise counts the community and public rounds only (as of 2026-02-20, public sale still open); total funded capital including $83.5M priv... | https://blog.flyingtulip.com/flying-tulip-sale-update/ |
| fogo | chain | "BNB Chain (Binance Wallet / PancakeSwap)" | "Fogo" | https://api.coingecko.com/api/v3/coins/fogo |
| fogo | sale_chain | null | "BNB Chain (Binance Wallet Prime Sale)" | https://api.coingecko.com/api/v3/coins/fogo |
| fogo | summary_en | "Fogo is a high-speed SVM Layer 1 aimed at trading. It cancelled a $20M presale and instead sold 2% of supply through an on-chain Binance... | "Fogo is a high-speed SVM Layer 1 aimed at trading. It cancelled a planned $20M presale on Echo/Sonar and instead sold 2% of supply throu... | (structural) |
| futardio-cult | supply_at_sale | null | 17900000 | https://www.01resolved.com/ai/projects/futardio-cult.md |
| futardio-cult | total_supply | 17900000 | 26799829 | https://api.mainnet-beta.solana.com |
| futardio-cult | timeline |  | {"date": "2026-03-10", "event": "Burn of 5M tokens and +0.5M mint (performance package 2)"} | https://www.01resolved.com/ai/projects/futardio-cult.md |
| futardio-cult | timeline |  | {"date": "2026-11-29", "event": "+13.39M token mint; supply 26.8M"} | https://www.01resolved.com/ai/projects/futardio-cult.md |
| futardio-cult | data_notes |  | "Supply changed after the sale (mints on 2026-03-10 and 2026-11-29, 5M burned); tokenomics and FDV at sale are launch-time figures." | https://www.01resolved.com/ai/projects/futardio-cult.md |
| galaxy-fight-club | tokenomics[Team] | {"bucket": "Team", "pct": 20, "vesting": null} | {"bucket": "Team", "pct": 20, "vesting": "6-month lock-up, then 36 months vesting"} | https://whitepaper.galaxyfightclub.com/economy/usdgcoin/tokenomics |
| galaxy-fight-club | tokenomics[Advisory] | {"bucket": "Advisory", "pct": 1.5, "vesting": null} | {"bucket": "Advisory", "pct": 1.5, "vesting": "6-month lock-up, then 36 months vesting"} | https://whitepaper.galaxyfightclub.com/economy/usdgcoin/tokenomics |
| galaxy-fight-club | founders[Ado].role | Founder (pseudonymous; leads business and marketing) | Marketing & Partnership (core team; no founder title on the team page) | https://whitepaper.galaxyfightclub.com/team |
| galaxy-fight-club | data_notes |  | "The whitepaper lists 6,000,000 GCOIN offered in the public sale at $0.50; the record (4M, $2M) may cover the Polkastarter round only. Th... | https://whitepaper.galaxyfightclub.com/economy/usdgcoin/tokenomics |
| gam3s-gg | fdv_at_sale_usd | null | 40000000 | https://icodrops.com/gam3s-gg/ |
| gam3s-gg | data_notes |  | "FDV at sale = $0.04 × 1B supply. @GAM3Sgg_ was not found on X. The price series has gaps and a 6x one-day drop on 2026-07-14 after a gap." | (audit note) |
| iguverse | data_notes |  | "Price data stops on 2025-02-20 and the token is no longer listed on CoinGecko; status left as unknown." | (audit note) |
| infinex | sale_price_usd | null | 0.009999 | https://infinex.xyz/news/sonar-sale-is-here |
| infinex | sale_price_kind | null | "fixed" | https://infinex.xyz/news/sonar-sale-is-here |
| infinex | tokenomics[Patron sale] | {"bucket": "Patron sale", "pct": 44.04, "vesting": null} | {"bucket": "Patron sale", "pct": 44.04, "vesting": "Unlocked Patrons: 100,000 INX each at TGE; locked Patrons ($125M FDV tier): 12-month ... | https://infinex.xyz/news/road-to-inx-tge |
| infinex | tokenomics[Team] | {"bucket": "Team", "pct": 20, "vesting": null} | {"bucket": "Team", "pct": 20, "vesting": "Locked until Oct 2026"} | https://infinex.xyz/news/road-to-inx-tge |
| infinex | tokenomics[Treasury] | {"bucket": "Treasury", "pct": 16.2, "vesting": null} | {"bucket": "Treasury", "pct": 16.2, "vesting": "Fully unlocked at TGE"} | https://infinex.xyz/news/road-to-inx-tge |
| infinex | tokenomics[Craterun vouchers (up to)] | {"bucket": "Craterun vouchers (up to)", "pct": 10, "vesting": null} | {"bucket": "Craterun vouchers (up to)", "pct": 10, "vesting": "Claimable as vouchers are redeemed; vouchers expire 2027-01-30"} | https://infinex.xyz/news/road-to-inx-tge |
| infinex | tokenomics[Sonar sale] | {"bucket": "Sonar sale", "pct": 5, "vesting": "1-year lock; paid early-unlock option"} | {"bucket": "Sonar sale", "pct": 5, "vesting": "Locked 12 months from TGE (unlock 2027-01-30); paid early-unlock option"} | https://infinex.xyz/news/road-to-inx-tge |
| infinex | tokenomics[Previous incentives] | {"bucket": "Previous incentives", "pct": 4.76, "vesting": null} | {"bucket": "Previous incentives", "pct": 4.76, "vesting": "Fully unlocked at TGE"} | https://infinex.xyz/news/road-to-inx-tge |
| infinex | data_notes |  | "At TGE (2026-01-30) all Patron NFT benefits moved to INX, so governance notes based on Patron NFTs may be out of date." | https://infinex.xyz/news/road-to-inx-tge |
| intuition | chain | "Ethereum" | "Base" | https://api.coingecko.com/api/v3/coins/intuition |
| intuition | data_notes |  | "Price and FDV are CoinList terms ($0.075 vested, $0.085 unlocked) while the raise ($900,481) is the Legion round (13,333,333 TRUST, ~$0.... | https://legion.cc/llms.txt |
| jupiter | supply_at_sale | null | 10000000000 | https://api.coingecko.com/api/v3/coins/jupiter-exchange-solana |
| jupiter | total_supply | 10000000000 | 6861485487 | https://api.coingecko.com/api/v3/coins/jupiter-exchange-solana |
| jupiter | sale_price_kind | null | "curve_floor" | (structural) |
| jupiter | data_notes |  | "JUP was sold through a single-sided DLMM launch pool with prices from $0.4032 to $0.6987; $0.4032 is the floor. Total supply was cut fro... | https://meteoraag.medium.com/dlmm-case-study-the-jup-launch-cf1d34d366a9 |
| jurassic-finance | supply_at_sale | null | 25800000 | https://www.01resolved.com/ai/projects/jurassic-finance.md |
| jurassic-finance | total_supply | 25800000 | 37798399 | https://api.mainnet-beta.solana.com |
| jurassic-finance | timeline |  | {"date": "2026-11-14", "event": "+12M token mint; supply 37.8M"} | https://www.01resolved.com/ai/projects/jurassic-finance.md |
| jurassic-finance | data_notes |  | "Tokenomics and FDV at sale are launch-time figures; a 12M mint on 2026-11-14 raised supply to 37.8M." | https://www.01resolved.com/ai/projects/jurassic-finance.md |
| kima-network | tge_date | null | "2024-11-26" | https://ourcryptotalk.com/news/kima-network-announces-tge-on-november-26th |
| kingdomx | raise_amount_usd | 260400 | 150000 | https://medium.com/@kingdomxgame/announcing-sho-on-dao-maker-and-igo-on-gamestarter-f7e4398cce3d |
| kingdomx | tokens_sold | 21700000 | 12500000 | https://medium.com/@kingdomxgame/announcing-sho-on-dao-maker-and-igo-on-gamestarter-f7e4398cce3d |
| kingdomx | sale_start | null | "2022-02-02" | https://medium.com/@kingdomxgame/announcing-sho-on-dao-maker-and-igo-on-gamestarter-f7e4398cce3d |
| kingdomx | sale_end | "2022-02" | "2022-02-06" | https://medium.com/@kingdomxgame/announcing-sho-on-dao-maker-and-igo-on-gamestarter-f7e4398cce3d |
| kingdomx | data_notes |  | "Official allocation: 12.5M KT at $0.012 across DAO Maker ($115K + $5K community round, merit round Feb 2-4, 2022) and Gamestarter ($30K,... | https://medium.com/@kingdomxgame/announcing-sho-on-dao-maker-and-igo-on-gamestarter-f7e4398cce3d |
| laso-finance | x_handle | null | "LasoFinance" | https://api.coingecko.com/api/v3/coins/laso-finance |
| lightlink | sale_price_usd | 0.209 | 0.106 | https://blockapex.io/lightlink-case-study/ |
| lightlink | sale_price_kind | null | "lbp_average" | https://blockapex.io/lightlink-case-study/ |
| lightlink | sale_price_alt | null | [{"kind": "lbp_close", "usd": 0.209, "note": "final on-chain LBP price"}] | https://blockapex.io/lightlink-case-study/ |
| lightlink | tokenomics[Ecosystem Growth Fund] | {"bucket": "Ecosystem Growth Fund", "pct": 40, "vesting": "2 months after TGE, then linear over 60 months"} | {"bucket": "Ecosystem Growth Fund", "pct": 40, "vesting": "2% initial unlock, no lock-up, 60 months vesting"} | https://lightlink.io/token |
| lightlink | tokenomics[Token Generation Event (public LBP on Fjord Foundry)] | {"bucket": "Token Generation Event (public LBP on Fjord Foundry)", "pct": 6, "vesting": "Variable; LBP tokens fully unlocked at TGE, unso... | {"bucket": "Token Generation Event (incl. the 5% Fjord LBP)", "pct": 6, "vesting": "Variable; LBP tokens fully unlocked at TGE, unsold LB... | https://lightlink.io/token |
| lightlink | data_notes |  | "Sale price is the LBP average ($5.28M raised / 49.82M LL ≈ $0.106); the LBP closed at ~$0.209, and FDV at sale ($209M) uses the closing ... | https://blockapex.io/lightlink-case-study/ |
| lombard | sale_price_usd | 0.675 | 0.45 | https://www.lombard.finance/blog/lombard-announces-bard-and-pre-launch-community-sale/ |
| lombard | sale_price_kind | null | "fixed" | https://www.lombard.finance/blog/lombard-announces-bard-and-pre-launch-community-sale/ |
| lombard | chain | "Ethereum / BNB Chain (Buidlpad; paid in USD, LBTC, BNB)" | "Ethereum" | https://www.lombard.finance/blog/lombard-announces-bard-and-pre-launch-community-sale/ |
| lombard | sale_chain | null | "BNB Chain / Ethereum (Buidlpad; paid in USD1, BNB, LBTC)" | https://www.lombard.finance/blog/lombard-announces-bard-and-pre-launch-community-sale/ |
| lombard | data_notes |  | "Official terms: $6.75M round, 1.5% of supply (15M BARD), $450M FDV, which gives $0.45 per BARD; the earlier $0.675 came from an aggregat... | https://www.lombard.finance/blog/lombard-announces-bard-and-pre-launch-community-sale/ |

## Records m–z (119 entries)

| slug | field | old | new | source |
| --- | --- | --- | --- | --- |
| megaeth | founders | [{"name": "Lei Yang", "role": "Co-founder & CTO", "x_or_linkedin": null}, {"name": "Shuyao Kong", "role": "Co-founder & CBO", "x_or_linke... | [{"name": "Yilong Li", "role": "Co-founder & CEO", "x_or_linkedin": null}, {"name": "Lei Yang", "role": "Co-founder & CTO", "x_or_linkedi... | https://megaeth-co.gitbook.io/mega-docs/introduction/megalabs |
| megaeth | chain | "Ethereum" | "MegaETH" | https://api.coingecko.com/api/v3/coins/megaeth |
| megaeth | sale_chain | null | "Ethereum" | https://api.coingecko.com/api/v3/coins/megaeth |
| minterest | sale_price_usd | 2.208 | 5.29 | https://minterest.com/blog/minterest-allocation-event-concluded/ |
| minterest | sale_price_kind | null | "lbp_average" | https://minterest.com/blog/minterest-allocation-event-concluded/ |
| minterest | sale_price_alt | null | [{"kind": "fixed", "usd": 3.21, "note": "Community allocation event (CAE) participants received MNT at the lowest average price of $3.21"}] | https://minterest.com/blog/minterest-allocation-event-concluded/ |
| minterest | tokens_offered | null | 2500000 | https://minterest.com/blog/minterest-lbp-token-event/ |
| minterest | tokens_sold | 2500000 | null | https://minterest.com/blog/minterest-lbp-token-event/ |
| minterest | supply_at_sale | null | 100000000 | https://minterest.com/blog/minterest-lbp-token-event/ |
| minterest | fdv_at_sale_usd | null | 514000000 | https://minterest.com/blog/minterest-post-lbp-announcement/ |
| minterest | data_notes |  | "Sold as MNT in the Feb 2022 LBP (2.5M MNT pool = 2.5% of a 100M supply); CoinGecko now lists the token as MINTY with a 65.9M max supply.... | https://minterest.com/blog/minterest-allocation-event-concluded/ |
| minterest | data_notes |  | "No free price history: CoinGecko and DefiLlama return no prices for this token, so there is no chart or ROI." | https://api.coingecko.com/api/v3/coins/minterest |
| momentum | sale_start | null | "2025-10-27" | https://decrypt.co/343773/momentum-ignites-the-next-wave-of-defi-on-sui-mmt-community-offering-goes-live-on-buidlpad |
| momentum | sale_price_kind | null | "derived" | https://decrypt.co/343773/momentum-ignites-the-next-wave-of-defi-on-sui-mmt-community-offering-goes-live-on-buidlpad |
| momentum | sale_price_alt | null | [{"kind": "fixed", "usd": 0.25, "note": "Tier 1 ($250M FDV, Buidlpad HODL stakers)"}, {"kind": "fixed", "usd": 0.35, "note": "Tier 2 ($35... | https://decrypt.co/343773/momentum-ignites-the-next-wave-of-defi-on-sui-mmt-community-offering-goes-live-on-buidlpad |
| momentum | data_notes |  | "The $0.30 sale price is a blended figure used by trackers; the official offering had two tiers, $0.25 (Tier 1) and $0.35 (Tier 2). Gover... | https://decrypt.co/343773/momentum-ignites-the-next-wave-of-defi-on-sui-mmt-community-offering-goes-live-on-buidlpad |
| monad | chain | "Coinbase (USDC, custodial platform; tokens distributed on Monad)" | "Monad" | https://www.coinbase.com/token-sales/monad |
| monad | sale_chain | null | "Coinbase Token Sales (custodial USDC platform)" | https://www.coinbase.com/token-sales/monad |
| monad | data_notes |  | "Tokenomics buckets sum to 99.95% because of rounding in the official breakdown." | (audit note) |
| moondao | founders | [{"name": "Pablo (first name as cited)", "role": "Co-founder", "x_or_linkedin": null}, {"name": "Kori (first name as cited)", "role": "Co... | [{"name": "Pablo Moncada-Larrotiz", "role": "Co-founder", "x_or_linkedin": null}, {"name": "Kori Rogers", "role": "Co-founder", "x_or_lin... | https://docs.juicebox.money/blog/moondao-highlight/ |
| moondao | raise_amount_usd | 8300000 | 8100000 | https://docs.juicebox.money/blog/moondao-highlight/ |
| moondao | sale_start | "2021-12" | "2021-12-17" | https://docs.juicebox.money/blog/moondao-highlight/ |
| moondao | sale_end | null | "2022-01" | https://docs.juicebox.money/blog/moondao-highlight/ |
| moondao | data_notes |  | "Juicebox: over 2,600 ETH (~$8.1M) raised by the end of January 2022; the project was created on December 17, 2021." | https://docs.juicebox.money/blog/moondao-highlight/ |
| mori-finance | coingecko_id | null | "mori-finance-2" | https://api.coingecko.com/api/v3/coins/mori-finance-2 |
| mori-finance | website | null | "https://mori.finance/" | https://api.coingecko.com/api/v3/coins/mori-finance-2 |
| mtncapital | data_notes |  | "Open conflict on supply: the mtnDAO announcement relayed by PANews (2025-03-20) says 10M MTN sold plus 1M minted to the treasury for liq... | https://www.panews.io/articles/57tggm69 |
| mtncapital | data_notes |  | "Price chart covers only May 7 to Jun 8, 2025 (GeckoTerminal pools); earlier and later trading is not available from a free source." | (audit note) |
| mtncapital | confidence | "high" | "medium" | https://www.panews.io/articles/57tggm69 |
| nostra | sale_price_usd | 0.21765 | 0.1788 | https://app.fjordfoundry.com/token-sales/0xe9C6FACC1205565d0625407EB55d0236B411730d |
| nostra | sale_price_kind | null | "lbp_average" | https://app.fjordfoundry.com/token-sales/0xe9C6FACC1205565d0625407EB55d0236B411730d |
| nostra | sale_price_alt | null | [{"kind": "lbp_close", "usd": 0.21765, "note": "LBP closing price (Fjord lastPrice)"}] | https://app.fjordfoundry.com/token-sales/0xe9C6FACC1205565d0625407EB55d0236B411730d |
| nostra | supply_at_sale | null | 100000000 | https://app.fjordfoundry.com/token-sales/0xe9C6FACC1205565d0625407EB55d0236B411730d |
| nostra | fdv_at_sale_usd | 21010000 | 21765000 | https://app.fjordfoundry.com/token-sales/0xe9C6FACC1205565d0625407EB55d0236B411730d |
| nostra | data_notes |  | "Sale price is the LBP average ($974,796 raised / 5,452,944 NSTR); FDV at sale uses the LBP closing price of $0.21765. The public LBP tok... | https://app.fjordfoundry.com/token-sales/0xe9C6FACC1205565d0625407EB55d0236B411730d |
| okletsplay | data_notes |  | "Sale figures come only from ICO Drops; no official site, chain, contract or price feed was found." | https://icodrops.com/okletsplay/ |
| omnipair | supply_at_sale | null | 12000480 | https://api.mainnet-beta.solana.com |
| omnipair | total_supply | 12000480 | 13799973 | https://api.mainnet-beta.solana.com |
| omnipair | data_notes |  | "Supply grew from 12,000,480 at launch to 13,799,973 (Solana getTokenSupply, 2026-12-02) after a later strategic mint; tokenomics percent... | (audit note) |
| openmind | chain | "Base" | "Ethereum" | https://api.coingecko.com/api/v3/coins/robo-token-2 |
| openmind | sale_chain | null | "Base" | https://api.coingecko.com/api/v3/coins/robo-token-2 |
| openmind | data_notes |  | "Recorded contract 0x32b4…f36e is the Ethereum deployment; the Base contract is 0x407a5fb66cb1b3d50004f7091c08a27b42ba6d6f. Raise not sta... | https://api.coingecko.com/api/v3/coins/robo-token-2 |
| overlay-protocol | sale_start | null | "2025-01-13" | https://app.fjordfoundry.com/token-sales/0x8c5718a7ea0B91385e674fae8Be9161A6d8d27bF |
| overlay-protocol | chain | null | "BNB Chain" | https://api.geckoterminal.com/api/v2/networks/bsc/tokens/0x1f34c87ded863fe3a3cd76fac8ada9608137c8c3 |
| overlay-protocol | sale_chain | null | "Arbitrum" | https://app.fjordfoundry.com/token-sales/0x8c5718a7ea0B91385e674fae8Be9161A6d8d27bF |
| overlay-protocol | tge_date | "2025-04-30" | "2025-08-14" | https://app.tokenomics.com/tokenomics/overlay-protocol |
| overlay-protocol | data_notes |  | "TGE 2025-08-14 per Tokenomics.com, consistent with the CoinGecko ATH date and the start of the price series. Tokenomics buckets follow t... | https://app.tokenomics.com/tokenomics/overlay-protocol |
| p2p-protocol | x_handle | "P2Pdotme" | "p2pdotfound" | https://api.coingecko.com/api/v3/coins/p2p-protocol |
| p2p-protocol | data_notes |  | "Only Sheldon is confirmed as founder/CEO in a primary source (Solana Ownership podcast); the other pseudonyms are unconfirmed. @P2Pdotme... | (audit note) |
| patex | sale_start | null | "2024-02-28" | https://daomaker.com/company/patex |
| patex | data_notes |  | "Website, X handle, chain and contract were not found in a primary source; no price feed." | https://daomaker.com/company/patex |
| paystream | launchpad_url | "https://icodrops.com/paystream/" | "https://metadao.fi/companies/paystream" | https://metadao.fi/companies/paystream |
| paystream | data_notes |  | "After the 2026-09-08 liquidation the price series is noisy (7x day-to-day swings) and ends 2026-10-15; treat post-liquidation prices as ... | (audit note) |
| plasma | data_notes |  | "XPL is the native gas token of the Plasma chain, so there is no contract address. The sale ended 2025-07-28 after deposits opened in Jun... | https://www.plasma.org/company/blog/announcing-the-xpl-public-sale-using-sonar-by-echo |
| pump-fun | tokens_offered | null | 150000000000 | https://www.dlnews.com/articles/markets/pumpfun-ico-raise-500m-minutes-token-allocation-scale-back/ |
| pump-fun | tokens_sold | 150000000000 | 125000000000 | https://www.dlnews.com/articles/markets/pumpfun-ico-raise-500m-minutes-token-allocation-scale-back/ |
| pump-fun | raise_amount_usd | 600000000 | 500000000 | https://www.dlnews.com/articles/markets/pumpfun-ico-raise-500m-minutes-token-allocation-scale-back/ |
| pump-fun | data_notes |  | "Pump.fun had announced 150B PUMP for the public sale at $0.004 ($600M); the live dashboard showed 125B sold for $500M (DL News). Some ou... | https://www.dlnews.com/articles/markets/pumpfun-ico-raise-500m-minutes-token-allocation-scale-back/ |
| ranger-finance | sale_end | "2026-01-06" | "2026-01-10" | https://en.theblockbeats.news/news/60817 |
| ranger-finance | tge_date | "2026-01-06" | "2026-01-10" | https://en.theblockbeats.news/news/60817 |
| ranger-finance | supply_at_sale | null | 25625000 | https://en.theblockbeats.news/news/60817 |
| ranger-finance | total_supply | 25627883 | 4658907 | https://api.mainnet-beta.solana.com |
| ranger-finance | tokenomics[Investor] | {"bucket": "Investor", "pct": 20, "vesting": "Pre-existing investors; terms per project disclosure (see sources)"} | {"bucket": "Investors", "pct": 17.0, "vesting": "4,356,250 RNGR, linear over 24 months"} | https://en.theblockbeats.news/news/60817 |
| ranger-finance | coingecko_id | "ranger" | null | https://api.coingecko.com/api/v3/coins/ranger |
| ranger-finance | price_source | null | {"provider": "llama", "key": "solana:RNGRtJMbCveqCp7AC6U95KmrdKecFckaJZiWbPGmeta", "note": "CoinGecko id \"ranger\" returns 404; DefiLlam... | https://coins.llama.fi/prices/first/solana:RNGRtJMbCveqCp7AC6U95KmrdKecFckaJZiWbPGmeta |
| ranger-finance | data_notes |  | "Announced supply 25,625,000 (10M ICO, 4,356,250 investors, 7.6M team, 768,750 ambassadors, ~2.9M liquidity); on-chain supply is 4,658,90... | https://en.theblockbeats.news/news/60817 |
| ranger-finance | tokenomics[+Ambassadors & ecosystem partners] |  | {"pct": 3.0, "vesting": "768,750 RNGR: 25% at TGE, rest linear over 6 months"} | https://en.theblockbeats.news/news/60817 |
| rip-cars | supply_at_sale | null | 25799794 | https://www.01resolved.com/rip-cars/overview |
| rip-cars | total_supply | 25799794 | 38699547 | https://api.mainnet-beta.solana.com |
| rip-cars | data_notes |  | "On-chain supply is 38,699,547 (2026-12-02) after the proposal to sell up to 12.9M CARS (2026-09-28); FDV at sale and tokenomics are laun... | https://www.01resolved.com/rip-cars/overview |
| rss3 | sale_price_kind | null | "lbp_average" | https://app.fjordfoundry.com/token-sales/0x02b67e19eec23c4ef40f95735aa522f63c254cd8 |
| rss3 | data_notes |  | "LBP ran 2022-02-12 to 2022-02-15 14:00 UTC (Fjord); $13,427,394 raised for 37,760,163 RSS3 = $0.356 average. The recorded TGE (2022-02-1... | https://app.fjordfoundry.com/token-sales/0x02b67e19eec23c4ef40f95735aa522f63c254cd8 |
| sahara-ai | chain | "BNB Chain / Ethereum (Buidlpad)" | "Ethereum" | https://api.coingecko.com/api/v3/coins/sahara-ai |
| sahara-ai | sale_chain | null | "BNB Chain / Ethereum (Buidlpad)" | https://api.coingecko.com/api/v3/coins/sahara-ai |
| sahara-ai | data_notes |  | "The 1.4167% Buidlpad sale sits inside the Community & ecosystem bucket; there is no separate public-sale bucket." | (audit note) |
| sanctum | data_notes |  | "The token launched as CLOUD (still CLOUD on GeckoTerminal); CoinGecko now shows the symbol SANC. CoinGecko total supply is 729.96M versu... | https://api.coingecko.com/api/v3/coins/sanctum-2 |
| sanctum | supply_at_sale | null | 1000000000 | https://sanctum.so/blog/cloud-launch-survival-guide-airdrop |
| sanctum | total_supply | 1000000000 | 729960752 | https://api.coingecko.com/api/v3/coins/sanctum-2 |
| sharky | sale_price_kind | null | "curve_floor" | (structural) |
| sharky | data_notes |  | "The $1.06 sale price comes only from CoinCarp; the token never traded near it on tracked venues (CoinGecko ATH $0.52). The 1% public buc... | https://www.coincarp.com/currencies/sharky/project-info/ |
| sharky | data_notes |  | "Governance type not determined from a primary source." | (audit note) |
| shutter | sale_price_kind | null | "lbp_average" | https://blog.shutter.network/liquidity-bootstrapping-pool-by-shutter-dao-0x36-has-closed-the-numbers/ |
| shutter | sale_price_alt | null | [{"kind": "fixed", "usd": 0.247, "note": "LBP starting price"}] | https://blog.shutter.network/liquidity-bootstrapping-pool-by-shutter-dao-0x36-has-closed-the-numbers/ |
| shutter | tokens_offered | null | 40000000 | https://blog.shutter.network/liquidity-bootstrapping-pool-by-shutter-dao-0x36-has-closed-the-numbers/ |
| shutter | fdv_at_sale_usd | null | 222000000 | https://blog.shutter.network/liquidity-bootstrapping-pool-by-shutter-dao-0x36-has-closed-the-numbers/ |
| shutter | data_notes |  | "Official: LBP started with 40M SHU, raised 8.31M USDC from 1,996 participants at an average 0.222 USDC; tokens actually sold are not sta... | https://blog.shutter.network/liquidity-bootstrapping-pool-by-shutter-dao-0x36-has-closed-the-numbers/ |
| spartadex | data_notes |  | "The SPARTA contract 0x11f98…ce9a8 trades on Arbitrum (GeckoTerminal SPARTA/USDC pool); CoinGecko labels the same address as Linea. In Au... | https://web.archive.org/web/2025/https://spartadex.medium.com/the-troy-event-the-transition-to-sparta-3-0-bc04f9db49c8 |
| spartadex | supply_at_sale | null | 100000000 | https://web.archive.org/web/2025/https://spartadex.medium.com/the-troy-event-the-transition-to-sparta-3-0-bc04f9db49c8 |
| spartadex | total_supply | 100000000 | 39720896 | https://api.coingecko.com/api/v3/coins/spartadex |
| sport-fun | tge_date | null | "2026-01-15" | https://www.theblock.co/news/markets/2026-01-15-footballdotfun-debuts-fun-token-385736 |
| sport-fun | data_notes |  | "Raise of $2.31M covers the Legion tranche only (Kraken Launch tranche missing); tokens sold not confirmed by a primary page." | https://legiondotcc.substack.com/p/when-reputation-is-the-filter-inside |
| squid | tge_date | null | "2026-08-04" | https://www.squidrouter.com/blog/quid-officially-live-announcement |
| stable-jack | founders | [{"name": "Caesar Julius", "role": "Co-founder and CEO", "x_or_linkedin": "https://x.com/CaesarJulius0"}, {"name": "Ulvi Cihan Dağdeviren... | [{"name": "Caesar Julius (pseudonym)", "role": "Co-founder & CEO", "x_or_linkedin": "https://x.com/CaesarJulius0"}, {"name": "Sextus (pse... | https://blog.avalaunch.app/stable-jack-ama-project-overview-recap/ |
| stable-jack | data_notes |  | "JACK also sold at $0.20 on Finceptor (1.25M) and Fjord Foundry (6.25M) per ICO Drops; the record covers the Seedify round only. Real nam... | https://icodrops.com/stable-jack/ |
| storm-trade | raise_amount_usd | null | 200000 | https://pad.chaingpt.org/pools/storm-trade |
| storm-trade | tokens_sold | 16670000 | 16666667 | https://pad.chaingpt.org/pools/storm-trade |
| the-syndicate | price_source | null | {"provider": "geckoterminal", "network": "solana", "pool": "7YktVLcciZ12HnsM2VektRZuxaPE9VRSyYhGBid47b2A", "from": "2026-10-11", "note": ... | https://api.geckoterminal.com/api/v2/networks/solana/tokens/syQqkspvb2PRr1meJ5pJDmhgxwc4hUou2TMjjrTmeta |
| the-syndicate | data_notes |  | "Prices come from the main GANG/USDC pool on GeckoTerminal; CoinGecko reports ~40x lower prices for the same mint since 2026-10-27. Only ... | https://api.geckoterminal.com/api/v2/networks/solana/tokens/syQqkspvb2PRr1meJ5pJDmhgxwc4hUou2TMjjrTmeta |
| theoriq | tge_date | null | "2025-12-16" | https://icodrops.com/theoriqai/ |
| theoriq | chain | "Base" | "Ethereum" | https://api.coingecko.com/api/v3/coins/theoriq |
| theoriq | sale_chain | null | "Base" | https://api.coingecko.com/api/v3/coins/theoriq |
| theoriq | data_notes |  | "Recorded contract 0xaffbe…8b99 is the Ethereum deployment; the Base contract is 0x0b2558bdbc7ffec0f327fb3579c23dabd1699706. A secondary ... | https://api.coingecko.com/api/v3/coins/theoriq |
| uprock | data_notes |  | "UPT launched 2024-05-30 at $0.04; the price series starts 2024-06-10 because no free source covers the first 11 days. Raise not confirme... | https://solanafloor.com/news/up-rocks-upt-token-launches-may-30th-airdrop-checker-goes-live-today |
| uprock | data_notes |  | "Governance type not determined from a primary source." | (audit note) |
| usd-ai | tge_date | null | "2026-04-21" | https://usd.ai/blog/chip-is-live |
| usd-ai | tokens_offered | null | 700000000 | https://www.tekedia.com/usd-ai-successfully-closed-its-chip-token-sale-raising-over-19-4m/ |
| usd-ai | tokens_sold | 700000000 | null | https://www.tekedia.com/usd-ai-successfully-closed-its-chip-token-sale-raising-over-19-4m/ |
| usd-ai | data_notes |  | "700M CHIP ($21M) was the allocation offered; the reported raise of $19.4M implies about 646.7M sold at $0.03, not confirmed by the proje... | (audit note) |
| welf | data_notes |  | "The official tokenomics table sums to 50,833,333 WELF (101.66%) against a 50M max supply: Strategic/KOL is listed as 1,666,666.67. Secon... | https://docs.welf.com/welf-utility-token/tokenomics |
| yieldbasis | data_notes |  | "Kraken Launch tranche opened 2025-10-01 14:00 UTC (Kraken support page); the Legion merit presale start (reported as 2025-09-29) is not ... | https://support.kraken.com/articles/yield-basis-token-sale-details |
| zama | data_notes |  | "The auction sold 880M ZAMA (8% of supply) at $0.05; the 12% public-sale bucket also covers other sale tranches." | https://www.zama.org/post/118m-committed-for-the-first-encrypted-ico-on-ethereum |
| zeus-network | sale_price_kind | null | "curve_floor" | https://www.techflowpost.com/en-US/newsletter/44878 |
| zeus-network | sale_price_alt | null | [{"kind": "curve_floor", "usd": 0.85, "note": "price-curve ceiling of the LFG launch pool"}] | https://www.techflowpost.com/en-US/newsletter/44878 |
| zeus-network | data_notes |  | "Sold through a Jupiter LFG launch pool on a price curve from $0.30 to $0.85 with 50M ZEUS available; $0.30 is the floor, so ROI is measu... | https://www.techflowpost.com/en-US/newsletter/44878 |
| zeus-network | data_notes |  | "Governance type not determined from a primary source." | (audit note) |
| zklsol | founders | [{"name": "Ohad Dahan", "role": "Founder", "x_or_linkedin": null}] | [{"name": "Shift Boss (pseudonym)", "role": "Founder (project later rebranded Turbine Cash, then Zinc)", "x_or_linkedin": null}] | https://solanafloor.com/news/zinc-and-zkfg-at-war-over-ownership-and-governance-rights |
| zklsol | coingecko_id | "zklsol" | null | https://api.coingecko.com/api/v3/coins/zklsol |
| zklsol | price_source | null | {"provider": "llama", "key": "solana:ZKFHiLAfAFMTcDAuCtjNW54VzpERvoe7PBF9mYgmeta", "note": "CoinGecko id \"zklsol\" returns 404; DefiLlam... | https://coins.llama.fi/prices/first/solana:ZKFHiLAfAFMTcDAuCtjNW54VzpERvoe7PBF9mYgmeta |
| zklsol | data_notes |  | "ZKLSOL raised $969K in a MetaDAO ICO in October 2025 (ticker ZKFG), later rebranded to Turbine Cash and then Zinc (April 2026). The foun... | https://solanafloor.com/news/zinc-and-zkfg-at-war-over-ownership-and-governance-rights |

## Structural defaults (sale_price_kind from sale_type) (67 entries)

| slug | field | old | new | source |
| --- | --- | --- | --- | --- |
| 1609sat | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| almanak | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price, merit-based) |
| autolayer | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price) |
| avici | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| boundless | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price, curated allocation) |
| chaingpt | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price) |
| cope | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| credible-finance | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| debridge | sale_price_kind | null | "fixed" | (structural default from sale_type: Meteora Alpha Vault (fixed price, capped, $25k per address)) |
| earnm | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price) |
| ethos | sale_price_kind | null | "clearing" | (structural default from sale_type: English auction ($1M start FDV, $99M cap FDV)) |
| falcon-finance | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price (two tiers), pro-rata) |
| final | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| flying-tulip | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price with perpetual put (redeemable)) |
| fogo | sale_price_kind | null | "fixed" | (structural default from sale_type: pro-rata subscription (BNB deposits)) |
| futardio-cult | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| galaxy-fight-club | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price) |
| gam3s-gg | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price) |
| hivebits | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| iguverse | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price) |
| ink-finance | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price (SHO)) |
| intuition | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price, two options) |
| jurassic-finance | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| kima-network | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price) |
| kimia | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| kingdomx | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price) |
| laso-finance | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| loyal | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| megaeth | sale_price_kind | null | "clearing" | (structural default from sale_type: English auction (capped, $0.0001 start to $0.0999 ceiling)) |
| monad | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price, 'fill from the bottom' allocation) |
| mori-finance | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| mtncapital | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (uncapped USDC commitment; price set by total raised)) |
| okletsplay | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price) |
| omnipair | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| openmind | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price, curated allocation) |
| ordr-trade | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| overlay-protocol | sale_type | null | "LBP" | https://app.fjordfoundry.com/token-sales/0x8c5718a7ea0B91385e674fae8Be9161A6d8d27bF |
| overlay-protocol | sale_price_kind | "fixed" | "lbp_close" | https://app.fjordfoundry.com/token-sales/0x8c5718a7ea0B91385e674fae8Be9161A6d8d27bF |
| overlay-protocol | data_notes |  | "$0.281 is the LBP closing price on Fjord (Arbitrum pool 0x8c57…, $704,228 raised); the record raise ($690,420) and launchpad link point ... | https://app.fjordfoundry.com/token-sales/0x8c5718a7ea0B91385e674fae8Be9161A6d8d27bF |
| p2p-protocol | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| patex | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price) |
| paystream | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| plasma | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price, allocation by time-weighted vault deposits (pro-rata on excess)) |
| pump-fun | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price, first-come first-served) |
| ranger-finance | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| rip-cars | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| sahara-ai | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price, pro-rata) |
| sanctum | sale_price_kind | "curve_floor" | "fixed" | https://sanctum.so/blog/cloud-launch-survival-guide-airdrop |
| solayer | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price, pro-rata on oversubscription) |
| solomon | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| spartadex | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price) |
| sport-fun | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price, merit-based + green shoe) |
| squid | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price, merit-based allocation) |
| stable-jack | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price) |
| storm-trade | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price) |
| superclaw | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| the-inner-table | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| the-syndicate | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| theoriq | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price, curated allocation) |
| umbra | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |
| umia | sale_price_kind | null | "clearing" | (structural default from sale_type: continuous clearing auction (Uniswap CCA-style, USDC bids, uniform clearing price)) |
| uprock | sale_price_kind | "curve_floor" | "fixed" | https://solanafloor.com/news/up-rocks-upt-token-launches-may-30th-airdrop-checker-goes-live-today |
| usd-ai | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price) |
| welf | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price) |
| yieldbasis | sale_price_kind | null | "fixed" | (structural default from sale_type: fixed price, merit-based (Legion Score) + FCFS) |
| zama | sale_price_kind | null | "clearing" | (structural default from sale_type: sealed-bid Dutch auction) |
| zklsol | sale_price_kind | null | "derived" | (structural default from sale_type: futarchy raise (capped USDC commitment, pro-rata allocation, excess refunded)) |

