// o que o assistente entende como pedido ("gastei 45 no mercado") e o que é só conversa (src/assistente/acoes.js, iaxEntender)
const assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const cod = fs.readFileSync(path.join(__dirname, '../src/assistente/acoes.js'), 'utf8'), E = require('../src/nucleo/engine.js');
const ctx = vm.createContext({ E }); vm.runInContext(cod + ';this.entende = iaxEntender;', ctx);
const A = ['Lazer', 'Mercado', 'Transferências', 'Outros'], x = (q) => { const r = ctx.entende(q, '2026-12-30', A); return r && [r.tipo, r.valor, r.categoria != null ? r.categoria : r.fonte != null ? r.fonte : r.ativo].filter((y) => y != null).join('|'); };
const casos = {
  // conversa: nunca vira mudança nos dados
  'Passei R$ 8.663 do limite de Transferências. E agora?': null, 'Passei 300 do limite de lazer': null, 'Gastei R$ 500 a mais do que entrou. O que corto primeiro?': null, 'Só cabem R$ 90 em Mercado. Como chego ao fim do mês?': null,
  'Passei da meta em R$ 200. Subo a meta de aporte?': null, 'Faltam R$ 500 para a meta de aporte. Dá tempo em dezembro?': null, 'Meu limite de lazer é 300?': null, 'Mercado estourou o limite em 100': null,
  // pedidos
  'gastei 45 no mercado': 'anotar_gasto|45|Mercado', 'pode anotar 45 no mercado?': 'anotar_gasto|45|Mercado', 'recebi 3 mil de salário': 'anotar_entrada|3000|Salário', 'muda minha meta para 800': 'mudar_meta_aporte|800', 'aportei 500 no CDB': 'anotar_aporte|500|CDB',
  'limite de lazer 300': 'mudar_limite|300|Lazer', 'Muda o limite de Transferências para R$ 1.200,50.': 'mudar_limite|1200.5|Transferências', 'coloca 300 de limite no lazer': 'mudar_limite|300|Lazer',
  // categoria nova leva o próprio nome (antes mudava o limite do mês inteiro); sem categoria, é o do mês
  'limite de academia 120': 'mudar_limite|120|Academia', 'muda o limite para 3000': 'mudar_limite|3000|', 'limite de gastos do mês para 3000': 'mudar_limite|3000|',
};
let ruim = 0; Object.keys(casos).forEach((q) => { const r = x(q); if (r !== casos[q]) { ruim++; console.log('✗', q, '→', r, '(esperado', casos[q] + ')'); } });
assert.strictEqual(ruim, 0); console.log(`✓ o assistente separa pedido de conversa (${Object.keys(casos).length} frases)`);
// lembretes pela conversa (lembrar.js); 30/12/2026 é uma quarta-feira
{
  const c2 = vm.createContext({}); vm.runInContext(fs.readFileSync(path.join(__dirname, '../src/assistente/lembrar.js'), 'utf8') + ';this.f = lbrEntender;', c2);
  const L = (q) => { const r = c2.f(q, '2026-12-30'); return r && [r.texto, r.semDia ? 'sem dia' : r.dia, r.hora, r.rep].join('|'); };
  const C = {
    'me lembra de pagar a luz dia 10': 'Pagar a luz|2027-01-10||', 'Me lembra de pagar a luz dia 10 às 9h.': 'Pagar a luz|2027-01-10|09:00|', 'me lembre amanhã às 14h30 de ligar pro banco': 'Ligar pro banco|2026-12-31|14:30|', 'todo mês dia 5 me avisa do aluguel': 'Aluguel|2027-01-05||mes',
    'todo dia 5 me lembra de pagar o aluguel': 'Pagar o aluguel|2027-01-05||mes', 'cria um lembrete para renovar o seguro em 15/03': 'Renovar o seguro|2027-03-15||', 'me avisa na sexta de transferir pra poupança': 'Transferir pra poupança|2027-01-01||', 'me lembra de pagar a internet': 'Pagar a internet|sem dia||',
    'pode me lembrar de pagar a fatura amanhã?': 'Pagar a fatura|2026-12-31||', 'me lembra de investir toda segunda às 8 da noite': 'Investir|2027-01-04|20:00|sem', 'lembrete: IPVA 20 de janeiro ao meio-dia': 'IPVA|2027-01-20|12:00|', 'me lembra daqui a 3 dias de ver a carteira': 'Ver a carteira|2027-01-02||',
    'me lembra de anotar os gastos todo dia às 21:00': 'Anotar os gastos|2026-12-30|21:00|dia', 'me lembra hoje à noite de conferir o cartão': 'Conferir o cartão|2026-12-30|20:00|', 'não me deixa esquecer de pagar a escola dia 31 de março': 'Pagar a escola|2027-03-31||', 'me lembra de pagar as 10 contas amanhã': 'Pagar as 10 contas|2026-12-31||',
    'me lembra de pegar a segunda via do boleto': 'Pegar a segunda via do boleto|sem dia||', 'me lembra amanhã': 'Lembrete|2026-12-31||', 'me lembra de pagar R$ 120 da luz dia 8 do mês que vem': 'Pagar R$ 120 da luz|2027-01-08||', 'lembra de pagar o condomínio dia 7': 'Pagar o condomínio|2027-01-07||', 'me lembra amanhã de manhã de pagar o boleto': 'Pagar o boleto|2026-12-31|09:00|',
    // não é pedido de lembrete
    'me lembra quanto gastei ontem': null, 'me avisa quando passar do limite': null, 'como crio um lembrete?': null, 'quais são os meus lembretes?': null, 'você lembra de mim?': null, 'lembra que eu gastei 50 no mercado': null, 'quanto gastei em dezembro?': null, 'apaga o lembrete da luz': null, 'anotar 45 no mercado': null,
  };
  let n = 0; Object.keys(C).forEach((q) => { const r = L(q); if (r !== C[q]) { n++; console.log('✗', q, '→', r, '(esperado', C[q] + ')'); } }); assert.strictEqual(n, 0);
  const D = (s) => new Date(s), p = (l, a) => { const d = E.proximoLembrete(l, D(a)); return d && `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}h`; };
  assert.strictEqual(p({ d: '2026-12-31', h: '09:00', rep: '' }, '2026-12-30T10:00'), '12/31 9h'); assert.strictEqual(p({ d: '2026-12-30', h: '09:00', rep: '' }, '2026-12-30T10:00'), null);
  assert.strictEqual(p({ d: '2026-12-31', h: '09:00', rep: 'mes' }, '2027-02-01T10:00'), '2/28 9h'); assert.strictEqual(p({ d: '2026-12-31', h: '09:00', rep: 'mes' }, '2027-02-28T10:00'), '3/31 9h');
  assert.strictEqual(p({ d: '2026-12-30', h: '20:00', rep: 'sem' }, '2026-12-30T21:00'), '1/6 20h'); assert.strictEqual(p({ d: '2026-12-01', h: '08:00', rep: 'dia' }, '2026-12-30T07:00'), '12/30 8h');
  console.log(`✓ lembretes pela conversa (${Object.keys(C).length} frases)`);
}

