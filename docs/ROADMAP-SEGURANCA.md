# Roteiro de segurança e evolução do OnePay

## Princípio

A página atual é uma vitrine. Segurança financeira não nasce no HTML: nasce
na arquitetura (servidor, identidade, dados, auditoria e operação).

## Antes de qualquer dado real

1. **Identidade:** autenticação no servidor, senhas com hash forte (Argon2id),
   MFA, sessões curtas e revogáveis, proteção contra força bruta.
2. **Autorização:** cada usuário só acessa os próprios dados; testar isso no
   servidor, nunca confiar em esconder botões na tela.
3. **API e dados:** validação de entrada no servidor, consultas parametrizadas,
   criptografia em trânsito (TLS) e em repouso, backups testados.
4. **Dinheiro:** valores em centavos inteiros (nunca ponto flutuante), livro de
   lançamentos imutável, idempotência em pagamentos (repetir a requisição não
   pode pagar duas vezes) e conciliação.
5. **Pix e regulação:** integração apenas por instituição autorizada/PSP,
   requisitos do Banco Central, prevenção a fraude e lavagem de dinheiro,
   LGPD (minimização, consentimento, direitos do titular).
6. **Operação:** logs sem segredos, monitoramento, alertas, plano de resposta a
   incidentes, atualizações de dependências e testes de invasão periódicos.
7. **Publicação:** cabeçalhos HTTP no servidor (CSP, HSTS,
   X-Content-Type-Options, Referrer-Policy, Permissions-Policy). A CSP em
   `<meta>` do protótipo é uma camada parcial, não substitui o servidor.

## Ordem sugerida de construção

1. Separar dados fictícios da marcação e criar componentes reutilizáveis.
2. Criar API simulada (mock) com contratos e testes.
3. Autenticação + contas + extrato somente leitura.
4. Transferências em ambiente de testes, com idempotência e auditoria.
5. Revisão de segurança externa antes de dinheiro real.
