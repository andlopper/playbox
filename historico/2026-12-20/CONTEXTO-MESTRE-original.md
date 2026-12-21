# PlayBox — Contexto mestre

Última consolidação: 06/12/2026. Base de código inspecionada: main, commit 32ce6ecea5b36966a2f59b156c20166db2e1fff5 (05/12/2026 UTC), versão 1.1.5. Este documento registra o estado conhecido, não substitui a leitura do código atual.

> **AVISO OBRIGATÓRIO PARA TODA IA:** sempre leia este arquivo diretamente do GitHub antes de iniciar, retomar, corrigir, testar ou publicar qualquer tarefa do PlayBox. Esta é a memória operacional do projeto, criada para evitar desperdício da janela de contexto das conversas. Não reconstrua o projeto a partir de chats antigos, nem peça novamente informações disponíveis aqui. Leia somente os trechos adicionais de código e documentação pertinentes, use diffs e resumos, e mantenha este arquivo atualizado a cada mudança relevante. Consulte também [AGENTS.md](AGENTS.md). Se houver divergência, confirme o HEAD e o código vigente; registre a correção e não invente fatos.

## 1. Identidade e objetivo

- Projeto: PlayBox, do Estúdio Órbita.
- Conceito: jogos sociais presenciais para casais e grupos; a tela é apoio e não o centro da experiência. Frase: "Jogue junto. Fora da tela."
- Idioma: português brasileiro. Priorizar linguagem natural, simples, divertida e instruções claras.
- Repositório: https://github.com/andlopper/playbox (público); branch principal: main.
- Produção: https://andlopper.github.io/playbox/ (GitHub Pages).
- MVP original: Desafio da Massinha (evoluiu para Desafio criativo), Quem sou eu? e Desenhe o logo. Depois foram incorporados Mímica, Que número eu sou? e Onde estou?.
- Direção: mobile-first, PWA instalável, jogos leves e sem necessidade de contas para os jogos públicos. Evitar complexidade, assinaturas, serviços pagos ou infraestrutura desnecessária. O código público e o conteúdo reservado devem permanecer separados.

## 2. Catálogo e ordem da home

Ordem implementada na main 1.1.5 (sem área reservada desbloqueada):

1. Desafio criativo (clay)
2. Quem sou eu? (who)
3. Que número eu sou? (number)
4. Onde estou? (history)
5. Desenhe o logo (logo)
6. Mímica (mime)
7. Stop / Adedonha (stop) — Em breve, botão de jogo desabilitado.
8. Cinco segundos (five) — Em breve, botão de jogo desabilitado.

Cada linha tem um botão circular independente "?" à direita, que abre a mesma modal "Como jogar" reutilizada na configuração/partida. A ajuda dos jogos futuros pode ser consultada, mas não permite iniciar partida. O jogo reservado só aparece após autorização e, quando disponível, fica antes dos jogos públicos.

### Desafio criativo

- O antigo desafio da massinha foi generalizado: massinha, desenho, pintura ou outra técnica escolhida pelo grupo.
- Todos criam o mesmo tema; materiais ficam a critério do grupo; referência opcional antes/durante o desafio; no fim comparam e votam na melhor versão.
- Tempo padrão de 5 minutos; personalizável e opcional. Seleção inicial de categoria Personagens; permite outras categorias e dificuldades.
- Nomes dos jogadores obrigatórios, 2–10 participantes nos jogos coletivos. Não consumir rodada ao trocar tema; preservar placar, empates, cronômetro e controles.
- Arte aprovada: desafio-criativo-hq.webp (Sonic em três técnicas, legenda Massinha · Pintura · Desenho).

### Quem sou eu?

- Cada participante usa o próprio celular, com condições equivalentes combinadas pelo grupo.
- Ao iniciar, há contagem de 5 segundos para virar o aparelho e mostrar a tela aos demais, sem ver a resposta.
- Faz perguntas de sim ou não; os demais marcam Acertou, Não acertou ou Pular. Acertou soma um ponto; Não acertou consome rodada sem ponto; Pular troca a palavra sem consumir rodada quando houver disponibilidade suficiente. As rodadas seguintes iniciam nova contagem automaticamente.
- Nome opcional, dificuldade/categoria, rodadas e tempo configuráveis (padrão 2 minutos, limite opcional). Não repetir desafios na mesma partida.
- Mostrar nome, origem/franquia e referência quando pertinente. Não mostrar o segredo antes de virar o aparelho. Em paisagem, separar resposta e referência em colunas, manter controles e cronômetro visíveis; não aplicar layout de paisagem do segredo aos demais jogos indevidamente.
- Arte aprovada: quem-sou-eu.webp, fotografia horizontal com celular voltado aos amigos, Batman como exemplo.

