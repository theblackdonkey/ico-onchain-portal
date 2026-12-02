# Portal de ICOs On-chain

Portal público e interativo que reúne, em um único lugar, vendas públicas de tokens (ICOs, IDOs, LBPs, leilões, captações por futarquia e vendas diretas) de protocolos cripto dos últimos cinco anos, com liquidação on-chain ou em plataformas curadas.

É o produto técnico-tecnológico (PTT) da disciplina **Tópicos Especiais**, no **Mestrado Profissional em Administração da UDESC/ESAG**.

Site publicado: <https://theblackdonkey.github.io/ico-onchain-portal/>

O que dá para consultar: resumo do projeto, fundadores, rede, launchpad, tokenomics e vesting, tipo de governança, linha do tempo, fontes e gráfico de evolução do preço (quando houver série). A interface está em português, com opção de inglês.

## Como rodar localmente

Requisitos: Node.js 20 ou superior.

```bash
cd site
npm install
npm run build      # valida data/raw e data/prices, gera data/icos.json e constrói o site em ../public-site
npm run preview    # http://127.0.0.1:4173
```

Outros comandos, também a partir de `site/`:

```bash
npm run dev            # servidor de desenvolvimento (rode antes npm run data)
npm run data           # só gera data/icos.json e data/report.md, sem construir o site
npm run build:sample   # usa os dados FICTÍCIOS de data/sample/ (nunca misturados à base real)
```

A pasta `data/sample/` existe só para desenvolvimento e está marcada como falsa. O site gerado com ela exibe um aviso na tela.

## Atualização mensal

A base é viva: uma vez por mês os preços são recoletados, o status dos projetos é reverificado e novas vendas podem ser incluídas.

No GitHub Actions, o workflow **Deploy portal** (`.github/workflows/pages.yml`) roda no dia 1 de cada mês às 09:00 UTC (06:00 em Brasília, fuso America/Sao_Paulo) e também pode ser disparado manualmente (*Actions → Deploy portal → Run workflow*):

1. Recoleta as séries de preço (`scripts/refresh_prices.mjs`). Com o segredo opcional `COINGECKO_API_KEY`, usa o CoinGecko (últimos 365 dias) e a DefiLlama para preencher lacunas. Sem a chave, usa só a DefiLlama, que é gratuita e cobre o histórico completo por id do CoinGecko.
2. Reconstrói o site (`npm run build`) com `VITE_BASE=/ico-onchain-portal/`.
3. Faz commit das alterações em `data/prices`, `data/icos.json` e relatórios, e publica no GitHub Pages.

A revisão de status e a inclusão de vendas novas pedem julgamento humano (ou um agente que abra um pull request). O passo a passo está em [UPDATE.md](UPDATE.md). Relatórios de qualidade: [data/report.md](data/report.md) e [data/report_summary.md](data/report_summary.md).

## Fontes e limitações

- Cada registro lista as próprias fontes (páginas de launchpads, anúncios oficiais, documentação, exploradores de blocos e, em alguns casos, agregadores).
- As séries diárias de preço vêm da CoinGecko e da DefiLlama (e, na carga inicial, de fechamentos de corretoras quando o histórico gratuito estava incompleto).
- **Os números são indicativos.** Valores de captação não são totalmente comparáveis entre projetos (às vezes só uma plataforma, às vezes a soma de tranches; vendas em ETH foram convertidas pelo valor reportado na imprensa). Campos vazios significam informação não encontrada, nunca zero.
- A base é uma amostra de cerca de 100 projetos, não um censo, com regras de seleção por família de plataforma (ver a página *Metodologia* no site).
- Confira sempre as fontes primárias antes de usar um número. Este portal tem finalidade informativa e acadêmica e **não constitui recomendação de investimento**.

## Estrutura do repositório

```
data/raw/          um JSON por projeto (schema em scripts/build_data.mjs)
data/prices/       séries diárias [[unix_ms, preço_usd], ...]
data/icos.json     base mesclada (gerada)
data/sample/       dados fictícios de desenvolvimento
scripts/           validação, métricas, atualização de preços
site/              código do portal (Vite, JavaScript, Chart.js)
```

Licença do código: use e adapte com atribuição. Os dados pertencem às fontes citadas em cada registro.
