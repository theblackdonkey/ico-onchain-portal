# Monthly update of the On-chain ICO Portal

The portal is static: all content comes from `data/raw/*.json` (one file per project) and `data/prices/*.json` (daily series `[[unix_ms, price_usd], ...]`). Updating the database = updating these files and rebuilding the site.

```
data/raw/<slug>.json      records (shared schema, see scripts/build_data.mjs)
data/prices/<slug>.json   daily price series
data/icos.json            generated (merge + derived metrics)
data/report.md            generated (errors, warnings, missing fields, completeness)
data/report_summary.md    generated (totals by launchpad/chain/governance/year, completeness, open gaps)
data/sample/              FAKE development DATA (never mixed in)
site/                     portal code (Vite + vanilla JS + Chart.js)
public-site/              generated static output (host this folder)
```

All text shown on the site is English. Text fields in records (`summary_en`, `governance_notes`, `vesting_summary`, tokenomics `vesting`, `timeline[].event`) must be written in English; `summary_pt` is optional and is not shown or published.

## Monthly routine (first business day of the month, ~1 h)

1. **Prices** (automatic)
   ```bash
   export COINGECKO_API_KEY=...        # free "demo" key (optional, raises the call limit)
   node scripts/refresh_prices.mjs                       # --source auto (default): CoinGecko (last 365 days) + DefiLlama for gaps
   node scripts/refresh_prices.mjs --source llama        # DefiLlama only (free, no key, full history by CoinGecko id)
   node scripts/refresh_prices.mjs --only slug1,slug2    # only some projects
   node scripts/refresh_prices.mjs --dry                 # only lists what would be done
   ```
   - Free CoinGecko only returns 365 days per call. For that reason the script uses the **DefiLlama coins API** (`coins.llama.fi/chart/coingecko:<id>`) as a complement: it fills the history missing at the start of the series (the gap between the TGE and the first point) and the recent tail if CoinGecko fails. No paid plan is needed.
   - Merging is by UTC day. Existing points are never overwritten by DefiLlama (new CoinGecko points take priority). Before merging, the script compares DefiLlama with the existing series over the first 14 days of overlap and **refuses the backfill** if the median differs by more than 35%, logging the reason.
   - Tokens without a `coingecko_id` are not updated automatically unless the record has a `price_source` override; fill in the id when the token is listed.
   - `price_source` (optional, per record): `{"provider": "geckoterminal", "network": "solana", "pool": "<pool>", "from": "YYYY-MM-DD"}` uses a DEX pool instead of CoinGecko (180-day window on the free API); `{"provider": "llama", "key": "solana:<mint>"}` uses DefiLlama by contract; `{"provider": "none"}` freezes the series.
   - `node scripts/price_sanity.mjs` compares each series' last point with the GeckoTerminal price of the same contract and writes `data/price_sanity.json`; the build lists deviations above 3x in `data/report.md` ("Price sanity check"). Check flagged tokens and add a `price_source` override when CoinGecko is the one that is wrong. IguVerse uses the old IGU token (series ended in Feb 2025, no id), because CoinGecko's `iguverse` id is now a different token (IGUP).
   - Record of what was done in the initial load: 12 series of 365 days were extended back to the TGE (Solomon, Avici, Umbra, Loyal, Omnipair, Zeus Network, Sharky, UpRock, AssangeDAO, MoonDAO, Intuition, ZKLSOL), all with a median deviation of 0.1% to 7% on the overlap.
   - The build keeps one point per UTC day (the latest) when a series contains an intraday point next to the day-start point.
2. **Re-verify status** (semi-automatic / agent)
   - For each record: is the project still active? Was there a token migration, rebrand, shutdown, hack, or change of governance or chain? Update `current_status`, `governance_type`, `governance_notes`, `timeline` (add new events with `source_url`), `last_verified` (today's date) and `confidence`.
   - Prioritize records with `confidence: low` or `last_verified` older than 90 days (`data/report.md` lists completeness).
3. **New sales** (collector agent)
   - Scan the launchpads and platforms listed in `launchpads` ("past sales"/"completed" pages, official announcements and feeds) for sales that ended in the previous month.
   - Apply the inclusion criteria (Methodology page): on-chain public sale, at most 5 years old, crypto protocol, at least one primary source.
   - Create `data/raw/<slug>.json` following the schema; never invent values, leave `null` when not found and record the source in `sources`/`timeline`.
   - Remove from the portal (archive in `data/archive/`) sales that are older than 5 years, if the rolling-window rule is kept.
4. **Validate and build**
   ```bash
   cd site
   npm ci                 # first time
   npm run build          # validates (strict) -> data/icos.json -> copies prices -> data/report_summary.md -> vite build -> ../public-site
   less ../data/report.md # fix errors/warnings (invalid records are EXCLUDED from the database)
   node ../scripts/build_data.mjs --strict   # fails on any schema error (npm run build already does this)
   npm run preview        # http://127.0.0.1:4173
   ```
5. **Publish**: commit `data/` and `site/` to the `main` branch. The `.github/workflows/pages.yml` workflow rebuilds and publishes to GitHub Pages. Check the *Methodology* page: the "last updated" date comes from `generated_at`.

## Suggested automation
- GitHub Actions (`.github/workflows/pages.yml`) with `schedule: cron: '0 9 1 * *'` (the 1st, 09:00 UTC = 06:00 in Brasília) runs `refresh_prices` → `price_sanity` → `build` → commit of prices and reports → deploy. The optional `COINGECKO_API_KEY` secret (Settings → Secrets and variables → Actions) speeds up collection from CoinGecko; without it the workflow uses DefiLlama only.
- Steps 2 and 3 (status and new sales) require judgment; run an agent monthly that opens a PR with the changes in `data/raw/` for human review.

## Derived metrics (computed in `build_data.mjs`)
`roi_x` = last price ÷ `sale_price_usd` (only if both exist) · `ath_roi_x` · `days_since_sale` (sale end → TGE → start) · `year` (sale start → sale end → TGE) · `completeness` · `missing[]`.

The site marks ROI with an asterisk when the price series ended more than 45 days before the last database update (for example, liquidated projects), because ROI then reflects the last available price.

## Quality rules
- Unknown field = `null`. Never zero, never an estimate without a source.
- Every sale number (raised amount, price, FDV) has a source in `sources`.
- `last_verified` only changes when someone actually re-verified.

## Governance review (Dec 2026)
`scripts/apply_governance_review.py` records the review made on December 2, 2026 (primary sources; type left empty when not documented). In the monthly review, redo the reasoning rather than re-running the script: governance "in transition" (Boundless, Squid, Momentum, Almanak, Theoriq, Sport.fun) is the first item to re-verify.
