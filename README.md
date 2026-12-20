# PlayBox — jogos juntos

Jogos presenciais para casais e grupos, com o celular como apoio. Projeto do Estúdio Órbita.

- [Jogar PlayBox](https://andlopper.github.io/playbox/)
- [N0 — Instruções para agentes](AGENTS.md) — regras permanentes e precedência.
- [N1 — Contexto mestre](CONTEXTO-MESTRE.md) e [estado atual](ESTADO_ATUAL.md) — entrada e checkpoint.
- [N2 — Jogos e interface](docs/JOGOS_E_INTERFACE.md) e [desenvolvimento e operação](docs/DESENVOLVIMENTO_E_OPERACAO.md) — consultar a seção pertinente.
- [N3 — Índice histórico](historico/2026-12-20/INDICE.md) — originais e registros datados, sob demanda.

## Desenvolvimento

Aplicação estática em HTML, CSS e JavaScript, sem etapa de build obrigatória.

```sh
python -m http.server 8000
node test.mjs
node test-private.mjs
```

Abra http://localhost:8000/ para testar a interface. A publicação usa GitHub Pages; confira os detalhes e a política de cache em [desenvolvimento e operação](docs/DESENVOLVIMENTO_E_OPERACAO.md).
