# Atualização mensal do Portal de ICOs On-chain

O portal é estático: todo o conteúdo vem de `data/raw/*.json` (um arquivo por projeto) e `data/prices/*.json` (série diária `[[unix_ms, preço_usd], ...]`). Atualizar a base = atualizar esses arquivos e reconstruir o site.

```
data/raw/<slug>.json      registros (schema compartilhado, ver scripts/build_data.mjs)
data/prices/<slug>.json   séries de preço diárias
data/icos.json            gerado (merge + métricas derivadas)
data/report.md            gerado (erros, avisos, campos ausentes, completude)
data/report_summary.md    gerado (totais por launchpad/rede/governança/ano, completude, lacunas em aberto)
data/sample/              DADOS FICTÍCIOS de desenvolvimento (nunca misturados)
site/                     código do portal (Vite + JS vanilla + Chart.js)
public-site/              saída estática gerada (hospedar esta pasta)
```

## Rotina mensal (1º dia útil do mês, ~1 h)

1. **Preços** (automático)
   ```bash
   export COINGECKO_API_KEY=...        # chave "demo" gratuita (opcional, aumenta o limite de chamadas)
   node scripts/refresh_prices.mjs                       # --source auto (padrão): CoinGecko (últimos 365 dias) + DefiLlama para lacunas
   node scripts/refresh_prices.mjs --source llama        # só DefiLlama (gratuito, sem chave, histórico completo por id do CoinGecko)
   node scripts/refresh_prices.mjs --only slug1,slug2    # só alguns projetos
   node scripts/refresh_prices.mjs --dry                 # só lista o que seria feito
   ```
   - O CoinGecko gratuito só entrega 365 dias por chamada. Por isso o script usa a **API de moedas da DefiLlama** (`coins.llama.fi/chart/coingecko:<id>`) como complemento: preenche o histórico que falta no início da série (lacuna entre o TGE e o primeiro ponto) e a cauda recente se o CoinGecko falhar. Não precisa de plano pago.
   - O merge é por dia UTC. Pontos existentes nunca são sobrescritos pela DefiLlama (os pontos novos do CoinGecko têm prioridade). Antes de juntar, o script compara a DefiLlama com a série existente nos primeiros 14 dias de sobreposição e **recusa o backfill** se a mediana divergir mais de 35%, registrando o motivo.
   - Tokens sem `coingecko_id` ficam sem atualização automática; preencha o id quando o token for listado. IguVerse usa o token antigo IGU (série encerrada em fev/2025, sem id), pois o id `iguverse` do CoinGecko hoje é outro token (IGUP).
   - Registro do que foi feito na carga inicial: 12 séries de 365 dias foram estendidas até o TGE (Solomon, Avici, Umbra, Loyal, Omnipair, Zeus Network, Sharky, UpRock, AssangeDAO, MoonDAO, Intuition, ZKLSOL), todas com desvio mediano de 0,1% a 7% na sobreposição.
2. **Reverificar status** (semiautomático / agente)
   - Para cada registro: o projeto continua ativo? Houve migração de token, rebrand, encerramento, hack, mudança de governança ou de rede? Atualize `current_status`, `governance_type`, `governance_notes`, `timeline` (acrescente eventos novos com `source_url`), `last_verified` (data de hoje) e `confidence`.
   - Priorize registros com `confidence: low` ou `last_verified` mais antigo que 90 dias (`data/report.md` lista a completude).
3. **Novas vendas** (agente coletor)
   - Varrer os launchpads e plataformas listados em `launchpads` (páginas de "past sales"/"completed", anúncios oficiais e feeds) em busca de vendas encerradas no mês anterior.
   - Aplicar os critérios de inclusão (página Metodologia): venda pública on-chain, ≤ 5 anos, protocolo cripto, pelo menos uma fonte primária.
   - Criar `data/raw/<slug>.json` seguindo o schema; nunca inventar valores, deixar `null` quando não achar e registrar a fonte em `sources`/`timeline`.
   - Remover do portal (arquivar em `data/archive/`) vendas que passaram de 5 anos, se a regra de janela móvel for mantida.
4. **Validar e construir**
   ```bash
   cd site
   npm ci                 # primeira vez
   npm run build          # valida -> data/icos.json -> copia preços -> data/report_summary.md -> vite build -> ../public-site
   less ../data/report.md # corrigir erros/avisos (registros inválidos são EXCLUÍDOS da base)
   node ../scripts/build_data.mjs --strict   # opcional: falha se houver erro de schema (útil em CI)
   npm run preview        # http://127.0.0.1:4173
   ```
5. **Publicar**: commit de `data/` e `site/` na branch `main`. O workflow `.github/workflows/pages.yml` reconstrói e publica no GitHub Pages. Conferir a página *Metodologia*: a data de "última atualização" vem de `generated_at`.

## Automação sugerida
- GitHub Actions (`.github/workflows/pages.yml`) com `schedule: cron: '0 9 1 * *'` (dia 1, 09:00 UTC = 06:00 em Brasília) roda `refresh_prices` → `build` → commit dos preços e relatórios → deploy. O segredo opcional `COINGECKO_API_KEY` (Settings → Secrets and variables → Actions) acelera a coleta no CoinGecko; sem ele, o workflow usa só a DefiLlama.
- Etapas 2 e 3 (status e novas vendas) pedem julgamento; rodar um agente mensalmente que abra um PR com as alterações em `data/raw/` para revisão humana.

## Métricas derivadas (calculadas em `build_data.mjs`)
`roi_x` = último preço ÷ `sale_price_usd` (somente se ambos existem) · `ath_roi_x` · `days_since_sale` (fim da venda → TGE → início) · `year` · `completeness` · `missing[]`.

## Regras de qualidade
- Campo desconhecido = `null`. Nunca zero, nunca estimativa sem fonte.
- Todo número de venda (captação, preço, FDV) com fonte em `sources`.
- `last_verified` só muda quando alguém realmente reverificou.

## Revisão de governança (dez/2026)
`scripts/apply_governance_review.py` registra a revisão feita em 02/12/2026 (fontes primárias, tipo deixado vazio quando não documentado). Reexecutar o raciocínio, não o script, na revisão mensal: governança "em transição" (Boundless, Squid, Momentum, Almanak, Theoriq, Sport.fun) é o primeiro item a reverificar.
