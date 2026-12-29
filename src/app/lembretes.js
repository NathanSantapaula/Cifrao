/* Avisos e sons (App, tela `config-not`): cada chave liga um aviso de verdade e o exemplo do alto muda na hora.
   As chaves ficam em prefs.cf.avisos. Os avisos que o Cifrão descobre nos números são regras de E.notificacoes, filtradas por `avisoQuer`
   (avisos.js). Os de hora marcada saem de `avAgenda` e são agendados no aparelho por `nativoLembretes` (só no app das lojas, sem servidor);
   com o app aberto, "Quanto dá para gastar hoje" chega também por `chegaVez`. Aviso novo: uma linha em AV_CHAVES, o padrão em AV_PADRAO
   e a regra (no engine, com o id em AV_DE) ou a hora (em avAgenda). Nada de aviso que o app não consegue dar.
   Na tela são só seis chaves (AV_GRUPOS_L, pedido do Nathan: eram opções demais); cada uma liga as suas de AV_TODOS, e a pilha do alto mostra os exemplos de todas. */
const AV_HORAS = { manha: ['De manhã', 7, 30], almoco: ['No almoço', 12, 30], noite: ['À noite', 20, 0] };
const AV_DIAS = [5, 10, 15, 20];
const avCf = () => basCf();
const avHora = () => AV_HORAS[avCf().hora] || AV_HORAS.manha;
const avHoraTxt = () => { const [, h, m] = avHora(); return `${h}h${m || ''}`; };
const avDia = () => (AV_DIAS.includes(+avCf().contasDia) ? +avCf().contasDia : 5);
// cartões do Open Finance com o dia de vencimento
const avFaturas = () => (S.profile.pluggyItens || []).flatMap((it) => (it.contas || []).filter((c) => c.credito && /^\d{4}-\d{2}-\d{2}/.test(c.credito.vencimento || '')).map((c) => ({ c, inst: (instDe(c.inst || it.inst) || [0, c.nome || 'cartão'])[1], v: c.credito.vencimento })));
const avTemLimite = () => avPorDia(new Date()) != null;
const avAcho = () => 'Assim que eu perceber';
// chave: [ícone, nome, o que é, quando, título do exemplo, texto do exemplo]
const AV_CHAVES = [
  ['Todo dia', { dia: ['raio', 'Quanto dá para gastar hoje', 'O limite do mês dividido pelos dias que faltam', () => (avTemLimite() ? `Todo dia às ${avHoraTxt()}` : 'Funciona com um limite do mês'), 'Hoje dá para gastar R$ 84', 'Pelo que está anotado até agora.'] }],
  ['Contas e cartões', {
    contas: ['calendario', 'Contas do mês', 'Quantas contas ainda faltam pagar', () => `No dia ${avDia()}, às 10h`, 'Contas do mês', 'Você tem 3 contas para pagar.'],
    fatura: ['cartao', 'Fatura do cartão', 'O dia de pagar, para não ter juros', () => (avFaturas().length ? '3 dias antes de vencer' : 'Funciona com o banco conectado'), 'A fatura vence em 3 dias', 'Fechou em R$ 1.240.'],
    repetida: ['repete', 'Cobrança repetida', 'A mesma compra cobrada duas vezes', avAcho, 'O posto cobrou duas vezes?', 'Duas de R$ 89,90 em até um dia. Confira.'],
    assin: ['ciclo', 'Assinatura mais cara', 'Quando uma cobrança mensal sobe', avAcho, 'O streaming ficou mais caro', 'De R$ 39,90 para R$ 44,90.'] }],
  ['O seu mês', {
    limite: ['pizza', 'Limite e orçamento', 'Perto do teto, estourado ou gasto fora do padrão', avAcho, 'Mercado perto do limite', '86% usado. Restam R$ 140.'],
    semana: ['perfil', 'Fechamento da semana', 'Quanto saiu e o que mais pesou', () => 'Domingo às 19h', 'A sua semana fechou', 'Veja quanto saiu e o que mais pesou.'],
    resumo: ['termos', 'Fechamento do mês', 'Quanto entrou, saiu e sobrou', () => 'No dia 1º, às 9h', 'Novembro fechou no azul', 'Sobraram R$ 924. Veja o resumo.'],
    sincero: ['feedback', 'Comentário sincero', 'O Cifrão fala do seu mês, com humor', () => 'Na segunda metade do mês', 'Vou ser sincero sobre o mês', 'Delivery levou 34%. Virou sócio.'] }],
  ['Investimentos e sonhos', {
    prov: ['moedas', 'Proventos', 'Quando os seus investimentos pagam', avAcho, 'Caiu provento na sua conta', 'Foram R$ 38,20 este mês.'],
    conq: ['sobe', 'Conquistas', 'Meta batida, economia e marcos dos sonhos', avAcho, 'Meta de aporte batida', 'Você investiu R$ 800 este mês.'],
    carteira: ['escudo', 'Carteira e aportes', 'Fora do alvo ou mês ainda sem aporte', avAcho, 'A sua carteira saiu do alvo', 'Veja o que ajustar no próximo aporte.'] }]
];
const AV_TODOS = Object.assign({}, ...AV_CHAVES.map((g) => g[1]));
// o que aparece na tela: [ícone, nome, o que é, quando, chaves que liga]
const AV_GRUPOS_L = {
  dia: ['raio', 'Quanto dá para gastar hoje', 'O limite do mês dividido pelos dias que faltam', AV_TODOS.dia[3], ['dia']],
  contas: ['calendario', 'Contas e fatura', 'O que falta pagar e o dia da fatura', AV_TODOS.contas[3], ['contas', 'fatura']],
  cobr: ['repete', 'Cobranças estranhas', 'Compra repetida ou assinatura que subiu', avAcho, ['repetida', 'assin']],
  limite: ['pizza', 'Limite e orçamento', 'Perto do teto, estourado ou gasto fora do padrão', avAcho, ['limite']],
  fech: ['termos', 'Fechamentos', 'Quanto entrou, saiu e sobrou', () => 'Todo domingo e no dia 1º', ['semana', 'resumo']],
  inv: ['sobe', 'Investimentos e sonhos', 'Proventos, metas batidas e carteira fora do alvo', avAcho, ['prov', 'conq', 'carteira']]
};
const avGrupo = (k) => Object.keys(AV_GRUPOS_L).find((g) => AV_GRUPOS_L[g][4].includes(k)) || 'fech'; // 'sincero' mora em Fechamentos
const avOn = (g) => AV_GRUPOS_L[g][4].some((k) => avCf().avisos[k]);
const avQtd = () => Object.keys(AV_GRUPOS_L).filter(avOn).length;
const AV_PADRAO = { dia: false, contas: true, fatura: true, repetida: true, assin: true, limite: true, semana: true, resumo: true, sincero: false, prov: true, conq: true, carteira: true };
const avLigados = () => Object.keys(AV_TODOS).filter((k) => avCf().avisos[k]);
Object.assign(PF_IC, { cartao: pfI('<path class="s" d="M5 4.500h14A3 3 0 0 1 22 7.500v1.700H2V7.500a3 3 0 0 1 3-3z"/><path d="M2 11.200h20v5.300a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3z"/>'),
  repete: pfI('<rect class="s" x="2.600" y="2.600" width="13.200" height="13.200" rx="3.600"/><rect x="8.200" y="8.200" width="13.200" height="13.200" rx="3.600"/>') });