### Que número eu sou?

- Variante individual da mecânica de Quem sou eu?. Cada jogador usa o próprio celular e combina intervalo inteiro inclusivo, rodadas e tempo. Presets 1–10, 1–100 e 1–1000; intervalo personalizado entre -999999 e 999999, inclusive zero e negativos. Validar limites, ordem, integralidade e quantidade de números distintos suficiente.
- Contagem inicial de 5 segundos; segredo oculto até virar a tela. Sorteio sem repetição e sem precisar materializar todos os inteiros do intervalo. Não usar catálogo de personagens nem controles de dificuldade/categoria.
- **Regra aprovada:** perguntas devem usar analogias do cotidiano e receber apenas sim/não. Proibido perguntar diretamente se o número é maior, menor, par, ímpar, múltiplo ou qualquer propriedade/comparação matemática direta. Só dizer o número diretamente no palpite final.
- Exemplos: "Se eu tivesse essa quantidade de filhos, seria estranho?", "Se fosse a temperatura em °C, estaria muito quente?", "Com esse valor em reais, eu conseguiria comprar um hambúrguer?".
- Acerto, erro, pular, pontuação, condições de igualdade e tempo padrão de 2 minutos seguem a mecânica dos jogos de adivinhação.
- Arte aprovada e já referenciada: que-numero-eu-sou.png, rapaz loiro com celular mostrando 57, três balões de perguntas apontados para o rapaz. Não recriar nem trocar a imagem sem solicitação. A correção dessa arte e sua inclusão na modal foram requisitos explícitos.

### Onde estou?

- Jogo de adivinhação de acontecimentos históricos (não é apenas adivinhar locais físicos como praia/cinema).
- Cada participante usa seu celular; combinar dificuldade, categoria, rodadas e tempo. Contagem de 5 segundos para virar a tela. Perguntas sobre época, lugar, pessoas e tipo de evento; respostas sim, não ou não sei. Identificar o acontecimento basta; data exata não é obrigatória.
- Mostrar nome, período, local e referência quando disponível, sem entregar a resposta ao participante antes da contagem. Mesmas regras de pontuação, pular, não repetição, tempo opcional e rodadas automáticas do jogo Quem sou eu?.
- Catálogo history-catalog.js: 150 eventos em cinco categorias, com período/local e referência. Exemplos devem existir de fato nessa base.
- Arte aprovada: onde-estou.png, mulher com celular e balões, exemplo "Homem na Lua" / "Primeiro ser humano na Lua" (1969, Lua; referência Apollo 11). Perguntas coerentes: fora da Terra?, século XX?, missão espacial?. Não usar apenas "Lua" como resposta.

### Desenhe o logo

- Desenhar de memória a mesma marca, sem consultar o logo antes ou durante o tempo. Papel/lápis/cores à escolha. Revelar a referência ao terminar, comparar desenhos e votar.
- Dificuldade configurável; não há seletor redundante de categoria, pois todos são marcas. Tempo padrão 2 minutos, opcional. Logo original oculto até encerrar a rodada, inclusive em dificuldade fácil. Botão unificado "Terminar - Revelar logo".
- Arte aprovada: desenhe-o-logo.webp, casal desenhando o logo da Nike em papéis separados.
- Catálogo: 100 marcas, com pelo menos 25 em cada nível conforme os testes vigentes. Priorizar marcas reconhecíveis no Brasil e referências corretas.

### Mímica

- Cada jogador tem uma vez de adivinhar; o próximo da lista é o ator (rotação circular). Apenas o ator vê as palavras no celular. Não falar, emitir sons nem mostrar a tela.
- Configurar nomes, dificuldade, categoria, quantidade de mímicas por jogador e tempo por jogador. Cronômetro obrigatório, compartilhado para todas as mímicas da vez; não reiniciar ao trocar palavra.
- Acertou dá um ponto a quem adivinha e consome um desafio. Não acertou consome um desafio sem ponto. Pular troca a palavra sem consumir desafio quando houver palavras extras, preservando o tempo. Ao acabar tempo ou cota, apresentar resumo e passar ao próximo. Maior pontuação vence; empates são válidos.
- Validar o tamanho do conjunto para todos os jogadores e não repetir palavras. As categorias são geradas no código a partir de itens selecionados e entradas próprias (ações, esportes, profissões, animais, personagens, objetos etc.).
- Arte aprovada: mimica.png, jogador simulando tocar violão e amigos adivinhando, com celular mostrando desafio/cronômetro. Tutorial é exclusivo desse jogo.

