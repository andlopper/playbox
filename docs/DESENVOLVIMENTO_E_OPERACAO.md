# PlayBox — arquitetura, testes e operação
Extração literal das seções 4–6 do contexto consolidado em 06/12/2026. Confirmar HEAD, regras de custo vigentes em ../AGENTS.md e disponibilidade real antes de agir.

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