/* ---------- hora marcada ---------- */
// os próximos lembretes, em ordem. Todo id começa com "contas-": é por esse começo que o iPhone troca os antigos pelos novos
function avAgenda(agora) {
  const a = avCf().avisos, out = [], vale = avCf().valores !== false && !S.privado; const poe = (id, d, titulo, corpo, ir) => { if (d > agora) out.push({ id: `contas-${id}`, quando: d.getTime(), titulo, corpo, ir }); };
  const em = (mais, h, m) => new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + mais, h, m || 0);
  if (a.contas) for (let k = 0; k < 3; k++) { const d = new Date(agora.getFullYear(), agora.getMonth() + k, avDia(), 10, 0), ano = d.getFullYear(), plan = S.plans[ano]; if (!plan) continue;
    const ctx = E.ctxAno(S.plans, ano, S.profile.patrimonioInicial || 0, S.profile.patrimonioAno); const n = E.contasMes({ ano, mes: d.getMonth(), despesas: plan.despesas, carry: ctx.carry }).itens.filter((x) => !x.pago).length;
    if (n) poe(`${ano}-${d.getMonth()}`, d, 'Contas do mês', n === 1 ? 'Você tem 1 conta para pagar este mês.' : `Você tem ${n} contas para pagar este mês.`, 'contas'); }
  if (a.dia) { const [, h, mi] = avHora(), cache = {}; for (let k = 0; k < 7; k++) { const d = em(k, h, mi), v = avPorDia(d, cache); if (v == null || (!(v > 0) && out.some((x) => x.acabou))) continue; // limite esgotado: avisa uma vez, não todo dia
    poe(`dia-${d.getMonth()}-${d.getDate()}`, d, vale && v > 0 ? `Hoje dá para gastar ${brl0(v)}` : v > 0 ? 'Quanto dá para gastar hoje?' : 'O limite do mês acabou', vale && v > 0 ? 'Pelo que está anotado até agora.' : v > 0 ? 'Toque para ver o valor de hoje.' : 'Veja o que dá para segurar até virar o mês.', 'inicio'); if (!(v > 0) && out.length) out[out.length - 1].acabou = 1; } }
  if (a.fatura) avFaturas().forEach(({ c, inst, v }, i) => { const [y, m, d] = v.slice(0, 10).split('-').map(Number), f = ofFatura(c); poe(`fatura-${i}-${v.slice(0, 10)}`, new Date(y, m - 1, d - 3, 10, 0), `A fatura do ${inst} vence em 3 dias`, vale && f > 0 ? `Está em ${brl0(moK() * f)}.` : 'Veja o valor e o dia de pagar.', 'contas'); });
  if (a.semana) for (let k = 0; k < 14; k++) { const d = em(k, 19); if (d.getDay() === 0) poe(`semana-${d.getMonth()}-${d.getDate()}`, d, 'A sua semana fechou', 'Veja quanto saiu e o que mais pesou.', 'inicio'); }
  if (a.resumo) { const d = new Date(agora.getFullYear(), agora.getMonth() + 1, 1, 9, 0), ant = MES_LONGO[(d.getMonth() + 11) % 12]; poe(`resumo-${d.getMonth()}`, d, `${cap(ant)} fechou`, 'Veja quanto entrou, saiu e sobrou.', 'inicio'); }
  return out.sort((x, y) => x.quando - y.quando);
}
// quanto cabe num dia, pelo limite do mês e pelo que já está anotado; sem limite definido, null
function avPorDia(d, cache) {
  const ano = d.getFullYear(), plan = S.plans[ano]; if (!plan) return null;
  const C = (cache && cache[ano]) || (S.year === ano && S.C ? S.C : E.compute(plan, planCtx(ano))); if (cache) cache[ano] = C;
  if (!(+C.orcamento[d.getMonth()] > 0)) return null; return E.livreHoje({ C, hoje: { ano, mes: d.getMonth(), dia: d.getDate() } }).porDia;
}
// com o app aberto, depois da hora escolhida, uma vez por dia (vale também no site, que não agenda nada)
function avDoDia() {
  const g = new Date(), [, h, m] = avHora(), k = hojeISO(); if (!avCf().avisos.dia || g.getHours() * 60 + g.getMinutes() < h * 60 + m) return null;
  try { if (localStorage.getItem('fp:avDia') === k) return null; } catch (e) { return null; } const v = avPorDia(g); if (v == null) return null; try { localStorage.setItem('fp:avDia', k); } catch (e) { /* cheio */ }
  return { titulo: v > 0 ? `Hoje dá para gastar ${brl0(v)}` : 'O limite do mês acabou', texto: v > 0 ? 'Pelo que está anotado até agora.' : 'Veja o que dá para segurar até virar o mês.', grupo: 'orcamento', cena: v > 0 ? 'n_orc_75' : 'n_orc_estouro', ir: () => basLimpar() };
}

