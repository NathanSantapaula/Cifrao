# Cifrão

**O app que organiza o seu dinheiro e o assessor que cuida dos seus investimentos.**

O Cifrão é um planejador financeiro pessoal com assessoria de investimentos de Nathan Santapaula. O cliente anota o que entra e o que sai, ou importa o extrato do banco. O Cifrão mostra quanto sobrou, quanto dá para investir e quando cada sonho fica pronto. Quem contrata a Assessoria recebe a carteira recomendada e o acompanhamento do assessor no mesmo lugar.

Site: https://nathansantapaula.github.io/Cifrao/ · Apresentação: https://nathansantapaula.github.io/Cifrao/landing/

---

## As partes do Cifrão

| Parte | O que é | Onde está |
|---|---|---|
| **Página inicial** | Porta de entrada: apresenta o produto, os planos, o cadastro e o login | `index.html` + `src/site/` |
| **Landing** | Página de apresentação contada pela rolagem, com cenas animadas | `landing/` |
| **App** | A versão de celular: números grandes, uma ação por tela, abas embaixo. No plano gratuito é a única versão | `src/app/` |
| **SaaS** | A versão de computador: painel completo com widgets que o cliente organiza | `src/saas/` |
| **Cifrão (mascote)** | O cifrão animado com olhos e humores que aparece no site, no App e na landing | `src/mascote/` |
| **Assistente** | Conversa e avisos sobre as finanças do cliente, com voz gerada no próprio aparelho | `src/assistente/` |

App e SaaS usam os mesmos dados e os mesmos cálculos: muda só a tela. No celular abre o App; no computador, quem tem o Investidor ou a Assessoria pode escolher.

## O que o cliente faz

- **Organiza o mês:** entradas, gastos, contas fixas e parcelas, limites por categoria e a previsão de quanto sobra.
- **Importa extratos:** CSV e OFX de qualquer banco, ou conexão direta com o banco (Open Finance pela Pluggy). Nada é gravado sem o cliente conferir a prévia.
- **Investe:** aportes, proventos, patrimônio mês a mês e carteira com rebalanceamento pelo perfil de investidor.
- **Planeja sonhos:** cada objetivo com valor, prazo e etapas; o Cifrão diz se está no prazo e quanto falta por mês.
- **Recebe orientação:** saúde financeira, retrospectiva do mês, conquistas e avisos em três tons de voz (Consultivo, Direto e Acolhedor).

## Planos

| | Organizador (R$ 5,49) | Investidor | Assessoria |
|---|---|---|---|
| Orçamento, gastos, entradas e importação de extratos | ✓ | ✓ | ✓ |
| Investimentos, proventos, patrimônio e carteira | | ✓ | ✓ |
| Carteira recomendada, relatório e acompanhamento do assessor | | | ✓ |
| Versão SaaS no computador | | ✓ | ✓ |

Preços e o que cada plano libera ficam em `src/nucleo/config.js`. No banco, a Assessoria se chama `completo`.

## Como é feito

Site **estático**: HTML, CSS e JavaScript puros, sem build e sem framework. Publicado no **GitHub Pages**. O **Supabase** guarda login, dados (Postgres com regras por cliente) e as funções do servidor (assistente com IA, leitura de PDF e Open Finance). Sem Supabase configurado, o site abre em **modo demonstração**, com os dados só no navegador.

```
index.html            página inicial (entrada, login, App e SaaS numa página só)
landing/              página de apresentação
privacidade.html      política de privacidade pública
manifest.json, sw.js  instalação no celular e uso sem internet
src/
  nucleo/       sem tela: config (o único arquivo que se edita), engine (cálculos), ingest (extratos), store (banco), core (estado), planos, i18n, paises, politica
  comum/        peças das duas versões: ui, base.css (cores, temas, vidro), navegacao (telas e cliques), graficos, temas, sonhos, avisos, tour
  site/         página inicial (inicio), cadastro e login (entrar), tela de abertura
  app/          App, a versão de celular
  saas/         SaaS, a versão de computador
  assistente/   assistente local e voz
  mascote/      o Cifrão animado
assets/         imagens (img/) e traduções (i18n/)
docs/           manual, design, produto, API do engine, referências e LGPD
supabase/       schema.sql, migrations/ e functions/
tests/          testes do engine e da importação
```

Os scripts de `src/` dividem o mesmo escopo global e carregam na ordem das tags do `index.html`. Regras para quem mexe no código: `CLAUDE.md`.

## Rodar e testar

```bash
npx serve .
```

Abra o endereço mostrado. Em `localhost`, o site entra no modo demonstração com dados de exemplo.

```bash
npm install
npm test
```

Os testes cobrem o motor de cálculo (parcelas, orçamento, planos, sonhos, saúde financeira) e a importação (CSV, OFX, categorização, duplicidade, Open Finance).

## Publicar

Enviar para a branch `main` publica o site no GitHub Pages em poucos minutos. Mudou CSS ou JS? Troque o `?v=` das tags no `index.html` para o navegador do cliente buscar a versão nova.

Configuração do Supabase, planos, importação, backup, privacidade e limitações conhecidas: [docs/manual.md](docs/manual.md).