// conectar outros apps pela conversa (src/assistente/conecta.js)
{ const { cnxEntende: c } = require('../src/assistente/conecta.js'), C = {
  agenda: ['Conectar a minha agenda', 'Quero ver minhas contas na agenda', 'Coloca minhas contas no calendário', 'Sincronizar com o Google Calendar', 'dá pra por as contas no Google Agenda?', 'mostra no calendário do celular', 'Connect my calendar', 'conecta mi agenda', 'Connecter mon agenda'],
  gmail: ['Quero receber pelo Gmail', 'conecta o gmail', 'Quero receber por e-mail', 'me manda o resumo no meu email', 'Envia um e-mail com minhas contas', 'conectar meu e-mail', 'connect Gmail', 'send me the summary by email', 'envíame el resumen por correo', 'connecter Gmail'],
  avisos: ['Ligar os avisos do celular', 'quero receber notificações', 'ativar notificações', 'turn on notifications', 'activar las notificaciones'],
  varios: ['Conectar outros aplicativos', 'quais apps posso conectar?', 'quero integrar com outros apps', 'connect other apps', 'conectar otras apps', 'connecter d’autres apps'],
  null: ['Mostra o calendário de gastos', 'Calendário de proventos', 'Mudar meu e-mail', 'Qual é o meu e-mail?', 'Conectar meu banco', 'Conectar o Nubank', 'Quanto gastei este mês?', 'Tenho algum aviso?', 'Quais avisos eu tenho?', 'Passei do limite de mercado', 'gastei 45 no mercado', 'quero investir 500', 'Como foi a minha semana?'] };
  Object.entries(C).forEach(([k, L]) => L.forEach((q) => assert.strictEqual(String(c(q)), k, q))); console.log(`✓ conexões pela conversa (${Object.values(C).flat().length} frases)`); }