### Jogo reservado

- Existe uma área reservada autenticada para adultos, com jogo de casal; não publicar seu conteúdo, credenciais, detalhes de acesso, payload ou dados particulares no repositório público ou nos chats.
- A integração pública está em private-entry.js; o jogo reservado é entregue por função protegida do Supabase após autorização validada no servidor. Não colocar senha ou chave privilegiada no cliente. Login correto volta à home e não inicia o jogo automaticamente. Abrir o jogo somente quando selecionado; manter autorização em memória durante a navegação, sem guardar senha ou HTML privado em localStorage/service worker.
- Preservar o funcionamento atual da integração, incluindo retorno à home e isolamento. Para alterações do conteúdo reservado, consultar a documentação/código privado autorizado, não inferir regras ou publicar o material no frontend público.

## 3. Interface, identidade visual e tutoriais

- Fundo roxo/azul escuro (#17152b), verde-limão/neon para destaque, texto branco, cartões e controles arredondados. Preservar a marca PlayBox, a legibilidade, a responsividade e o header existente.
- Tela deve facilitar interação presencial. Evitar elementos inúteis; botões grandes, textos claros, controles acessíveis, feedback e foco adequados. Testar em retrato e paisagem, inclusive celulares pequenos.
- Tutoriais seguem o padrão de fotografia realista horizontal já aprovado, quando aplicável, mostrando pessoas interagindo, celular e exemplos coerentes com as regras. Não gerar novas versões de uma arte aprovada quando o pedido for só corrigir um detalhe.
- Fonte de verdade das modais: G, RULE_EXAMPLES, homeRule(), rulesModal(), bindRules() e helpButton() em app.js. A modal da home e a modal interna devem compartilhar conteúdo; incluir alt text e legenda específicos. Clicar na ajuda não deve iniciar partida. Fechar deve restaurar foco na home.
- Arquivos aprovados: desafio-criativo-hq.webp, quem-sou-eu.webp, que-numero-eu-sou.png, onde-estou.png, desenhe-o-logo.webp, mimica.png. Não substituir por imagem genérica nem misturar tutoriais. Manter os assets efetivos no cache offline.

## 4. Arquitetura e mapa de arquivos

Aplicação estática HTML/CSS/JS, sem framework, pacote npm ou etapa de build obrigatória na main inspecionada.

| Arquivo | Responsabilidade |
| --- | --- |
| index.html | Shell, CSS inline, header, home/app, footer com versão, privacidade/contatos e scripts versionados. |
| app.js | Catálogo combinado, regras, telas, estado, sorteios, filtros, timers, placar, modais, integração do menu reservado. |
| catalog.js | window.PLAYBOX_CATALOG: clay, who e logo. |
| history-catalog.js | window.PLAYBOX_HISTORY: eventos históricos. |
| private-entry.js | Autenticação e carregamento protegido da área reservada. |
| wake.js | Screen Wake Lock quando disponível; reacquire ao voltar à tela. |
| pwa.js | Instalação PWA e registro/atualização do service worker. |
| sw.js | Cache versionado, precache de assets permitidos, rede primeiro com fallback offline. |
| manifest.webmanifest | Manifesto PWA e ícones; scope/start_url /playbox/. |
| privacy.html | Privacidade e referências. |
| test.mjs | Testes automatizados JS dos jogos públicos/catálogos com DOM e relógio simulados. |
| test-private.mjs | Testes simulados da integração reservada. |
| .github/workflows/supabase-healthcheck.yml | Verificação diária e manual de disponibilidade do Supabase, com limite curto e relatório mensal. |
| .github/supabase-health-status.json | Último relatório mensal registrado; não é monitoramento em tempo real. |

- Estado público localStorage: playbox.public.session.v3; não persistir dados da área reservada. Não introduzir retomada de partida na home sem requisito (teste vigente verifica que não há botão "Retomar partida").
- Referências externas: consultar Wikipedia/Wikimedia e fontes de imagem conforme dados do catálogo, oferecer link de pesquisa quando necessário. Manter créditos/origem, nomes brasileiros reconhecíveis, franquia/série e referências corretas; não assumir que todo asset de terceiros é livre de direitos.
- PWA: cache de arquivos públicos permitidos, sem interceptar chamadas externas ou autenticação privada. Navegação network-first, fallback para index.html offline. Atualizar a versão do footer, parâmetros ?v= em index.html e manifest.webmanifest e CACHE/lista de assets em sw.js de forma consistente nas releases funcionais. O service worker remove caches antigos e faz claim dos clientes.
- Dados verificados em 06/12/2026: clay 166 entradas (Personagens, Animais, Comidas, Objetos); who 726 (personagens, personalidades, profissões, animais, comidas, objetos e subdivisões); logo 100; history 150. Mímica é derivada/expandida em app.js. Meta anterior de pelo menos 500 itens no Quem sou eu? já superada. Números são sorteados, não cadastrados.
- IDs únicos, dificuldades 1/2/3 (0 = todas na seleção), referências disponíveis e origem de personagens devem ser preservados. Ao expandir catálogos, evitar duplicações e validar referências reais.

## 5. Desenvolvimento, testes e release

1. Ler AGENTS.md e este documento; confirmar HEAD da main e diff dos arquivos relevantes. Não trabalhar com versão antiga nem sobrescrever alterações de outras sessões/branches.
2. Reproduzir problema ou identificar requisito e critérios de aceite. Trabalhar em mudança mínima; se houver várias pendências relacionadas, consolidar alterações em um commit quando possível.
3. Testar localmente usando Node e servidor HTTP simples: `node test.mjs`, `node test-private.mjs`, `python -m http.server 8000`. Em navegador, conferir console, home, modais, assets, fluxo real dos jogos afetados, retrato/paisagem, timer, troca de rodada e PWA/offline. Testes simulados não equivalem a teste de navegador nem à produção.
4. Para release funcional, sincronizar versão e cache, conferir diff e publicar na main conforme a solicitação. Não aumentar versão por simples documentação sem necessidade.
5. Confirmar execução do deploy do GitHub Pages e, se possível, abrir a URL de produção, verificar footer/versão, arquivos servidos e funcionalidade real. Se PWA mostrar versão anterior, investigar service worker/cache em vez de assumir que o commit resolveu; testar nova visita e atualização. Não confundir "commit realizado", "deploy concluído" e "validação de interface".
6. Atualizar contexto mestre com decisões, resultados de testes efetivamente executados, versão, status e pendências. Relatar objetivamente o que foi e o que não foi confirmado, sem prometer que uma ação futura já funcionará.

Checklist de regressão: menu/ordem e ajuda independente; jogos existentes; regras e imagens específicas; segredo oculto durante contagem; filtros, limites, nomes e sorteio único; pular sem consumir rodada quando permitido; placar e empate; cronômetros e expiração; responsividade; autorização reservada e ausência de conteúdo no menu bloqueado; atualização PWA/offline.

## 6. Infraestrutura e custos

- GitHub Pages hospeda o frontend. Usar infraestrutura existente e evitar execuções redundantes de Actions. O orçamento compartilhado de GitHub Actions estourou em novembro de 2026, afetando outros projetos; não repetir esse padrão.
- Preferir testes locais/execução disponível e um commit consolidado, sem pipelines extras por tentativa. Não criar novos workflows/agendamentos nem alterar planos pagos sem avaliar a necessidade e autorização. Evitar loops de deploy e tentativas cegas; diagnosticar logs e corrigir a causa.
- Supabase gratuito é a infraestrutura definida para a integração reservada e healthcheck. Manter secrets no servidor, privilégios mínimos e chamadas read-only de saúde.
- Workflow vigente: cron 12:17 UTC (09:17 em Brasília), manual e push somente quando o próprio workflow é alterado; job de até 2 minutos, três chamadas RPC playbox_healthcheck com retries limitados. Registra no máximo um status mensal para a main, evitando commits diários. Registro inspecionado: dezembro/2026, 3/3 chamadas saudáveis em 05/12/2026 02:39:26 UTC (run 47468819293). Isso não prova saúde atual ou autenticação funcional.
- Não copiar chaves, senhas ou tokens para a documentação. Não usar segredos em URLs, console ou logs. Não introduzir custos pagos apenas para contornar limites. Se for necessário alterar conta, orçamento, frequência ou infraestrutura, justificar antes.

## 7. Histórico recente e estado real em 06/12/2026

- v1.1.1: introdução/integração de Que número eu sou? e Onde estou? segundo histórico das conversas; v1.1.2: reorganização de menu. Não confundir relatos históricos com validação atual.
- v1.1.3: regras por analogias, tutorial do número e interrogações na home. v1.1.4: tutorial da Mímica. v1.1.5: restauração das alterações da v1.1.3 preservando os tutoriais posteriores, confirmada pelo commit 32ce6ec e pelo código da main.
- Último problema relatado pelo usuário em 05/12: interrogações da home e imagem do número não tinham aparecido em produção. Na inspeção de 06/12, ambos existem no código da main (home(), helpButton(), rulesModal(), RULE_EXAMPLES.number, que-numero-eu-sou.png, CSS e cache). Também existem as artes Onde estou? e Mímica e referências no código.
- A versão 1.1.5 está declarada no footer e no cache da main. **Não foi realizada nesta consolidação uma verificação direta da interface em produção nem uma nova execução dos testes**. Não declarar as pendências de produção encerradas com base somente no GitHub.
- Próxima checagem funcional quando retomar: abrir produção, confirmar 1.1.5 ou superior, ícone ? de todos os jogos, modal e arte correta do número, artes Onde estou? e Mímica, ausência de regressão. Se a produção estiver diferente da main, investigar deploy/cache antes de editar novamente.
- Stop / Adedonha e Cinco segundos permanecem como futuras funcionalidades, não implementadas. Não inventar roadmap, prazo ou monetização sem definição.

## 8. Protocolo de manutenção da memória

Ao finalizar cada tarefa relevante, atualizar somente as seções afetadas deste documento no mesmo commit do código quando possível: decisões de produto, comportamento, arquivos, versão/cache, infra, testes e pendências. Se uma mudança já consta no Git, referenciar o commit em vez de colar um log inteiro. Remover pendências comprovadamente resolvidas e distinguir "planejado", "no repositório", "publicado" e "verificado". Não incluir conversas pessoais, credenciais, imagens codificadas ou dados privados.

Para retomar em outra conversa basta o pedido "Retome o PlayBox, leia o AGENTS.md e o CONTEXTO-MESTRE.md do repositório e trabalhe na minha nova solicitação". O agente deve buscar a documentação atual sem pedir ao usuário para colar o contexto antigo.


<!-- GH-CUSTOS-V1 -->
## Governança obrigatória GitHub Actions — 15/12/2026
Aplicável a André, ChatGPT, Muse e demais agentes; prevalece sobre instruções antigas conflitantes. Não gastar além da franquia (US$ 0 adicional), mudar plano/cartão/visibilidade ou contornar quotas. Confirmar uso oficial por proprietário; planejar até 70% da franquia, reserva 30%, média 45 min Linux equivalentes/dia. Tetos mensais iniciais Órbita: HowCove 400, SSN 300, Cutroom 200, GTA VI 200, Neon 100, novos/testes 200, reserva 600; pessoal: Radar Diário CI 400, Radar QA/recrutadores 0, demais/reserva 1600; ajustar à franquia real. Projetos sem CI permanecem sem CI. Até 3 testes na nuvem por projeto/dia; priorizar local; agrupar commits, usar paths/concurrency, timeout por job e retenção 1–3 dias quando viável. Medir jobs, arredondamento, OS, paralelismo, tentativas e armazenamento. Apenas 1 retry transitório; parar em erro de quota, cobrança, autenticação ou determinístico; desativar one-shot concluído; cron só com finalidade, responsável e previsão mensal. Monitorar externamente diariamente: 50% alerta; 70% suspender experimentos; 80% só essenciais; 90% só emergência autorizada; 100% bloquear uso pago. Sem medição confiável, não iniciar cargas novas. Não usar runners hospedados para processamento recorrente de mídia/conteúdo ou cargas fora das finalidades permitidas; usar infraestrutura apropriada. Nunca expor dados privados, segredos ou material proprietário. Não reativar automações suspensas sem aprovação de André; preservar serviços essenciais já ativos. Limites documentais não substituem orçamento oficial/bloqueios técnicos. Registrar alterações no contexto e AGENTS.md.
<!-- /GH-CUSTOS-V1 -->
