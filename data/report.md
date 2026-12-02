# Data quality report

Generated at 2026-12-02T15:50:36.093Z

- Files read: 84
- Valid records: 84
- Validation errors: 0
- Warnings: 1
- With a price series: 77

## Warnings
- aztec: raise (59134790) differs 24% from sale_price × tokens_sold (73173100)

## Missing fields (by field)
- **treasury_controlled_by_dao**: 17/84 — almanak, aztec, espresso, falcon-finance, flying-tulip, fogo, infinex, intuition, lombard, momentum, openmind, sahara-ai…
- **sale_start**: 17/84 — chaingpt, earnm, galaxy-fight-club, gam3s-gg, iguverse, infinex, ink-finance, intuition, lombard, okletsplay, plasma, sahara-ai…
- **tge_date**: 7/84 — assangedao, autonolas, camelot, lightlink, minterest, moondao, shutter
- **x_handle**: 7/84 — ink-finance, kima-network, mori-finance, okletsplay, patex, rip-cars, stable-jack
- **website**: 6/84 — autolayer, futardio-cult, ink-finance, okletsplay, patex, stable-jack
- **raise_amount_usd**: 6/84 — ink-finance, jupiter, openmind, theoriq, uprock, welf
- **governance_notes**: 5/84 — flying-tulip, megaeth, monad, sahara-ai, zama
- **governance_type**: 4/84 — almanak, sharky, uprock, zeus-network
- **sale_price_usd**: 4/84 — assangedao, autonolas, moondao, world-liberty-financial
- **chain**: 3/84 — kima-network, okletsplay, patex
- **founders**: 2/84 — futardio-cult, superclaw
- **total_supply**: 1/84 — moondao

## Completeness by project
- ink-finance: 85% (low)
- okletsplay: 85% (low)
- sahara-ai: 89% (medium)
- stable-jack: 89% (low)
- patex: 89% (low)
- moondao: 89% (medium)
- futardio-cult: 93% (medium)
- flying-tulip: 93% (medium)
- infinex: 93% (medium)
- openmind: 93% (medium)
- zama: 93% (medium)
- intuition: 93% (low)
- yieldbasis: 93% (medium)
- lombard: 93% (high)
- almanak: 93% (low)
- theoriq: 93% (medium)
- welf: 93% (medium)
- kima-network: 93% (low)
- uprock: 93% (medium)
- autonolas: 93% (medium)
- assangedao: 93% (medium)
- mori-finance: 96% (high)
- rip-cars: 96% (medium)
- superclaw: 96% (medium)
- usd-ai: 96% (medium)
- fogo: 96% (medium)
- monad: 96% (high)
- aztec: 96% (medium)
- megaeth: 96% (high)
- momentum: 96% (medium)
- plasma: 96% (high)
- falcon-finance: 96% (medium)
- espresso: 96% (medium)
- solayer: 96% (high)
- earnm: 96% (low)
- storm-trade: 96% (medium)
- world-liberty-financial: 96% (high)
- autolayer: 96% (medium)
- lightlink: 96% (medium)
- sharky: 96% (low)
- gam3s-gg: 96% (medium)
- zeus-network: 96% (medium)
- shutter: 96% (high)
- jupiter: 96% (medium)
- spartadex: 96% (medium)
- chaingpt: 96% (high)
- iguverse: 96% (low)
- camelot: 96% (medium)
- minterest: 96% (medium)
- galaxy-fight-club: 96% (medium)
- final: 100% (medium)
- 1609sat: 100% (high)
- cope: 100% (medium)
- the-inner-table: 100% (high)
- the-syndicate: 100% (high)
- hivebits: 100% (high)
- ethos: 100% (medium)
- umia: 100% (high)
- kimia: 100% (high)
- ordr-trade: 100% (high)
- credible-finance: 100% (high)
- laso-finance: 100% (high)
- squid: 100% (medium)
- jurassic-finance: 100% (high)
- p2p-protocol: 100% (high)
- ranger-finance: 100% (medium)
- sport-fun: 100% (medium)
- solomon: 100% (high)
- paystream: 100% (high)
- zklsol: 100% (medium)
- loyal: 100% (high)
- avici: 100% (high)
- umbra: 100% (high)
- boundless: 100% (medium)
- omnipair: 100% (medium)
- pump-fun: 100% (high)
- mtncapital: 100% (medium)
- overlay-protocol: 100% (medium)
- debridge: 100% (medium)
- sanctum: 100% (high)
- nostra: 100% (medium)
- fjord-foundry: 100% (high)
- rss3: 100% (high)
- kingdomx: 100% (low)

## Price sanity check (series vs GeckoTerminal, flag > 3x)

Run at 2026-12-02T15:50:25.990Z. Compared: 67; flagged: 5; skipped (no DEX network/contract): 3; errors: 0.

- **earnm**: last series point 0.00008000408895952696 (2026-03-11, llama) vs GeckoTerminal 5.9843604461 → ratio 0.00001337 (series older than 45 days; deviation may reflect the gap)
- **iguverse**: last series point 0.00348469 (2025-02-20, unknown) vs GeckoTerminal 0.000007820183261 → ratio 445.6 (series older than 45 days; deviation may reflect the gap)
- **paystream**: last series point 0.0062643774159985245 (2026-10-15, coingecko/defillama) vs GeckoTerminal 0.04354522552 → ratio 0.1439 (series older than 45 days; deviation may reflect the gap)
- **sahara-ai**: last series point 0.004520753659284805 (2026-12-02, coingecko/defillama) vs GeckoTerminal 0.01414427811 → ratio 0.3196
- **theoriq**: last series point 0.006716532269781624 (2026-12-02, coingecko/defillama) vs GeckoTerminal 0.05668923936 → ratio 0.1185
