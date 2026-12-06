# PlayBox — jogos juntos

Jogos presenciais para casais e grupos, com o celular como apoio. Projeto do Estúdio Órbita.

- [Jogar PlayBox](https://andlopper.github.io/playbox/)
- [Contexto mestre do projeto](CONTEXTO-MESTRE.md) — visão, regras, arquitetura, decisões e estado atual.
- [Instruções para agentes de IA](AGENTS.md) — leitura obrigatória antes de trabalhar no projeto.

## Desenvolvimento

Aplicação estática em HTML, CSS e JavaScript, sem etapa de build obrigatória.

```sh
python -m http.server 8000
node test.mjs
node test-private.mjs
```

Abra http://localhost:8000/ para testar a interface. A publicação usa GitHub Pages; confira os detalhes e a política de cache no contexto mestre.
