# Programa de parceiros

Decisão do Nathan (26/12/2026): 20% da mensalidade, por até 12 meses, enquanto a pessoa indicada pagar. Valores em `config.js` (`afiliadoPct`, `afiliadoMeses`; 0 em um deles desliga a tela). Tela: `basTelaParceiro` em `src/app/perfil.js`.

## O que existe e o que não existe
- O link `?ind=<código>` grava `indicadoPor` no perfil de quem cria a conta por ele, no site.
- **Não existe** contagem nem pagamento automático. O Nathan confere e paga.
- Para ele ver o código de quem não é da Assessoria, falta aplicar a migration `021_indicado_por.sql` e mostrar o código na tela Clientes.
- Quem recebe o link, mas baixa o app direto da loja, chega sem o código: a pessoa precisa contar quem indicou.

## Proposta de texto para os Termos (falta o ok do Nathan; `POLITICA_VERSAO` não mudou)
Seção nova `parceiros`, depois de "Planos e pagamento":

**Programa de parceiros.** *Quem indica recebe uma parte da mensalidade, pelas regras daqui.*
- **Como entrar:** você pede em Perfil › Seja parceiro, e nós confirmamos. Só valem indicações feitas depois da confirmação.
- **Quanto:** 20% da mensalidade efetivamente paga por cada pessoa que criar a conta pelo seu link, por até 12 meses contados do primeiro pagamento dela.
- **Enquanto pagar:** sem pagamento, não há comissão. Teste grátis, valor devolvido, cancelado ou contestado não contam.
- **Conferência e pagamento:** são feitos por nós, uma indicação de cada vez, e não pelo app. Combinamos com você a data e a forma. Os impostos sobre o que você recebe são seus.
- **O que não vale:** indicar a si mesmo, criar contas falsas, mandar spam, prometer rendimento ou se apresentar como consultor, assessor ou funcionário do Cifrão.
- **Privacidade:** você não vê os dados nem os gastos de quem indicou.
- **Mudança ou fim:** avisamos com 30 dias de antecedência. O que já foi conquistado até ali continua devido, dentro dos 12 meses.

No Aviso de privacidade, em "O que usamos": *o código de quem indicou você, se você chegou por um convite, para conferir a comissão dessa pessoa.*

## Decisões que faltam
1. A comissão vale também para a Assessoria? Ela inclui consultoria de investimentos, e pagar por indicação nesse serviço precisa ser conferido com um advogado e com as regras da CVM.
2. No plano anual, os 20% saem de uma vez ou mês a mês? E sobre o preço com ou sem os 2 meses grátis?
3. Nas lojas, os 20% são sobre o preço cheio ou sobre o que sobra depois da taxa da Apple ou do Google?
4. Em que dia e por qual meio o parceiro recebe?
