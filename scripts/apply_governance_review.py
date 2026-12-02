#!/usr/bin/env python3
"""One-off governance/chain review applied 2026-12-02 (primary sources only; unknown stays null).
Kept in the repo as an audit trail of what was changed and why."""
import json, os
RAW = os.path.join(os.path.dirname(__file__), '..', 'data', 'raw')
TODAY = '2026-12-02'
U = {
 'kaito_faq': 'https://faq.yaps.kaito.ai/launchpad-faqs',
}
CH = {  # slug: (governance_type, notes_pt, dao_url, extra_sources, extra_fields)
 'almanak': (None, 'Governança por veALMANAK (lock de ALMANAK) prevista no white paper MiCA: votação on-chain sobre emissões, taxas e tesouraria, com "governança descentralizada" no roadmap de março/2026. A plataforma foi descontinuada (sunset) e nenhuma votação ativa foi encontrada em fontes primárias. Tipo mantido como não determinado.', None,
   ['https://almanak.co/almanak-mica-wp.pdf', 'https://app.almanak.co/staking'], {}),
 'boundless': ('multisig', 'A DAO Aragon (boundless.dao.eth, Ethereum) lista apenas o plugin "Boundless Multisig", sem propostas. O modelo planejado dá a quem faz stake de ZKC (veZKC, interface IVotes) poder de veto sobre upgrades e subsídios, com meta de set/2026 segundo a documentação; hoje o controle é de multisigs da equipe e da Fundação. Reverificar a transição.', 'https://app.aragon.org/dao/ethereum-mainnet/boundless.dao.eth/dashboard',
   ['https://app.aragon.org/dao/ethereum-mainnet/boundless.dao.eth/dashboard', 'https://boundless.mintlify.app/governance/introduction', 'https://github.com/boundless-xyz/zkc', U['kaito_faq'], 'https://dune.com/penley/boundless-kaito-capital-launchpad'], {'treasury_controlled_by_dao': False}),
 'ethos': ('foundation', 'Sem DAO. A Ethos Foundation (Ilhas Cayman) detém a propriedade intelectual; upgrades e parâmetros críticos exigem multisig 3 de 5 e detentores de $WHUF não têm direitos de voto. Segundo o white paper, a propriedade do contrato é renunciada após 08/10/2026.', None,
   ['https://blockworks.com/token-transparency/filing/ethos', 'https://help.ethos.network/help/who-governs-whuf', 'https://whitepaper.ethos.network/security/contracts-and-ownership'], {'treasury_controlled_by_dao': False}),
 'fogo': ('foundation', 'A Fogo Foundation, independente da equipe, oferece um "framework inicial de governança" rápido e coordenado, evitando descentralização prematura. Um relatório de terceiros (Kairos Research) recomenda Fogo Improvement Proposals com voto ponderado por stake; a adoção não foi confirmada em fonte primária.', None,
   ['https://www.fogo.io/blog/introducing-the-fogo-foundation', 'https://www.fogo.io/blog/fogo-validator-design'], {}),
 'infinex': ('hybrid', 'Modelo de "amplo input, execução estreita": um líder de projeto decide no dia a dia; detentores de Patron (NFT) votam referendos (IR) de meta-governança e podem substituir o líder por maioria. O referendo IR-7 "Establish Patron NFT Governance" consta como aprovado. Governança por NFT Patron, não por votação direta com o token INX.', 'https://proposals.infinex.xyz/irs',
   ['https://infinex.xyz/news/infinex-governance-retake', 'https://proposals.infinex.xyz/irs'], {}),
 'intuition': ('hybrid', 'Governança otimista: o multisig de administração (4 de 8) propõe mudanças em contratos, que executam a menos que detentores de veTRUST as vetem (veto exige 50% do poder de voto de veTRUST, janela mínima de 7 dias). O executor é uma DAO Aragon OSx. A Fundação mantém a autoridade sobre parâmetros, tesouraria e administração do token.', 'https://www.docs.intuition.systems/docs/intuition-smart-contracts/governance',
   ['https://www.docs.intuition.systems/docs/intuition-smart-contracts/governance', 'https://blockworks.com/token-transparency/filing/inuition'], {}),
 'momentum': ('token_voting', 'Modelo declarado na documentação e nos Termos: detentores de MMT travam para veMMT e votam propostas, parâmetros e emissões (ve(3,3)). Ainda não há votação ativa documentada: o DEX ve(3,3) está em testnet, com mainnet prevista para janeiro/2027, e a documentação não identifica fórum, Snapshot nem quem controla as chaves de upgrade. Classificação baseada no modelo declarado.', None,
   ['https://docs.mmt.finance/overview/vemmt-token', 'https://docs.mmt.finance/overview/mmt-token', 'https://docs.mmt.finance/legal/terms-of-service'], {}),
 'openmind': ('hybrid', 'A governança do ROBO é conduzida pela Fabric Foundation (não pela OpenMind): votação via Snapshot ponderada por ROBO (Fase 1, lançada em 03/07/2026), com revisão e implementação por um Foundation Security Council. Fases futuras prevêem assentos do conselho eleitos pela comunidade.', 'https://snapshot.box/#/s:roboecosystem.eth',
   ['https://fabric.foundation/blog/robo-governance-phase-1-foundation-security-council'], {}),
 'sport-fun': ('multisig', 'Sem DAO. Upgrades, pausas e execução da tesouraria são feitos por um Safe multisig 3 de 5 (rede Base) administrado pela equipe; a Sport.Fun Panama Foundation é a controladora final. $FUN não dá direito a voto hoje; votação via "Scouting" (inclusão de atletas) está planejada.', None,
   ['https://blockworks.com/token-transparency/filing/sport-dot-fun'], {'treasury_controlled_by_dao': False, 'chain': 'Base'}),
 'squid': ('multisig', 'No lançamento, a governança é limitada a sinalização comunitária não vinculante; upgrades do protocolo são geridos por um Security Council (multisig 3 de 5) e a tesouraria da Fundação por outro multisig 3 de 5. Votação on-chain vinculante, ponderada por $QUID em stake, está prevista a partir do 4º trimestre de 2026 (não verificada).', None,
   ['https://www.squidrouter.com/squid-token-sale-disclosures.pdf', 'https://docs.squidrouter.com/usdquid-token/quid-token/quid-utility'], {'treasury_controlled_by_dao': False, 'chain': 'Base'}),
 'theoriq': ('foundation', 'O THQ e a tesouraria são geridos pela Theoriq Foundation, e as recompras são reportadas com rastro on-chain. Votação de detentores (supermaioria de αTHQ) é citada apenas para mudanças futuras, como a Fase 2 de lock e slashing. Nenhum multisig ou DAO em operação foi divulgado. Confiança baixa.', None,
   ['https://www.theoriq.ai/tokenomics', U['kaito_faq']], {}),
}
NOTE_NONE = 'Tipo de governança não determinado: nenhuma fonte primária encontrada documenta uma DAO ou votação on-chain, mas também não afirma sua ausência. '
for slug in ['zeus-network', 'sharky', 'uprock']:
    CH[slug] = ('__keep_null__', None, None, [], {})
