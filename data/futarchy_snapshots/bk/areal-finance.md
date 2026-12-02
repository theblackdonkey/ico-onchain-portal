# Areal Finance ($ARL) — Backable raise

> Machine-readable companion to https://backable.biz/raises/DGRgqaGL2sQnGM6WzBmvXTT5XhnEkTdKecGmF1mswtL5
> Deal terms and escrow figures come from onchain and API records. The pitch
> is the founder's own frozen text — Backable is permissionless and nobody
> reviewed it. Listing is not endorsement.

The Store of Value backed by real businesses

## Status

- state: FUNDED
- goal (hard cap on what the company receives): $10,000
- committed: $10,010 across 1 backers
- display rounding: Summary amounts and goal percentages round down; the committed record above retains full precision.
- demand: 1.0x the goal
- raised (received by the company): $10,000
- claimable back by backers: $10
- split of raised: $8,000 treasury · $2,000 liquidity

## The deal

- token price at goal (everyone pays this): $0.001
- MCAP at open (team and existing-investor tokens excluded): $12,900
- FDV (all tokens, locked included): $25,800
- total supply (fixed; minting needs a market-approved proposal): 25,800,000
- supply split: backers 10,000,000 (38.8%) · liquidity 2,900,000 (11.2%) · team 12,900,000 (50.0%)
- share of supply sold to backers: 38.8%
- team lock before any unlock: 18 months
- unlock ladder (3-month TWAP must hold each price): 2x → $0.002 · 4x → $0.004 · 8x → $0.008 · 16x → $0.016 · 32x → $0.032
- monthly budget after funding (onchain ceiling): $1,650
- at close (escrow releases): $8,000 to treasury (80.0%) · $2,000 seeds liquidity
- runway at that budget: ~4.8 months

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

- disclosure score (mechanical — counts what the founder chose to show, not idea quality): 2/7 — missing: six required answers, market size cites a source, a metric with a date, a founder-stated risk, a named, linked team member, demo, docs or code linked
- B1 transparency filing: filed
- concentration: top wallet 8NKNqMTm8kCQ55GjUCyJKGQ1ewz9Y7dr3qzThLSWRyFD holds 100.0% of committed capital across 1 backers
- vetting: none — anyone can publish a raise for $15; do your own research
- investors on record before this raise: none

## Founder claims (unverified — absence is itself a disclosure)

- edge, in the founder's words: not provided
- founder commitment (self-stated): not stated — that silence is an answer
- founder-stated TAM: not provided
- metrics: none provided

## Links (founder-provided — verify control yourself)

- website: https://areal.finance/
- x: https://x.com/areal_finance

## Onchain

- raise: DGRgqaGL2sQnGM6WzBmvXTT5XhnEkTdKecGmF1mswtL5 (v0.7)
- token mint: 6JSXRGMH6wNiukuLi4x6rSHazJMQL51WGbzirXxsmeta
- quote mint: EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
- base vault: 8EzAqS2kFxGFGpvPBEFuJHrfvPTve5VySQDjJqfeZJBq
- quote vault: 3bAPbrK9GLY3Kh72SR2PJEAeeBRyVULBGMLTAayLpw5W
- authority: LRrTQLqFzAPxjschuAKQAqH1XHBuBgHqwhybENStARt

## Founder's pitch (verbatim, frozen at publish, unreviewed)

**Areal Finance** plans to acquire and develop real-world businesses and other assets with the potential to generate income. The model centres on one token, **ARL**, and community governance through **Futarchy**.

### Operating model

Portfolio income available after expenses and obligations may support three activities, under community-approved rules:

- **Grow the portfolio.** Reinvest in acquiring and developing businesses and other assets.
- **Buy back ARL.** Purchase tokens on the open market and hold them in the treasury for potential over-the-counter (OTC) sales.
- **Burn ARL.** Burn an approved portion of repurchased tokens, reducing total supply by the amount burned.

### Buybacks and OTC sales

Buybacks are planned to be automated within approved budgets and parameters. ARL allocated to potential OTC sales remains in the **project treasury** until a transaction is approved and completed.

**Every OTC sale requires a separate proposal** specifying the token amount, price, transaction terms, and intended use of proceeds. The proposal is evaluated through a Futarchy decision market.

If approved, the sale may proceed on those terms. Proceeds enter the treasury and are used **for the purpose stated in the approved proposal**. Changing that purpose requires a new decision through Futarchy.

An OTC sale may be priced above the original buyback price, subject to market conditions, counterparty agreement, and proposal approval. Sale prices, volumes, and timing are not guaranteed.

### Community governance

The project operates under Futarchy. **Anyone may submit a proposal.** Every project decision goes through a proposal, with outcomes determined by markets for its approval and rejection under Futarchy rules.

This covers portfolio development, buyback budgets, OTC terms, burn allocations, and the use of treasury funds.

### About ARL

ARL is intended to be the project's single **governance and utility token**. Under the planned model, it does not confer equity, shareholder rights, ownership of assets, dividends, or direct entitlement to project income. Asset redemption and mandatory repurchases at a holder's request are not provided for.

*The asset and token mechanisms described here are planned. Returns, price appreciation, liquidity, and recovery of funds are not guaranteed. ARL may decline in value. Token labels and transaction mechanisms do not, by themselves, determine its legal status.*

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

- https://backable.biz/raises/DGRgqaGL2sQnGM6WzBmvXTT5XhnEkTdKecGmF1mswtL5#decisions — recent decision markets
- https://backable.biz/decisions/DGRgqaGL2sQnGM6WzBmvXTT5XhnEkTdKecGmF1mswtL5 — company decision history
- https://backable.biz/decisions/DGRgqaGL2sQnGM6WzBmvXTT5XhnEkTdKecGmF1mswtL5/create — create a proposal

Company decision URLs accept the launch address or organization slug. Market pages accept the full proposal address or market code at /decision/<key>.

## How the mechanism works

- https://backable.biz/docs/how-backable-protects-you — escrow, claims, budgets in one page
- https://backable.biz/docs/doing-your-own-research — the diligence checklist this file feeds
- https://backable.biz/docs/reading-tokenomics — FDV, supply, unlock ladders, TWAPs
- https://backable.biz/docs/committed-vs-raised — why committed and raised differ
- https://backable.biz/docs/metadao-2 — MetaDAO 2.0: typed proposals and the adaptable performance package
