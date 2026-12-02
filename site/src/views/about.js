import { app, t, f } from '../app.js';
import { esc, asset } from '../util.js';

const PT = `
<h2>O que é este portal</h2>
<p>Este portal reúne, em um único lugar, vendas públicas de tokens ("ICOs", em sentido amplo) de protocolos cripto realizadas nos últimos cinco anos, a maioria com liquidação on-chain. Hoje essas vendas estão espalhadas por launchpads, fóruns e documentos distintos. O objetivo é permitir comparar projetos, plataformas e modelos de governança em uma só consulta. A base é limitada a cerca de 100 projetos e é revisada todo mês.</p>

<h2>Critérios gerais de inclusão</h2>
<ul>
<li><strong>Janela de cinco anos:</strong> vendas iniciadas entre dezembro de 2021 e dezembro de 2026. Captações anteriores, como ConstitutionDAO, SpiceDAO, FreeRossDAO, Merit Circle e Tempus, ficaram de fora.</li>
<li><strong>Venda pública:</strong> ICO, IDO, LBP (Liquidity Bootstrapping Pool), leilão, venda comunitária, captação por futarquia ou venda direta aberta ao público.</li>
<li><strong>Liquidação on-chain</strong>, ou plataforma curada de venda comunitária que entrega o token on-chain.</li>
<li><strong>Protocolo cripto:</strong> o token tem função em um protocolo ou aplicação.</li>
<li><strong>Fonte verificável:</strong> ao menos uma fonte pública (anúncio oficial, página da plataforma, documentação, explorador de blocos ou agregador citado).</li>
</ul>

<h2>O que ficou de fora</h2>
<ul>
<li><strong>Memecoins puras</strong> e bonding curves de memecoins. Exceções explícitas: Pump.fun (token do próprio launchpad) e Futardio Cult (lançamento inaugural da Futardio, com tesouro sob decision markets).</li>
<li><strong>Rodadas privadas</strong> e de venture capital, incluindo as negociações privadas de grupos da Echo.</li>
<li><strong>Vendas de nodes</strong> (por exemplo, 0G Labs na Fjord).</li>
<li><strong>Vendas da CoinList anteriores à Zama</strong> (WalletConnect, DoubleZero, Pipe, Rainbow e outras de 2025), por serem custodiais. A Zama (jan/2026) foi a primeira venda totalmente on-chain da CoinList; só vendas on-chain entram.</li>
<li><strong>Token META da MetaDAO:</strong> não houve ICO público (airdrop e venda OTC aprovada por futarquia).</li>
<li><strong>Vendas pequenas</strong> de várias plataformas, para respeitar o teto de cerca de 100 projetos. Há exemplos nos arquivos de fontes de cada coletor.</li>
<li>A <strong>Monad</strong> entra como exceção: a venda foi na plataforma custodial da Coinbase, mas é a venda emblemática dela e o token circula na rede Monad.</li>
</ul>

<h2>Regras de seleção por família de plataformas</h2>
<h3>1. MetaDAO e launchpads de futarquia (Solana e Base)</h3>
<ul>
<li><strong>MetaDAO (lançamento curado):</strong> todos os ICOs curados, de abril de 2025 a novembro de 2026, inclusive os quatro liquidados (mtnCapital, Ranger, ZKLSOL e Paystream), casos importantes do mecanismo de futarquia. Lista cruzada entre o diretório da 01Resolved e metadao.com.</li>
<li><strong>Futardio / Backable (lançador sem permissão da MetaDAO):</strong> só raises concluídos com <strong>US$ 50 mil ou mais aceitos</strong>. Raises menores foram excluídos para respeitar o teto global.</li>
<li><strong>Umia</strong> (futarquia em Base/EVM).</li>
<li>Valor captado = USDC <em>aceito</em>; o mínimo da venda vira "meta". Supply e FDV dos projetos curados da MetaDAO são <em>derivados</em> (tokens vendidos ÷ % de venda pública na distribuição).</li>
</ul>
<h3>2. Jupiter LFG Launchpad (Solana)</h3>
<ul><li>Os seis lançamentos da v1, escolhidos por voto da Jupiter DAO (que recebe 0,75% do supply), com venda via Meteora DLMM e Alpha Vault. O sétimo lançamento da retrospectiva e o HumidiFi não foram verificados.</li></ul>
<h3>3. Juicebox (Ethereum)</h3>
<ul><li>Captações de DAOs com emissão de token: AssangeDAO (fev/2022) e MoonDAO (dez/2021). Valores em ETH convertidos em USD pelo valor reportado na imprensa no fechamento.</li></ul>
<h3>4. Plataformas de venda comunitária curadas e vendas diretas</h3>
<ul>
<li><strong>Sonar (Echo, adquirida pela Coinbase), Legion e Kraken Launch, Buidlpad, Kaito Capital Launchpad (depósito em USDC na Base), Binance Wallet Prime Sales e CoinList on-chain.</strong> Enumeradas pelas listas oficiais de cada plataforma e por anúncios dos projetos.</li>
<li><strong>Vendas diretas on-chain</strong> feitas pelo próprio projeto (por exemplo, World Liberty Financial, Aztec, Zama e Flying Tulip).</li>
<li>Cobertura anterior a 2025 é pequena nesta família: essas plataformas só começaram a vender em 2024 e 2025.</li>
</ul>
<h3>5. Launchpads de IDO e LBP (Fjord Foundry, Copper, Polkastarter, DAO Maker, Seedify, ChainGPT Pad, Camelot)</h3>
<ul>
<li>Essas plataformas fizeram centenas de vendas, quase todas micro-captações. Por isso a seleção priorizou <strong>captações de cerca de US$ 1 milhão ou mais</strong> (a maioria são LBPs).</li>
<li><strong>Governança por DAO</strong> foi critério de prioridade (por exemplo, Olas e Shutter), mesmo com captação menor.</li>
<li>Cada launchpad tem de 3 a 5 projetos com dados rastreáveis de venda (preço, tokens, data, vesting) entre 2022 e 2025.</li>
<li><strong>Casos de fracasso</strong> foram incluídos de propósito, para dar equilíbrio à amostra (por exemplo, AutoLayer, Ink Finance, Earn'M, Kima, SpartaDEX, KingdomX, Galaxy Fight Club e Overlay, todos com queda superior a 95%).</li>
</ul>

<h2>Campos e convenções</h2>
<ul>
<li><strong>Captado:</strong> valor realmente vendido na plataforma indicada, não o total entre plataformas. Quando só o tamanho da rodada foi divulgado, preenchemos a meta e deixamos o captado vazio. Casos como Flying Tulip (soma de todas as tranches, inclusive seed privado) e Intuition (só a etapa da Legion) estão explicados no próprio registro.</li>
<li><strong>Rede:</strong> rede principal da venda ou do token. Nas vendas da Kaito é Base (a plataforma só aceita USDC na Base). Rótulos compostos, como "Ethereum / BNB Chain", são reduzidos à primeira rede nos filtros.</li>
<li><strong>Campo vazio</strong> significa informação não encontrada, nunca zero. Quando fontes divergem, o campo fica vazio em vez de escolhermos um valor.</li>
<li><strong>ROI atual</strong> = último preço da série ÷ preço de venda, só quando ambos existem. <strong>Dias desde a venda</strong> contam do fim da venda (ou do TGE, se faltar). <strong>Completude</strong> = fração dos campos-chave preenchidos.</li>
<li><strong>Confiança</strong> (alta, média, baixa) e <strong>data da última verificação</strong> constam em cada registro. Dados vindos só de agregadores (ICO Drops, CoinLaunch, CoinCarp) têm confiança baixa.</li>
</ul>

<h2>Tipos de governança</h2>
<p>O tipo é determinado a partir de fontes primárias (documentação, fóruns, Snapshot, DAOs, páginas de fundações e divulgações como as do Blockworks Token Transparency). Quando nenhuma fonte primária documenta o modelo, o campo fica <strong>vazio</strong>, não "sem governança".</p>
<ul>
<li><strong>Votação por token:</strong> decisões por votos ponderados por tokens (incluindo veTokens).</li>
<li><strong>Futarquia:</strong> decisões guiadas por mercados de previsão condicionais (decision markets).</li>
<li><strong>Multisig:</strong> carteira multiassinatura controlada por um grupo, sem voto vinculante de detentores.</li>
<li><strong>Fundação:</strong> uma fundação ou entidade jurídica decide.</li>
<li><strong>Híbrida:</strong> combinação de mecanismos (por exemplo, multisig com veto de detentores, ou Snapshot com conselho que revisa).</li>
<li><strong>Sem governança:</strong> fonte primária indica ausência de governança formal.</li>
</ul>
<p>A classificação é um retrato do momento da verificação. Vários projetos têm modelos "em transição" (por exemplo, Boundless, Squid e Momentum), e a nota de governança de cada registro diz o que está ativo e o que ainda é plano.</p>

<h2>Preços</h2>
<ul>
<li>Séries diárias em US$ (um ponto por dia UTC). Fonte principal: CoinGecko (último ano) e DefiLlama (histórico completo por id do CoinGecko).</li>
<li>Em alguns tokens, o histórico anterior ao lançamento nas APIs gratuitas foi completado com fechamentos diários de Binance, Bybit ou Gate.io (par em USDT, tratado como USD), aceitos só quando coincidiam com o CoinGecko nos dias sobrepostos. Tokens sem id no CoinGecko usam o GeckoTerminal (pool principal), que cobre cerca de seis meses.</li>
<li>Oito projetos não têm série de preços (sem listagem ativa ou sem id verificado).</li>
</ul>

<h2>Atualização mensal</h2>
<p>A base é viva. Uma vez por mês: os preços são recoletados, o status dos projetos é reverificado e novas vendas são adicionadas conforme os critérios acima. O processo está descrito em <code>UPDATE.md</code> no repositório. A data da última atualização aparece no topo desta página.</p>

<h2>Limitações conhecidas</h2>
<ul>
<li><strong>Amostra, não censo.</strong> A base é limitada a cerca de 100 projetos. As vendas escolhidas dependem das regras acima e há viés de seleção (por exemplo, valor mínimo de captação, presença de fonte pública e prioridade a DAOs).</li>
<li><strong>Cobertura desigual no tempo:</strong> poucas vendas de plataformas curadas antes de 2025, e a família MetaDAO existe só desde 2025.</li>
<li><strong>Valores de captação não são totalmente comparáveis:</strong> alguns são só uma plataforma, outros somam tranches; vendas em ETH foram convertidas pelo valor da imprensa. O total captado exibido é apenas indicativo.</li>
<li><strong>Dados incompletos:</strong> fundadores ausentes (muitos são pseudônimos), tokenomics parciais em vários projetos (a validação sinaliza quando a soma não fecha 100%) e FDV vazio onde fontes divergem.</li>
<li><strong>Preços:</strong> séries de tokens pouco líquidos são ruidosas; alguns históricos começam depois do TGE (por exemplo, o token da Ethos ficou bloqueado até 08/10/2026 e o da Overlay não tem dados antes de ago/2025); a série da IguVerse é do token IGU e termina em fev/2025, quando a negociação parou (a CoinGecko hoje lista outro token, o IGUP).</li>
<li><strong>Governança:</strong> reflete a data da verificação e pode mudar; nos casos sem fonte primária, o tipo foi deixado em branco.</li>
<li>Fontes secundárias (agregadores) podem conter erros. Cada registro lista suas fontes para conferência.</li>
<li>Dados cripto são voláteis e muitas vezes inconsistentes entre fontes. Este portal tem finalidade informativa e acadêmica e não constitui recomendação de investimento.</li>
</ul>`;

