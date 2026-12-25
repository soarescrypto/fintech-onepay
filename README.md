# OnePay — protótipo visual de fintech

Dashboard demonstrativo em HTML, CSS, Bootstrap 5 e Bootstrap Icons.

> **Estado atual:** protótipo visual. Saldo, nomes e atividades são fictícios.
> Não há login, backend, banco de dados, Pix ou movimentação financeira.
> Não use esta página para coletar credenciais ou dados financeiros reais.

## Como executar localmente

Requer apenas Python 3:

```bash
python3 -m http.server 8000
```

Abra `http://localhost:8000`. Não abra o `index.html` diretamente pelo
gerenciador de arquivos ao testar: sirva a pasta por HTTP para reproduzir o
comportamento de um servidor web (inclusive maiúsculas/minúsculas nos caminhos).

## Estrutura

```text
index.html          página do dashboard
premium.html        experiência Premium (fase 0, conceitual)
css/style.css       identidade visual e acessibilidade
css/premium.css     identidade visual Premium
js/app.js           feedback das ações demonstrativas
js/premium.js       simuladores Premium com dados fictícios
tests/              testes estáticos sem dependências externas
docs/               decisões e roteiro de segurança
.github/workflows/  integração contínua
```

## Testes

```bash
python3 -m unittest discover -s tests -v
```

Os testes verificam, entre outros pontos: caminho exato do CSS, ausência de
links mortos (`href="#"`), ordem dos títulos, SRI nas dependências de CDN,
Content-Security-Policy, contraste mínimo do degradê e ausência de padrões
óbvios de segredo no código.

## Dependências externas

Bootstrap e Bootstrap Icons são carregados de CDN com versão fixada e
`integrity` (SRI), para o navegador recusar um arquivo alterado. Ao atualizar
uma versão, baixe o arquivo oficial, recalcule o hash SHA-384 e atualize
versão e hash no mesmo commit.

## Próximos passos para virar produto

Ver `docs/ROADMAP-SEGURANCA.md`. Em resumo: autenticação e autorização no
servidor, API própria, banco de dados, trilhas de auditoria, proteção de dados
(LGPD), testes automatizados de ponta a ponta e revisão regulatória antes de
qualquer função financeira real.

## OnePay Premium (fase 0)

`premium.html` apresenta o conceito Premium: piloto automático financeiro,
Radar de Assinaturas, um saldo para todos os bancos, produtos e planos com a
regra "a assinatura se paga, ou o mês é grátis". É protótipo conceitual com
dados fictícios; a proposta completa está em `docs/PREMIUM.md`.
