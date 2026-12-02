# DRAWUP ($DRAWUP) — Backable raise

> Machine-readable companion to https://backable.biz/raises/6JchnoE9U6yVuKqCAc8EmDK5Y8KGaYyGhaXK9ACfcvDw
> Deal terms and escrow figures come from onchain and API records. The pitch
> is the founder's own frozen text — Backable is permissionless and nobody
> reviewed it. Listing is not endorsement.

DRAWUP is a gacha for prop-firm trading challenges: pay for a draw, get a challenge for a random account size, pass it to trade a funded account.

## Status

- state: OVERSUBSCRIBED
- goal (hard cap on what the company receives): $20,000
- committed: $348,005.63 across 28 backers
- display rounding: Summary amounts and goal percentages round down; the committed record above retains full precision.
- demand: 17.4x the goal
- raised (received by the company): $20,000
- claimable back by backers: $328,005.63
- split of raised: $16,000 treasury · $4,000 liquidity

## The deal

- token price at goal (everyone pays this): $0.002
- MCAP at open (team and existing-investor tokens excluded): $25,800
- FDV (all tokens, locked included): $51,600
- total supply (fixed; minting needs a market-approved proposal): 25,800,000
- supply split: backers 10,000,000 (38.8%) · liquidity 2,900,000 (11.2%) · team 12,900,000 (50.0%)
- share of supply sold to backers: 38.8%
- team lock before any unlock: 18 months
- unlock ladder (3-month TWAP must hold each price): 2x → $0.004 · 4x → $0.008 · 8x → $0.016 · 16x → $0.032 · 32x → $0.064
- monthly budget after funding (onchain ceiling): $2,000
- at close (escrow releases): $16,000 to treasury (80.0%) · $4,000 seeds liquidity
- runway at that budget: ~8.0 months

## Protections (identical for every raise)

- Approved aligned parties are selected per raise. The raise page lists selected
  wallets at $0 until they commit, then updates their gross commitments before refunds.
- Commitments sit in escrow; the team receives $0 unless the goal is met.
- Goal missed → every backer can claim 100% of principal. The claim is a
  transaction the backer sends themselves; nothing arrives automatically,
  nobody can refuse it, and there is no deadline.
- Oversubscribed → the goal is split pro rata by weight: time in escrow ×
  early-fill boost × Ownership Score multiplier (none = no extra weight, log
  scale to a fixed cap, read from the committing wallet's combined score
  at close; linked wallets score 0). Nobody is approved for more than they
  committed; the rest is claimable the same way.
- After funding, spending above the published monthly budget requires a
  proposal decided by decision markets, not by the team.
- Tokens are not equity and may be worth nothing.

## What the token is, and is not

Both halves matter, and reading either alone gives the wrong answer.

**It is not** a security, equity, loan or ownership interest. Holders
have no legal title to any asset, no claim on revenue, no fiduciary duty
owed to them, and no ownership of the Cayman segregated portfolio that
holds the company's IP. There is no promise of return, buyback or
future utility.

**It is** a governance claim in a decision market. The treasury is
governed by that market rather than by the team, spending above the
published monthly budget has to pass it, and the segregated portfolio is
contractually required to abide by certain of its determinations. The
market can also stop funding the company and direct the money elsewhere.

So "the DAO controls X" and "holders own nothing" are both accurate: the
first is control through the mechanism, the second is legal title.

**The mechanism is the top of the stack.** The constraints above are the
structure's current settings, not its ceiling — the operating documents
are themselves subject to the decision market, within the scope those
documents define. This is the point most readers miss, and it cuts in
both directions, which is why it is not a reassurance:

- The market can authorise things nobody promised at the raise.
- The market can also withdraw things a backer assumed. It "may revoke
  funds out of the pool at any time, or may cease using the funds for the
  currently contemplated project" (fundraise terms, paragraph 5).
- Governance power is not legal effect. The market deciding to do a thing
  does not by itself make that thing lawful or effective; anything with
  its own regulatory path still has to travel it.

The correct reading is therefore not "the page and the terms contradict
each other" but "nothing here is fixed except the escrow and the claim."
Score the raise on that basis. A page describing what the mechanism could
authorise is not making a promise; a page claiming holders *own* an asset
outright is overstating it, and that is still worth flagging.

## Diligence signals

- disclosure score (mechanical — counts what the founder chose to show, not idea quality): 6/7 — missing: six required answers, market size cites a source
- B1 transparency filing: filed
- concentration: top wallet AwG5bq1Fa7yqxciMcZ6wXyYsxm91W7VcUpnN9VNMFLeD holds 20.1% of committed capital across 28 backers
- vetting: none — anyone can publish a raise for $15; do your own research
- investors on record before this raise: none

