/* Assistente do painel: conversa local, sem modelo de linguagem e sem mandar dados para fora.
   A pergunta vira uma intenção (E.iaIntencao) e a resposta sai das análises que já existem (E.iaResponder, testado).
   Aqui ficam os textos nas três vozes, o símbolo, o widget da Visão geral e o painel do topo (no lugar do sino: conversa e avisos).
   A conversa vale só na sessão (S.ia). Cada resposta guarda a chave e os números, e o texto é montado a cada desenho,
   então o olho oculto (S.privado) mascara também as respostas antigas. */
'use strict';

const IA_VOZ = {
  consultivo: {
    ia_boas: 'Eu acompanho o seu planejamento e respondo perguntas sobre gastos, orçamento, aportes, carteira e objetivos. Pergunte do seu jeito ou toque numa sugestão.',
    ia_boas_av: 'Você tem {n} avisos novos. Pergunte "Tenho avisos?" ou abra a aba Avisos.',
    ia_oi: '{saud}, {nome}! Em que posso ajudar com o seu planejamento hoje?',
    ia_obrigado: 'Por nada! Se quiser, sigo com outra análise do seu mês.',
    ia_ajuda: 'Eu leio os números do seu planejamento e respondo sobre o mês: quanto entrou, quanto gastou e onde, o orçamento, a sobra, quanto dá para aportar, a carteira contra o alvo, proventos, patrimônio, objetivos e avisos. Não indico ativos: isso é com o seu assessor.',
    ia_assessor: 'O {consultor} acompanha o seu planejamento. Fale direto com ele pelo canal que preferir.',
    ia_nao_recomendo: 'Não indico ativos nem faço previsão de rentabilidade: isso depende do seu perfil e é uma conversa para ter com o {consultor}. O que posso mostrar é como a sua carteira está em relação ao alvo que você definiu.',
    ia_avisos: 'Você tem {n} avisos novos. Os principais estão aqui embaixo.',
    ia_avisos_zero: 'Nenhum aviso novo. Orçamento, entradas, aportes e carteira estão sob acompanhamento.',
    ia_nao_entendi: 'Ainda não sei responder isso. Tente perguntar sobre gastos, orçamento, aportes, carteira, proventos ou objetivos.',
    ia_plano: 'Essa análise faz parte de outro plano. No seu, posso falar de rendas, gastos, orçamento e sobra.',
    ia_sem_dados: 'Ainda não há dados neste ano. Importe o extrato ou cadastre suas rendas e eu começo a responder com os seus números.',
    ia_resumo: 'Em {mes}, entraram {receita} e saíram {gasto}. Sobraram {sobra} até agora.',
    ia_resumo_neg: 'Em {mes}, entraram {receita} e saíram {gasto}: {sobra} a mais do que entrou. Vale conferir se falta registrar alguma renda.',
    ia_orc_sem: '{Mes} ainda não tem orçamento. Com um limite definido, eu mostro quanto ainda cabe no mês.',
    ia_orc_passou: 'O orçamento de {mes} passou em {valor} ({pct} usado). Vale ver o que dá para segurar até o fim do mês.',
    ia_orc_ok: 'Você usou {pct} do orçamento de {mes}. Ainda restam {restante}, cerca de {porDia} por dia até o fim do mês.',
    ia_livre_passou: 'Hoje já saíram {valor} a mais do que cabia. Parando aqui, amanhã cabem {amanha}.',
    ia_livre_hoje: 'Hoje você pode gastar até {porDia}. Restam {restante} para os {dias} dias que faltam de {mes}, já contando as contas do mês.',
    ia_livre_zero: 'O planejado de {mes} já foi usado: passou {valor}. O ideal agora é segurar os gastos que podem esperar.',
    ia_gastos_vazio: 'Não há gastos em {mes} ainda. Importe o extrato e eu separo tudo por categoria.',
    ia_gastos: 'Os gastos de {mes} somam {gasto}. A maior área é {area}, com {areaValor} ({pctArea} do total).',
    ia_gastos_sem_area: 'Os gastos de {mes} somam {gasto}.',
    ia_renda: 'Em {mes}, as entradas somam {receita}. No ano, {noAno}.',
    ia_renda_vazio: 'Não há entradas registradas em {mes}. Registre salário e outras rendas para eu calcular a sua sobra.',
    ia_sobra: '{Mes} tem {sobra} de sobra até agora, {pct} das entradas.',
    ia_deficit: 'Em {mes}, os gastos passaram das entradas em {valor}. Falta registrar alguma renda?',
    ia_disp: 'Você tem {valor} disponíveis para aportar em {mes}, já descontado o que aplicou ({aportado}).',
    ia_disp_acima: 'Em {mes}, você aplicou {valor} além da sobra do mês. Confira se os gastos estão todos registrados.',
    ia_disp_tudo: 'A sobra de {mes} já foi toda investida: {aportado} aplicados. Muito bem.',
    ia_disp_zero: '{Mes} ainda não tem sobra para aportar. Ela aparece quando as entradas passam dos gastos.',
    ia_meta_sem: 'Você ainda não definiu uma meta de aporte. Com ela, eu acompanho o ritmo mês a mês.',
    ia_meta_batida: 'Meta batida: você aplicou {aportado} em {mes}, para uma meta de {meta}.',
    ia_meta_falta: 'Você aplicou {aportado} em {mes}, {pct} da meta de {meta}. Faltam {falta}.',
    ia_cart_vazia: 'A sua carteira ainda não tem ativos. Registre os aportes em Investimentos e eu acompanho o equilíbrio.',
    ia_cart_sem_alvo: 'Defina o percentual-alvo de cada ativo e eu mostro onde o próximo aporte equilibra melhor a carteira.',
    ia_cart_sug: 'Pelo alvo que você definiu, {ativo} é o que está mais abaixo. Dos {aporte} disponíveis, {valor} iriam para ele, sem vender nada.',
    ia_cart_desvio: '{ativo} está {pp} abaixo do alvo. O próximo aporte deve priorizá-lo.',
    ia_cart_ok: 'A carteira está {pct} aderente ao alvo. Siga aportando no ritmo de sempre.',
    ia_prov_vazio: 'Ainda não há proventos registrados neste ano.',
    ia_prov: 'Seus investimentos pagaram {valor} em {mes} e {noAno} no ano.',
    ia_patr_vazio: 'Ainda não há patrimônio registrado. Os aportes em Investimentos formam esse número.',
    ia_patr: 'O patrimônio estimado em {mes} é de {valor}, a custo. Neste ano, você aplicou {aportado}.',
    ia_reserva_geral: 'Uma referência comum é guardar de 6 a 12 meses de gastos numa aplicação de resgate rápido. Registre seus gastos e eu calculo o seu número.',
    ia_reserva: 'Pela sua média de {media} por mês em gastos, a referência de reserva fica entre {alvo} (6 meses) e {ate} (12 meses). O tipo de aplicação vale conversar com o seu assessor.',
    ia_obj_vazio: 'Você ainda não tem objetivos. Cadastre um, como uma viagem ou a aposentadoria, e eu mostro quando ele chega.',
    ia_obj_ok: '{nome} já foi alcançado. Que tal definir o próximo?',
    ia_obj_prazo: '{nome} está {pct} concluído e dentro do prazo. Faltam {falta}.',
    ia_obj_atraso: '{nome} está {pct} concluído, mas fora do prazo. Para chegar a tempo, seriam {extra} a mais por mês.',
    ia_obj_quando: '{nome} está {pct} concluído. No ritmo atual, chega em {quando}.',
    ia_obj_geral: '{nome} está {pct} concluído. Faltam {falta}.',
    ia_dica_orc: 'O orçamento de {mes} passou em {valor}. A primeira sugestão é segurar os gastos variáveis até o fim do mês.',
    ia_dica_deficit: 'Os gastos passaram das entradas em {valor}. Comece revisando as maiores áreas de gasto.',
    ia_dica_aporte: 'Há {valor} parados que podem ir para os seus objetivos. Registrar o aporte mantém a constância.',
    ia_dica_area: '{area} leva {pct} dos seus gastos do mês. Um limite para essa área ajuda a acompanhar.',
    ia_dica_orc_sem: 'Defina um orçamento para o mês. É o jeito mais simples de saber quanto ainda cabe.',
    ia_dica_geral: 'O mês está equilibrado. Uma boa próxima etapa é revisar a reserva de emergência e os objetivos.',
  },
  direto: {
    ia_boas: 'Pergunte sobre gastos, orçamento, aportes, carteira ou objetivos.',
    ia_boas_av: '{n} avisos novos.',
    ia_oi: 'Olá, {nome}. O que quer saber?',
    ia_obrigado: 'Disponha.',
    ia_ajuda: 'Respondo sobre entradas, gastos, orçamento, sobra, aporte, carteira, proventos, patrimônio, objetivos e avisos. Não indico ativos.',
    ia_assessor: 'Fale com o {consultor}.',
    ia_nao_recomendo: 'Não indico ativos nem prevejo rentabilidade. Fale com o {consultor}. Posso mostrar a carteira contra o alvo.',
    ia_avisos: '{n} avisos novos:',
    ia_avisos_zero: 'Sem avisos novos.',
    ia_nao_entendi: 'Não entendi. Pergunte sobre gastos, orçamento, aportes ou objetivos.',
    ia_plano: 'Fora do seu plano.',
    ia_sem_dados: 'Sem dados. Importe o extrato.',
    ia_resumo: '{Mes}: entradas {receita}, gastos {gasto}, sobra {sobra}.',
    ia_resumo_neg: '{Mes}: entradas {receita}, gastos {gasto}. {sobra} no vermelho.',
    ia_orc_sem: '{Mes} sem orçamento. Defina um.',
    ia_orc_passou: 'Orçamento estourado em {valor} ({pct}).',
    ia_orc_ok: '{pct} usado. Restam {restante} ({porDia} por dia).',
    ia_livre_passou: 'Passou {valor} do dia. Amanhã cabem {amanha}.',
    ia_livre_hoje: 'Hoje: até {porDia}. Restam {restante} em {dias} dias.',
    ia_livre_zero: 'Passou {valor} do planejado de {mes}. Segure o que puder esperar.',
    ia_gastos_vazio: 'Sem gastos em {mes}.',
    ia_gastos: 'Gastos: {gasto}. Maior área: {area}, {areaValor} ({pctArea}).',
    ia_gastos_sem_area: 'Gastos: {gasto}.',
    ia_renda: 'Entradas: {receita} no mês, {noAno} no ano.',
    ia_renda_vazio: 'Sem entradas em {mes}. Registre.',
    ia_sobra: 'Sobra: {sobra} ({pct} das entradas).',
    ia_deficit: '{valor} no vermelho em {mes}.',
    ia_disp: 'Disponível para aportar: {valor}.',
    ia_disp_acima: '{valor} aplicados além da sobra. Confira os gastos.',
    ia_disp_tudo: 'Sobra toda investida: {aportado}.',
    ia_disp_zero: 'Sem sobra para aportar em {mes}.',
    ia_meta_sem: 'Sem meta de aporte. Defina uma.',
    ia_meta_batida: 'Meta batida: {aportado} de {meta}.',
    ia_meta_falta: '{aportado} de {meta}. Faltam {falta}.',
    ia_cart_vazia: 'Carteira vazia.',
    ia_cart_sem_alvo: 'Defina o alvo da carteira.',
    ia_cart_sug: 'Pelo seu alvo: {valor} em {ativo}.',
    ia_cart_desvio: '{ativo}: {pp} abaixo do alvo. Priorize.',
    ia_cart_ok: 'Carteira {pct} aderente ao alvo.',
    ia_prov_vazio: 'Sem proventos no ano.',
    ia_prov: 'Proventos: {valor} no mês, {noAno} no ano.',
    ia_patr_vazio: 'Sem patrimônio registrado.',
    ia_patr: 'Patrimônio: {valor} (a custo). Aplicado no ano: {aportado}.',
    ia_reserva_geral: 'Referência: 6 a 12 meses de gastos, com resgate rápido.',
    ia_reserva: 'Reserva de referência: {alvo} a {ate} (6 a 12 meses de {media}).',
    ia_obj_vazio: 'Sem objetivos. Cadastre um.',
    ia_obj_ok: '{nome}: concluído.',
    ia_obj_prazo: '{nome}: {pct}, no prazo. Faltam {falta}.',
    ia_obj_atraso: '{nome}: {pct}, atrasado. Mais {extra} por mês.',
    ia_obj_quando: '{nome}: {pct}. Chega em {quando}.',
    ia_obj_geral: '{nome}: {pct}. Faltam {falta}.',
    ia_dica_orc: 'Estourou {valor}. Segure os variáveis.',
    ia_dica_deficit: '{valor} no vermelho. Corte nas maiores áreas.',
    ia_dica_aporte: '{valor} parados. Aporte.',
    ia_dica_area: '{area}: {pct} dos gastos. Crie um limite.',
    ia_dica_orc_sem: 'Defina o orçamento do mês.',
    ia_dica_geral: 'Mês equilibrado. Revise reserva e objetivos.',
  },
  acolhedor: {
    ia_boas: 'Estou aqui para conversar sobre o seu dinheiro: gastos, orçamento, aportes, carteira e objetivos. Pode perguntar do seu jeito!',
    ia_boas_av: 'Separei {n} avisos novos para você. É só perguntar "Tenho avisos?".',
    ia_oi: '{saud}, {nome}! Que bom ver você por aqui. Como posso ajudar?',
    ia_obrigado: 'Imagina! Conte comigo sempre que quiser.',
    ia_ajuda: 'Eu olho os números do seu planejamento com você: entradas, gastos, orçamento, sobra, aportes, carteira, proventos, patrimônio, objetivos e avisos. Só não indico ativos: essa conversa é com o seu assessor.',
    ia_assessor: 'O {consultor} está pertinho para ajudar. Fale com ele pelo canal que preferir!',
    ia_nao_recomendo: 'Essa eu deixo para o {consultor}: indicar ativos depende do seu perfil, e ninguém consegue prever rentabilidade. Mas posso mostrar com carinho como a sua carteira está em relação ao alvo!',
    ia_avisos: 'Você tem {n} avisos novos. Olha só os principais:',
    ia_avisos_zero: 'Nada novo por aqui. Pode ficar tranquilo, eu sigo de olho em tudo!',
    ia_nao_entendi: 'Hum, essa eu ainda não sei. Que tal perguntar sobre gastos, orçamento, aportes ou objetivos?',
    ia_plano: 'Essa análise faz parte de outro plano. Mas posso conversar sobre rendas, gastos, orçamento e sobra!',
    ia_sem_dados: 'Vamos começar? Importe o extrato ou cadastre suas rendas, e eu passo a responder com os seus números.',
    ia_resumo: 'Em {mes}, entraram {receita} e saíram {gasto}. Já sobraram {sobra}. Você está indo bem!',
    ia_resumo_neg: 'Em {mes}, entraram {receita} e saíram {gasto}, {sobra} a mais do que entrou. Sem drama: será que falta lançar alguma renda?',
    ia_orc_sem: '{Mes} ainda está sem orçamento. Que tal definir um? Assim eu mostro quanto ainda cabe no mês.',
    ia_orc_passou: 'O orçamento de {mes} passou um pouquinho: {valor} além ({pct} usado). Acontece! Vamos ajustar até o fim do mês?',
    ia_orc_ok: 'Tudo certo: você usou {pct} do orçamento de {mes} e ainda tem {restante}, cerca de {porDia} por dia.',
    ia_livre_passou: 'Hoje passou {valor} do que cabia, e dá para ajustar: amanhã cabem {amanha}.',
    ia_livre_hoje: 'Pode ficar tranquilo: hoje cabem até {porDia}. Ainda há {restante} para os {dias} dias que faltam de {mes}.',
    ia_livre_zero: 'Sem susto: o planejado de {mes} passou {valor}. Segurando o que pode esperar, o mês se ajeita.',
    ia_gastos_vazio: '{Mes} ainda está em branco. Importe o extrato e eu organizo tudo para você.',
    ia_gastos: 'Os gastos de {mes} somam {gasto}. {area} é a área que mais pesa: {areaValor} ({pctArea} do total).',
    ia_gastos_sem_area: 'Os gastos de {mes} somam {gasto}.',
    ia_renda: 'Em {mes} entraram {receita}. No ano, já são {noAno}!',
    ia_renda_vazio: 'Seu salário já caiu? Registre as entradas de {mes} para eu calcular quanto vai sobrar.',
    ia_sobra: 'Boa notícia: {mes} tem {sobra} de sobra, {pct} das entradas!',
    ia_deficit: 'Em {mes}, os gastos passaram das entradas em {valor}. Vamos olhar juntos?',
    ia_disp: 'Você tem {valor} prontos para trabalhar por você em {mes}! Já aplicou {aportado}.',
    ia_disp_acima: 'Você aplicou {valor} além da sobra de {mes}. Vale conferir se todos os gastos foram registrados.',
    ia_disp_tudo: 'Que orgulho! A sobra de {mes} já foi toda investida: {aportado}.',
    ia_disp_zero: '{Mes} ainda não tem sobra para aportar, e tudo bem. Ela aparece quando as entradas passam dos gastos.',
    ia_meta_sem: 'Que tal definir uma meta de aporte? Assim eu comemoro cada mês com você.',
    ia_meta_batida: 'Meta batida! Você aplicou {aportado} em {mes}, para uma meta de {meta}. Parabéns!',
    ia_meta_falta: 'Você já aplicou {aportado} em {mes}, {pct} da meta de {meta}. Faltam só {falta}!',
    ia_cart_vazia: 'Sua carteira ainda está vazia. Registre os aportes em Investimentos e eu acompanho com você.',
    ia_cart_sem_alvo: 'Vamos definir o alvo de cada ativo? Assim eu mostro onde cada aporte equilibra melhor a carteira.',
    ia_cart_sug: 'Pelo alvo que você escolheu, {ativo} é o que mais precisa de atenção: dos {aporte} disponíveis, {valor} iriam para ele, sem vender nada.',
    ia_cart_desvio: '{ativo} está {pp} abaixo do alvo. No próximo aporte, ele merece um carinho extra.',
    ia_cart_ok: 'A carteira está {pct} aderente ao alvo. Lindo de ver!',
    ia_prov_vazio: 'Ainda não há proventos neste ano. Eles aparecem aqui assim que forem registrados.',
    ia_prov: 'Seus investimentos trabalharam por você: {valor} em {mes} e {noAno} no ano!',
    ia_patr_vazio: 'Ainda não há patrimônio registrado. Cada aporte em Investimentos vai construindo esse número.',
    ia_patr: 'Seu patrimônio estimado em {mes} é de {valor}, a custo. Só neste ano, você aplicou {aportado}!',
    ia_reserva_geral: 'Uma referência comum é guardar de 6 a 12 meses de gastos num lugar de resgate rápido. Registre seus gastos e eu calculo o seu número.',
    ia_reserva: 'Com gastos médios de {media} por mês, a sua reserva de referência fica entre {alvo} (6 meses) e {ate} (12 meses). Onde guardar, vale conversar com o seu assessor.',
    ia_obj_vazio: 'Qual é o seu próximo sonho? Cadastre um objetivo e eu mostro quando ele chega.',
    ia_obj_ok: '{nome} já foi alcançado! Que tal sonhar o próximo?',
    ia_obj_prazo: '{nome} está {pct} concluído e no prazo. Faltam {falta}. Continue assim!',
    ia_obj_atraso: '{nome} está {pct} concluído. Para chegar no prazo, seriam {extra} a mais por mês. Dá para ajustar com calma.',
    ia_obj_quando: '{nome} está {pct} concluído. No ritmo de hoje, chega em {quando}!',
    ia_obj_geral: '{nome} está {pct} concluído. Faltam {falta}.',
    ia_dica_orc: 'O orçamento de {mes} passou {valor}. Uma ideia: segurar os gastos variáveis até o mês virar.',
    ia_dica_deficit: 'Os gastos passaram das entradas em {valor}. Vamos começar pelas maiores áreas?',
    ia_dica_aporte: 'Você tem {valor} esperando para trabalhar pelos seus objetivos. Que tal registrar o aporte?',
    ia_dica_area: '{area} leva {pct} dos gastos do mês. Um limite para essa área ajuda a acompanhar sem sustos.',
    ia_dica_orc_sem: 'Que tal definir um orçamento para o mês? É o jeito mais leve de saber quanto ainda cabe.',
    ia_dica_geral: 'Seu mês está equilibrado! Um bom próximo passo é olhar a reserva de emergência e os objetivos.',
  },
  parceiro: {
    ia_boas: 'E aí! Tô de olho no seu planejamento. Manda a pergunta do seu jeito ou toca numa sugestão aí embaixo.',
    ia_boas_av: 'Chegaram {n} avisos novos. Pergunta "Tenho avisos?" que eu te conto.',
    ia_oi: '{saud}, {nome}! Bora ver como tá o seu dinheiro?',
    ia_obrigado: 'Tamo junto! Quer que eu olhe mais alguma coisa?',
    ia_assessor: 'O {consultor} cuida do seu planejamento. Chama ele no canal que preferir.',
    ia_nao_recomendo: 'Indicar ativo ou chutar rentabilidade não é comigo: isso é papo com o {consultor}. O que eu te mostro é como a carteira tá contra o alvo.',
    ia_avisos: 'Tem {n} avisos novos. Os principais tão aqui embaixo.',
    ia_avisos_zero: 'Nenhum aviso novo. Tá tudo tranquilo por aqui.',
    ia_nao_entendi: 'Essa eu ainda não sei. Tenta perguntar de gastos, orçamento, aportes, carteira, proventos ou sonhos.',
    ia_sem_dados: 'Ainda tá zerado esse ano. Importa o extrato ou lança suas rendas que eu começo a responder com os seus números.',
    ia_resumo: 'Em {mes}, entrou {receita} e saiu {gasto}. Sobrou {sobra} até agora.',
    ia_resumo_neg: 'Em {mes}, entrou {receita} e saiu {gasto}: {sobra} a mais do que entrou. Será que faltou lançar alguma renda?',
    ia_orc_sem: '{Mes} ainda tá sem orçamento. Define um limite que eu te falo quanto ainda cabe.',
    ia_orc_passou: 'O orçamento de {mes} estourou {valor} ({pct} usado). Bora segurar o que dá até o fim do mês?',
    ia_orc_ok: 'Você usou {pct} do orçamento de {mes}. Ainda tem {restante}, uns {porDia} por dia até o fim do mês. Tá suave.',
    ia_livre_passou: 'Hoje passou {valor} do que cabia. Segurando agora, amanhã cabem {amanha}.',
    ia_livre_hoje: 'Hoje dá pra gastar até {porDia}. Sobram {restante} pros {dias} dias que faltam de {mes}, já com as contas.',
    ia_livre_zero: 'O planejado de {mes} já foi: passou {valor}. Agora é segurar o que pode esperar.',
    ia_gastos_vazio: 'Nenhum gasto em {mes} ainda. Importa o extrato que eu separo tudo por categoria.',
    ia_gastos: 'Os gastos de {mes} tão em {gasto}. Quem mais pesa é {area}, com {areaValor} ({pctArea} do total).',
    ia_gastos_sem_area: 'Os gastos de {mes} tão em {gasto}.',
    ia_renda: 'Em {mes}, entrou {receita}. No ano, {noAno}.',
    ia_renda_vazio: 'Nada de entrada em {mes} ainda. Lança o salário e as outras rendas que eu calculo a sobra.',
    ia_sobra: '{Mes} tá com {sobra} de sobra até agora, {pct} do que entrou. Mandou bem!',
    ia_deficit: 'Em {mes}, os gastos passaram das entradas em {valor}. Faltou lançar alguma renda?',
    ia_disp: 'Tem {valor} prontinhos pra aportar em {mes}, já tirando o que você aplicou ({aportado}).',
    ia_disp_tudo: 'A sobra de {mes} já foi toda pro investimento: {aportado} aplicados. Isso aí!',
    ia_disp_zero: '{Mes} ainda não tem sobra pra aportar. Ela aparece quando entra mais do que sai.',
    ia_meta_sem: 'Você ainda não tem meta de aporte. Define uma que eu acompanho o ritmo com você.',
    ia_meta_batida: 'Meta batida! Você aplicou {aportado} em {mes}, pra uma meta de {meta}. Tá voando!',
    ia_meta_falta: 'Você aplicou {aportado} em {mes}, {pct} da meta de {meta}. Faltam {falta}, bora?',
    ia_obj_ok: '{nome} já foi conquistado! Qual é o próximo?',
    ia_obj_prazo: '{nome} tá {pct} concluído e no prazo. Faltam {falta}.',
    ia_obj_atraso: '{nome} tá {pct} concluído, mas atrasou. Pra chegar a tempo, seriam {extra} a mais por mês.',
    ia_dica_orc_sem: 'Bora definir um orçamento pro mês? É o jeito mais fácil de saber quanto ainda cabe.',
    ia_dica_geral: 'Seu mês tá equilibrado! Próximo passo: dar uma olhada na reserva e nos sonhos.',
  },
};
Object.keys(IA_VOZ).forEach((t) => { if (VOZ[t]) Object.assign(VOZ[t], IA_VOZ[t]); });
// repertório ampliado: compras, investimentos citados, produtos, dívidas, previsão do mês, mês passado, ano e variações (chave_2, chave_3, sorteadas por resposta)
const IA_VOZ_MAIS = {
  consultivo: {
    ia_ajuda: 'Eu leio os números do seu planejamento e respondo sobre o mês: entradas, gastos e onde, orçamento, sobra, previsão de fechamento, quanto dá para aportar, carteira contra o alvo, proventos, patrimônio, objetivos e avisos. Também comparo uma compra ou um investimento que você está pensando em fazer com o seu mês (diga o valor) e explico produtos como CDB, Tesouro e FIIs. Não indico ativos: isso é com o seu assessor.',
    ia_oi_2: 'Olá, {nome}. Quer ver o resumo do mês ou tem alguma compra ou investimento em mente?',
    ia_oi_3: '{saud}, {nome}. Estou com os números do seu planejamento abertos. O que vamos olhar?',
    ia_obrigado_2: 'Disponha. Quando quiser, é só perguntar.',
    ia_tchau: 'Até logo, {nome}. Eu sigo acompanhando o seu planejamento por aqui.',
    ia_nao_entendi_2: 'Não entendi bem. Você pode perguntar, por exemplo, "posso comprar algo de R$ 1.500?" ou "quanto posso investir?".',
    ia_nao_entendi_3: 'Essa eu não sei responder ainda. Toque em "Mais perguntas" para ver tudo o que eu sei.',
    ia_resumo_2: '{Mes} até agora: {receita} de entradas, {gasto} de gastos e {sobra} de sobra.',
    ia_disp_2: 'Há {valor} livres para investir em {mes}. Você já aplicou {aportado}.',
    ia_dica_geral_2: 'Está tudo em ordem neste mês. Que tal revisar os objetivos ou conferir a reserva de emergência?',
    ia_produto_qual: 'Sobre qual investimento? Posso explicar CDB, Tesouro Direto, LCI e LCA, poupança, fundos imobiliários, ações, fundos, previdência, investimentos no exterior e criptomoedas.',
    ia_produto: '{explica} Se ele faz sentido para você depende do seu perfil, do prazo e dos seus objetivos: essa escolha vale fazer com o {consultor}.',
    ia_produto_disp: '{explica} Neste mês, você tem {livre} disponíveis para investir. Qual produto usar depende do seu perfil e do prazo: vale decidir com o {consultor}.',
    ia_produto_cabe: '{explica} Os {valor} cabem no que está disponível em {mes} ({livre}). Antes de aplicar, confira com o {consultor} se {produto} combina com o seu perfil.',
    ia_produto_passa: '{explica} Os {valor} passam do disponível em {mes} ({livre}) em {falta}. Vale aplicar o que cabe agora e completar nos próximos meses, sem mexer na reserva. A escolha do produto é com o {consultor}.',
    ia_inv_geral: 'Uma boa ordem: primeiro a reserva de emergência, depois os objetivos. Neste mês, você tem {livre} disponíveis para investir. O produto certo depende do seu perfil, e essa escolha vale fazer com o {consultor}.',
    ia_inv_geral_2: 'Antes de escolher onde investir, vale ter a reserva de emergência montada. Hoje há {livre} livres no mês. Para escolher o produto, converse com o {consultor}.',
    ia_inv_cabe: 'Cabe: você tem {livre} disponíveis em {mes}. Investindo {valor}, ainda restariam {restaria}. Para escolher onde, o alvo da carteira e o {consultor} ajudam.',
    ia_inv_passa: 'Os {valor} passam do disponível em {mes} ({livre}) em {falta}. Investir mais do que sobra pode apertar o orçamento; uma saída é dividir o valor pelos próximos meses.',
    ia_compra_sem_valor: 'Me diga o valor (por exemplo, "posso comprar um celular de R$ 2.000?") e eu comparo com o mês. Hoje cabem {livre} sem passar do planejado.',
    ia_compra_cabe: 'Sim, cabe. Depois desses {valor}, ainda restam {restante} em {mes}: {porDia} por dia.',
    ia_compra_aperta: 'Cabe, mas aperta. Depois desses {valor}, sobram {restante} para os {dias} dias seguintes: {porDia} por dia.',
    ia_compra_cabe_2: 'Sim. Os {valor} entram no orçamento de {mes}, e você segue com {porDia} por dia.',
    ia_compra_acabou: 'O orçamento de {mes} já acabou. Os {valor} ainda cabem na sobra do mês (ficariam {sobra}), então só se for mesmo importante.',
    ia_compra_sobra: 'Só se for importante. Os {valor} passam do orçamento de {mes} em {excesso}, mas cabem na sobra do mês (ficariam {sobra}).',
    ia_compra_sobra_livre: 'Sim, cabe na sobra de {mes}: depois dos {valor}, ficariam {sobra}. Com um orçamento definido, eu também comparo com o seu limite.',
    ia_compra_nao: 'Melhor não agora. Os {valor} passam da sobra de {mes} em {falta}. Vale juntar antes, como um objetivo.',
    ia_compra_grande: 'É uma compra grande: {valor}. Com a sobra de hoje, seriam cerca de {meses} meses juntando. Que tal criar um objetivo para ela? Assim eu acompanho o caminho.',
    ia_compra_grande_sem: 'É uma compra grande: {valor}. Como o mês ainda não tem sobra, o melhor caminho é criar um objetivo e planejar os aportes.',
    ia_compra_parc_ok: 'Em {n} vezes, seriam {parcela} por mês, o que cabe na sobra de hoje ({sobra}). Lembre que as parcelas ocupam os próximos meses do orçamento.',
    ia_compra_parc_pesa: 'Em {n} vezes, seriam {parcela} por mês, mais do que a sobra de hoje ({sobra}). Parcelar assim deve apertar os próximos meses.',
    ia_prev_azul: 'No ritmo atual, {mes} deve fechar com cerca de {projecao} em gastos e {sobra} de sobra.',
    ia_prev_vermelho: 'No ritmo atual, {mes} deve fechar com cerca de {projecao} em gastos, {valor} acima das entradas. Ainda dá para ajustar.',
    ia_mes_ant_sem: 'Janeiro é o primeiro mês do ano aberto, então não há mês anterior para comparar aqui.',
    ia_mes_ant: 'Em {mesAnt}, entraram {receita}, saíram {gasto} e sobraram {sobra}. Você aplicou {aportado}.',
    ia_mes_ant_neg: 'Em {mesAnt}, entraram {receita} e saíram {gasto}: {sobra} acima das entradas.',
    ia_ano: 'No ano, até agora: {receita} de entradas, {gasto} de gastos, {sobra} de sobra e {aportado} aplicados.',
    ia_fixos: 'Os gastos fixos de {mes} somam {valor}: {pct} dos gastos e {pctArea} das entradas.',
    ia_guardar: 'Uma referência comum é guardar 20% da renda, cerca de {alvo} por mês para você. Neste mês, a sua sobra está em {pct} das entradas.',
    ia_guardar_geral: 'Uma referência comum é guardar 20% da renda. Registre as entradas e eu calculo o seu número.',
    ia_divida: 'Com dívidas, a ordem costuma ser: parar de usar o rotativo e o cheque especial, quitar primeiro as de juros mais altos e renegociar o que der. Vale conversar com o {consultor} para montar o plano.',
    ia_imposto: 'Imposto de renda sobre investimentos e a declaração têm regras próprias para cada produto. Essa orientação é com o {consultor}.',
    ia_renda_extra: 'Uma renda extra ajuda mais quando já tem destino: reserva, objetivo ou aporte. Registre-a em Rendas e eu passo a contar com ela na sobra.',
    ia_perfil: 'O seu perfil de investidor é {perfil}. Ele orienta o tipo de investimento que combina com você; a escolha dos produtos é com o {consultor}.',
    ia_perfil_sem: 'Você ainda não tem um perfil de investidor registrado. Ele é definido no diagnóstico e orienta o tipo de investimento que combina com você.',
    ia_importar: 'Toque em "Importar extrato" e escolha o arquivo do banco (CSV ou OFX). Eu mostro uma prévia, você confere, e nada entra duas vezes.',
  },
  direto: {
    ia_ajuda: 'Respondo sobre mês, orçamento, previsão, aporte, carteira, proventos, objetivos e avisos. Comparo compras e investimentos com o seu mês (diga o valor). Não indico ativos.',
    ia_oi_2: 'Olá, {nome}. Resumo, compra ou investimento?',
    ia_tchau: 'Até mais.',
    ia_nao_entendi_2: 'Não entendi. Ex.: "posso comprar algo de R$ 1.500?".',
    ia_produto_qual: 'Qual? CDB, Tesouro, LCI/LCA, poupança, FII, ações, fundos, previdência, exterior ou cripto.',
    ia_produto: '{explica} A escolha é com o {consultor}.',
    ia_produto_disp: '{explica} Disponível: {livre}. Escolha com o {consultor}.',
    ia_produto_cabe: '{explica} {valor} cabem no disponível ({livre}). Confirme com o {consultor}.',
    ia_produto_passa: '{explica} {valor} passam do disponível em {falta}.',
    ia_inv_geral: 'Reserva primeiro. Disponível: {livre}. Produto: com o {consultor}.',
    ia_inv_cabe: 'Cabe. Restariam {restaria}.',
    ia_inv_passa: 'Passa do disponível em {falta}.',
    ia_compra_sem_valor: 'Diga o valor. Hoje cabem {livre}.',
    ia_compra_cabe: 'Cabe. Restam {restante}, {porDia} por dia.',
    ia_compra_aperta: 'Cabe, mas aperta: {porDia} por dia até o fim do mês.',
    ia_compra_acabou: 'Orçamento já usado. Só se for importante: ficariam {sobra} de sobra.',
    ia_compra_sobra: 'Passa do orçamento em {excesso}, cabe na sobra. Ficariam {sobra}.',
    ia_compra_sobra_livre: 'Cabe na sobra. Ficariam {sobra}.',
    ia_compra_nao: 'Não cabe: faltam {falta}.',
    ia_compra_grande: '{valor}: cerca de {meses} meses de sobra. Crie um objetivo.',
    ia_compra_grande_sem: '{valor}: crie um objetivo.',
    ia_compra_parc_ok: '{n}x de {parcela}. Cabe na sobra ({sobra}).',
    ia_compra_parc_pesa: '{n}x de {parcela}. Passa da sobra ({sobra}).',
    ia_prev_azul: 'Previsão: {projecao} em gastos, sobra de {sobra}.',
    ia_prev_vermelho: 'Previsão: {projecao} em gastos, {valor} no vermelho.',
    ia_mes_ant_sem: 'Sem mês anterior neste ano.',
    ia_mes_ant: '{mesAnt}: entradas {receita}, gastos {gasto}, sobra {sobra}.',
    ia_mes_ant_neg: '{mesAnt}: entradas {receita}, gastos {gasto}. {sobra} no vermelho.',
    ia_ano: 'Ano: entradas {receita}, gastos {gasto}, sobra {sobra}, aplicado {aportado}.',
    ia_fixos: 'Fixos: {valor} ({pct} dos gastos, {pctArea} da renda).',
    ia_guardar: 'Referência: 20% da renda, {alvo}. Hoje: {pct}.',
    ia_guardar_geral: 'Referência: 20% da renda.',
    ia_divida: 'Corte rotativo e cheque especial, quite os juros mais altos, renegocie. Fale com o {consultor}.',
    ia_imposto: 'Imposto: fale com o {consultor}.',
    ia_renda_extra: 'Dê destino à renda extra e registre em Rendas.',
    ia_perfil: 'Perfil: {perfil}.',
    ia_perfil_sem: 'Sem perfil registrado. Faça o diagnóstico.',
    ia_importar: 'Importar extrato: CSV ou OFX, com prévia.',
  },
  acolhedor: {
    ia_ajuda: 'Eu olho os números do seu planejamento com você: entradas, gastos, orçamento, previsão do mês, aportes, carteira, proventos, objetivos e avisos. E se estiver pensando numa compra ou num investimento, me diga o valor que eu vejo se cabe no seu mês! Só não indico ativos: isso é com o seu assessor.',
    ia_oi_2: 'Oi, {nome}! Pensando em alguma compra, num investimento ou quer ver como está o mês?',
    ia_oi_3: '{saud}, {nome}! Estou aqui de olho no seu planejamento. Por onde começamos?',
    ia_obrigado_2: 'Eu que agradeço a confiança! Volte sempre que quiser.',
    ia_tchau: 'Até logo, {nome}! Eu fico por aqui cuidando dos números para você.',
    ia_nao_entendi_2: 'Hum, não peguei. Tente algo como "posso comprar algo de R$ 1.500?" ou "quanto posso investir?".',
    ia_nao_entendi_3: 'Essa ainda não sei! Toque em "Mais perguntas" para ver tudo o que eu consigo responder.',
    ia_resumo_2: '{Mes} até aqui: {receita} entraram, {gasto} saíram e {sobra} ficaram com você!',
    ia_disp_2: 'Você tem {valor} esperando para trabalhar por você em {mes}! Já aplicou {aportado}.',
    ia_dica_geral_2: 'Seu mês está tranquilo! Que tal dar uma olhada nos objetivos ou na reserva de emergência?',
    ia_produto_qual: 'Sobre qual investimento? Explico com prazer CDB, Tesouro Direto, LCI e LCA, poupança, fundos imobiliários, ações, fundos, previdência, exterior e criptomoedas.',
    ia_produto: '{explica} Se ele combina com você depende do seu perfil e dos seus sonhos, e essa conversa é com o {consultor}.',
    ia_produto_disp: '{explica} Neste mês você tem {livre} disponíveis para investir! Qual produto usar, o {consultor} ajuda a escolher com você.',
    ia_produto_cabe: '{explica} Boa notícia: os {valor} cabem no disponível de {mes} ({livre}). Só confirme com o {consultor} se {produto} combina com o seu perfil.',
    ia_produto_passa: '{explica} Os {valor} passam um pouco do disponível de {mes} ({livre}): faltam {falta}. Dá para começar com o que cabe e completar depois, sem tocar na reserva!',
    ia_inv_geral: 'Que bom que você quer investir! Um bom caminho: primeiro a reserva de emergência, depois os objetivos. Neste mês há {livre} disponíveis, e o {consultor} ajuda a escolher o produto.',
    ia_inv_geral_2: 'Investir é cuidar do seu futuro! Hoje há {livre} livres no mês. Monte a reserva primeiro e escolha o produto com o {consultor}.',
    ia_inv_cabe: 'Cabe direitinho! Você tem {livre} disponíveis em {mes} e, investindo {valor}, ainda restariam {restaria}.',
    ia_inv_passa: 'Os {valor} passam do disponível em {mes} ({livre}) em {falta}. Sem pressa: dá para dividir pelos próximos meses sem apertar o orçamento.',
    ia_compra_sem_valor: 'Me conta o valor (tipo "posso comprar um celular de R$ 2.000?") que eu vejo se cabe! Hoje cabem {livre} sem sair do planejado.',
    ia_compra_cabe: 'Cabe, sim! Depois desses {valor}, ainda sobram {restante} em {mes}, uns {porDia} por dia.',
    ia_compra_aperta: 'Cabe, mas com carinho: depois desses {valor}, ficam {porDia} por dia nos {dias} dias seguintes. Se der para gastar menos, melhor ainda!',
    ia_compra_cabe_2: 'Pode ir! Os {valor} entram no orçamento de {mes}, e você segue com {porDia} por dia.',
    ia_compra_acabou: 'O orçamento de {mes} já foi todo usado. Os {valor} ainda cabem na sobra (ficariam {sobra}): só se fizer muita questão, combinado?',
    ia_compra_sobra: 'Os {valor} passam {excesso} do orçamento de {mes}, mas cabem na sobra (ficariam {sobra}). Se der para esperar um pouquinho, melhor ainda!',
    ia_compra_sobra_livre: 'Cabe na sobra de {mes}: depois dos {valor}, ainda ficariam {sobra}.',
    ia_compra_nao: 'Agora não dá, mas tem jeito: os {valor} passam da sobra de {mes} em {falta}. Que tal transformar essa compra num objetivo?',
    ia_compra_grande: 'Que sonho! {valor} é uma compra grande: com a sobra de hoje, uns {meses} meses juntando. Vamos criar um objetivo para ela?',
    ia_compra_grande_sem: '{valor} é uma compra grande! Vamos criar um objetivo e planejar com calma?',
    ia_compra_parc_ok: 'Em {n} vezes ficam {parcela} por mês, e isso cabe na sobra de hoje ({sobra}). Só lembre que as parcelas vêm nos próximos meses também!',
    ia_compra_parc_pesa: 'Em {n} vezes ficam {parcela} por mês, mais do que a sobra de hoje ({sobra}). Talvez valha mais parcelas, uma entrada maior ou esperar um pouco.',
    ia_prev_azul: 'No ritmo de hoje, {mes} fecha com uns {projecao} em gastos e {sobra} de sobra. Está indo bem!',
    ia_prev_vermelho: 'No ritmo de hoje, {mes} fecharia com uns {projecao} em gastos, {valor} acima das entradas. Ainda dá tempo de ajustar!',
    ia_mes_ant_sem: 'Estamos em janeiro, então ainda não há mês anterior neste ano.',
    ia_mes_ant: 'Em {mesAnt} entraram {receita}, saíram {gasto} e sobraram {sobra}. E você aplicou {aportado}!',
    ia_mes_ant_neg: 'Em {mesAnt} entraram {receita} e saíram {gasto}, {sobra} acima das entradas. Este mês dá para equilibrar!',
    ia_ano: 'No ano até aqui: {receita} de entradas, {gasto} de gastos, {sobra} de sobra e {aportado} aplicados!',
    ia_fixos: 'Os gastos fixos de {mes} somam {valor}: {pct} dos gastos e {pctArea} das entradas.',
    ia_guardar: 'Uma referência gostosa de seguir é guardar 20% da renda, uns {alvo} por mês para você. Neste mês, a sobra está em {pct} das entradas!',
    ia_guardar_geral: 'Uma referência comum é guardar 20% da renda. Registre as entradas e eu calculo o seu número!',
    ia_divida: 'Dívida tem saída! Primeiro pare o rotativo e o cheque especial, depois quite as de juros mais altos e renegocie o que der. O {consultor} pode montar esse plano com você.',
    ia_imposto: 'Imposto tem regras próprias para cada investimento. O {consultor} explica direitinho para o seu caso!',
    ia_renda_extra: 'Renda extra é ótima, ainda mais com destino certo: reserva, objetivo ou aporte! Registre em Rendas e eu conto com ela.',
    ia_perfil: 'O seu perfil de investidor é {perfil}! Ele guia o tipo de investimento que combina com você, e o {consultor} ajuda a escolher os produtos.',
    ia_perfil_sem: 'Ainda não há perfil de investidor registrado. Ele sai do diagnóstico e ajuda a escolher investimentos que combinam com você!',
    ia_importar: 'É fácil: toque em "Importar extrato" e escolha o arquivo do banco (CSV ou OFX). Eu mostro uma prévia, você confere e pronto!',
  },
  parceiro: {
    ia_oi_2: 'Fala, {nome}! Quer o resumo do mês ou tá pensando em alguma compra?',
    ia_oi_3: '{saud}, {nome}! Já tô com seus números abertos. Bora?',
    ia_obrigado_2: 'Imagina! Qualquer coisa, só chamar.',
    ia_tchau: 'Falou, {nome}! Sigo de olho no seu dinheiro por aqui.',
    ia_compra_sem_valor: 'Me fala o valor (tipo "posso comprar um celular de R$ 2.000?") que eu vejo se cabe. Hoje cabem {livre} sem sair do plano.',
    ia_compra_cabe: 'Pode ir! Depois desses {valor}, ainda sobram {restante} em {mes}, uns {porDia} por dia.',
    ia_compra_aperta: 'Dá, mas vai apertar: depois desses {valor}, ficam {porDia} por dia nos {dias} dias seguintes.',
    ia_inv_cabe: 'Cabe certinho! Você tem {livre} livres em {mes} e, investindo {valor}, ainda sobram {restaria}.',
  },
};
Object.keys(IA_VOZ_MAIS).forEach((t) => { if (VOZ[t]) Object.assign(VOZ[t], IA_VOZ_MAIS[t]); });
// explicação neutra de cada produto (educativa, sem promessa de rentabilidade)
const IA_PRODUTO = {
  cdb: ['CDB', 'O CDB é um título de renda fixa emitido por bancos: você empresta dinheiro ao banco e recebe juros, com garantia do FGC até o limite previsto.'],
  tesouro: ['Tesouro Direto', 'O Tesouro Direto são títulos públicos: você empresta dinheiro ao governo, com opções ligadas à Selic, à inflação (IPCA) ou prefixadas.'],
  lci: ['LCI e LCA', 'LCI e LCA são títulos de renda fixa de bancos ligados a imóveis e ao agronegócio, isentos de IR para pessoa física e com garantia do FGC.'],
  poupanca: ['a poupança', 'A poupança é simples e tem resgate a qualquer hora, mas costuma render menos que outras opções de renda fixa.'],
  fii: ['fundos imobiliários', 'Fundos imobiliários (FIIs) reúnem imóveis ou títulos do setor e distribuem rendimentos, mas as cotas sobem e descem na bolsa.'],
  acoes: ['ações', 'Ações são partes de empresas negociadas na bolsa. Podem pagar dividendos, mas o preço oscila bastante, por isso combinam com prazos longos.'],
  previdencia: ['previdência privada', 'A previdência privada (PGBL ou VGBL) é feita para o longo prazo, com regras próprias de imposto e de resgate.'],
  cripto: ['criptomoedas', 'Criptomoedas oscilam muito e não têm garantias como a do FGC.'],
  fundos: ['fundos de investimento', 'Fundos de investimento juntam o dinheiro de várias pessoas sob a gestão de um profissional, com taxas e riscos que variam de fundo para fundo.'],
  exterior: ['investimentos no exterior', 'Investir no exterior (ETFs, BDRs ou dólar) diversifica a carteira, mas traz o risco do câmbio.'],
};

