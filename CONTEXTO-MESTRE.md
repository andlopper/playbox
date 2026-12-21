# PlayBox — contexto mestre (entrada operacional)
Estrutura documental v2, revisada em 20/12/2026. Consulte [estado atual](ESTADO_ATUAL.md) para checkpoint datado e confirme o HEAD da branch autorizada. O código é fonte do comportamento implementado; requisitos e decisões aprovadas seguem a precedência em AGENTS.md. Leia AGENTS.md para regras obrigatórias.

## Identidade e requisitos
PlayBox, do Estúdio Órbita: jogos sociais presenciais para casais e grupos; a tela é apoio. "Jogue junto. Fora da tela." PT-BR natural, simples e divertido; mobile-first, PWA instalável, jogos públicos leves, sem necessidade de contas. Evitar complexidade, assinatura e custo desnecessários. Repositório público [andlopper/playbox](https://github.com/andlopper/playbox); produção [GitHub Pages](https://andlopper.github.io/playbox/). Área reservada isolada e autenticada no servidor; nunca expor conteúdo/credenciais ou modificar regras privadas sem fonte autorizada.

## Catálogo e interface
Ordem pública: Desafio criativo (clay), Quem sou eu? (who), Que número eu sou? (number), Onde estou? (history), Desenhe o logo (logo), Mímica (mime); Stop/Adedonha e Cinco segundos: em breve, não implementados; detalhes provisórios estão no código e não constituem novo requisito aprovado. Ajuda ? independente do jogo; preservar as artes aprovadas, segredo, placar, tempos, pular, não repetição, responsividade. Consultar regras específicas antes de qualquer mudança. Identidade visual roxo/azul escuro, verde-limão e branco; preservar acessibilidade e interação presencial.

## Arquitetura e continuidade
HTML/CSS/JS estático sem build obrigatório. app.js concentra jogos e UI; catalog.js e history-catalog.js são bases grandes, não carregar inteiras sem necessidade. private-entry.js integra área protegida, sw.js/pwa.js/manifest gerem PWA/cache, test.mjs e test-private.mjs são testes simulados. Não introduzir dados privados no cache ou localStorage. Versão e confirmação de publicação: consultar o checkpoint. GitHub Pages e healthcheck existente são mantidos, sem novos workflows.
- [ESTADO_ATUAL.md](ESTADO_ATUAL.md): versão, pendências, checkpoint.
- [docs/JOGOS_E_INTERFACE.md](docs/JOGOS_E_INTERFACE.md): regras integrais por jogo, ordem, artes, modais.
- [docs/DESENVOLVIMENTO_E_OPERACAO.md](docs/DESENVOLVIMENTO_E_OPERACAO.md): mapa técnico, catálogos, testes, releases, infra.
- [historico/2026-12-20/INDICE.md](historico/2026-12-20/INDICE.md): originais imutáveis, intervalos e registros datados de validação; não carregar tudo por padrão.
Para retomar: leia AGENTS, este arquivo e estado; consulte o necessário por tema. Não inventar roadmap, prazo, monetização ou conclusão.