## Founder claims (unverified — absence is itself a disclosure)

- edge, in the founder's words: Instead of paying full price for one fixed-size challenge, traders pay one draw price and may land a challenge that normally costs up to $2,000, with odds published upfront.
- founder commitment (self-stated): part-time — alongside other work, by design.
- customers: Prop-firm traders: people already paying for evaluation challenges to get a funded trading account.
- why they buy: A cheap draw that raises their odds of landing a large-account challenge.
- how the founder knows it solves a real problem: Several prop traders we spoke to said they would use it. Still unproven: no one has shipped this format before.
- founder-stated TAM: not provided
- metric — Users: 0 (as of 2026-10-15)
- what exists today (founder-reported): 1 of 4 parts live
  - Landing page & waitlist: live
  - Draw app: building
  - Prop-firm partnership: building
  - Trading agents: planned

## Links (founder-provided — verify control yourself)

- website: https://drawup.xyz
- x: https://x.com/DRAWUPxyz
- telegram: https://t.me/sparkdotfun/12644
- demo: https://drawup.xyz
- contact: https://x.com/Xrisborg

## Onchain

- raise: 6JchnoE9U6yVuKqCAc8EmDK5Y8KGaYyGhaXK9ACfcvDw (v0.7)
- token mint: 2HPNEWcxDDnLhdSmfsNPf6TC1byJXPNj6mczqY5ymeta
- quote mint: EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
- base vault: 8x97mK8uuJWjsX8xPXevSCyTyRaGNsijMagDrQGZNqsg
- quote vault: Gpd2aoS2hsL9yk3amtVFYWJ75xVb9kteQ4fY5L1iiQfm
- authority: LRrTQLqFzAPxjschuAKQAqH1XHBuBgHqwhybENStARt

## Founder's pitch (verbatim, frozen at publish, unreviewed)

## The problem

Prop-firm traders pay $60 to $2,000 for each evaluation challenge, and the price climbs with the account size. Many fail and pay again, so a shot at a large account is expensive and most retail traders stick to small ones. There is no cheaper way to try for a large challenge, and nothing fun about buying one. So let's rip one!

## The edge in one line

Instead of paying full price for one fixed-size challenge, traders pay one draw price and may land a challenge that normally costs up to $2,000, with odds published upfront.

## Who it's for

Customers: Prop-firm traders: people already paying for evaluation challenges to get a funded trading account.

Why they buy: A cheap draw that raises their odds of landing a large-account challenge.

How we know: Several prop traders we spoke to said they would use it. Still unproven: no one has shipped this format before.

## Why this, why now

Gacha has gone mainstream onchain: crypto users now buy randomized draws backed by real assets every day. At the same time, retail prop firms have multiplied and compete hard for new traders, which opens room for new ways to reach them. DRAWUP sits where the two meet. Next comes a second layer: trading agents that users can pay for and customize to trade their funded account, an experiment the same audience is ready for.

## What we're building

### Landing page & waitlist (live today)

drawup.xyz is live and collecting waitlist sign-ups.

### Draw app (building)

Pay for a draw, reveal a prop-firm challenge of random size. Shipping within a month.

### Prop-firm partnership (building)

Partner firm that issues the challenges. Being negotiated.

### Trading agents (planned)

Agents users can pay for and customize to trade their funded account.

## Traction

drawup.xyz is live with a landing page and a waitlist. The draw product is almost ready and should ship within a month. The prop-firm partnership that supplies the challenges is still being finalized.

## Key metrics

- Users: 0 (as of 2026-10-15)

## Use of funds

$20,000 raise: 20% seeds token liquidity, 80% ($16,000) goes to the treasury. Monthly spend is capped at $2,000, about 8 months of runway: $1,000 for tech and infrastructure (hosting, RPC, draw engine) and $1,000 for marketing and operations. 
No salary: Chris is paid only through the team package, which unlocks only if the token price multiplies.

## Roadmap

### Nov 2026 — First prop-firm partnership

Sign the partner firm that issues the challenges.

### 2026-11-02 — DrawUp App launch

Public launch: pay for a draw, reveal a challenge, odds published.

### 2026-12-01 — AI Agents Trading Challenge / Funded account



## Team

### Xris — Founder/CEO

Founding Partner and Chief Wealth Officer at SwissBorg.

### Spark — Advisor

10+ years of cumulative crypto experience. Involved in many GTM and product launch strategies. Supporting builders on tech, strategy and network.

## Risks

### Unproven format

No one has sold prop-firm challenges as a draw. Interest comes from conversations with traders, not from sales or a waitlist yet.

### Depends on prop-firm partnerships

DRAWUP needs a partner prop firm to issue the challenges. We are in talks with one firm but nothing is signed. Without a deal the product cannot launch, and partner terms may change the draw economics.

