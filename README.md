# On-chain ICO Portal

A public, interactive portal that brings together, in one place, public token sales (ICOs, IDOs, LBPs, auctions, futarchy raises and direct sales) of crypto protocols from the last five years, settled on-chain or on curated platforms.

It is the technical-technological product (PTT) for the **Special Topics** course of the **Professional Master's in Business Administration at UDESC/ESAG**.

Live site: <https://theblackdonkey.github.io/ico-onchain-portal/>

What you can look up: project summary, founders, chain, launchpad, tokenomics and vesting, governance type, timeline, sources and a price chart (when a price series exists). The interface is in English only.

## Running locally

Requirements: Node.js 20 or later.

```bash
cd site
npm install
npm run build      # validates data/raw and data/prices (strict), writes data/icos.json and builds the site into ../public-site
npm run preview    # http://127.0.0.1:4173
```

Other commands, also from `site/`:

```bash
npm run dev            # development server (run npm run data first)
npm run data           # only writes data/icos.json and data/report.md, without building the site
npm run build:sample   # uses the FAKE data in data/sample/ (never mixed with the real database)
```

The `data/sample/` folder exists for development only and is marked as fake. A site built from it shows a warning on screen.

## Monthly update

The database is live: once a month prices are re-collected, project status is re-verified and new sales may be added.

On GitHub Actions, the **Deploy portal** workflow (`.github/workflows/pages.yml`) runs on the 1st of every month at 09:00 UTC (06:00 in Brasília, America/Sao_Paulo) and can also be triggered manually (*Actions → Deploy portal → Run workflow*):

1. Re-collects the price series (`scripts/refresh_prices.mjs`). With the optional `COINGECKO_API_KEY` secret it uses CoinGecko (last 365 days) and DefiLlama to fill gaps. Without the key it uses DefiLlama only, which is free and covers the full history by CoinGecko id. Records with a `price_source` override use a GeckoTerminal pool or DefiLlama by contract instead. A sanity check (`scripts/price_sanity.mjs`) then compares every series with GeckoTerminal and flags deviations above 3x in `data/report.md`.
2. Rebuilds the site (`npm run build`) with `VITE_BASE=/ico-onchain-portal/`.
3. Commits the changes to `data/prices`, `data/icos.json` and the reports, and publishes to GitHub Pages.

Reviewing status and adding new sales require human judgment (or an agent that opens a pull request). The step-by-step is in [UPDATE.md](UPDATE.md). Quality reports: [data/report.md](data/report.md) and [data/report_summary.md](data/report_summary.md).

## Sources and limitations

- Each record lists its own sources (launchpad pages, official announcements, documentation, block explorers and, in some cases, aggregators).
- Daily price series come from CoinGecko and DefiLlama (and, in the initial load, from exchange closes where the free history was incomplete).
- **Numbers are indicative.** Raised amounts are not fully comparable across projects (sometimes a single platform, sometimes the sum of tranches; ETH sales were converted at the value reported in the press). Empty fields mean information not found, never zero.
- The database is a sample of about 100 projects, not a census, with selection rules per platform family (see the *Methodology* page on the site).
- Always check primary sources before using a number. This portal is for informational and academic purposes and is **not investment advice**.

## Repository structure

```
data/raw/          one JSON per project (schema in scripts/build_data.mjs)
data/prices/       daily series [[unix_ms, price_usd], ...]
data/icos.json     merged database (generated)
data/sample/       fake development data
scripts/           validation, metrics, price refresh
site/              portal code (Vite, JavaScript, Chart.js)
```

Records keep a `summary_pt` field (Portuguese summary) in `data/raw/` and `data/icos.json`; the published `icos.json` and the site use `summary_en` only.

Code license: use and adapt with attribution. The data belongs to the sources cited in each record.