const IA_MOEDA = ['receita', 'gasto', 'sobra', 'valor', 'restante', 'porDia', 'amanha', 'aportado', 'meta', 'falta', 'areaValor', 'noAno', 'alvo', 'ate', 'media', 'extra', 'aporte', 'livre', 'restaria', 'excesso', 'parcela', 'projecao'];
const IA_PCT = ['pct', 'pctArea'];
// símbolo do assistente: uma constelação que sobe até uma estrela (o dinheiro crescendo no "universo financeiro"); a linha se desenha e a estrela acende
// selo do assistente: a onda da tela inicial em miniatura (6 camadas, mais larga no meio, como a grande)
const IA_ICONE = '<span class="cifrao ia-cif" data-volume aria-hidden="true"></span>'; // o orbe antigo saiu: o assistente é o próprio Cifrão (desenhado por src/mascote/cifrao.js)
const iaOrb = (cls) => `<span class="ia-orb ia-selo${cls ? ' ' + cls : ''}" aria-hidden="true">${IA_ICONE}</span>`; // o mesmo selo do botão do topo
const IA_ENVIAR = ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M12.8 4.5l-.2-.2-.5-.2-.5 .1-.4 .3-2.3 3.5-.2 .5 0 .5 .2 .3 .2 .2 .5 .2 .9 0 0 11.1 .2 .5 .2 .4 .6 .3 .5 .1 .5-.1 .6-.3 .2-.4 .2-.5 0-11.1 .9 0 .3-.1 .4-.3 .2-.3 0-.4 0-.3-.2-.3z"/></g>');