const EN = `
<h2>What this portal is</h2>
<p>This portal brings together, in one place, public token sales ("ICOs" in the broad sense) of crypto protocols from the last five years, mostly settled on-chain. The database is capped at about 100 projects and reviewed every month.</p>
<h2>General inclusion criteria</h2>
<ul>
<li><strong>Five-year window:</strong> sales started between December 2021 and December 2026.</li>
<li><strong>Public sale:</strong> ICO, IDO, LBP, auction, community sale, futarchy raise or open direct sale.</li>
<li><strong>On-chain settlement</strong>, or a curated community-sale platform delivering the token on-chain.</li>
<li><strong>Crypto protocol</strong> token with a function in a protocol or application.</li>
<li><strong>Verifiable source:</strong> at least one public source.</li>
</ul>
<h2>Excluded</h2>
<ul>
<li>Pure memecoins (explicit exceptions: Pump.fun and Futardio Cult), private and venture rounds, node sales.</li>
<li>CoinList sales before Zama (custodial). Only on-chain CoinList sales are included.</li>
<li>Sales before December 2021, the META token (no public ICO), and small sales dropped to respect the ~100-project cap.</li>
<li>Monad is an exception: the sale ran on Coinbase's custodial platform, but it is the flagship Coinbase sale and the token lives on Monad.</li>
</ul>
<h2>Selection rules per platform family</h2>
<ul>
<li><strong>MetaDAO / futarchy:</strong> all curated MetaDAO ICOs (Apr 2025 to Nov 2026, including four liquidated ones); Futardio/Backable only completed raises with US$ 50k or more accepted; Umia.</li>
<li><strong>Jupiter LFG:</strong> the six v1 launches chosen by Jupiter DAO vote.</li>
<li><strong>Juicebox:</strong> AssangeDAO and MoonDAO.</li>
<li><strong>Curated sale platforms and direct sales:</strong> Sonar (Echo), Legion and Kraken Launch, Buidlpad, Kaito Capital Launchpad (Base, USDC), Binance Wallet Prime Sales, on-chain CoinList and direct sales by projects.</li>
<li><strong>IDO/LBP pads</strong> (Fjord Foundry, Copper, Polkastarter, DAO Maker, Seedify, ChainGPT Pad, Camelot): raises of about US$ 1M or more, DAO governance as a priority, 3 to 5 projects per pad, and failures included on purpose for balance.</li>
</ul>
<h2>Fields and conventions</h2>
<ul>
<li>Raised = amount actually sold on the named platform. Empty field means not found, never zero; conflicting sources leave the field empty.</li>
<li>Current ROI = latest price ÷ sale price, only when both exist. Days since sale count from sale end (or TGE).</li>
<li>Every record has a confidence level and last verification date.</li>
</ul>
<h2>Governance types</h2>
<p>Determined from primary sources only. If none documents the model, the field is left <strong>empty</strong>, not "none". Types: token voting, futarchy, multisig, foundation, hybrid, none. Several projects are in transition; each record's governance note says what is live and what is only planned.</p>
<h2>Prices</h2>
<p>Daily USD series from CoinGecko (last year) and DefiLlama (full history). Some pre-listing gaps were filled with Binance, Bybit or Gate.io daily closes. Eight projects have no price series.</p>
<h2>Monthly update</h2>
<p>Prices are re-pulled, status re-verified and new sales added once a month (see <code>UPDATE.md</code>).</p>
<h2>Known limitations</h2>
<ul>
<li>A sample, not a census, with selection bias and uneven coverage over time.</li>
<li>Raised amounts are not fully comparable across projects; the total raised is indicative only.</li>
<li>Missing founders, partial tokenomics, noisy prices for illiquid tokens and some truncated histories.</li>
<li>Secondary sources may contain errors; each record lists its sources.</li>
<li>Informational and academic only; not investment advice.</li>
</ul>`;

export function renderAbout(root) {
  const tt = t(), F = f(), gen = app.data.generated_at;
  const rs = app.data.records.map((r) => r.last_verified).filter(Boolean).sort();
  root.innerHTML = `<section class="hero slim"><h1>${esc(tt.about_title)}</h1></section>
  <div class="card prose">
    <p class="asof"><strong>${esc(tt.last_updated)}:</strong> ${F.iso(gen)}${rs.length ? ` · ${esc(tt.verified)}: ${F.date(rs[rs.length - 1])}` : ''} · ${app.data.count} ${esc(tt.lp_projects)}<br><a href="${asset('data/icos.json')}" download>${esc(tt.download)}</a></p>
    ${app.lang === 'pt' ? PT : EN}</div>`;
}
