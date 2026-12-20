# Estado atual — checkpoint documental 20/12/2026
Base main verificada: `a3e362bdcad4e7f81f560eb16c90ab4a0cf2fee6`. Originais arquivados; reorganização documental isolada, sem alteração funcional.
- Código atual: versão 1.1.5 observada no service worker, arquivos da home/ajuda e arte do número presentes; sem teste em navegador ou verificação de produção nesta migração.
- Registro mensal de healthcheck existente: dezembro/2026, 05/12 02:39:26 UTC, 3/3 saudáveis (run 47468819293). Não comprova disponibilidade atual. Workflow não alterado.
- Próxima ação funcional: verificar produção e cache, confirmar ?/modais e artes do número, Onde estou? e Mímica; se divergência, investigar antes de modificar. Stop e Cinco segundos ainda não implementados.
- Snapshot de 06/12 preservado abaixo; não tratar datas históricas como inspeção nova. Confirmar HEAD/versão/estado real antes de trabalhar.
- Migração de contexto: branch candidata; main permanece fonte oficial até aceite e reconciliação.

## 7. Histórico recente e estado real em 06/12/2026

- v1.1.1: introdução/integração de Que número eu sou? e Onde estou? segundo histórico das conversas; v1.1.2: reorganização de menu. Não confundir relatos históricos com validação atual.
- v1.1.3: regras por analogias, tutorial do número e interrogações na home. v1.1.4: tutorial da Mímica. v1.1.5: restauração das alterações da v1.1.3 preservando os tutoriais posteriores, confirmada pelo commit 32ce6ec e pelo código da main.
- Último problema relatado pelo usuário em 05/12: interrogações da home e imagem do número não tinham aparecido em produção. Na inspeção de 06/12, ambos existem no código da main (home(), helpButton(), rulesModal(), RULE_EXAMPLES.number, que-numero-eu-sou.png, CSS e cache). Também existem as artes Onde estou? e Mímica e referências no código.
- A versão 1.1.5 está declarada no footer e no cache da main. **Não foi realizada nesta consolidação uma verificação direta da interface em produção nem uma nova execução dos testes**. Não declarar as pendências de produção encerradas com base somente no GitHub.
- Próxima checagem funcional quando retomar: abrir produção, confirmar 1.1.5 ou superior, ícone ? de todos os jogos, modal e arte correta do número, artes Onde estou? e Mímica, ausência de regressão. Se a produção estiver diferente da main, investigar deploy/cache antes de editar novamente.
- Stop / Adedonha e Cinco segundos permanecem como futuras funcionalidades, não implementadas. Não inventar roadmap, prazo ou monetização sem definição.