### Founder is part-time

Chris keeps his role at SwissBorg as his priority and builds DRAWUP on evenings and weekends. Progress depends on his spare time. He takes no salary from the raise.

### Team will propose removing the 18-month lock

After launch, the team intends to submit a proposal to remove the 18-month lock, as CARS did. Price-based unlocks (2x/4x/8x/16x/32x on a 3-month TWAP) still apply, so team tokens only unlock if the price gets there. The proposal passes only if the market approves it.

### Legal



## Go to market

Bootstrap a first community through the Backable raise: backers become the first users. Then grow through prop-firm partnerships: DRAWUP brings each firm new traders, and each firm brings its own audience to DRAWUP. We are already in talks with one prop firm, and a format no one else offers makes the deal easy to pitch.

## Differentiation

Prop firms sell challenges at fixed prices; no one sells them as a draw. DRAWUP turns a dry exam fee into a game with published odds, and the planned agent layer lets users put a customized trading agent on their account.

### Team (founder-provided)

- Xris (Founder/CEO, part-time): https://x.com/xrisborg
- Spark (Advisor, part-time): https://x.com/JustSparkIdeas

## Raise terms (verbatim, as printed on the raise page)

By contributing to the fundraise for tokens ("Tokens"), you acknowledge and agree to the [Backable Terms of Service](https://backable.biz/terms). Without limiting the foregoing, you also acknowledge and agree to all of the following information, terms and conditions:

The above descriptions, terms, and other content were created, determined, and supplied exclusively by prospective project contributors related to the ICO and are being republished on Backable for convenience of reference only, as third-party content. Backable is a technology platform being used by the prospective project contributors, and the owners and operators of Backable and their respective affiliates are not the persons creating, endorsing, sponsoring, or discretionarily operating the ICO. Backable and its owners and operators and their respective affiliates assume no (and by participating in the ICO or otherwise using Backable, you agree that they shall not have any) responsibility or liability for the accuracy or completeness of the above descriptions, terms and other content, or any other representations, statements, opinions, projections, terms, or information made by or on behalf of the prospective project contributors in connection with the ICO.

The following terms and conditions apply between you, on the one hand, and, on the other hand, both the owners and operators (and their affiliates) of Backable or MetaDAO and the prospective ICO project contributors and related legal entity(ies) and their respective affiliates:

1. **No Guarantees.**
   The Tokens are provided on an "as-is" and "as-available" basis. Participation in the fundraise does not come with any guarantees, promises, or assurances of any kind, including, but not limited to, financial return, performance, future utility, or access to any platform, product, or service.

2. **Not an Offer of Securities.**
   The Tokens do not represent a security, equity, loan, or ownership interest in any entity or project. Participation in this fundraise is not intended to be, and shall not be construed as, an offering of securities, nor does it constitute an offer or solicitation in any jurisdiction where such activity is unlawful. You are responsible to refrain from participation in the ICO if your jurisdiction does not permit such participation.

3. **Final Sale, Except As The Program Provides.**
   Except for the amounts the escrow program itself makes claimable as described in paragraph 7, contributions made as part of the fundraise are final. No party has the discretion to refund you, and you will not be entitled to a refund or compensation on any other basis, including loss of value or inability to use the Tokens. Where the program does make an amount claimable, no party has the discretion to withhold it either.

4. **No Liability for Losses.**
   To the fullest extent permitted by applicable laws, neither the organizers of this fundraise nor any of their affiliates, agents, advisors, officers, or representatives shall be liable for any direct or indirect loss or damage you may suffer, including without limitation: trading losses, loss of data, revenue, profit, or opportunity; or any errors, delays, or technical failures related to the fundraise or the Tokens.

5. **Nature of Token MetaDAO Platform ICOs.**
   You acknowledge and agree that the ICO is a transaction entirely by and among ICO participants, in which such participants contribute certain blockchain tokens into the sole control or custody of Solana-based "smart contracts" or "programs" as a method of establishing a decentralized autonomous decision market oriented toward the research, development, promotion and/or utilization of the above-described project. The ensuing market oracle–sometimes also referred to as a type of "DAO"-- is intended to govern both the deposited tokens and aspects of the related project, using "[Futarchy](https://docs.metadao.fi/governance/overview)". These smart contracts or programs exist independently of Backable or MetaDAO, on the Solana blockchain, and do not have a legal "owner" or "custodian", but instead will be controlled by the market-based governance process embedded in the decision market protocol, as expressed in the code of the smart contracts/programs. The deposited tokens do not represent a capital investment in any legal entity (including the legal entity referred to in the following paragraph) or group of managers or entrepreneurs, and the decision market may revoke funds out of the pool at any time, or may cease using the funds for the currently contemplated project or using them to pay the currently contemplated prospective project contributors, and may instead use them for other purposes, as determined by the decision market oracle aka "DAO." The current prospective project contributors will not immediately own or have any discretionary or managerial control of the deposit pool, and any related services such prospective project contributors provide will be on an independent contractor basis to the community, as determined on an ongoing basis by the decision market oracle aka "DAO." The tokens issued by the program/smart contract in exchange for deposited funds are not initially owned by, and are not being sold or offered by, Backable or MetaDAO or the prospective project contributors or any related entity(ies), but rather are issued by the smart-contract/system itself to enable ongoing functionality of the related decision market oracle aka "DAO". Any funds received from the deposit pool by the current prospective project contributors or future project contributors represent retroactive or prospective compensation for work done or to be done by such project contributors that is approved by the related decision market oracle aka "DAO", on the initiative of, and based on the managerial or entrepreneurial efforts of, participants in that market aka "DAO participants".

6. **DAO-Adjacent Entity aka BORG.**
   One or more members of the prospective project contributors may have established a particular type of legal entity related to the project. These entities, known as cybernetic organizations, aka 'BORGs", hold intellectual property related to the project and may receive the funds, if any, determined by the decision market oracle to be paid to the prospective project contributors as compensation for work done or to be done related to the project. BORGs contain special rules designed to provide accountability of project contributors to the community, including prohibiting the issuance of equity securities and requirements to consult the decision market oracle (sometimes on a signaling basis, sometimes on a binding basis) for decisions related to their work on the project and the related intellectual property and assets. Many of these entities are "segregated portfolios" of a Cayman Islands entity called Futarchy Governance SPC. Segregated portfolios provide separate layers of assets and liabilities within this entity, and each particular segregated portfolio is managed in the sole discretion of its "Manager(s)", subject to the terms and conditions of Futarchy Governance SPC and the Operating Agreement of that specific segregated portfolio. The ICO does not represent an investment in the SPC or segregated portfolio, and participants in the ICO and holders of the tokens being issued in the ICO do not have any legal rights in or ownership of the SPC or segregated portfolio, and are not owed any fiduciary or other duties by the participants in the SPC or segregated portfolio, but the SPC, in respect of the segregated portfolio, is legally required to abide by certain determinations of the decision market created by the ICO. Please review the project description above to determine the specific legal entity(ies) or other arrangements identified by the prospective project contributors. You hereby acknowledge and agree that you have reviewed, or had the opportunity to review, the information and documents presented or linked to from that description and acknowledge, consent to and accept the risks of all related legal entities and arrangements.

7. **Understanding the Mechanism.**
   This is an onchain fundraising mechanism with a fixed token supply and a stated funding goal. Commitments are not capped, but the amount the project receives is: everything committed above the goal remains the property of the participant who committed it.
   If the funding goal is not reached by close, every participant may reclaim the whole of their contribution. If the goal is exceeded, each participant may reclaim whatever part of their contribution did not convert into Tokens.
   **These amounts are claimed, not sent.** They are released by the program when you submit a claim transaction from the wallet that made the contribution. Nobody can approve, condition, delay or refuse that claim, there is no deadline for making it, and equally nobody can make it on your behalf. The same is true of the Tokens themselves in a funded raise.
   By participating, you confirm that you understand the [program](https://github.com/metaDAOproject/programs) and have reviewed the relevant documentation available at [https://docs.metadao.fi](https://docs.metadao.fi).

By contributing or attempting to contribute to the fundraise for Tokens, you confirm that you have read, understood, and accepted the terms above.

## Company decisions

- https://backable.biz/raises/6JchnoE9U6yVuKqCAc8EmDK5Y8KGaYyGhaXK9ACfcvDw#decisions — recent decision markets
- https://backable.biz/decisions/6JchnoE9U6yVuKqCAc8EmDK5Y8KGaYyGhaXK9ACfcvDw — company decision history
- https://backable.biz/decisions/6JchnoE9U6yVuKqCAc8EmDK5Y8KGaYyGhaXK9ACfcvDw/create — create a proposal

Company decision URLs accept the launch address or organization slug. Market pages accept the full proposal address or market code at /decision/<key>.

## How the mechanism works

- https://backable.biz/docs/how-backable-protects-you — escrow, claims, budgets in one page
- https://backable.biz/docs/doing-your-own-research — the diligence checklist this file feeds
- https://backable.biz/docs/reading-tokenomics — FDV, supply, unlock ladders, TWAPs
- https://backable.biz/docs/committed-vs-raised — why committed and raised differ
- https://backable.biz/docs/metadao-2 — MetaDAO 2.0: typed proposals and the adaptable performance package