// pensando: o Cifrão em contorno se desenhando (duas linhas que correm o traço) e uma frase do que ele está olhando
const IA_PENSA_D = 'M532.0 108.0 C543.2 107.0 555.1 106.1 566.0 108.1 C576.9 110.1 589.8 113.3 597.4 120.3 C604.9 127.2 610.3 139.6 611.5 150.0 C612.6 160.5 606.2 172.1 604.1 183.0 C601.9 193.9 594.4 208.4 598.5 215.7 C602.7 222.9 618.1 224.9 628.8 226.6 C639.5 228.3 651.5 225.5 662.8 225.7 C674.2 225.9 685.6 226.2 696.8 227.9 C708.0 229.6 719.3 232.1 729.8 236.1 C740.3 240.1 750.9 245.3 759.8 252.0 C768.8 258.7 777.2 267.2 783.3 276.5 C789.5 285.7 794.4 296.8 796.7 307.6 C798.9 318.4 799.1 330.6 796.9 341.4 C794.6 352.2 789.3 363.1 783.0 372.2 C776.6 381.3 767.8 389.3 758.7 395.9 C749.7 402.5 739.0 407.2 728.7 411.9 C718.4 416.7 707.3 419.7 697.0 424.4 C686.7 429.1 673.4 432.5 666.9 440.0 C660.3 447.6 654.9 461.5 657.8 469.8 C660.8 478.1 675.0 484.1 684.6 489.9 C694.2 495.7 705.3 499.2 715.4 504.5 C725.4 509.7 735.6 514.9 744.9 521.3 C754.3 527.7 763.6 534.7 771.3 542.8 C779.0 551.0 786.0 560.4 791.3 570.3 C796.6 580.2 800.8 591.2 803.2 602.1 C805.7 613.1 806.6 624.7 806.0 636.0 C805.4 647.2 802.9 658.6 799.7 669.4 C796.4 680.2 791.9 690.9 786.4 700.7 C780.8 710.5 773.9 719.8 766.3 728.1 C758.7 736.4 749.9 744.0 740.7 750.5 C731.5 757.0 721.2 762.2 711.1 767.3 C700.9 772.3 690.2 776.3 679.8 780.7 C669.3 785.2 658.4 788.7 648.3 793.8 C638.2 798.9 627.0 803.6 619.3 811.3 C611.7 819.1 607.1 830.2 602.3 840.4 C597.6 850.6 596.1 862.5 590.8 872.4 C585.5 882.3 578.6 891.9 570.6 899.6 C562.5 907.2 552.5 913.6 542.4 918.4 C532.3 923.2 521.0 926.4 509.9 928.7 C498.9 930.9 487.4 932.2 476.1 932.0 C464.9 931.8 452.2 931.9 442.4 927.6 C432.7 923.3 421.0 915.3 417.5 906.3 C414.0 897.2 418.3 883.9 421.5 873.3 C424.7 862.8 438.0 851.1 436.7 843.0 C435.4 834.8 423.2 827.1 413.8 824.3 C404.3 821.6 391.1 826.0 379.8 826.6 C368.4 827.1 357.1 827.7 345.7 827.4 C334.4 827.1 322.9 826.7 311.8 824.7 C300.7 822.7 289.4 819.9 279.1 815.5 C268.8 811.1 258.4 805.4 250.0 798.1 C241.5 790.8 233.7 781.6 228.6 771.8 C223.5 762.0 220.0 750.2 219.5 739.3 C218.9 728.3 221.3 716.3 225.3 706.0 C229.2 695.6 235.9 685.6 243.3 677.3 C250.8 669.0 260.2 661.9 269.8 656.1 C279.4 650.3 290.2 645.7 301.0 642.5 C311.7 639.3 323.2 637.4 334.4 636.7 C345.7 636.1 357.2 637.1 368.4 638.5 C379.6 640.0 390.7 643.0 401.7 645.6 C412.7 648.3 423.5 652.2 434.6 654.6 C445.6 657.0 457.0 660.0 468.1 659.9 C479.3 659.8 492.5 659.3 501.3 654.0 C510.2 648.7 520.9 637.0 521.2 628.3 C521.4 619.5 511.2 608.0 502.8 601.6 C494.5 595.1 481.9 592.7 471.1 589.5 C460.2 586.4 448.9 584.5 437.7 582.6 C426.5 580.7 415.2 579.3 404.0 577.9 C392.7 576.4 381.4 575.4 370.1 573.9 C358.9 572.4 347.6 571.0 336.4 569.0 C325.3 567.0 314.0 565.0 303.1 561.8 C292.3 558.7 281.4 555.0 271.2 550.1 C261.0 545.3 250.8 539.7 242.0 532.7 C233.1 525.8 224.8 517.5 218.1 508.5 C211.4 499.6 205.7 489.3 201.6 478.8 C197.6 468.4 195.0 456.9 194.0 445.8 C193.0 434.6 193.6 422.9 195.6 411.9 C197.5 400.8 201.3 389.8 205.9 379.5 C210.6 369.2 216.7 359.4 223.5 350.3 C230.2 341.3 238.1 332.9 246.4 325.2 C254.6 317.5 263.8 310.5 273.0 304.0 C282.3 297.5 292.2 291.9 302.0 286.0 C311.7 280.2 322.1 275.3 331.5 269.0 C340.9 262.8 351.1 256.7 358.5 248.5 C365.9 240.2 370.8 229.6 375.7 219.5 C380.5 209.4 382.3 197.5 387.8 187.8 C393.3 178.0 400.7 168.9 408.7 161.0 C416.7 153.1 426.3 146.5 435.9 140.5 C445.5 134.5 455.8 129.5 466.2 125.1 C476.7 120.7 487.5 117.1 498.5 114.2 C509.5 111.4 520.7 109.0 532.0 108.0 Z';
// o lugar do Cifrão na bolinha, parado: com ele ali, a sombra no fundo; quando ele sai, o molde vazio (imagens de scripts/bolinha.js)
const BAS_FAB_VAGA = '<i class="bas-fab-vg" aria-hidden="true"></i>';
const IA_PENSA_T = { gastos: 'Olhando seus gastos…', fixos: 'Olhando seus gastos…', orcamento: 'Olhando seus gastos…', posso_gastar: 'Olhando seus gastos…', previsao: 'Fazendo as contas do mês…', compra: 'Vendo se cabe no mês…', dicas: 'Procurando uma dica para você…',
  investir: 'Olhando seus investimentos…', aporte: 'Olhando seus investimentos…', meta: 'Olhando seus investimentos…', carteira: 'Olhando sua carteira…', patrimonio: 'Olhando seu patrimônio…', proventos: 'Olhando seus proventos…', reserva: 'Calculando sua reserva…', produto: 'Olhando seus investimentos…',
  objetivos: 'Conferindo seus objetivos…', resumo: 'Fazendo as contas do mês…', sobra: 'Fazendo as contas do mês…', renda: 'Olhando suas entradas…', mes_passado: 'Relembrando o mês passado…', ano: 'Juntando o ano todo…', guardar: 'Fazendo as contas do mês…' };
