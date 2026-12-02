import { app, t, f } from '../app.js';
import { esc, asset } from '../util.js';

const EN = `
<h2>What this portal is</h2>
<p>This portal brings together, in one place, public token sales ("ICOs" in the broad sense) of crypto protocols from the last five years, most of them settled on-chain. Today these sales are scattered across different launchpads, forums and documents. The goal is to make it possible to compare projects, platforms and governance models in a single query. The database is capped at about 100 projects and is reviewed every month.</p>

<h2>General inclusion criteria</h2>
<ul>
<li><strong>Five-year window:</strong> sales started between December 2021 and December 2026. Earlier fundraises, such as ConstitutionDAO, SpiceDAO, FreeRossDAO, Merit Circle and Tempus, were left out.</li>
<li><strong>Public sale:</strong> ICO, IDO, LBP (Liquidity Bootstrapping Pool), auction, community sale, futarchy raise or direct sale open to the public.</li>
<li><strong>On-chain settlement</strong>, or a curated community-sale platform that delivers the token on-chain.</li>
<li><strong>Crypto protocol:</strong> the token has a function in a protocol or application.</li>
<li><strong>Verifiable source:</strong> at least one public source (official announcement, platform page, documentation, block explorer or a cited aggregator).</li>
</ul>

<h2>What was left out</h2>
<ul>
<li><strong>Pure memecoins</strong> and memecoin bonding curves. Explicit exceptions: Pump.fun (the launchpad's own token) and Futardio Cult (Futardio's inaugural launch, with a treasury under decision markets).</li>
<li><strong>Private and venture capital rounds</strong>, including Echo's private group deals.</li>
<li><strong>Node sales</strong> (for example, 0G Labs on Fjord).</li>
<li><strong>CoinList sales before Zama</strong> (WalletConnect, DoubleZero, Pipe, Rainbow and others from 2025), because they were custodial. Zama (Jan 2026) was CoinList's first fully on-chain sale; only on-chain sales are included.</li>
<li><strong>MetaDAO's META token:</strong> there was no public ICO (airdrop and an OTC sale approved by futarchy).</li>
<li><strong>Small sales</strong> from several platforms, to respect the cap of about 100 projects. Examples are in each collector's source files.</li>
<li><strong>Monad</strong> is included as an exception: the sale ran on Coinbase's custodial platform, but it is that platform's flagship sale and the token circulates on the Monad network.</li>
</ul>

<h2>Selection rules by platform family</h2>
<h3>1. MetaDAO and futarchy launchpads (Solana and Base)</h3>
<ul>
<li><strong>MetaDAO (curated launches):</strong> all curated ICOs from April 2025 to November 2026, including the four liquidated ones (mtnCapital, Ranger, ZKLSOL and Paystream), which are important cases for the futarchy mechanism. List cross-checked between the 01Resolved directory and metadao.com.</li>
<li><strong>Futardio / Backable (MetaDAO's permissionless launcher):</strong> only completed raises with <strong>US$ 50 thousand or more accepted</strong>. Smaller raises were excluded to respect the global cap.</li>
<li><strong>Umia</strong> (futarchy on Base/EVM).</li>
<li>Raised amount = USDC <em>accepted</em>; the sale minimum becomes the "target". Supply and FDV for MetaDAO's curated projects are <em>derived</em> (tokens sold ÷ public-sale % in the distribution).</li>
</ul>
<h3>2. Jupiter LFG Launchpad (Solana)</h3>
<ul><li>The six v1 launches, chosen by Jupiter DAO vote (which receives 0.75% of the supply), sold through Meteora DLMM and Alpha Vault. The seventh launch in the retrospective and HumidiFi were not verified.</li></ul>
<h3>3. Juicebox (Ethereum)</h3>
<ul><li>Fundraises by DAOs that issue a token: AssangeDAO (Feb 2022) and MoonDAO (Dec 2021). ETH amounts were converted to USD at the value reported in the press at close.</li></ul>
<h3>4. Curated community-sale platforms and direct sales</h3>
<ul>
<li><strong>Sonar (Echo, acquired by Coinbase), Legion and Kraken Launch, Buidlpad, Kaito Capital Launchpad (USDC deposits on Base), Binance Wallet Prime Sales and on-chain CoinList.</strong> Enumerated from each platform's official lists and from project announcements.</li>
<li><strong>Direct on-chain sales</strong> run by the project itself (for example, World Liberty Financial, Aztec, Zama and Flying Tulip).</li>
<li>Coverage before 2025 is small in this family: these platforms only started selling in 2024 and 2025.</li>
</ul>
<h3>5. IDO and LBP launchpads (Fjord Foundry, Copper, Polkastarter, DAO Maker, Seedify, ChainGPT Pad, Camelot)</h3>
<ul>
<li>These platforms ran hundreds of sales, almost all of them micro-raises. For that reason the selection prioritized <strong>raises of about US$ 1 million or more</strong> (most are LBPs).</li>
<li><strong>DAO governance</strong> was a priority criterion (for example, Olas and Shutter), even with a smaller raise.</li>
<li>Each launchpad has 3 to 5 projects with traceable sale data (price, tokens, date, vesting) between 2022 and 2025.</li>
<li><strong>Failure cases</strong> were included on purpose, to balance the sample (for example, AutoLayer, Ink Finance, Earn'M, Kima, SpartaDEX, KingdomX, Galaxy Fight Club and Overlay, all down more than 95%).</li>
</ul>

<h2>Fields and conventions</h2>
<ul>
<li><strong>Raised:</strong> amount actually sold on the named platform, not the total across platforms. When only the round size was disclosed, we filled in the target and left the raised amount empty (the project page then shows the target, labeled as such). Private and institutional tranches are excluded (Flying Tulip counts its community and public rounds only); Intuition (only the Legion stage) is explained in the record itself.</li>
<li><strong>Tokens offered vs. tokens sold:</strong> "tokens offered" is the announced size of the sale (pool, vault or allocation); "tokens sold" is what buyers actually received. When only the offer is known, tokens sold is left empty.</li>
<li><strong>Sale price type:</strong> each sale price is labelled: fixed price, LBP average (raise ÷ tokens bought), LBP closing price, curve floor (starting price of a launch-pool curve), auction clearing price, or raise ÷ tokens (futarchy raises). For LBPs the average price is used for ROI whenever the project or the LBP page gives it; other reference prices (closing price, tiers) are shown beside it.</li>
<li><strong>Supply:</strong> "supply at sale" is the total supply when the sale ran and is the basis of FDV at sale; "current supply" is today's total supply. They differ for futarchy/MetaDAO tokens that minted after launch, for burns (Jupiter, SpartaDEX, Sanctum) and for redemptions.</li>
<li><strong>Chain:</strong> the chain of the token contract shown on the page (a single, normalized name). When the sale settled elsewhere, that venue is shown separately as "sale settled on" (for example, Kaito sales take USDC on Base while several of those tokens live on Ethereum; Buidlpad and Binance Wallet sales settle on BNB Chain).</li>
<li><strong>Data notes:</strong> each project page lists the open conflicts and caveats found in the record-by-record audit of December 2026 (for example, figures reported only by aggregators, or official tables that do not add up). Every correction made in that audit is logged with its source in data/audit/CHANGELOG.md in the repository.</li>
<li><strong>An empty field</strong> means information not found, never zero. When sources disagree, the field is left empty rather than us choosing a value.</li>
<li><strong>Current ROI</strong> = last price in the series ÷ sale price, only when both exist. For tokens whose series ended more than 45 days before the last database update (for example, liquidated projects), the table marks the ROI with an asterisk, since it reflects the last available price. <strong>Days since sale</strong> count from the end of the sale (or from the TGE, if missing). <strong>Completeness</strong> = share of key fields filled in.</li>
<li><strong>Years</strong> in the filter and in the "raised per year" chart follow the sale start date (or the sale end or TGE date, if the start is missing).</li>
<li><strong>Confidence</strong> (high, medium, low) and the <strong>last verification date</strong> are recorded in each record. Data that comes only from aggregators (ICO Drops, CoinLaunch, CoinCarp) has low confidence.</li>
</ul>

<h2>Governance types</h2>
<p>The type is determined from primary sources (documentation, forums, Snapshot, DAOs, foundation pages and disclosures such as Blockworks Token Transparency). When no primary source documents the model, the field is left <strong>empty</strong>, not "none".</p>
<ul>
<li><strong>Token voting:</strong> decisions by token-weighted votes (including veTokens).</li>
<li><strong>Futarchy:</strong> decisions guided by conditional prediction markets (decision markets).</li>
<li><strong>Multisig:</strong> a multi-signature wallet controlled by a group, with no binding vote by holders.</li>
<li><strong>Foundation:</strong> a foundation or legal entity decides.</li>
<li><strong>Hybrid:</strong> a combination of mechanisms (for example, a multisig with a holder veto, or Snapshot with a council that reviews).</li>
<li><strong>None:</strong> a primary source indicates the absence of formal governance.</li>
</ul>
<p>The classification is a snapshot of the moment of verification. Several projects have models "in transition" (for example, Boundless, Squid and Momentum), and each record's governance note says what is active and what is still a plan.</p>

<h2>Prices</h2>
<ul>
<li>Daily series in US$ (one point per UTC day). Main source: CoinGecko (last year) and DefiLlama (full history by CoinGecko id).</li>
<li>For some tokens, history before the launch in the free APIs was completed with daily closes from Binance, Bybit or Gate.io (USDT pair, treated as USD), accepted only when they matched CoinGecko on the overlapping days. Tokens without a CoinGecko id use DefiLlama by contract address or GeckoTerminal (main pool), which covers about six months.</li>
<li>A record can override the price source when CoinGecko is wrong for a token (for example, The Syndicate, where CoinGecko is about 40x below the on-chain pools; its series uses the main GANG/USDC pool). Each month a sanity check compares the last price of every series with the current GeckoTerminal price for the same contract and flags deviations above 3x in the data report.</li>
<li>Eight projects have no price series (no active listing or no verified id).</li>
</ul>

<h2>Monthly update</h2>
<p>The database is live. Once a month: prices are re-collected, the status of the projects is re-verified and new sales are added according to the criteria above. The process is described in <code>UPDATE.md</code> in the repository. The date of the last update appears at the top of this page.</p>

<h2>Known limitations</h2>
<ul>
<li><strong>A sample, not a census.</strong> The database is capped at about 100 projects. The sales chosen depend on the rules above, and there is selection bias (for example, the minimum raise, the presence of a public source and priority given to DAOs).</li>
<li><strong>Uneven coverage over time:</strong> few sales from curated platforms before 2025, and the MetaDAO family only exists since 2025.</li>
<li><strong>Raised amounts are not fully comparable:</strong> some cover a single platform, others add up tranches; ETH sales were converted at the press value. The total raised shown is indicative only.</li>
<li><strong>Incomplete data:</strong> missing founders (many are pseudonymous), partial tokenomics in several projects (validation flags when the sum does not reach 100%) and empty FDV where sources disagree.</li>
<li><strong>Prices:</strong> series for illiquid tokens are noisy; some histories start after the TGE (for example, the Ethos token was locked until October 8, 2026, and Overlay has no data before August 2025); the IguVerse series is for the IGU token and ends in February 2025, when trading stopped (CoinGecko now lists a different token, IGUP).</li>
<li><strong>Governance:</strong> reflects the date of verification and may change; where there is no primary source, the type was left blank.</li>
<li>Secondary sources (aggregators) may contain errors. Each record lists its sources for checking.</li>
<li>Crypto data is volatile and often inconsistent across sources. Verify numbers against primary sources before using them. This portal is for informational and academic purposes and is not investment advice.</li>
</ul>`;

export function renderAbout(root) {
  const tt = t(), F = f(), gen = app.data.generated_at;
  const rs = app.data.records.map((r) => r.last_verified).filter(Boolean).sort();
  root.innerHTML = `<section class="hero slim"><h1>${esc(tt.about_title)}</h1></section>
  <div class="card prose">
    <p class="asof"><strong>${esc(tt.last_updated)}:</strong> ${F.iso(gen)}${rs.length ? ` · ${esc(tt.verified)}: ${F.date(rs[rs.length - 1])}` : ''} · ${app.data.count} ${esc(tt.lp_projects)}<br><a href="${asset('data/icos.json')}" download>${esc(tt.download)}</a></p>
    ${EN}</div>`;
}
