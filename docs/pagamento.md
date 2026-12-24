# Cobrança automática (Mercado Pago)

O cliente assina pelo app, paga no Mercado Pago e o plano é liberado sozinho, sem comprovante e sem o consultor trocar o plano à mão.

## Como funciona
1. No checkout, o botão "Assinar por R$ X/mês" chama a Edge Function `pagamento` (ação `assinar`, com o login do cliente).
2. A função cria a assinatura mensal no Mercado Pago com o preço do servidor e `external_reference = <user_id>:<plano>`, e devolve o endereço de pagamento.
3. O cliente paga e volta para `SITE_URL?assinatura=ok`. O app confere o plano a cada 3 s, por até 1 minuto (`pgVolta` em `planos.js`).
4. O Mercado Pago avisa a função (tópico `subscription_preapproval`). A função confere a assinatura do aviso (`x-signature`), busca a assinatura na API e grava em `assinaturas`:
   - `authorized` ou `paused` → plano ativo (`paused` = a cobrança falhou e o Mercado Pago ainda tenta de novo: é a carência);
   - `cancelled` → volta ao gratuito.
   A regra fica em `planoDaAssinatura`, testada em `tests/pagamento.test.js`.

## Ligar (faça primeiro com as credenciais de TESTE do Mercado Pago)
1. Rode `supabase/migrations/008_pagamento_automatico.sql` no projeto.
2. `supabase functions deploy pagamento --no-verify-jwt`
3. `supabase secrets set MP_ACCESS_TOKEN=... MP_WEBHOOK_SECRET=... SITE_URL=https://... PRECO_ORGANIZACAO=5.49 PRECO_INVESTIDOR=54.75 PRECO_COMPLETO=124.75`
4. No painel do Mercado Pago, em Suas integrações › Webhooks: URL `https://<projeto>.supabase.co/functions/v1/pagamento`, evento "Planos e assinaturas". Copie a chave secreta para `MP_WEBHOOK_SECRET`.
5. Em `config.js`: `pagamentoAuto: true`.
6. Teste com um comprador de teste: assinar, aprovar, cancelar. Confira a linha em `assinaturas` (`origem = 'mercadopago'`).

Com `pagamentoAuto: false`, o checkout continua com o link fixo e o comprovante, como antes.

## Cuidados
- O preço vem dos segredos da função, nunca do app. Mudou o preço em `config.js`? Mude também `PRECO_*`.
- O fim de uma assinatura volta o cliente ao gratuito, mesmo que o consultor tenha liberado o plano à mão depois (a coluna `origem` mostra quem gravou por último).
- Trocar de plano (Investidor → Assessoria) cria uma assinatura nova. A antiga precisa ser cancelada no Mercado Pago (ainda manual).

## Plano anual e teste grátis (sem a cobrança automática)

- Anual: 12 meses com 2 grátis (`pacoteDesconto: 1 / 6` em `config.js`): Investidor R$ 547,50 e Assessoria R$ 1.247,50. Crie os dois links no Mercado Pago e ponha em `paymentUrlAnual`; sem eles, a tela pede o link pelo WhatsApp. Ao ligar a cobrança automática, use `PACOTE_MESES=12` e `DESCONTO_PACOTE` com o mesmo desconto.
- Teste: 7 dias do Investidor, sem cartão, uma vez por conta (migration 017, `comecar_teste`). Mudou os dias? Troque `testeDias` em `config.js` e o `interval` da função. Nas lojas, o teste é a oferta introdutória da própria assinatura.
