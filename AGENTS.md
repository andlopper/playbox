# Instruções obrigatórias para agentes de IA — PlayBox

**Antes de qualquer tarefa, inclusive quando o usuário disser "retome o PlayBox", leia [CONTEXTO-MESTRE.md](CONTEXTO-MESTRE.md) diretamente da branch atual do repositório.** A documentação versionada é a memória operacional do projeto. Não dependa de conversas antigas nem peça ao usuário para repetir informações já registradas.

- Leia o contexto mestre uma vez por sessão; depois consulte apenas as seções e os trechos de código relevantes para a tarefa. Não despeje catálogos, imagens em base64, logs completos nem a documentação inteira na conversa. Use buscas, intervalos de linhas, diffs e resumos para economizar a janela de contexto.
- Confira a branch, o HEAD e os arquivos atuais antes de editar. Preserve funcionalidades e artes aprovadas; não reverta alterações recentes inadvertidamente.
- Faça mudanças pequenas e consolidadas; execute os testes aplicáveis e valide o deploy quando solicitado. Não declare sucesso em produção só porque existe um commit.
- Atualize o contexto mestre no mesmo commit quando houver decisões, regras, arquitetura, versões ou pendências relevantes. Registre fatos verificados, incertezas e próximos passos, sem duplicar o histórico do Git.
- Responda em português brasileiro, de forma direta. Não exponha segredos, senhas, dados pessoais ou conteúdo privado. Não adicione automações, dependências ou custos sem necessidade e sem autorização quando houver impacto financeiro.