const iaPensaHtml = (t) => `<div class="ia-m ia dig ia-pensa" role="status" aria-label="${esc(t)}"><svg class="ia-pensa-c" viewBox="80 60 840 880" aria-hidden="true"><path class="b" d="${IA_PENSA_D}"/><path class="l1" pathLength="100" d="${IA_PENSA_D}"/><path class="l2" pathLength="100" d="${IA_PENSA_D}"/><g class="o"><ellipse cx="402" cy="433" rx="40" ry="62" transform="rotate(-18.6 402 433)"/><ellipse cx="554" cy="393" rx="40" ry="62" transform="rotate(-18.6 554 393)"/></g></svg><span class="ia-pensa-t">${esc(t)}</span></div>`;
// histórico de conversas: fica só neste aparelho, por usuário (até 30); o título é a primeira pergunta
const iaHistK = () => 'fp:iaHist:' + ((typeof S !== 'undefined' && S.user && S.user.id) || 'demo');
function iaHistLer() { try { const l = JSON.parse(localStorage.getItem(iaHistK()) || '[]'); return Array.isArray(l) ? l.slice(0, 10) : []; /* no máximo as 10 últimas conversas */ } catch (e) { return []; } }
function iaHistGuardar() {
  const st = iaEstado(); const eu = st.msgs.find((m) => m.de === 'eu'); if (!eu) return;
  if (!st.id) st.id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const t = String(eu.txt || '').trim(); const titulo = t.length > 44 ? t.slice(0, 43).trim() + '…' : t;
  const todas = iaHistLer(); const ant = todas.find((c) => c.id === st.id); const l = todas.filter((c) => c.id !== st.id);
  l.push({ id: st.id, titulo: titulo.charAt(0).toUpperCase() + titulo.slice(1), quando: ant && ant.msgs && ant.msgs.length === st.msgs.length ? ant.quando : Date.now(), modo: iaModo(), msgs: st.msgs.slice(-40) }); l.sort((a, b) => b.quando - a.quando);
  try { localStorage.setItem(iaHistK(), JSON.stringify(l.slice(0, 10))); } catch (e) { /* sem espaço: segue sem guardar */ }
}
function iaNovoChat() { iaHistGuardar(); S.ia = { msgs: [], pend: false }; }
function iaHistAbrir(id) { const c = iaHistLer().find((x) => x.id === id); if (!c) return false; iaHistGuardar(); if (S.profile.prefs) S.profile.prefs.iaModo = c.modo === 'invest' ? 'invest' : 'advisor'; S.ia = { id: c.id, msgs: c.msgs.slice(), pend: false }; return true; }
const iaEstado = () => { if (!S.ia) S.ia = { msgs: [], pend: false }; return S.ia; };
function iaVars(v) {
  const o = { nome: iaNome(), consultor: CFG.consultor, saud: saudacaoHora() };
  Object.keys(v || {}).forEach((k) => { const x = v[k];
    o[k] = k === 'cada' ? brl(x) : IA_MOEDA.includes(k) ? brl0(x) : IA_PCT.includes(k) ? pct(x) : k === 'pp' ? (+x).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' p.p.' : x; });
  if (o.mes) o.Mes = o.mes.charAt(0).toUpperCase() + o.mes.slice(1);
  if (v && v.produto && IA_PRODUTO[v.produto]) { o.produto = IA_PRODUTO[v.produto][0]; o.explica = IA_PRODUTO[v.produto][1]; }
  return o;
}
const iaNome = () => String((S.profile && S.profile.nome) || '').trim().split(/\s+/)[0] || 'tudo bem';

