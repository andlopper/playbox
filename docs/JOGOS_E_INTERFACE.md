# PlayBox — regras especializadas de produto e interface
Extração literal das seções 2–3 do contexto consolidado em 06/12/2026. Regras vigentes conhecidas, não substituem código atual ou decisão humana posterior. Consulte apenas o jogo/seção relevante. Não publicar conteúdo reservado.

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