/* ---------- a tela ---------- */
const avNoApp = () => !!nativoPl();
const avLigadoCel = () => !!avCf().push && !avisosNega();
const avBloco = (k, i) => { const x = AV_TODOS[k], sem = avCf().valores === false; return `<div class="av-n" data-k="${k}" style="--i:${i}"><img src="assets/img/icon-192.png" alt=""><span><small>${esc(CFG.marca || 'Cifrão')}<i>agora</i></small><b>${k === 'dia' && sem ? 'Quanto dá para gastar hoje?' : x[4]}</b><em>${k === 'dia' && sem ? 'Toque para ver o valor de hoje.' : x[5]}</em></span></div>`; };
function avPilha() { // o último que a pessoa ligou fica na frente; os outros aparecem atrás, como na tela bloqueada
  const L = avLigados(), f = L.includes(S.avEx) ? S.avEx : L[0]; if (!f) return '<div class="av-n vazio" style="--i:0"><img src="assets/img/icon-192.png" alt=""><span><b>Nenhum aviso ligado</b><em>Ligue um abaixo para ver como ele chega.</em></span></div>';
  const i = L.indexOf(f); return [0, 1, 2].filter((n) => n < L.length).map((n) => avBloco(L[(i + n) % L.length], n)).join('');
}
const avConta = () => { const n = avLigados().length; return n > 1 ? 'Jogue para o lado e veja os outros' : n ? '1 aviso ligado' : 'Tudo em silêncio'; };
const avSub = (g) => { const on = avOn(g); return `${AV_GRUPOS_L[g][2]}<em class="av-q${on ? '' : ' off'}">${on ? AV_GRUPOS_L[g][3]() : 'Desligado'}</em>`; };
const avExtra = (k) => { if (!avOn(k)) return ''; const chips = (act, L, on, rot) => `<div class="pp-chips av-c" role="radiogroup" aria-label="${rot}">${L.map(([v, t]) => `<button type="button" role="radio" aria-checked="${v === on}" data-act="${act}" data-v="${v}">${t}</button>`).join('')}</div>`;
  if (k === 'dia' && !avTemLimite()) return `<div class="pp-chips av-c"><button type="button" ${basIr('limite')}>${I.plus}Definir o limite</button></div>`;
  if (k === 'dia') return chips('pf-av-hora', Object.entries(AV_HORAS).map(([v, x]) => [v, x[0]]), AV_HORAS[avCf().hora] ? avCf().hora : 'manha', 'Horário do aviso');
  if (k === 'contas') return chips('pf-av-dia', AV_DIAS.map((d) => [String(d), `Dia ${d}`]), String(avDia()), 'Dia do lembrete');
  if (k === 'fech') return chips('pf-av-jeito', [['0', 'Direto'], ['1', 'Sincero, com humor']], avCf().avisos.sincero ? '1' : '0', 'Jeito de contar'); return ''; };
