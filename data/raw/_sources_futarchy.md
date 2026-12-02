# Fontes — coletor Futarquia & launchpads DAO-nativos

Última verificação: 2026-12-02. Scripts: `scripts/futarchy/` (`parse01.py`, `build_records.py`, `manual.py`, `prices.py`, `backfill_gate.py`). Para atualizar mensalmente: rebaixar as páginas 01Resolved (`/<slug>/overview` e `/ai/projects/<slug>.md`) e o `backable.biz/llms.txt`, rodar `parse01.py`, `build_records.py` e `prices.py`.

## Plataformas cobertas e como foram enumeradas

1. **MetaDAO (curated launchpad, Solana)**: lista completa enumerada a partir do diretório da 01Resolved (`https://www.01resolved.com/ai/projects.md` e `https://01resolved.com/docs/guides/project-slugs`, 31 ownership coins ativas + 5 liquidadas), cruzada com `https://metadao.com/companies`. Os dados de cada venda (início em unix, duração, preço, supply vendido, mínimo, comprometido, aceito, nº de contribuintes, distribuição de supply, pacote da equipe, propostas/decision markets) foram extraídos do payload embutido nas páginas `https://www.01resolved.com/<slug>/overview` e dos resumos `https://www.01resolved.com/ai/projects/<slug>.md`, que leem dados on-chain. A API da 01Resolved exige chave, e metadao.fi bloqueia acesso automatizado (Vercel checkpoint), por isso foram usadas essas páginas públicas mais o WebFetch das páginas metadao.com/companies.
2. **Futardio → Backable (lançador permissionless da MetaDAO)**: enumerado pelo índice `https://backable.biz/llms.txt` (121 raises listados: 17 OVERSUBSCRIBED, 4 FUNDED, 92 CLAIMABLE = meta não atingida/reembolsadas, 6 LIVE, 1 OPENS SOON). Detalhes de cada raise vêm de `https://backable.biz/raises/<address>/agents.md` (termos, FDV, supply, equipe declarada pelo fundador).
3. **Umia (futarquia em Base/EVM)**: `https://umia.finance/tge`, The Block.
4. **Jupiter LFG Launchpad (seleção por voto da Jupiter DAO, venda via Meteora DLMM / Alpha Vault)**: lista dos 6 lançamentos v1 pela retrospectiva oficial `https://discuss.jup.ag/t/retrospective-2-lfg/22111` e votações em vote.jup.ag (rodadas #1, #2, #3).
5. **Juicebox (captações de DAOs com emissão de token, Ethereum)**: AssangeDAO (fev/2022) e MoonDAO (dez/2021). ConstitutionDAO, SpiceDAO e FreeRossDAO ficaram fora porque captaram antes de dez/2021 (janela de 5 anos).
6. Blockworks Token Transparency (`https://blockworks.com/token-transparency/filing/<slug>`) foi usada como fonte primária de equipe para Umbra, Avici, Loyal, Solomon, P2P, Jurassic, The Syndicate.

## Decisões de inclusão

- Incluídos todos os 15 ICOs curados da MetaDAO (abr/2025 a nov/2026), inclusive os 4 liquidados (mtnCapital, Ranger, ZKLSOL, Paystream), que são casos importantes do mecanismo de futarquia.
- Futardio/Backable: incluídos apenas raises concluídos com **≥ US$ 50 mil aceitos** (10 projetos), para respeitar o teto global de ~100 projetos. Ficaram de fora (concluídos, mas pequenos): GeSIM ($28k), DRAWUP ($20k), MimiKrew ($20k), Orendal ($20k), DeFi Drones ($10k), PREDICT ($10k), LFOWN ($10k), Basket ($10k), Areal Finance ($10k), ACCRUE ($10k, liquidado em nov/2026). Os dados deles já estão em `/tmp/futx` e podem ser adicionados mudando o filtro.
- Futardio Cult é uma "memecoin governada por futarquia": incluída por ser o lançamento inaugural da Futardio e ter tesouro sob decision markets (não é bonding curve tipo pump.fun).
- O token META da própria MetaDAO **não** foi incluído: não houve ICO público (distribuição via airdrop/tesouro e venda OTC de até 2M META aprovada por futarquia em out/2025, ~US$ 10M). Pode virar um verbete de "plataforma" no portal.
- Jupiter LFG: os projetos não são de futarquia, mas o launchpad é DAO-nativo (projetos escolhidos por voto da Jupiter DAO, que recebe 0,75% do supply). O 7º lançamento citado na retrospectiva e o HumidiFi (WET, dez/2025, novo launchpad da Jupiter) não foram verificados.
- Não incluídos por falta de raise concluído relevante ou de dados: Star.fun (ex.: Predikt, Trace ~US$ 15k), Crafts (ReFi Hub falhou: US$ 250,8k de US$ 400k mínimo, reembolsado), Spark/JustSpark (opera via Futardio/Backable), Bedrock, OWNR (ownr.fi, sem lista pública de vendas concluídas encontrada), Believe/launchcoin (bonding curve de memecoins).

## Metodologia dos campos numéricos

- `raise_amount_usd` = USDC **aceito** (fundsAccepted) e `raise_target_usd` = mínimo da venda; o total comprometido aparece em `governance_notes` e na timeline.
- `sale_start` = abertura on-chain da venda (unixTimestampStarted); `sale_end` = data de fechamento informada pela 01Resolved; `tge_date` = fechamento (tokens são distribuídos e a liquidez é criada no fechamento).
- `total_supply` / `fdv_at_sale_usd`: para Backable/Futardio vêm direto do agents.md; para os curados MetaDAO são **derivados**: supply de gênese = 10M tokens vendidos ÷ % "Public Sale/ICO" da distribuição da 01Resolved, e FDV = preço do ICO × supply de gênese.
- `tokenomics` = distribuição de supply da 01Resolved; vesting da equipe = pacote de performance (tranches a 2x/4x/8x/16x/32x do preço do ICO por TWAP de 3 meses, com cliff até a data indicada).
- Valores das vendas Juicebox (ETH) estão convertidos em USD pelo valor reportado pela imprensa no fechamento.

## Lacunas / campos incertos

- Fundadores não encontrados: mtnCapital (criado pela comunidade mtndao), Superclaw, Futardio Cult, Jupiter (não verificado nesta rodada), Sharky, AssangeDAO. MoonDAO tem só primeiros nomes (Pablo, Kori) segundo a doc do Juicebox. Vários fundadores Backable/P2P são pseudônimos (marcados).
- Omnipair (fundador "Rakka"), Ranger, Rip Cars, ZKLSOL: fundadores vindos de agregadores (RootData, Dealroom, Solana Floor), confiança média.
- Sharky (SHARK): preço/quantidade de venda vêm de agregador (CoinCarp), confiança baixa. UpRock: só o teto do Alpha Vault (US$ 5M) e o preço inicial; o valor final captado não foi verificado. JUP: valor captado no pool de lançamento não verificado.
- `governance_type` de Zeus, Sharky e UpRock marcado como `none` porque não encontramos governança on-chain documentada; vale revisar.
- Sanctum: o tokenomics cobre só 50% do supply (airdrop 10%, pool LFG 10%, reserva comunitária 30%) e há divergência de preço do Alpha Vault (US$ 0,18 no plano original vs US$ 0,15 no guia final; usamos US$ 0,15).
- 01Resolved marca Loyal e The Syndicate como permissionless na API, mas Loyal está na lista curada da MetaDAO e The Syndicate no Backable; seguimos a plataforma da página de venda.

## _price_notes (histórico de preços)

CoinGecko free API só devolve os últimos 365 dias (o `/market_chart/range` também é bloqueado antes disso no plano público). Por isso: (1) CoinGecko `days=365`; (2) GeckoTerminal OHLCV diário do pool principal para tokens sem id no CoinGecko ou listados há menos de um ano (o GeckoTerminal público só retornou ~6 meses e pools antigos/migrados não trouxeram mais histórico); (3) Gate.io candles diários (par USDT, USDT≈USD), aceitos só quando o fechamento coincidiu com o CoinGecko dentro de 15% nos dias sobrepostos: JUP, CLOUD e DBR completos desde o lançamento; ZEUS rejeitado (divergência).

**Histórico truncado (sem dados antes de 2025-12-03):** Solomon, Avici, Umbra, Loyal, Omnipair (venda em jul/2025), Zeus Network, Sharky, UpRock, AssangeDAO, MoonDAO. mtnCapital tem só 19 pontos (mai–jun/2025, GeckoTerminal) porque o token foi resgatado/queimado. ZKLSOL começa em 2025-12-01. Ranger e ZKLSOL deram erro no CoinGecko (ids `ranger`/`zklsol` da 01Resolved) e usam só GeckoTerminal.

| slug | período | pontos | origem |
|---|---|---|---|
| 1609sat | 2026-11-09 → 2026-12-02 | 23 | geckoterminal:solana/pool A9fveG4YW2ZGwqkq6tDdcJcJsPwTziY4V3zxSNimL2ve backfill 23 pts |
| assangedao | 2025-12-03 → 2026-12-01 | 318 | coingecko:assangedao last365d (318 pts); geckoterminal:eth/pool 0xfe7aff6f4f1b0d9f65767e96573e6df8b1ff5920 backfill 0 pts |
| avici | 2025-12-03 → 2026-12-02 | 365 | coingecko:avici last365d (366 pts); geckoterminal:solana/pool 3D854kknnQhu9xVaRNV154oZ9oN2WF3tXsq3LDu7fFMn backfill 0 pts |
| cope | 2026-11-03 → 2026-11-30 | 18 | geckoterminal:solana/pool CLXu6iccwqdoG36M7odca5X712vjEnJ2kJSGuDBnmBhy backfill 18 pts |
| credible-finance | 2026-07-17 → 2026-12-02 | 139 | coingecko:credible-finance last365d (140 pts); geckoterminal:solana/pool 6yv1EcBitVUdf3YS4GTHdLmwrGGiPYT2jrh2xDjCxYQQ backfill 0 pts |
| debridge | 2024-10-17 → 2026-12-02 | 777 | coingecko:debridge last365d (366 pts); geckoterminal:solana/pool E5H5BXLranyJFHEzvR3R2j6kGDQ3Fnx8sPKSsgYqyya8 backfill 0 pts; gate.io DBR_USDT daily close backfill 412 pts (USDT≈USD; overlap check 6 days within 15%) |
| final | 2026-11-10 → 2026-12-02 | 23 | geckoterminal:solana/pool BbF5ibEVJAgDGvafhQGWqZX5TFJwDNX1AYXt6oxwdfQS backfill 23 pts |
| futardio-cult | 2026-03-11 → 2026-12-02 | 267 | coingecko:futardio-cult last365d (268 pts); geckoterminal:solana/pool CkEUCAooQi64UFhPFS5MWpZw6LQqjsDQBj3Z5uiXS1eN backfill 0 pts |
| hivebits | 2026-09-14 → 2026-12-01 | 74 | geckoterminal:solana/pool 3s6wbZfYT9zBh94uahMm17VJpKdNs1RNRhnw6hSta2y2 backfill 74 pts |
| jupiter | 2024-01-31 → 2026-12-02 | 1037 | coingecko:jupiter-exchange-solana last365d (366 pts); geckoterminal:solana/pool C8Gr6AUuq9hEdSYJzoEpNcdjpojPZwqG5MtQbeouNNwg backfill 0 pts; gate.io JUP_USDT daily close backfill 672 pts (USDT≈USD; overlap check 6 days within 15%) |
| jurassic-finance | 2026-05-18 → 2026-12-02 | 199 | coingecko:jurassic-finance last365d (200 pts); geckoterminal:solana/pool 6wmteHRgbJRSVPg8jaieZziKf7n1itADmWjJWQjCHcG1 backfill 0 pts |
| kimia | 2026-08-05 → 2026-11-28 | 96 | geckoterminal:solana/pool 6sQHygsfhAYrkQiGnyFHQ6s1s8ycJoajnNaVVuS3duzv backfill 96 pts |
| laso-finance | 2026-07-04 → 2026-12-02 | 152 | coingecko:laso-finance last365d (149 pts); geckoterminal:solana/pool Ffi7Ba7w2fhiCZ9H4ZRixuoi1peCVsL3YBc1Ay2JnD4A backfill 4 pts |
| loyal | 2025-12-03 → 2026-12-02 | 360 | coingecko:loyal last365d (361 pts); geckoterminal:solana/pool GxpJkPEsPmuRCCTNnfZaDKg4X3gf4ZPgmqgFqtibaPtK backfill 0 pts |
| moondao | 2025-12-03 → 2026-12-02 | 362 | coingecko:mooney last365d (363 pts); geckoterminal:eth/pool 0x6de28f1176311b7408329a4d21c2bd1441be157f backfill 0 pts |
| mori-finance | 2026-11-13 → 2026-12-02 | 20 | geckoterminal:solana/pool HByWtFDYwGw45A69cg4jwZFt78kmnD9q4kvKACUSdwB8 backfill 20 pts |
| mtncapital | 2025-05-07 → 2025-06-08 | 19 | geckoterminal:solana/pool 7qea2xrxCniHKpMsPaDL6RnZrG7A2B3f32keyAhm8sQb backfill 19 pts |
| omnipair | 2025-12-03 → 2026-12-02 | 365 | coingecko:omnipair last365d (366 pts); geckoterminal:solana/pool s45fTDhkzKPMFbNmUXA3bJNdF92z5cbVvHdY8LpznWQ backfill 0 pts |
| ordr-trade | 2026-07-31 → 2026-12-01 | 112 | geckoterminal:solana/pool 8MzXyimv29ivabhdzLN3Xa39jMrgteahWE3rNPKcEKpA backfill 112 pts |
| p2p-protocol | 2026-04-06 → 2026-12-02 | 241 | coingecko:p2p-protocol last365d (242 pts); geckoterminal:solana/pool CFYmVUEYikV8DaKDNs6WSHC5uAxG6T7KqFBCsAebACFu backfill 0 pts |
| paystream | 2025-10-27 → 2026-10-15 | 290 | coingecko:paystream last365d (269 pts); geckoterminal:solana/pool 6F88Y6iukU9GuL8CMWnx6YT832vBymNPicJBikQWeYe4 backfill 21 pts |
| ranger-finance | 2026-01-10 → 2026-12-01 | 135 | coingecko:ranger failed; geckoterminal:solana/pool 4SQckCmxJA6bMTw35sfTDPVBg9uaZ2MT79SEJ4Fgx6rA backfill 135 pts |
| rip-cars | 2026-07-25 → 2026-12-02 | 131 | coingecko:rip-cars last365d (132 pts); geckoterminal:solana/pool 3szfyfczcGxe6zpTQQBfnkF24SMakWChxp3aU68HNYij backfill 0 pts |
| sanctum | 2024-07-18 → 2026-12-02 | 868 | coingecko:sanctum-2 last365d (366 pts); geckoterminal:solana/pool F1KKNyUCsQcZLRjwQ4abX6Ri8gDAQ46nHwSHFKA5sFQv backfill 0 pts; gate.io CLOUD_USDT daily close backfill 503 pts (USDT≈USD; overlap check 6 days within 15%) |
| sharky | 2025-12-03 → 2026-12-02 | 365 | coingecko:sharky-fi last365d (366 pts); geckoterminal:solana/pool 5HdyTj1r6imCiNefJy4nXzDv3bDh7gF17rjHe4pptv1L backfill 0 pts |
| solomon | 2025-12-03 → 2026-12-02 | 365 | coingecko:solomon last365d (366 pts); geckoterminal:solana/pool DzYtzoNvPbyFCzwZA6cSm9eDEEmxEB9f8AGkJXUXgnSA backfill 0 pts |
| superclaw | 2026-03-09 → 2026-12-01 | 233 | coingecko:superclaw last365d (233 pts); geckoterminal:solana/pool 6WSUiKmBSM2B7QSxFAxgD9wquekzpkoRvKteFLvWWryU backfill 0 pts |
| the-inner-table | 2026-10-24 → 2026-12-02 | 30 | geckoterminal:solana/pool 9UuMVqMdjtuUKxqmcUFmXD6t6nzLQrrgbZcnkg4WGyBm backfill 30 pts |
| the-syndicate | 2026-10-11 → 2026-12-02 | 52 | coingecko:the-syndicate last365d (37 pts); geckoterminal:solana/pool 7YktVLcciZ12HnsM2VektRZuxaPE9VRSyYhGBid47b2A backfill 16 pts |
| umbra | 2025-12-03 → 2026-12-02 | 365 | coingecko:umbra last365d (366 pts); geckoterminal:solana/pool BLkBSE96kQys7SrMioKxeMiVbeo4Ckk2Y4n1JphKxYnv backfill 0 pts |
| umia | 2026-09-02 → 2026-12-02 | 92 | coingecko:umia last365d (93 pts) |
| uprock | 2025-12-03 → 2026-12-02 | 365 | coingecko:uprock last365d (366 pts); geckoterminal:solana/pool 4pP7bhpwraAXYwfdTuCn16VgghS7UBYR1zxiLqW8k4TF backfill 0 pts |
| zeus-network | 2025-12-03 → 2026-12-02 | 365 | coingecko:zeus-network last365d (366 pts); geckoterminal:solana/pool Dsxt7wUigQU5puH9nHjmfwnUenMycAgsFtrkfggLh8P1 backfill 0 pts; gate.io ZEUS backfill rejected (overlap mismatch or none: 6 days) |
| zklsol | 2025-12-01 → 2026-11-25 | 183 | coingecko:zklsol failed; geckoterminal:solana/pool HMF8x7U3s42gEEBohoHKwn3JqhG3eA5ZK2GSZA5z15QK backfill 183 pts |
