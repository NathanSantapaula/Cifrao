// perguntas em inglês, espanhol e francês têm de cair no mesmo lugar que a mesma pergunta em português (src/assistente/linguas.js)
// cada linha: português | inglês | espanhol | francês. Pergunta nova que não foi entendida: ponha aqui
const fs = require('fs'), path = require('path'), vm = require('vm'), A = require('../src/assistente/analista.js'), L = require('../src/assistente/linguas.js'), E = require('../src/nucleo/engine.js'), B0 = require('../src/assistente/base.js'), B = B0.buscar ? B0 : globalThis.Base;
const cx = vm.createContext({ E }); vm.runInContext(['acoes', 'lembrar'].map((x) => fs.readFileSync(path.join(__dirname, `../src/assistente/${x}.js`), 'utf8')).join('\n') + ';this.acao = iaxEntender; this.lembra = lbrEntender;', cx);
const hoje = { ano: 2026, mes: 11, dia: 30 }, areas = ['Mercado', 'Alimentação', 'Lazer', 'Transporte', 'Moradia', 'Saúde'], lojas = ['Uber *Trip', 'iFood', 'Supermercado Boa Vista'], ctx = { hoje, areas, lojas };
const EX = { en: [['Groceries', 'Mercado'], ['Food', 'Alimentação'], ['Leisure', 'Lazer'], ['Transport', 'Transporte'], ['Housing', 'Moradia'], ['Health', 'Saúde']], es: [['Supermercado', 'Mercado'], ['Alimentación', 'Alimentação'], ['Ocio', 'Lazer'], ['Transporte', 'Transporte'], ['Vivienda', 'Moradia'], ['Salud', 'Saúde']], fr: [['Courses', 'Mercado'], ['Alimentation', 'Alimentação'], ['Loisirs', 'Lazer'], ['Transports', 'Transporte'], ['Logement', 'Moradia'], ['Santé', 'Saúde']] };
const T = `
Quanto gastei com iFood este mês?|How much did I spend on iFood this month?|¿Cuánto gasté en iFood este mes?|Combien ai-je dépensé chez iFood ce mois-ci ?
Quanto gastei com Uber nos últimos 3 meses?|How much did I spend on Uber in the last 3 months?|¿Cuánto gasté en Uber en los últimos 3 meses?|Combien ai-je dépensé avec Uber ces 3 derniers mois ?
Quanto gastei ontem?|How much did I spend yesterday?|¿Cuánto gasté ayer?|Combien ai-je dépensé hier ?
Quanto gastei esta semana?|How much have I spent this week?|¿Cuánto he gastado esta semana?|Combien ai-je dépensé cette semaine ?
Quanto gastei no fim de semana?|How much did I spend over the weekend?|¿Cuánto gasté el fin de semana?|Combien ai-je dépensé le week-end ?
Quanto gastei em outubro?|How much did I spend in October?|¿Cuánto gasté en octubre?|Combien ai-je dépensé en octobre ?
Quanto gastei no mês passado?|How much did I spend last month?|¿Cuánto gasté el mes pasado?|Combien ai-je dépensé le mois dernier ?
Quanto gastei este ano?|How much did I spend this year?|¿Cuánto gasté este año?|Combien ai-je dépensé cette année ?
Quanto gastei com Mercado em novembro?|How much did I spend on Groceries in November?|¿Cuánto gasté en Supermercado en noviembre?|Combien ai-je dépensé en Courses en novembre ?
Gastei mais em outubro ou novembro?|Did I spend more in October or November?|¿Gasté más en octubre o noviembre?|Ai-je plus dépensé en octobre ou novembre ?
Qual foi a minha maior compra do mês?|What was my biggest purchase this month?|¿Cuál fue mi mayor compra este mes?|Quel a été mon plus gros achat ce mois-ci ?
Quais foram meus 5 maiores gastos este ano?|What were my 5 biggest expenses this year?|¿Cuáles fueron mis 5 mayores gastos este año?|Quelles sont mes 5 plus grosses dépenses cette année ?
Em que mês eu gastei mais?|In which month did I spend the most?|¿En qué mes gasté más?|En quel mois ai-je le plus dépensé ?
Qual a minha média de gastos por mês?|What are my average expenses per month?|¿Cuál es mi promedio de gastos por mes?|Quelle est la moyenne de mes dépenses par mois ?
Quanto eu gasto por dia?|How much do I spend per day?|¿Cuánto gasto por día?|Combien je dépense par jour ?
Quantas vezes eu usei Uber este mês?|How many times did I use Uber this month?|¿Cuántas veces usé Uber este mes?|Combien de fois ai-je pris Uber ce mois-ci ?
Em que dia da semana gasto mais?|On which day of the week do I spend the most?|¿En qué día de la semana gasto más?|Quel jour de la semaine est-ce que je dépense le plus ?
O que mudou nos meus gastos?|What changed in my spending?|¿Qué cambió en mis gastos?|Qu'est-ce qui a changé dans mes dépenses ?
Meu custo de vida está aumentando?|Is my cost of living going up?|¿Mi costo de vida está subiendo?|Mon coût de la vie augmente ?
Estou gastando mais do que ganho?|Am I spending more than I earn?|¿Estoy gastando más de lo que gano?|Est-ce que je dépense plus que je ne gagne ?
Onde estou desperdiçando dinheiro?|Where am I wasting money?|¿Dónde estoy desperdiciando dinero?|Où est-ce que je gaspille de l'argent ?
Onde posso cortar gastos?|Where can I cut expenses?|¿Dónde puedo recortar gastos?|Où puis-je réduire mes dépenses ?
Quais categorias passaram do limite?|Which categories went over the limit?|¿Qué categorías pasaron del límite?|Quelles catégories ont dépassé la limite ?
Qual categoria eu mais gasto?|Which category do I spend the most on?|¿En qué categoría gasto más?|Dans quelle catégorie est-ce que je dépense le plus ?
Quais contas falta pagar?|Which bills do I still have to pay?|¿Qué cuentas me falta pagar?|Quelles factures me reste-t-il à payer ?
Qual a minha maior conta fixa?|What is my biggest fixed expense?|¿Cuál es mi mayor gasto fijo?|Quelle est ma plus grosse dépense fixe ?
Quanto ganhei de dividendos este ano?|How much did I get in dividends this year?|¿Cuánto recibí de dividendos este año?|Combien ai-je reçu de dividendes cette année ?
Quanto investi este ano?|How much did I invest this year?|¿Cuánto invertí este año?|Combien ai-je investi cette année ?
Quanto recebi no mês passado?|How much did I earn last month?|¿Cuánto recibí el mes pasado?|Combien ai-je gagné le mois dernier ?
Quanto meu patrimônio cresceu este ano?|How much did my net worth grow this year?|¿Cuánto creció mi patrimonio este año?|Combien mon patrimoine a progressé cette année ?
Quanto eu tenho em renda fixa?|How much do I have in fixed income?|¿Cuánto tengo en renta fija?|Combien ai-je en revenu fixe ?
Estou muito concentrado?|Am I too concentrated?|¿Estoy muy concentrado?|Suis-je trop concentré ?
Qual investimento rendeu mais?|Which investment performed best?|¿Qué inversión rindió más?|Quel placement a le plus rapporté ?
Com quanto eu me aposento?|How much do I need to retire?|¿Cuánto necesito para jubilarme?|Combien faut-il pour prendre ma retraite ?
Posso me aposentar aos 50 anos?|Can I retire at 50?|¿Puedo jubilarme a los 50 años?|Puis-je prendre ma retraite à 50 ans ?
Quanto preciso para viver de renda com 5 mil por mês?|How much do I need to live off my investments with 5,000 a month?|¿Cuánto necesito para vivir de rentas con 5.000 al mes?|Combien faut-il pour vivre de mes rentes avec 5 000 par mois ?
Quanto vou ter em 10 anos se continuar assim?|How much will I have in 10 years if I keep going like this?|¿Cuánto voy a tener en 10 años si sigo así?|Combien aurai-je dans 10 ans si je continue comme ça ?
Quanto rende 10 mil no CDB em 1 ano?|How much does 10,000 yield in a CDB in 1 year?|¿Cuánto rinde 10.000 en un CDB en 1 año?|Combien rapporte 10 000 en CDB en 1 an ?
Quanto rende 1000 reais na poupança?|How much does 1,000 yield in a savings account?|¿Cuánto rinden 1.000 en una cuenta de ahorro?|Combien rapportent 1 000 sur un livret ?
Quero comprar uma casa de 400 mil|I want to buy a house for 400 thousand|Quiero comprar una casa de 400 mil|Je veux acheter une maison de 400 mille
Consigo pagar um aluguel de 2000?|Can I afford a rent of 2,000?|¿Puedo pagar un alquiler de 2.000?|Puis-je payer un loyer de 2 000 ?
Quero comprar um celular de 4000 em 10x|I want to buy a phone for 4,000 in 10 installments|Quiero comprar un celular de 4.000 en 10 cuotas|Je veux acheter un téléphone à 4 000 en 10 fois
Quanto posso gastar hoje?|How much can I spend today?|¿Cuánto puedo gastar hoy?|Combien puis-je dépenser aujourd'hui ?
Quanto posso gastar no fim de semana?|How much can I spend on the weekend?|¿Cuánto puedo gastar el fin de semana?|Combien puis-je dépenser le week-end ?
Vou bater minha meta do ano?|Will I hit my yearly goal?|¿Voy a cumplir mi meta del año?|Vais-je atteindre mon objectif de l'année ?
O que eu faço agora?|What should I do now?|¿Qué hago ahora?|Que dois-je faire maintenant ?
Por onde começo?|Where should I start?|¿Por dónde empiezo?|Par où commencer ?
Como está minha saúde financeira?|How is my financial health?|¿Cómo está mi salud financiera?|Comment est ma santé financière ?
Tenho uma dívida de 5000 no cartão|I have a debt of 5,000 on my credit card|Tengo una deuda de 5.000 en la tarjeta|J'ai une dette de 5 000 sur ma carte
Meu carro quebrou, o que eu faço?|My car broke down, what should I do?|Se me rompió el coche, ¿qué hago?|Ma voiture est tombée en panne, que dois-je faire ?
E se eu perder o emprego?|What if I lose my job?|¿Y si pierdo el trabajo?|Et si je perds mon emploi ?
Uso mais débito ou crédito?|Do I spend more on debit or credit?|¿Gasto más con débito o crédito?|Est-ce que je dépense plus en débit ou en crédit ?
Quanto gastei no crédito em novembro?|How much did I spend on credit in November?|¿Cuánto gasté a crédito en noviembre?|Combien ai-je dépensé à crédit en novembre ?
Quais são os meus lembretes?|What are my reminders?|¿Cuáles son mis recordatorios?|Quels sont mes rappels ?
Quanto é 10% de 3500?|How much is 10% of 3,500?|¿Cuánto es 10% de 3.500?|Combien font 10% de 3 500 ?
Quem é você?|Who are you?|¿Quién eres?|Qui es-tu ?
Você é humano?|Are you human?|¿Eres humano?|Es-tu humain ?
Meus dados estão seguros?|Is my data safe?|¿Mis datos están seguros?|Mes données sont-elles en sécurité ?
O que é CDI?|What is CDI?|¿Qué es el CDI?|Qu'est-ce que le CDI ?
O que é inflação?|What is inflation?|¿Qué es la inflación?|Qu'est-ce que l'inflation ?
Como montar uma reserva de emergência?|How do I build an emergency fund?|¿Cómo armar un fondo de emergencia?|Comment constituer un fonds d'urgence ?
Se eu guardar 500 por mês|If I save 500 a month|Si ahorro 500 al mes|Si j'épargne 500 par mois
Quando chego em 100 mil com 1000 por mês?|When will I reach 100 thousand with 1,000 a month?|¿Cuándo llego a 100 mil con 1.000 al mes?|Quand atteindrai-je 100 mille avec 1 000 par mois ?
Gastei 45 no mercado|I spent 45 at the supermarket|Gasté 45 en el supermercado|J'ai dépensé 45 au supermarché
Recebi 3000 de salário|I received 3,000 of salary|Recibí 3.000 de sueldo|J'ai reçu 3 000 de salaire
Muda o limite de Lazer para 300|Change the limit of Leisure to 300|Cambia el límite de Ocio a 300|Change la limite de Loisirs à 300
Tenho 34 anos|I'm 34 years old|Tengo 34 años|J'ai 34 ans
e em outubro?|and in October?|¿y en octubre?|et en octobre ?
por quê?|why?|¿por qué?|pourquoi ?
Sobrou quanto este mês?|How much did I have left this month?|¿Cuánto me sobró este mes?|Combien m'est-il resté ce mois-ci ?
Quais assinaturas eu pago?|Which subscriptions do I pay for?|¿Qué suscripciones pago?|Quels abonnements je paie ?
`.trim().split('\n').map((x) => x.split('|'));
// para onde a pergunta vai, na ordem da conversa (iaEnviar): analista, resposta viva, pedido, base, assunto
const antes = A.antes('quanto gastei em novembro?', ctx), per = (p) => p && [p.de || p.a, p.ate || p.b, p.outro && p.outro.a];
function vai(q) {
  const o = A.entende(q, Object.assign({}, ctx, { antes })); if (o) return JSON.stringify(['conta', o.op, o.met, per(o.per), o.sub && (o.sub.area || o.sub.loja), o.valor, o.meses, o.n, o.idade, o.atual, o.menos, o.forma, o.a, o.b, o.maior, o.meus, o.tema, o.dias, o.alvo, o.aporte]);
  const s = E.iaSimula(q); if (s) return JSON.stringify(['simula', s]); const v = E.iaViva(q, areas, lojas, []); if (v) return JSON.stringify(['viva', v]); const a = cx.acao(q, '2026-12-30', areas); if (a) return JSON.stringify(['pedido', a.tipo, a.valor, a.categoria]);
  const b = B.buscar(q)[0]; if (b && b.n >= B.CERTO) return JSON.stringify(['base', b.id]); return JSON.stringify(['assunto', E.iaIntencao(q)]);
}
let ruim = 0, n = 0; T.forEach(([p, ...R]) => { const c = vai(p); ['en', 'es', 'fr'].forEach((l, i) => { n++; const t = L.pt(R[i], l, EX[l]), r = vai(t); if (r !== c) { ruim++; if (!process.env.CURTO || ruim < 60) console.log(`✗ [${l}] ${R[i]} → ${t}\n    deu ${r}\n    era ${c}`); } }); });
// quem usa o app em outro idioma e pergunta em português continua entendido, e o português nunca é mexido
T.forEach(([p]) => ['en', 'es', 'fr'].forEach((l) => { const t = L.pt(p, l, EX[l]); if (vai(t) !== vai(p)) { ruim++; console.log(`✗ [${l}] o português mudou: ${p} → ${t}`); } }));
// lembretes: o que lembrar fica como a pessoa escreveu; a data e a hora são entendidas
const LB = { en: { 'Remind me to pay the electricity bill on the 10th at 9am': 'Pay the electricity bill|2027-01-10|09:00|', 'remind me to call the bank tomorrow at 2:30pm': 'Call the bank|2026-12-31|14:30|', 'Remind me every month on the 5th to pay the rent': 'Pay the rent|2027-01-05||mes', 'set a reminder to renew the insurance on March 15': 'Renew the insurance|2027-03-15||', 'how do i create a reminder?': null },
  es: { 'Recuérdame pagar la luz el día 10 a las 9': 'Pagar la luz|2027-01-10|09:00|', 'recuérdame mañana por la mañana llamar al banco': 'Llamar al banco|2026-12-31|09:00|', 'Recuérdame todos los meses el día 5 pagar el alquiler': 'Pagar el alquiler|2027-01-05||mes' },
  fr: { "Rappelle-moi de payer l'électricité le 10 à 9h": "Payer l'électricité|2027-01-10|09:00|", 'rappelle-moi demain matin d’appeler la banque': "Appeler la banque|2026-12-31|09:00|", 'Rappelle-moi de payer le loyer tous les mois le 5': 'Payer le loyer|2027-01-05||mes' } };
Object.keys(LB).forEach((l) => Object.keys(LB[l]).forEach((q) => { n++; const t = L.pt(q, l, null, 'lembrete'), r = cx.lembra(L.pt(q, l), '2026-12-30') && cx.lembra(t, '2026-12-30'), s = r && [r.texto, r.dia, r.hora, r.rep].join('|'); if (s !== LB[l][q]) { ruim++; console.log(`✗ [${l}] ${q} → ${t}\n    deu ${s}\n    era ${LB[l][q]}`); } }));
console.log(ruim ? `${ruim} de ${n} com problema` : `✓ o assistente entende inglês, espanhol e francês (${n} frases)`); process.exit(ruim ? 1 : 0);