const avLinha = (g) => pfLi('', PF_IC[AV_GRUPOS_L[g][0]], AV_GRUPOS_L[g][1], avSub(g), basCfSw('pf-av-gr', avOn(g), AV_GRUPOS_L[g][1], ` data-v="${g}"`), 'av-li').replace('</li>', `<div class="av-x" data-x="${g}">${avExtra(g)}</div></li>`);
function basTelaAvisosSons() {
  avisosVe(); const g = new Date(), cel = avLigadoCel(), nega = avisosNega(), dia = g.toLocaleDateString(document.documentElement.lang || 'pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  const topo = `<section class="av-h${cel ? '' : ' no-app'}" data-glass-skip><i class="av-et">Exemplo</i><b class="av-hr">${String(g.getHours()).padStart(2, '0')}:${String(g.getMinutes()).padStart(2, '0')}</b><span class="av-d">${cel ? esc(dia) : 'Só com o app aberto'}</span><div class="av-p" role="button" tabindex="0" aria-label="Ver outro exemplo de aviso">${avPilha()}</div><small class="av-ct" aria-hidden="true">${avConta()}</small></section>`;
  return pfDet('Avisos e sons', `${topo}
    ${pfG('', [pfLi('', PF_IC.notif, 'Notificações no celular', cel ? (avNoApp() ? 'Chegam mesmo com o app fechado' : 'No site, chegam com o Cifrão aberto') : nega ? 'Bloqueadas nos ajustes do celular' : 'Pausadas. Os avisos ficam só dentro do app', basCfSw('bas-cf-push', cel, 'Notificações no celular')),
      pfLi('', PF_IC.cadeado, 'Mostrar valores', 'Na tela bloqueada, quem estiver perto pode ler', basCfSw('bas-cf-sw', avCf().valores !== false, 'Mostrar valores', ' data-k="valores"'))])}
    ${pfG('O que eu aviso', Object.keys(AV_GRUPOS_L).map(avLinha))}
    <p class="pp-nota">Você liga e desliga quando quiser. Nenhum destes avisos é propaganda.</p>
    ${pfG('Toque e som', [pfLi('', PF_IC.sons, 'Sons', 'Ao salvar, investir e conquistar', basCfSw('bas-sons', S.profile.prefs.sons !== false, 'Sons')), pfLi('', PF_IC.celular, 'Vibração', 'Um toque leve a cada ação', basCfSw('bas-cf-sw', avCf().vibrar, 'Vibração', ' data-k="vibrar"'))])}`);
}
BAS_TELAS['config-not'] = basTelaAvisosSons;
// ligou, desligou ou trocou a hora: muda só o exemplo e a linha, sem redesenhar a tela (a lista fica onde o dedo está)
function avTroca(k, novo) {
  const h = document.querySelector('.av-h'); if (!h) return render(); const g = avGrupo(k), on = avCf().avisos[k], p = h.querySelector('.av-p'), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const li = document.querySelector(`.av-x[data-x="${g}"]`); if (li) { li.innerHTML = avExtra(g); const s = li.parentElement.querySelector('.pp-nm small'); if (s) s.innerHTML = avSub(g); }
  if (on || novo) S.avEx = k; h.querySelector('.av-ct').textContent = avConta(); nativoLembUlt = ''; nativoLembretes();
  const sai = p.querySelector('.av-n'), some = !on && sai && avGrupo(sai.dataset.k) === g;
  const poe = () => { p.innerHTML = avPilha(); if (calmo) return; const f = p.querySelector('.av-n'); if (f && f.animate) f.animate(on || novo ? [{ transform: 'translateY(-46px) scale(.92)', opacity: 0 }, { transform: 'translateY(5px) scale(1.012)', opacity: 1, offset: 0.62 }, { transform: 'none' }] : [{ transform: 'translateY(12px) scale(.95)' }, { transform: 'none' }], { duration: on || novo ? 520 : 340, easing: 'cubic-bezier(.2, .9, .2, 1)' }); };
  if (some && sai.animate && !calmo) sai.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(46%) rotate(4deg)', opacity: 0 }], { duration: 240, easing: 'ease-in', fill: 'forwards' }).onfinish = poe; else poe();
}
// a chave da tela liga ou desliga todas as suas; desligar Fechamentos leva junto o jeito sincero
function avGrupoTroca(g, el) {
  const on = !avOn(g), a = avCf().avisos, K = AV_GRUPOS_L[g][4]; K.forEach((k) => { a[k] = on; }); if (g === 'fech' && !on) a.sincero = false;
  touch('profile'); el.setAttribute('aria-checked', String(on)); avTroca(K[0]);
}

/* ---------- a pilha no dedo: arrastar ou jogar para o lado (ou só tocar) manda o aviso para trás e mostra o próximo ---------- */
const avCalmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const AV_POS = ['none', 'translateY(10px) scale(.94)', 'translateY(20px) scale(.88)'];
function avPassa(p, lado, x) {
  const L = avLigados(), a = p.querySelector('.av-n:not(.vai)'); if (!a) return; if (L.length < 2) { avVolta(a, x); return; }
  p.querySelectorAll('.vai').forEach((e) => e.remove()); S.avEx = L[(L.indexOf(a.dataset.k) + 1) % L.length]; basSom('carta'); basVibraSeguro(6);
  const vai = a.cloneNode(true); vai.classList.add('vai'); p.innerHTML = avPilha(); if (avCalmo() || !vai.animate) return;
  const N = [...p.children], op = { duration: 380, easing: 'cubic-bezier(.2, .9, .2, 1)' };
  N.forEach((e, i) => e.animate([{ transform: AV_POS[Math.min(2, i + 1)] }, { transform: AV_POS[i] }], op)); [...N[0].children].forEach((e) => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240 }));
  p.appendChild(vai); const w = p.offsetWidth * lado;
  vai.animate([{ transform: `translateX(${x}px) rotate(${x * 0.02}deg)` }, { transform: `translateX(${w * 0.98}px) rotate(${lado * 7}deg)` }], { duration: Math.max(130, 230 - Math.abs(x) * 0.5), easing: 'cubic-bezier(.3, .3, .5, 1)', fill: 'forwards' }).onfinish = () => {
    vai.style.zIndex = 0; [...vai.children].forEach((e) => { e.style.opacity = 0; }); vai.style.background = '#93A5F6';
    vai.animate([{ transform: `translateX(${w * 0.98}px) rotate(${lado * 7}deg)` }, { transform: AV_POS[2] }], { duration: 300, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'forwards' }).onfinish = () => vai.remove(); };
}
const avVolta = (a, x) => { a.style.transform = ''; if (x && a.animate && !avCalmo()) a.animate([{ transform: `translateX(${x}px) rotate(${x * 0.02}deg)` }, { transform: `translateX(${-x * 0.07}px)`, offset: 0.6 }, { transform: 'none' }], { duration: 360, easing: 'ease-out' }); };
document.addEventListener('pointerdown', (e) => {
  const p = e.target.closest && e.target.closest('.av-p'); if (!p || e.button || !e.isPrimary) return; const a = p.querySelector('.av-n:not(.vai):not(.vazio)'); if (!a) return;
  const x0 = e.clientX, y0 = e.clientY; let x = 0, ult = [e.timeStamp, x0], v = 0, puxa = false; a.getAnimations && a.getAnimations().forEach((n) => n.cancel());
  const anda = (m) => { if (m.pointerId !== e.pointerId) return; const d = m.clientX - x0; if (!puxa && Math.abs(d) > 6 && Math.abs(d) > Math.abs(m.clientY - y0)) { puxa = true; try { p.setPointerCapture(e.pointerId); } catch (x) { /* já soltou */ } }
    if (!puxa) return; const dt = m.timeStamp - ult[0]; if (dt > 0) v = (m.clientX - ult[1]) / dt; ult = [m.timeStamp, m.clientX]; x = avLigados().length > 1 ? d : d * 0.25; a.style.transform = `translateX(${x}px) rotate(${x * 0.02}deg)`; };
  const fim = (m) => { if (m.pointerId !== e.pointerId) return; ['pointermove', 'pointerup', 'pointercancel'].forEach((t) => document.removeEventListener(t, t === 'pointermove' ? anda : fim)); if (!a.isConnected) return;
    const parado = m.timeStamp - ult[0] > 90, toque = !puxa && Math.hypot(m.clientX - x0, m.clientY - y0) < 8; if (m.type === 'pointercancel') { avVolta(a, x); return; }
    if (toque) avPassa(p, 1, 0); else if (puxa && (Math.abs(x) > p.offsetWidth * 0.26 || (!parado && Math.abs(v) > 0.4 && v * x > 0))) avPassa(p, Math.sign(x), x); else avVolta(a, x); };
  document.addEventListener('pointermove', anda); document.addEventListener('pointerup', fim); document.addEventListener('pointercancel', fim);
});
document.addEventListener('keydown', (e) => { const p = e.target.closest && e.target.closest('.av-p'); if (!p || !['Enter', ' ', 'ArrowRight', 'ArrowLeft'].includes(e.key)) return; e.preventDefault(); avPassa(p, e.key === 'ArrowLeft' ? -1 : 1, 0); });