// dados do ano corrente para o assistente, montados com as mesmas análises das telas (e o mesmo contexto dos avisos)
function iaDados() {
  const hoje = new Date(); const m = hoje.getMonth(); const ctx = notifContexto();
  const d = { ano: hoje.getFullYear(), mes: m, dia: hoje.getDate(), meses: m + 1, recursos: ctx ? ctx.recursos : {}, avisos: (S.notifs || []).filter((n) => !n.lida).length };
  if (!ctx) return d;
  const C = ctx.C; d.C = C; if (typeof noiHoje === 'function') d.cabeHoje = noiHoje(); d.disp = E.disponivelAporte({ C, mes: m, metaMes: C.metaAporteMes }); d.areas = E.gastosAreaMes(ctx.plan, ctx.carry, m);
  if (ctx.recursos.carteira && (ctx.plan.ativos || []).length) {
    try { const M = cartModel({ plan: ctx.plan, C, mes: m, aporte: d.disp.disponivel });
      d.cart = E.analiseCarteira({ aporte: M.aporte, itens: M.items.map((i) => ({ nome: i.a.nome, classe: i.a.classe, tipo: i.a.tipo, alvo: i.alvo, valor: i.valor, preco: i.preco })) }); } catch (e) { d.cart = null; }
  }
  try { d.obj = objAnalise(); } catch (e) { d.obj = null; }
  const pf = S.profile && S.profile.perfilInvestidor; if (pf && pf.resultado && E.PERFIS[pf.resultado]) d.perfil = E.PERFIS[pf.resultado].nome;
  return d;
}

/* ---------- IA na nuvem (Gemini pela Edge Function "assistente") ---------- */
// vai só um resumo em números (sem nome, e-mail, telefone ou ativos); se falhar, a resposta é a local
const iaTemNuvem = () => Store.mode === 'cloud' && !!(CFG.assistente && CFG.assistente.iaAtiva) && typeof Store.assistente === 'function';
// a IA do Google só recebe algo com o sim da pessoa (LGPD, art. 7º, I e art. 33, VIII): S.profile.iaPerm = { ok, versao, em }; sem resposta ainda, a conversa pergunta uma vez
const iaPermLigada = () => !!(S.profile && S.profile.iaPerm && S.profile.iaPerm.ok);
const iaPermGrava = (ok) => { S.profile.iaPerm = { ok, versao: POLITICA_VERSAO, em: new Date().toISOString() }; touch('profile'); };
const iaNuvemOk = () => iaTemNuvem() && iaPermLigada();
const iaPermHtml = (m, ult) => `<div class="ia-m ia ia-perm"><b>Posso usar a IA do Google?</b><p>Para responder isso, eu envio a pergunta e os totais do seu planejamento. Se precisar, também os gastos sobre os quais você perguntou.</p><p>Vai sem nome, e-mail ou telefone. Na versão que usamos, o Google pode ler o conteúdo e usar para melhorar os produtos dele.</p>${!ult ? '' : '<div class="ia-perm-b"><button type="button" class="btn primary" data-act="ia-perm-sim">Permitir</button><button type="button" class="btn" data-act="ia-perm-nao">Responder só com o app</button></div>'}<small>Você muda isso em <button type="button" class="lnk" data-act="terms" data-doc="privacidade">Privacidade</button>.</small></div>`;
function iaResumoNuvem(d) {
  const C = d.C; if (!C) return { mes: d.mes + 1, ano: d.ano, semDados: true };
  const m = d.mes; const v = (a, i) => Math.round((a && +a[i]) || 0); const soma = (a) => { let t = 0; for (let i = 0; i <= m; i++) t += (a && +a[i]) || 0; return Math.round(t); };
  const areas = Object.entries(d.areas || {}).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, x]) => ({ area: k, gasto: Math.round(x) }));
  const objetivos = ((d.obj && d.obj.itens) || []).slice(0, 4).map((g) => ({ tipo: g.tipo, valor: Math.round(+g.valor || 0), juntado: Math.round(g.saldo || 0), falta: Math.round(g.falta || 0), anoAlvo: g.ano || null }));
  return { hoje: `${d.ano}-${String(m + 1).padStart(2, '0')}-${String(d.dia).padStart(2, '0')}`, mesAtual: m + 1,
    mes: { entradas: v(C.receita, m), gastos: v(C.despesas, m), orcamento: v(C.orcamento, m), sobra: v(C.investAlocado, m), investido: v(C.aplicado, m), metaInvestir: v(C.metaAporteMes, m), disponivelParaInvestir: Math.round((d.disp && d.disp.disponivel) || 0) },
    mesAnterior: m > 0 ? { entradas: v(C.receita, m - 1), gastos: v(C.despesas, m - 1), sobra: v(C.investAlocado, m - 1) } : null,
    anoAteAgora: { entradas: soma(C.receita), gastos: soma(C.despesas), investido: soma(C.aplicado), dividendos: soma(C.dividendos) },
    patrimonio: v(C.patrimonio, m), gastosDoMesPorArea: areas, categorias: typeof iaxAreas === 'function' ? iaxAreas() : [], objetivos, perfilInvestidor: d.perfil || null, avisosNaoLidos: d.avisos };
}
// texto da IA: valores em reais somem com o olho fechado
const iaValores = (t) => String(t).replace(/⟦(-?[\d.]+)⟧/g, (_, n) => brl0(+n)), iaSemMarca = (t) => iaValores(t).replace(/\u2063/g, ''); // valor guardado sem formato (modos.js)
const iaTxtIa = (t) => (oculto() ? String(t).replace(/R\$\s?-?[\d.,]+(\s?(milhões|milhão|mil|k))?/gi, brl(0)) : String(t));

