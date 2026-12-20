# Migração de contexto v2 — PlayBox
Diretriz v2.0, 20/12/2026. Baseline a3e362bdcad4e7f81f560eb16c90ab4a0cf2fee6; backup/contexto-original-2026-12-20.
## Auditoria
AGENTS 3.286 bytes; contexto mestre 21.487 bytes; ambos exigem leitura inicial, embora já orientem consulta seletiva posterior. Duplicação literal GH-CUSTOS-V1. Regras detalhadas de produto, interface e técnica misturadas ao checkpoint; versão e situação de produção históricas. Risco de regressão ao resumir regras e tutoriais. A solução conserva conteúdo literal especializado, não inventa estado.
Escopo proporcional: AGENTS, entrada, estado, dois documentos especializados, histórico e validação; não criar DECISOES/PROTOCOLO_IA sem necessidade. Fonte pública atual: andlopper/playbox; não publicar referências privadas. Sem mudança em código, imagens, PWA, healthcheck, cron, banco, permissões ou deploy.
## Critérios de aceite
1. Comparar hashes de originais e todos os blobs não documentais; política GH-CUSTOS-V1 literal.
2. Comparar extrações 2–3, 4–6 e 7 byte a byte (exceto separadores de fim de seção) e índice de linhas.
3. Exercitar casos de recuperação com resposta esperada e fonte: home, analogias/números, ocultação, mímica/timer, histórico, logos, privacidade, PWA/cache, teste/release, healthcheck/custos, pendência de produção; distinguir versão de código de produção.
4. Comparar volume inicial, chamadas e limitações; não exigir leitura integral da diretriz ou histórico. Verificar dependências de outros agentes e de automação; validar independentemente quando aplicável. Não mesclar antes de conciliar HEAD atual e concluir aceite; publicação GitHub Pages pode ter efeitos mesmo em commit documental. Sem criar execução de CI para esta migração.
5. Rollback: restaure apenas documentação da versão original e reconcilie fatos novos; sem reset forçado. Preserve backup e histórico.