# Kaito Capital Launchpad is Base-only (USDC on Base): sale chain verified for these four
KAITO = {'espresso', 'theoriq', 'boundless', 'openmind'}
for slug, (gov, notes, dao, srcs, extra) in CH.items():
    p = os.path.join(RAW, slug + '.json'); r = json.load(open(p))
    if gov == '__keep_null__':
        old = r.get('governance_notes') or ''
        r['governance_type'] = None
        if not old.startswith('Tipo de governança não determinado'): r['governance_notes'] = NOTE_NONE + old
    else:
        r['governance_type'] = gov; r['governance_notes'] = notes
        if dao: r['dao_url'] = dao
        for k, v in extra.items(): r[k] = v
        r['sources'] = list(dict.fromkeys((r.get('sources') or []) + srcs))
    r['last_verified'] = TODAY
    json.dump(r, open(p, 'w'), ensure_ascii=False, indent=2)
for slug in KAITO:
    p = os.path.join(RAW, slug + '.json'); r = json.load(open(p))
    r['chain'] = 'Base'
    r['sources'] = list(dict.fromkeys((r.get('sources') or []) + [U['kaito_faq']]))
    r['last_verified'] = TODAY
    json.dump(r, open(p, 'w'), ensure_ascii=False, indent=2)
print('ok')