// valores em reais e percentuais da resposta ganham destaque próprio (o texto já vem escapado)
const iaRealca = (h) => h.replace(/R\$\s?(?:-?\d+(?:\.\d{3})*(?:,\d+)?(?:\s?(?:milhões|milhão|mil))?|[•*]+)/g, '<b class="ia-val">$&</b>').replace(/(^|[\s(])(-?\d+(?:[.,]\d+)?%)/g, '$1<b class="ia-pct">$2</b>');
/* ---------- conversa ---------- */
const iaRapido = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
// o nome de cada categoria no idioma do app ("Groceries") → o nome guardado ("Mercado")
let iaNomesL = null; const iaNomesDe = (c) => { const A = iaxAreas(), k = c + A.join(); if (!iaNomesL || iaNomesL.k !== k) iaNomesL = Object.assign(A.map((a) => [trd(a), a]).filter(([x, a]) => x && x !== a), { k }); return iaNomesL; };
function iaEnviar(q) {
  const st = iaEstado(); q = String(q || '').trim().slice(0, 600); if (!q || st.pend) return; const antes = (st.msgs.filter((m) => m.de === 'eu').pop() || {}).txt || '', cru = q, fio = st.fio && st.fio.cru === antes ? st.fio.q : antes;
  const lg = idiomaAtual(), nuv = lg === 'pt' ? null : q; if (nuv) q = Linguas.pt(q, lg, iaNomesDe(lg)); /* inglês, espanhol e francês viram a mesma pergunta em português (linguas.js); a nuvem recebe como foi escrita */
  st.msgs.push({ de: 'eu', txt: cru }); if (typeof Analista !== 'undefined') { q = Analista.arruma(q); q = Analista.refaz(q, fio) || q; } st.fio = { cru, q }; /* "qnt gastei hj" vira português: só para entender, a tela mostra como foi escrito */ st.pend = true; const t0 = Date.now(); try { st.pendTxt = IA_PENSA_T[E.iaIntencao(q)] || 'Pensando…'; } catch (e) { st.pendTxt = 'Pensando…'; } iaRefresh();
  setTimeout(() => {
    const lb = iaxLembrete(q, cru); /* "me lembra da luz dia 10" (lembrar.js) vem antes de tudo: "luz" e "pagar" casariam com outras perguntas */
    if (!lb && modoBasico() && cbrPergunta(q)) return;
    const g = !lb && modoBasico() && typeof basGuiaAchar === 'function' && basGuiaAchar(q);
    if (g) { st.pend = false; st.msgs.push({ de: 'ia', guia: g.id, t: g.t }); iaRefresh(); return; }
    const dd = iaDados(), cx = !lb && typeof cnxResp === 'function' ? cnxResp(q) : null; /* conectar agenda, e-mail, avisos (conecta.js) */ const sug = !!(S.iaSugK && S.iaSugK[q]), an = lb || cx || sug || typeof anResp !== 'function' ? null : anResp(q, dd, fio), vv = an || lb ? null : typeof vvEntende === 'function' ? vvEntende(q, dd, sug) : null; /* dividir, cortar, quanto foi para... (viva.js) */ const id = vv ? vv.id : (S.iaSugK && S.iaSugK[q]) || E.iaIntencao(q); const r = vv || E.iaResponder(id, Object.assign(dd, { texto: q })); r.v = Math.random();
    if (id === 'avisos') r.avisos = (S.notifs || []).filter((n) => !n.lida).slice(0, 3).map((n) => n.id);
    const sup = cx || an || vv || E.iaSimula(q); const fim = (m) => { if (typeof vvPoe === 'function') vvPoe(m, q, dd); const falta = 4000 - (Date.now() - t0); if (falta > 0 && !iaRapido()) { setTimeout(() => fim(m), falta); return; } st.pend = false; st.pendTxt = ''; st.msgs.push(m); if (m.r && /^ia_compra_(cabe|aperta|sobra|acabou|nao)$/.test(m.r.chave) && /\b(posso|podemos|consigo|da pra|da para)\b/.test(E.norm(q))) ilhaPosso(m.r.vars.valor); /* o preço em dias, na Ilha Dinâmica (ilha.js) */ if (typeof ilmCompra === 'function') ilmCompra(m, q); if (st.msgs.length > 40) st.msgs.splice(0, st.msgs.length - 40); iaHistGuardar(); iaRefresh(); };
    if (lb) { Object.assign(r, { id: 'lembrete', cta: null, sug: [], vars: {} }); fim({ de: 'ia', r, ai: lb.texto, acoes: [lb.acao] }); return; }
    const ps = typeof ilmPensaResp === 'function' ? ilmPensaResp(q) : null; if (ps) { Object.assign(r, { id: 'pensa', cta: null, sug: [], vars: {} }); fim({ de: 'ia', r, ai: ps }); return; } // "pensar até amanhã", depois de perguntar se pode comprar (ilha-mais.js)
    if (cx) { Object.assign(r, { id: 'conecta', cta: null, sug: [], vars: {} }); fim(Object.assign({ de: 'ia', r }, cx)); return; }
    if (an) { Object.assign(r, { id: 'analise', cta: null, sug: [], vars: {} }); fim(Object.assign({ de: 'ia', r }, an)); return; } // conta exata com os números da pessoa (analista.js)
    // sem nuvem (ou se ela falhar), um pedido simples como "gastei 45 no mercado" vira uma ação para confirmar (src/assistente/acoes.js)
    const inv = iaModo() === 'invest'; const acL = !inv && !vv && !sug /* pergunta que o próprio app sugeriu nunca é um pedido de mudar */ && typeof iaxLocal === 'function' ? iaxLocal(q) : null;
    const local = () => { if (acL) { fim({ de: 'ia', r, ai: acL.texto, acoes: [acL.acao] }); return; }
      if (inv && !IA_NUM.has(id) && !['oi', 'obrigado', 'tchau', 'ajuda', 'assessor', 'avisos'].includes(id)) { fim(Object.assign({ de: 'ia', r }, iaBasePerto(q))); return; }
      const le = iaLeitura(r, dd); fim(Object.assign({ de: 'ia', r }, le ? { base: le } : {})); };
    // pergunta que o app já sabe responder fica local (instantânea); a complexa (período, comparação, relatório...) vai para a IA
    const qn = q.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const complexa = /relatorio|pdf|planilha|tabela|grafico|analis|compar|media|mediana|tendenc|evolu|historic|desde|ultimos?|anterior|passad|por ?que|explica|previs|projec|cada mes|ranking|janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro|20\d\d|semestre|trimestre|no ano|ano todo|quanto (eu )?gastei com|em que (eu )?mais/.test(qn) || qn.split(/\s+/).length > 14;
    const simples = sup || !complexa && (inv ? IA_NUM.has(id) || ['oi', 'obrigado', 'tchau', 'assessor'].includes(id) : id !== 'nao_entendi' || acL);
    // relatório, PDF ou planilha: o app monta na hora com os números exatos; a IA, se der tempo, só acrescenta a análise
    const rel = typeof iarPedido === 'function' && iarPedido(qn) ? iaRelLocal(qn) : null;
    if (rel) { fim({ de: 'ia', r, ai: rel.fala, rel }); iaRelAnalise(rel); return; }
    // conceito, comparação de produtos e conta de rendimento: a base própria responde na hora, com fontes (base.js e modos.js)
    const bc = acL || sup ? null : iaBaseResp(q, id); if (bc) { r.sug = []; r.cta = null; fim(Object.assign({ de: 'ia', r }, bc)); return; }
    if (iaTemNuvem() && !simples && !S.profile.iaPerm) { st.pend = false; st.pendTxt = ''; st.msgs.push({ de: 'ia', perm: nuv || q }); iaRefresh(); return; }
    if (!iaNuvemOk() || simples) { local(); return; }
    st.pendTxt = 'Só um segundo, estou pensando…'; iaRefresh();
    { const dc = document.querySelector('.bas-voz[data-est="pensando"] [data-voz-dica]'); if (dc) dc.textContent = st.pendTxt; }
    const hist = st.msgs.slice(0, -1).slice(-6).map((m) => ({ de: m.de, txt: m.de === 'eu' ? m.txt : (m.ai && iaSemMarca(m.ai)) || (m.r ? voz(m.r.chave, iaVars(m.r.vars)) : '') }));
    // a IA escreve o texto e pode pedir consultas exatas ao app (ia-consultas.js); o botão de atalho (cta) e os avisos continuam vindo da resposta local
    const aviso = () => { st.pendTxt = 'Consultando seus dados…'; iaRefresh(); const dc = document.querySelector('.bas-voz[data-est="pensando"] [data-voz-dica]'); if (dc) dc.textContent = st.pendTxt; };
    const limite = new Promise((_, falha) => setTimeout(() => falha(new Error('demorou')), 55000));
    Promise.race([iaNuvemPerguntar({ pergunta: nuv || q, resumo: inv ? iaResumoNuvem(dd) : iaBase(dd), historico: hist, modo: iaModo(), conhecimento: Base.buscar(q, inv ? 'inv' : null).slice(0, 5).map((x) => { const t = Base.TEMAS[x.id]; return { tema: t.t, texto: [t.r].concat(t.p, t.c).join(' ') }; }) }, aviso), limite]).then((o) => { const ac = typeof iaxValidar === 'function' ? iaxValidar(o.acoes) : []; fim(Object.assign({ de: 'ia', r, ai: o.texto }, iaFontesDe(q, id), ac.length ? { acoes: ac } : {}, o.relatorio ? { rel: o.relatorio } : {}, o.visual ? { vis: o.visual } : {})); }).catch(local);
  }, iaRapido() ? 0 : 300);
}
function iaCta(c, i) {
  if (!c) return '';
  if (c.acao === 'contact') return `<button class="btn sm" data-act="contact">${esc(c.rotulo)}</button>`;
  if (c.acao === 'planos') return `<button class="btn sm" data-act="upgrade" data-plano="investidor">${esc(c.rotulo)}</button>`;
  if (c.acao === 'nav' && !navItems().some((n) => n[0] === c.view)) return '';
  return `<button class="btn sm" data-act="ia-ir" data-i="${i}">${esc(c.rotulo)}</button>`;
}
// os valores em negrito cortam a frase em pedaços: ela é traduzida inteira, antes de ganhar o destaque
const iaNoIdioma = (t) => (window.trd ? window.trd(t) : t).replace(/\u2063/g, '');
function iaMsgHtml(m, i) {
  if (m.de === 'eu') return `<div class="ia-m eu"><p>${esc(m.txt)}</p></div>`;
  if (m.cbr) return cbrMsgHtml(m); // o que se repete todo mês (assinaturas.js)
  if (m.guia) return `<div class="ia-m ia"><p><b>${esc(m.t)}</b><br>Eu mostro o caminho na tela, passo a passo.</p><button class="btn sm" data-act="bas-guia" data-id="${esc(m.guia)}">Me mostre</button></div>`;
  if (m.perm) return iaPermHtml(m, i === iaEstado().msgs.length - 1);
  const r = m.r; const avs = (r.avisos || []).map((id) => (S.notifs || []).find((n) => n.id === id)).filter(Boolean);
  const vs = [r.chave, r.chave + '_2', r.chave + '_3'].filter((k) => VOZ[tomAtual()][k] != null); const ch = vs.length ? vs[Math.floor((r.v || 0) * vs.length)] : r.chave;
  if (m.viva && typeof vvMsgHtml === 'function') return vvMsgHtml(m, i, iaRealca(esc(m.ai ? iaNoIdioma(iaTxtIa(iaValores(m.ai))) : iaNoIdioma(voz(ch, iaVars(r.vars)))))); // resposta com um cartão vivo (viva.js)
  return `<div class="ia-m ia${m.ai ? ' nuvem' : ''}"><p>${iaRealca(esc(m.ai ? iaNoIdioma(iaTxtIa(iaValores(m.ai))) : iaNoIdioma(voz(ch, iaVars(r.vars)))))}</p>${iaBcHtml(m)}${(m.vis || !m.base) && typeof iaVisHtml === 'function' ? iaVisHtml(m, i) : ''}${m.rel ? iaRelHtml(m, i) : ''}${avs.length ? `<ul class="ia-av">${avs.map((n) => `<li class="${n.nivel}"><b>${esc(n.titulo)}</b><span>${esc(n.texto)}</span></li>`).join('')}</ul>` : ''}${m.acoes ? '' : iaCta(r.cta, i)}</div>${m.acoes && typeof iaxCartoesHtml === 'function' ? iaxCartoesHtml(m, i) : ''}${typeof iaAcsHtml === 'function' ? iaAcsHtml(i, m.nota) : ''}`; // ícones fora do balão, logo embaixo dele
}
// boas-vindas: só a saudação curta (pedido do Nathan)
const iaBoasHtml = () => `<div class="ia-m ia"><p>${esc(typeof iaModo === 'function' && iaModo() === 'invest' ? 'Aqui o assunto é investimento. Pergunte sem medo.' : voz('ia_oi', iaVars({})))}</p></div>`;
function iaLogPartes(onde) {
  const st = iaEstado(); const lim = onde === 'w' ? 6 : 40; const ini = Math.max(0, st.msgs.length - lim); const L = [];
  if (st.msgs.length <= lim) L.push(['b', iaBoasHtml(onde === 'w')]);
  st.msgs.slice(ini).forEach((m, k) => L.push([ini + k, iaMsgHtml(m, ini + k)])); if (st.pend) L.push(['d', iaPensaHtml(st.pendTxt || 'Pensando…')]);
  // cada parte leva na frente um comentário com quem ela é e a soma do seu HTML (o cartão vivo muda sozinho com o dedo e fica fora da soma)
  return L.map(([k, h]) => { let x = 5381; const t = h.replace(/<section class="vv [\s\S]*?<\/section>/, ''); for (let i = 0; i < t.length; i++) x = (x * 33) ^ t.charCodeAt(i); return [`ia:${k}`, (x >>> 0).toString(36), h]; });
}
const iaLogHtml = (onde) => iaLogPartes(onde).map(([k, x, h]) => `<!--${k}:${x}-->${h}`).join('');
// refaz só a parte da conversa que mudou: as outras mensagens ficam como estão (sem piscar, e o cartão vivo segue onde a pessoa deixou)
function iaLogPoe(el) {
  const novas = iaLogPartes(el.dataset.iaLog); const V = new Map(); let at = null;
  [...el.childNodes].forEach((n) => { if (n.nodeType === 8 && /^ia:/.test(n.data)) { const p = n.data.split(':'); V.set(`ia:${p[1]}`, at = { x: p[2], n: [n] }); } else if (at) at.n.push(n); });
  if (!V.size || V.size > novas.length + 1) { el.innerHTML = iaLogHtml(el.dataset.iaLog); return; }
  let pos = null; // último nó já no lugar
  novas.forEach(([k, x, h]) => { const v = V.get(k); V.delete(k);
    if (v && v.x === x) { pos = v.n[v.n.length - 1]; return; }
    if (v && k === 'ia:d') { const t = v.n.find((n) => n.nodeType === 1), st = iaEstado(); t.setAttribute('aria-label', st.pendTxt); t.querySelector('.ia-pensa-t').textContent = st.pendTxt; v.n[0].data = `${k}:${x}`; pos = v.n[v.n.length - 1]; return; }
    const f = document.createElement('template'); f.innerHTML = `<!--${k}:${x}-->${h}`; const N = [...f.content.childNodes]; if (v) N.forEach((n) => { if (n.nodeType === 1) n.style.animation = 'none'; }); // já estava na tela: troca sem entrar de novo
    if (v) { v.n[0].before(...N); v.n.forEach((n) => n.remove()); } else if (pos) pos.after(...N); else el.append(...N); pos = N[N.length - 1]; });
  V.forEach((v) => v.n.forEach((n) => n.remove()));
}
// sugestões de pergunta feitas na hora com os números do cliente (sem chamar a IA): cada situação tem várias formas de perguntar,
// sorteadas uma vez por abertura do app; as mais urgentes (limite estourado, gasto acima da entrada) vêm primeiro
function iaSugPerfil() {
  let d; try { d = iaDados(); } catch (e) { return []; } const C = d.C; if (!C) return [];
  const m = d.mes; const ma = m - 1; const mes = MES_LONGO[m]; const mesA = ma >= 0 ? MES_LONGO[ma] : ''; const sd = S.iaSugSeed = S.iaSugSeed != null ? S.iaSugSeed : Math.floor(Math.random() * 997);
  const out = []; const poe = (prio, cat, vs) => { if (vs.length) out.push([prio, cat, vs[(sd + out.length * 7) % vs.length]]); };
  const areas = Object.entries(d.areas || {}).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]); const totG = areas.reduce((t, x) => t + x[1], 0);
  const disp = d.disp || {}; const rec = +C.receita[m] || 0; const desp = +C.despesas[m] || 0;
  // limites por área
  let L = []; try { L = E.analiseLimites((S.plan && S.plan.settings && S.plan.settings.limites) || {}, d.areas || {}) || []; } catch (e) { L = []; }
  const passou = L.filter((l) => l.sit === 'passou').sort((a, b) => a.falta - b.falta)[0]; const perto = L.filter((l) => l.sit !== 'passou' && l.uso >= 0.8).sort((a, b) => b.uso - a.uso)[0];
  if (passou) poe(1, 'orcamento', [`Passei ${brl0(-passou.falta)} do limite de ${passou.area}. E agora?`, `Como compenso o limite estourado de ${passou.area}?`, `${passou.area} estourou o limite. Corto de onde?`, `Vale aumentar o limite de ${passou.area} ou segurar?`]);
  else if (perto) poe(2, 'orcamento', [`Só cabem ${brl0(perto.falta)} em ${perto.area}. Como chego ao fim do mês?`, `${perto.area} já usou ${pct(perto.uso)} do limite. Seguro como?`, `Quanto posso gastar por dia em ${perto.area} até o fim de ${mes}?`]);
  // entrou menos do que saiu
  if (disp.sobra < 0 && rec > 0) poe(1, 'sobra', [`Gastei ${brl0(-disp.sobra)} a mais do que entrou. O que corto primeiro?`, `Como cubro os ${brl0(-disp.sobra)} que faltaram em ${mes}?`, `Saiu mais do que entrou em ${mes}. Mexo na reserva?`]);
  if (!rec && desp > 0) poe(3, 'renda', [`Ainda não lancei o que entrou em ${mes}. Como fica minha sobra?`, `Sem entradas em ${mes} ainda: quanto já gastei do salário?`]);
  // dinheiro livre e meta de aporte
  if (disp.disponivel > 0) poe(2, 'aporte', [`Onde aplico os ${brl0(disp.disponivel)} que sobraram?`, `Invisto os ${brl0(disp.disponivel)} agora ou espero?`, `Os ${brl0(disp.disponivel)} livres vão para a reserva ou para a carteira?`, `Qual ativo recebe os ${brl0(disp.disponivel)} deste mês?`]);
  if (disp.faltaMeta > 0 && rec > 0) poe(3, 'meta', [`Faltam ${brl0(disp.faltaMeta)} para a meta de aporte. Dá tempo em ${mes}?`, `Como fecho os ${brl0(disp.faltaMeta)} que faltam da meta?`, `Minha meta de ${brl0(disp.meta)} por mês é realista?`]);
  else if (disp.acimaMeta > 0) poe(4, 'meta', [`Passei da meta em ${brl0(disp.acimaMeta)}. Subo a meta de aporte?`, `Aportei acima da meta: o extra vai para onde?`]);
  // onde o dinheiro foi
  if (areas.length && totG > 0) { const [a, v] = areas[0]; poe(4, 'gastos', [`Por que ${a} leva ${pct(v / totG)} dos meus gastos?`, `Como gasto menos com ${a} sem sofrer?`, `${brl0(v)} em ${a} é muito para a minha renda?`, `Quanto economizo cortando 10% de ${a}?`]); }
  // ritmo do mês contra o mês passado
  const dias = new Date(d.ano, m + 1, 0).getDate(); const ant = ma >= 0 ? +C.despesas[ma] || 0 : 0;
  if (d.dia >= 7 && desp > 0 && ant > 0) { const proj = (desp / d.dia) * dias;
    if (proj > ant * 1.1) poe(3, 'previsao', [`No ritmo atual gasto ${brl0(proj)} em ${mes}. Como freio?`, `Estou gastando mais rápido que em ${mesA}. Onde aperto?`]);
    else if (proj < ant * 0.9) poe(5, 'previsao', [`Estou gastando menos que em ${mesA}. Quanto vou economizar?`, `Se eu manter esse ritmo, quanto sobra em ${mes}?`]); }
  // quanto guardou no mês passado
  const pou = ma >= 0 && C.poupanca ? C.poupanca[ma] : null;
  if (pou != null && isFinite(pou)) poe(5, 'guardar', pou >= 0.2 ? [`Guardei ${pct(pou)} em ${mesA}. Já dá para investir mais arriscado?`, `Guardando ${pct(pou)} por mês, quando chego a ${brl0(((C.patrimonio && C.patrimonio[m]) || 0) * 1.5)}?`] : [`Guardei só ${pct(pou)} em ${mesA}. Como chego a 20%?`, `O que me impede de guardar mais que ${pct(pou)}?`]);
  // proventos
  const div = ma >= 0 && Array.isArray(C.dividendos) ? +C.dividendos[ma] || 0 : 0;
  if (div > 0 && d.recursos.investimentos) poe(5, 'proventos', [`Reinvisto os ${brl0(div)} de proventos de ${mesA}?`, `Quanto preciso investir para receber ${brl0(div * 2)} de proventos por mês?`, `Meus ${brl0(div)} de proventos estão bons para o que eu tenho?`]);
  // carteira longe do alvo
  const longe = d.cart && (d.cart.maisLonge || [])[0];
  if (longe && longe.nome) poe(4, 'carteira', [`${longe.nome} está ${longe.desvio < 0 ? 'abaixo' : 'acima'} do alvo. Ajusto como?`, `Quanto aporto em ${longe.nome} para voltar ao alvo?`, `Minha carteira está desequilibrada. Por onde começo?`]);
  // objetivos
  const ob = d.obj && (d.obj.itens || []); const atr = ob && ob.find((o) => o.status === 'atrasado' || o.atraso > 0); const ab = ob && ob.find((o) => o.status !== 'concluido' && o.falta > 0);
  if (atr) poe(2, 'objetivos', [`${atr.nome} está atrasado. Quanto aporto para recuperar?`, `Mudo o prazo de ${atr.nome} ou aumento o aporte?`]);
  else if (ab) poe(5, 'objetivos', [`Faltam ${brl0(ab.falta)} para ${ab.nome}. Em quanto tempo chego?`, `Se eu aportar mais 10%, ${ab.nome} sai quando?`]);
  // patrimônio e perfil
  const pat = C.patrimonio ? +C.patrimonio[m] || 0 : 0;
  if (pat > 0) poe(6, 'patrimonio', [`Quanto meus ${brl0(pat)} rendem por mês hoje?`, `Com ${brl0(pat)} investidos, quando vivo de renda?`, `Meus ${brl0(pat)} estão protegidos da inflação?`]);
  if (d.perfil) poe(6, 'perfil', [`Sou ${d.perfil.toLowerCase()}: minha carteira combina comigo?`, `Que tipo de investimento combina com um perfil ${d.perfil.toLowerCase()}?`]);
  else poe(6, 'perfil', ['Qual é o meu perfil de investidor?', 'Que investimentos combinam com quem eu sou?']);
  if (d.avisos > 0) poe(2, 'avisos', [`O que dizem meus ${d.avisos} ${d.avisos === 1 ? 'aviso' : 'avisos'}?`]);
  S.iaSugK = S.iaSugK || {}; out.forEach((x) => { S.iaSugK[x[2]] = x[1]; }); // a resposta local usa a intenção da sugestão (o texto é específico demais para as palavras-chave)
  return out.sort((a, b) => a[0] - b[0]).map((x) => x[2]);
}
function iaFichasHtml() {
  const st = iaEstado(); const ult = st.msgs.slice().reverse().find((m) => m.de === 'ia' && m.r); const rec = { investimentos: temRecurso('investimentos'), carteira: temRecurso('carteira') };
  const pode = (id) => (!['aporte', 'meta', 'proventos', 'patrimonio'].includes(id) || rec.investimentos) && (id !== 'carteira' || rec.carteira);
  const ficha = (id) => `<button class="np-chip ia-ficha" data-act="ia-perg" data-q="${esc(E.IA_FICHAS[id])}">${esc(E.IA_FICHAS[id])}</button>`;
  const segue = typeof vvSegue === 'function' ? vvSegue(st.msgs[st.msgs.length - 1]).concat(typeof ilmSegue === 'function' ? ilmSegue(st.msgs[st.msgs.length - 1]) : []).map((q) => `<button class="np-chip ia-ficha" data-act="ia-perg" data-q="${esc(q)}">${esc(q)}</button>`).join('') : ''; // o que nasce da resposta viva vem primeiro
  const inv = iaInvFichas(); if (inv) return segue + inv.map((q) => `<button class="np-chip ia-ficha" data-act="ia-perg" data-q="${esc(q)}">${esc(q)}</button>`).join('');
  if (S.iaMais) return Object.keys(E.IA_FICHAS).filter(pode).map(ficha).join('') + '<button class="np-chip ia-ficha ia-mais" data-act="ia-mais" aria-expanded="true">Menos</button>';
  const ids = ult && ult.r.sug.length ? ult.r.sug : ['resumo', 'compra', 'investir', 'orcamento'].filter(pode);
  // primeiro as perguntas feitas com os números do cliente; depois da resposta, uma das sugestões dela fecha a fila
  const fq = (q) => `<button class="np-chip ia-ficha" data-act="ia-perg" data-q="${esc(q)}">${esc(q)}</button>`; const per = iaSugPerfil();
  const usadas = new Set(iaEstado().msgs.filter((m) => m.de === 'eu').map((m) => m.txt)); const pr = per.filter((q) => !usadas.has(q));
  if (pr.length >= 2) return segue + pr.slice(0, ult ? 3 : 4).map(fq).join('') + (ult ? ids.slice(0, 1).map(ficha).join('') : '') + '<button class="np-chip ia-ficha ia-mais" data-act="ia-mais" aria-expanded="false">Mais perguntas</button>';
  const av = !ult && (S.notifs || []).some((n) => !n.lida) ? '<button class="np-chip ia-ficha" data-act="ia-perg" data-q="Tenho avisos?">Tenho avisos?</button>' : ''; // com avisos novos, a primeira sugestão é vê-los
  return segue + av + ids.slice(0, av ? 3 : 4).map(ficha).join('') + '<button class="np-chip ia-ficha ia-mais" data-act="ia-mais" aria-expanded="false">Mais perguntas</button>';
}
const iaFormHtml = (onde) => `<form class="ia-f" data-form="ia" autocomplete="off"><input name="q" maxlength="600" placeholder="Pergunte sobre o seu dinheiro" aria-label="Pergunta para o assistente" enterkeyhint="send"><button class="ia-env" aria-label="Enviar pergunta">${IA_ENVIAR}</button></form>${iaErroHtml()}`;
const iaConversaHtml = (onde) => `<div class="ia-log" data-ia-log="${onde}" role="log" aria-live="polite">${iaLogHtml(onde)}</div><div class="ia-fichas" data-ia-fichas role="group" aria-label="Sugestões de perguntas">${iaFichasHtml()}</div>${iaFormHtml(onde)}`;

// widget da Visão geral (mesmo id "destaques" do antigo "O que o painel está vendo", para quem já personalizou)
// tela inicial (só na sessão, até tocar em Começar): nome, frase e um objeto ondulado se movendo, como os modelos de IA
function iaIntroHtml() {
  // largura em curva (mais larga no meio), para as dobras parecerem um objeto orgânico
  const camadas = Array.from({ length: 14 }, (_, k) => `<i style="--k:${k};--w:${Math.round(130 + 85 * Math.sin(((k + 1) / 15) * Math.PI))}px"></i>`).join('');
  return `<div class="ia-intro"><h3 class="ia-int-t">${esc(CFG.marca || '')} Advisor</h3><p class="ia-int-s keep">Seu planejamento financeiro, em conversa</p>
    <button class="ia-comecar" data-act="ia-comecar">Começar</button><div class="ia-onda" aria-hidden="true">${camadas}</div></div>`;
}
const iaWidgetCorpo = () => (S.iaComecou ? `<div class="c-h ia-h">${iaOrb()}<div><h3>Assistente ${esc(CFG.marca || '')}</h3><p class="keep">Converse sobre o seu mês, a carteira e os objetivos</p></div></div>${iaConversaHtml('w')}<p class="ia-disc disc">Respostas automáticas a partir do seu planejamento, sem indicação de investimentos.</p>` : iaIntroHtml());
function iaWidgetHtml() { return `<section class="card ia-card">${iaWidgetCorpo()}</section>`; }
// painel do topo (no lugar da central de notificações): abas Conversa e Avisos
function iaPainelHtml(lista) {
  const aba = S.iaAba || 'conversa'; const novas = lista.filter((n) => !n.lida).length;
  const tab = (k, l) => `<button class="np-chip" role="tab" data-act="ia-aba" data-aba="${k}" aria-selected="${aba === k}" aria-pressed="${aba === k}">${l}</button>`;
  return `<div class="popover npop iap${S.notifAnim ? ' entra' : ''}" role="dialog" aria-label="Assistente" tabindex="-1">
    <div class="np-h ia-h">${iaOrb()}<div class="ia-h-t"><b>Assistente ${esc(CFG.marca || '')}</b><small>Seu planejamento, em conversa · ${esc(CFG.consultor)}</small></div><div class="np-h-a">${aba === 'avisos' && novas ? '<button class="lnk" data-act="notif-todas">Marcar como lidas</button>' : ''}<button class="icon-btn np-x" data-act="notif-fechar" aria-label="Fechar o assistente">${I.x}</button></div></div>
    <div class="np-chips ia-tabs" role="tablist">${tab('conversa', 'Conversa')}${tab('duvidas', 'Dúvidas')}${tab('avisos', `Avisos${novas ? `<em>${novas}</em>` : ''}`)}</div>
    ${aba === 'avisos' ? notifCorpo(lista) : aba === 'duvidas' ? iaDuvidasHtml() : `<div class="iap-c">${S.iaComecou ? iaConversaHtml('p') : iaIntroHtml()}</div>`}</div>`;
}

/* ---------- Dúvidas (como no App): guias passo a passo do SaaS, mostrados na própria tela por tourIniciar ---------- */
const iaIr = (v) => () => { if (S.view !== v) { S.view = v; S.maisOpen = false; closeAdmin(); render(); } };
const IA_GUIAS = [
  { id: 'extrato', t: 'Como importo o extrato do banco?', k: ['extrato', 'importar', 'csv', 'ofx', 'banco', 'b3', 'arquivo'], passos: [
    { ir: iaIr('despesas'), s: '[data-act="ingest-open"]', t: 'Importar extrato', d: 'Em Gastos, toque em Importar extrato e escolha o arquivo do banco (CSV ou OFX) ou da B3. Nada é salvo antes de você conferir a prévia.' }] },
  { id: 'gasto', t: 'Como registro um gasto?', k: ['gasto', 'gastei', 'despesa', 'compra', 'lancar', 'paguei', 'parcel', 'conta fixa'], passos: [
    { ir: iaIr('despesas'), s: '[data-act="add-lanc"]', t: 'Novo gasto', d: 'Em Gastos, toque em Novo gasto. No topo do formulário escolha gasto do dia, todo mês ou parcelado, e marque a categoria e o cartão.' }] },
  { id: 'renda', t: 'Como cadastro uma renda?', k: ['renda', 'salario', 'entrada', 'recebi', 'ganho'], passos: [
    { ir: iaIr('rendas'), s: '[data-act="add-item"]', t: 'Nova renda', d: 'Em Rendas, adicione o salário e as outras entradas. A diferença entre rendas e gastos é o que sobra para investir.' }] },
  { id: 'limite', t: 'Como defino limites de gasto?', k: ['limite', 'orcamento', 'teto', 'controlar'], passos: [
    { ir: iaIr('despesas'), s: '[data-wg="limites"]', t: 'Limites por área', d: 'Em Gastos, o widget Limites por área mostra quanto já usou de cada área. Toque numa área para mudar o limite do mês.' }] },
  { id: 'cartao', t: 'Como personalizo os meus cartões?', k: ['cartao', 'cartoes', 'banco', 'modelo', 'cor'], passos: [
    { ir: iaIr('despesas'), s: '[data-wg="cartoes"]', t: 'Meus cartões', d: 'Um cartão por banco. Toque num cartão para ver os gastos dele e escolher o modelo e a cor.' }] },
  { id: 'aporte', t: 'Como registro um investimento?', k: ['aporte', 'aportar', 'investir', 'investimento', 'apliquei', 'resgate'], pago: true, passos: [
    { ir: iaIr('inv'), s: '[data-act="aporte-novo"]', t: 'Novo aporte', d: 'Em Investimentos, toque em Novo aporte: escolha um ativo que já tem ou cadastre um novo, o mês e o valor.' }] },
  { id: 'proventos', t: 'Onde vejo os meus dividendos?', k: ['dividendo', 'provento', 'rendimento', 'jcp', 'fii'], pago: true, passos: [
    { ir: iaIr('pro'), s: '[data-act="nav"][data-view="pro"]', t: 'Proventos', d: 'Aqui ficam os dividendos e rendimentos de cada mês, quem mais paga e o calendário de pagamentos.' }] },
  { id: 'carteira', t: 'Onde coloco o próximo aporte?', k: ['carteira', 'onde investir', 'rebalancear', 'alvo', 'classe'], pago: true, passos: [
    { ir: iaIr('cart'), s: '[data-act="nav"][data-view="cart"]', t: 'Carteira', d: 'A Carteira mostra como os investimentos estão divididos e o que aportar para chegar nos alvos.' }] },
  { id: 'periodo', t: 'Como mudo o mês ou o período?', k: ['periodo', 'mes', 'ano', 'calendario', 'data', 'meses'], passos: [
    { s: '.per-seg, .per-pill, .year-pill', t: 'Período', d: 'Escolha o mês atual, os últimos 3 meses ou o ano todo. No ano, o calendário deixa marcar qualquer intervalo de meses.' }] },
  { id: 'objetivo', t: 'Como acompanho os meus objetivos?', k: ['objetivo', 'sonho', 'meta', 'casa', 'carro', 'viagem', 'e se'], passos: [
    { ir: iaIr('geral'), s: '[data-wg="objetivos"]', t: 'Seu objetivo', d: 'Na Visão geral, o cartão do objetivo mostra o progresso. "E se?" simula aportes e prazos; a seta abre todos os objetivos.' }] },
  { id: 'organizar', t: 'Como organizo a Visão geral?', k: ['organizar', 'widget', 'personalizar', 'tela', 'mover', 'esconder'], passos: [
    { ir: iaIr('geral'), s: '[data-act="wg-editar"]', t: 'Organizar a tela', d: 'Toque em Organizar a tela para arrastar, mudar a largura, ligar ou desligar cada bloco.' }] },
  { id: 'olho', t: 'Como escondo os valores?', k: ['esconder', 'ocultar', 'olho', 'privacidade', 'valores'], passos: [
    { s: '.olho', t: 'Esconder valores', d: 'Toque no olho e os valores em reais ficam ocultos. Percentuais continuam visíveis.' }] },
  { id: 'globo', t: 'O que é o globo do patrimônio?', k: ['globo', 'universo', 'patrimonio', 'abertura'], passos: [
    { s: '[data-act="ab-abrir"]', t: 'Seu universo financeiro', d: 'O globo mostra o patrimônio, as classes da carteira, os aportes e os dividendos num desenho que gira. Toque para abrir.' }] },
  { id: 'aparencia', t: 'Como mudo as cores?', k: ['cor', 'tema', 'escuro', 'claro', 'fundo', 'aparencia', 'visual'], passos: [
    { s: '.topo-eu', t: 'Aparência', d: 'Toque na sua foto e abra Personalização: tema claro ou escuro e a sua cor.' }] },
  { id: 'assessor', t: 'Como falo com o assessor?', k: ['assessor', 'falar', 'contato', 'whatsapp', 'ajuda'], passos: [
    { ir: () => { S.view = 'perfil'; render(); }, s: '#view [data-act="contact"]', t: 'Fale com o assessor', d: 'Dúvidas sobre o seu planejamento? Fale direto com o assessor pelo canal que preferir.' }] },
  { id: 'dados', t: 'Como baixo os meus dados?', k: ['baixar', 'backup', 'dados', 'exportar', 'excluir', 'lgpd'], passos: [
    { s: '.topo-eu', t: 'Seus dados', d: 'Toque na sua foto e abra Backup e planilhas: lá você baixa todos os seus dados ou exclui a conta.' }] },
];
const iaGuias = () => IA_GUIAS.filter((g) => !g.pago || temRecurso('investimentos'));
const iaSemAcento = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function iaDuvidasHtml() {
  return `<div class="ia-dv"><label class="ia-dv-b">${typeof I_LUPA !== 'undefined' ? I_LUPA : ''}<input type="search" placeholder="Qual é a sua dúvida?" aria-label="Procurar uma dúvida" data-ia-dv></label>
    <p class="ia-dv-p">Escolha uma e eu mostro o caminho na tela, passo a passo.</p>
    <ul class="bas-ativ ia-dv-l">${iaGuias().map((g) => `<li data-k="${esc(iaSemAcento(g.t + ' ' + g.k.join(' ')))}"><button type="button" data-act="ia-guia" data-id="${g.id}"><span class="bas-ini" aria-hidden="true">${g.passos.length}</span><span class="bas-n"><b>${esc(g.t)}</b><small>${g.passos.length === 1 ? '1 passo' : `${g.passos.length} passos`}</small></span>${I.chev}</button></li>`).join('')}</ul>
    <p class="ia-dv-nada" hidden>Nada com esse nome. Tente outra palavra ou pergunte na Conversa.</p></div>`;
}
// filtra a lista enquanto digita (sem render)
function iaDvLigar() {
  const i = document.querySelector('[data-ia-dv]'); if (!i || i.dataset.lig) return; i.dataset.lig = '1';
  i.addEventListener('input', () => { const ws = iaSemAcento(i.value).trim().split(/\s+/).filter(Boolean); let n = 0;
    document.querySelectorAll('.ia-dv-l li').forEach((li) => { const ok = ws.every((w) => li.dataset.k.includes(w)); li.hidden = !ok; if (ok) n++; }); document.querySelector('.ia-dv-nada').hidden = !!n; });
}
function iaGuiaIniciar(id) {
  const g = iaGuias().find((x) => x.id === id); if (!g || typeof tourIniciar !== 'function') return;
  S.notifOpen = false; notifRefresh(); tourIniciar(g.passos.map((x) => Object.assign({}, x)), 'Entendi');
}

// atualiza só a conversa e as fichas (sem render(), sem perder o que está digitado)
function iaRefresh() {
  const depois = typeof voqAntes === 'function' ? voqAntes() : null; // a pergunta que voa e a resposta que cresce (voa.js)
  document.querySelectorAll('[data-ia-log]').forEach(iaLogPoe);
  const fi = iaFichasHtml(); document.querySelectorAll('[data-ia-fichas]').forEach((el) => { if (el._h !== fi) { el.innerHTML = fi; el._h = fi; } });
  iaRolar(); if (depois) depois(); if (typeof noiLiga === 'function') noiLiga(); // o tanque do dia (tanque.js)
  if (typeof basCifConversa === 'function') basCifConversa();
}
// Mensagem nova: a resposta aparece a partir do Cifrão (ele, o balão e o que couber embaixo), para ser lida do começo; se cabe inteira, a conversa fica no fim.
// Só rola quando a última mensagem muda (ou com `ja`): mexer num cartão não tira a pessoa do lugar
const iaRolar = (ja) => document.querySelectorAll('[data-ia-log]').forEach((el) => {
  const st = iaEstado(), k = `${st.msgs.length}:${st.pend ? 1 : 0}`; if (ja !== true && el._k === k) return; el._k = k; let y = el.scrollHeight;
  const m = st.msgs[st.msgs.length - 1], b = !st.pend && m && m.de !== 'eu' && [...el.querySelectorAll('.ia-m.ia:not(.dig)')].pop();
  if (b) y = Math.min(y, Math.max(0, el.scrollTop + b.getBoundingClientRect().top - el.getBoundingClientRect().top - (el.closest('.bas-iax') ? 104 : 10))); // um destino só: a rolagem é suave, medir no meio dela dava errado
  el.scrollTop = y;
});
function iaAcao(act, ds) {
  switch (act) {
    case 'ia-perm-sim': case 'ia-perm-nao': { iaPermGrava(act === 'ia-perm-sim'); const st = iaEstado(); const m = st.msgs[st.msgs.length - 1]; if (!m || !m.perm) { iaRefresh(); return true; } const q = m.perm; st.msgs.splice(-2); iaEnviar(q); return true; } // refaz a pergunta que ficou esperando a resposta
    case 'ia-perm': iaPermGrava(!iaPermLigada()); document.querySelectorAll('[data-act="ia-perm"]').forEach((b) => b.setAttribute('aria-checked', String(iaPermLigada()))); toast(iaPermLigada() ? 'IA do Google permitida.' : 'IA do Google desligada.'); return true;
    case 'ia-perg': S.iaMais = false; iaEnviar(ds.q); return true;
    case 'ia-comecar': {
      S.iaComecou = true; document.querySelectorAll('.ia-card').forEach((el) => { el.innerHTML = iaWidgetCorpo(); }); document.querySelectorAll('.iap-c').forEach((el) => { el.innerHTML = iaConversaHtml('p'); });
      const inp = document.querySelector('.iap .ia-f input') || document.querySelector('.ia-card .ia-f input'); if (inp) inp.focus({ preventScroll: true });
      return true;
    }
    case 'ia-modelos': iaModelosAbrir(); return true;
    case 'ia-modelos-x': iaModelosFechar(); return true;
    case 'ia-modelo': iaModeloTrocar(ds.v, ds.q); return true;
    case 'ia-modelo-nome': { const f = document.querySelector('.iam-f'); if (f) { f.hidden = false; const i = f.querySelector('input'); i.focus(); i.select(); } return true; }
    case 'ia-mais': S.iaMais = !S.iaMais; iaRefresh(); return true;
    case 'ia-aba': S.iaAba = ds.aba; notifRefresh(`.ia-tabs [data-aba="${ds.aba}"]`); iaRefresh(); iaDvLigar(); return true;
    case 'ia-guia': iaGuiaIniciar(ds.id); return true;
    case 'ia-ir': {
      const m = iaEstado().msgs[+ds.i]; const c = m && m.r && m.r.cta; if (!c) return true;
      if (c.acao === 'avisos') { S.notifOpen = true; S.iaAba = 'avisos'; notifRefresh('.npop'); return true; }
      S.notifOpen = false; S.maisOpen = false;
      if (c.acao === 'ingest') { render(); abrirIngestao(); return true; }
      if (c.acao === 'objetivos') { render(); objAcao('objetivos-abrir', {}); return true; }
      if (c.acao === 'nav') { if (typeof closeAdmin === 'function') closeAdmin(); S.view = c.view; render(); }
      return true;
    }
    default: return (typeof iaxAcao === 'function' && iaxAcao(act, ds)) || (typeof iaRelAcao === 'function' && (iaRelAcao(act, ds) || iaVisAcao(act, ds)));
  }
}
function iaSubmit(f) { const inp = f.elements.q; const q = inp.value; inp.value = ''; iaEnviar(q); }
