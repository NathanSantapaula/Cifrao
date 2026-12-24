/* A oferta: o que cada plano abre e a compra. Aparece no fim do onboarding (onbOferta) e dentro do app para quem não assina (ofrAbrir).
   Só a primeira cena tem o celular: cada parte da tela é de um plano e tranca ou destranca conforme a escolha. As outras são cenas próprias, uma ideia cada, sem aparelho.
   Abre sempre no Investidor, o plano do meio. Quem fecha no X entra no app travado (ofrAppSync). Só prometa o que existe (E.RECURSOS).
   7 dias grátis: só no Investidor anual (tgPode, migration 017). */
'use strict';
let OFR_O = null; // dentro do app não há onboarding: os dados saem do perfil
const ofrO = () => S.ob || OFR_O || {};
const OFR_ABAS = { organizacao: ['planos', 'gastos', 'ia'], investidor: ['planos', 'bancos', 'gastos', 'rende', 'ia'], completo: ['planos', 'nathan', 'bancos', 'rende', 'ia'] };
const OFR_TIT = { planos: 'Seus bancos numa tela só', bancos: 'Tudo atualiza sozinho', gastos: 'Nenhum gasto escapa', rende: 'Veja seu dinheiro render', ia: 'Pergunte antes de gastar', nathan: () => `O ${primeiroNome()} diz onde investir` };
const OFR_TIT1 = { organizacao: 'Seu dinheiro organizado', investidor: OFR_TIT.planos, completo: 'Saiba onde investir' }; // a primeira cena fala do plano escolhido
const ofrTit = (k) => (k === 'planos' ? OFR_TIT1[ofrO().plano] || OFR_TIT.planos : typeof OFR_TIT[k] === 'function' ? OFR_TIT[k]() : OFR_TIT[k]);
const OFR_CARGO = 'Consultor de investimentos';
const ofrInveste = () => [['Renda fixa', .5], ['Ações', .3], ['Fundos imobiliários', .2]].map(([n, f]) => [n, f, nf0(ofrNums().ap * f)]); // exemplo com o valor que ela quer guardar
const OFR_PLANOS = ['organizacao', 'investidor', 'completo'], ofrRank = (id) => PLANOS[id].rank;
const OFR_CAD = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="a" d="M8 11V8a4 4 0 0 1 8 0v3"/><rect x="5" y="11" width="14" height="9.500" rx="3"/></svg>';
let OFR_FN = 0; // o rosto de perto num círculo, com o cabelo saindo por cima dele (contorno em CFG.fotoRecorte, o mesmo da página inicial)
const ofrRosto = () => {
  const [W, H] = CFG.fotoTam || [], rec = CFG.fotoRecorte; if (!W || !Array.isArray(rec) || rec.length < 3) return `<i class="ofr-ro so">${ofrFoto()}</i>`;
  const xs = rec.map((p) => p[0]), a = Math.min(...xs), b = Math.max(...xs), x = (a + b) / 2, R = (b - a) * 1.02, y = Math.max(...rec.map((p) => p[1])) - (R - Math.sqrt(R * R - (b - a) * (b - a) / 4)) + R, id = `ofr-r${OFR_FN++}`; // o alto do círculo passa pelas pontas do contorno
  return `<i class="ofr-ro"><svg viewBox="${x - R} ${y - R} ${R * 2} ${R * 2}" aria-hidden="true"><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${R}"/><path d="M${rec.join('L')}V${y}H${a}Z"/></clipPath><image href="${esc(CFG.foto)}" width="${W}" height="${H}" clip-path="url(#${id})"/></svg></i>`;
};
const ofrFoto = () => `<img src="${esc(CFG.foto || '')}" alt="">`;
const ofrBancos = () => { const eu = ofrO().inst || []; return eu.concat(ONB_BANCOS.filter((k) => !eu.includes(k))).slice(0, 5); };
// os números da pessoa, ou um exemplo quando ela não informou
function ofrNums() { const o = ofrO(), v = +o.metaAporte || 0, renda = +o.renda || 0, lim = renda > v ? renda - v : 3000, ap = v || 500; return { n: obPn({ nome: o.nome || '' }), lim, gasto: Math.round(lim * .62), sobra: Math.round(lim * .38), ap, patr: +o.patrimonio || ap * 4, q: ONB_QUERO[o.quero] || ONB_QUERO.calma }; }
const ofrN = (v) => `R$ <span data-ct="${Math.round(v)}">${nf0(v)}</span>`;
// o que a pessoa ganha em cada plano: [ícone, texto, extra]. Ícones cheios, em dois tons: a metade clara (.c) e a escura
const OFR_IC = { cofre: '<path class="c" d="M12 2a9.500 9.500 0 0 0 0 19Z"/><path d="M12 2a9.500 9.500 0 0 1 0 19Z"/><path class="f" d="M12 6.500 16.500 11.500 12 16.500 7.500 11.500Z"/>',
  sobe: '<rect class="c" x="2.500" y="13" width="5" height="8.500" rx="1.700"/><rect x="9.500" y="8" width="5" height="13.500" rx="1.700"/><rect class="c" x="16.500" y="2.500" width="5" height="19" rx="1.700"/>',
  predio: '<path class="c" d="M3 9.500A1.500 1.500 0 0 1 4.500 8H10v13.500H3Z"/><path d="M10 4a1.500 1.500 0 0 1 1.500-1.500h8A1.500 1.500 0 0 1 21 4v17.500H10Z"/><path class="f" d="M13 6.500h2v2h-2Zm3.500 0h2v2h-2ZM13 11h2v2h-2Zm3.500 0h2v2h-2ZM13 15.500h2v2h-2Zm3.500 0h2v2h-2Z"/>',
  banco: '<path class="c" d="M12 2v7H2.500V7.200Z"/><path d="M12 2v7h9.500V7.200Z"/><path class="c" d="M4.500 10.500h3v7h-3zM10.500 10.500H12v7h-1.500z"/><path d="M12 10.500h1.500v7H12zM16.500 10.500h3v7h-3z"/><rect class="c" x="2.500" y="19" width="19" height="2.800" rx="1.400"/>',
  sobra: '<path class="c" d="m2 14.500 5.200-5.600a1.500 1.500 0 0 1 2.200 0l2.600 2.700 1.500 1.900a1.500 1.500 0 0 1-2.200 1.900L8.300 12.300 4.100 16.600Z"/><circle cx="12.600" cy="13.400" r="2.300"/><circle class="c" cx="17" cy="9.400" r="1.600"/><circle cx="20.500" cy="5.600" r="1.600"/><rect class="c" x="2.500" y="19" width="19" height="2.800" rx="1.400"/>',
  alvo: '<path class="c" d="M12 2.500a9.500 9.500 0 0 0 0 19v-5.200a4.300 4.300 0 0 1 0-8.600Z"/><path d="M12 2.500a9.500 9.500 0 0 1 0 19v-5.200a4.300 4.300 0 0 0 0-8.600Z"/>', estrela: '<path class="c" d="m10 3.500-2 6.300-6.300 2.200L8 14.200l2 6.300Z"/><path d="m10 3.500 2 6.300 6.300 2.200-6.300 2.200-2 6.300Z"/><path class="c" d="m19 1.800.9 2.500 2.500.9-2.500.9-.9 2.500-.9-2.500-2.500-.9 2.500-.9Z"/><path d="m19.700 16.200.6 1.700 1.700.6-1.700.6-.6 1.700-.6-1.700-1.700-.6 1.700-.6Z"/>',
  relogio: '<path class="c" d="M12 5a8 8 0 0 0-5.200 14.100l-1.300 2 1.700 1.100 1.300-2A8 8 0 0 0 12 21Z"/><path d="M12 5a8 8 0 0 1 5.200 14.100l1.300 2-1.700 1.100-1.300-2A8 8 0 0 1 12 21Z"/><path class="c" d="M7.300 2.600a5.200 5.200 0 0 0-5 4.600L4 7.600ZM16.700 2.600a5.200 5.200 0 0 1 5 4.600L20 7.600Z"/><path class="f" d="M11 9h2v3.700l2.700 1.700-1.100 1.700L11 13.900Z"/>',
  arquivo: '<path class="c" d="M2.500 12.500h5a4.500 4.500 0 0 0 4.500 4v5H5.500a3 3 0 0 1-3-3Z"/><path d="M21.500 12.500h-5a4.500 4.500 0 0 1-4.500 4v5h6.500a3 3 0 0 0 3-3Z"/><path class="c" d="M10.600 2.500H12V14L7.300 9.300h3.300Z"/><path d="M13.400 2.500H12V14l4.700-4.700h-3.300Z"/>', voz: '<path class="c" d="M12 2a4 4 0 0 0-4 4v5a4 4 0 0 0 4 4ZM4.800 10.500h2.400A4.800 4.800 0 0 0 12 16.300v2.300A7.200 7.200 0 0 1 4.800 11.500ZM8 20h4v2H8Z"/><path d="M12 2a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4ZM19.200 10.500h-2.400a4.800 4.800 0 0 1-4.800 5.800v2.300a7.200 7.200 0 0 0 7.200-7.100ZM12 18h1.200v2H16v2h-4Z"/>',
  raio: '<path class="c" d="M13.500 2 5 13.500h6.200Z"/><path d="M10.500 22 19 10.500h-6.200Z"/><path class="c" d="M11.200 13.500 12.800 10.500H12l-1.500 3Z"/>',
  familia: '<path class="c" d="M12 7.200A5.200 5.200 0 0 0 2.300 9.700C2.300 14.500 7.400 18.300 12 21.500Z"/><path d="M12 7.200a5.200 5.200 0 0 1 9.700 2.500c0 4.800-5.100 8.600-9.700 11.800Z"/>', papel: '<path class="c" d="M12 2H7a2.500 2.500 0 0 0-2.500 2.500v15A2.500 2.500 0 0 0 7 22h5Z"/><path d="M12 2h2.500l5 5v12.500A2.500 2.500 0 0 1 17 22h-5Z"/><path class="f" d="M8 11.500h8v1.800H8ZM8 15.500h5.500v1.800H8Z"/>' };
const ofrIc = (k) => `<svg class="ofr-ic" viewBox="0 0 24 24" aria-hidden="true">${OFR_IC[k]}</svg>`;
function ofrGanhos(id) {
  const nat = esc(primeiroNome()), q = ofrNums().q;
  return id === 'organizacao' ? [['raio', '<b>Anote um gasto</b> em segundos'], ['alvo', '<b>Limite do mês</b> com aviso'], ['voz', '<b>“Posso gastar?”</b> Ele responde'], ['relogio', '<b>Contas do mês</b> com lembrete'], ['arquivo', '<b>Extrato</b> em CSV ou OFX']]
    : id === 'investidor' ? [['banco', '<b>Bancos e cartões</b> sem digitar'], ['raio', '<b>Nenhum gasto</b> escapa'], ['sobra', `<b>${esc(q[2])}:</b> veja quanto falta`], ['alvo', '<b>Onde investir</b> este mês'], ['voz', '<b>“Posso gastar?”</b> Ele responde'], ['sobe', '<b>Proventos</b> mês a mês']]
    : [['foto', `<b>O ${nat}</b> sempre por perto`], ['alvo', '<b>Carteira recomendada</b> por ele'], ['papel', '<b>Relatório</b> pronto para a reunião'], ['familia', '<b>Finanças da família</b> juntas'], ['estrela', 'E <b>tudo do Investidor</b>']];
}

/* ---------- as cenas ---------- */
// o celular (só na primeira; desenho escolhido pelo Nathan): em cima o total, com os bancos ao vivo no Investidor e "A custo" no Organizador; embaixo, uma linha por coisa que o app faz. O que o plano não inclui fica apagado, com o cadeado e o nome do plano que abre
function ofrCelHtml() {
  const N = ofrNums(), nat = esc(primeiroNome());
  return `<div class="ofr-cel"><div class="ofr-ecra"><i class="ofr-il" aria-hidden="true"></i>
    <div class="ofr-cima"><div class="ofr-alto" data-pc><small>${N.n ? `Oi, ${esc(N.n)}. Você tem` : 'Você tem'}</small><b class="ofr-v">${ofrN(N.patr)}</b><button type="button" class="ofr-zn ofr-av" data-v="investidor" data-min="investidor" tabindex="-1"><span class="ofr-cus">A custo</span><span class="ofr-pil">${OFR_CAD}Ao vivo</span></button></div>
    <button type="button" class="ofr-zn ofr-ics" data-v="investidor" data-min="investidor" data-pc tabindex="-1" aria-label="Bancos conectados"><span class="ofr-in">${ofrBancos().map((k, i) => `<i style="--k:${i}">${instIcone(k)}</i>`).join('')}</span><span class="ofr-cd">${OFR_CAD}${esc(nomePlano('investidor'))}</span></button></div>
    <button type="button" class="ofr-zn ofr-as" data-v="completo" data-min="completo" data-pc tabindex="-1"><span class="ofr-as-t">${ofrRosto()}<span><b>${nat}</b><small>${OFR_CARGO}</small></span></span>
      <b class="ofr-as-f">${N.n ? `${esc(N.n)}, invista` : 'Invista'} assim este mês</b>
      <span class="ofr-as-l">${ofrInveste().map(([n, f, v], k) => `<span style="--k:${k};--f:${f}"><i><u></u></i><b>${n}</b><em>R$ ${v}</em></span>`).join('')}</span><span class="ofr-cd">${OFR_CAD}${esc(nomePlano('completo'))}</span><small class="ofr-as-x">Exemplo</small></button></div></div>`;
}
const OFR_CENAS = {
  planos: () => '<div class="ofr-jan"></div>',
  // os bancos giram em volta do total, passando na frente e atrás dele
  bancos: () => `<div class="ofr-sis" aria-hidden="true"><i class="orb a"></i><i class="orb b"></i>${ofrBancos().map((k, i) => `<span class="pl" style="--k:${i}">${instIcone(k)}</span>`).join('')}<span class="sol"><small>Você tem</small><b>${ofrN(ofrNums().patr)}</b><em>Ao vivo</em></span></div><div class="ofr-nv" aria-hidden="true">${instIcone(ofrBancos()[0])}<span><b>Caiu na conta</b><small>agora mesmo</small></span><b>+ R$ 320</b></div>`,
  // os cartões em leque e as compras saindo deles já com a categoria
  gastos: () => `<div class="ofr-leq" aria-hidden="true"><i class="ct a"><u></u></i><i class="ct b"><u></u></i><i class="ct c"><u></u><b>${esc((ofrNums().n || 'Você').toUpperCase())}</b><svg viewBox="0 0 24 24"><path d="M7 8c1.500 2.500 1.500 5.500 0 8M11 6c2.300 3.700 2.300 8.300 0 12M15 4c3 5 3 11 0 16"/></svg></i>${[['Mercado', 'Alimentação', 214], ['Uber', 'Transporte', 38], ['Farmácia', 'Saúde', 63]].map(([n, c, v], i) => `<span class="cp" style="--k:${i}"><i>${basCatIc(c)}</i><span><b>${n}</b><small>${c}</small></span><b>R$ ${v}</b></span>`).join('')}</div>`,
  // os proventos de cada mês sobem em colunas de vidro e a moeda pula em cima da última
  rende: () => `<div class="ofr-ren" aria-hidden="true"><i class="lz"></i>${[34, 48, 43, 66, 80, 104, 132].map((h, i) => `<i class="co" style="--k:${i};--h:${h}px"><u></u></i>`).join('')}<span class="eu">${bvCif('moeda', '#FFC23D')}</span></div><div class="ofr-nv ouro" aria-hidden="true"><i>${ofrIc('sobe')}</i><span><b>Provento na conta</b><small>já no seu patrimônio</small></span><b>+ R$ 148</b></div>`,
  // o Cifrão de verdade (cifrao.js), a pergunta e a resposta
  ia: () => { const N = ofrNums(); return `<div class="ofr-con" aria-hidden="true"><i class="lz"></i><span class="eu">${bvCif('cifrao', '#FFFFFF')}</span><p class="q">Posso gastar R$ 200 hoje?</p><p class="r"><span class="dg"><i></i><i></i><i></i></span><span class="tx">${N.sobra > 200 ? `<b>Pode!</b> Ainda sobram R$ ${nf0(N.sobra - 200)}.` : '<b>Melhor esperar.</b> Passa do limite.'}</span></p></div>`; },
  nathan: () => { const N = ofrNums(); return `<div class="ofr-nat" aria-hidden="true"><i class="lz"></i><span class="ft">${ofrRosto()}</span><span class="tg" style="--k:0">${ofrIc('cofre')}Renda fixa</span><span class="tg" style="--k:1">${ofrIc('sobe')}Ações</span><span class="tg" style="--k:2">${ofrIc("predio")}Fundos</span><span class="nm">${OFR_CARGO}</span><p class="r">${N.n ? `<b>${esc(N.n)},</b> invista` : 'Invista'} em renda fixa este mês.</p><small class="ex">Exemplo</small></div>`; },
};
// tranca e destranca as partes conforme o plano. Devolve quantas abriram
function ofrPlano(raiz, id) {
  let k = 0; raiz.querySelectorAll('[data-min]').forEach((x) => { const fora = ofrRank(x.dataset.min) > ofrRank(id), antes = x.classList.contains('fora'); x.classList.toggle('fora', fora); x.classList.toggle('sel', x.dataset.min === id); x.style.setProperty('--d', `${antes && !fora ? k++ * 140 : 0}ms`); }); return k;
}
function ofrConta(el) { const fim = +el.dataset.ct, t0 = performance.now(), v = (el._v = (el._v || 0) + 1); const q = (t) => { if (el._v !== v || !el.isConnected) return; const p = Math.min(1, Math.max(0, (t - t0) / 1100)); el.textContent = nf0(fim * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(q); }; requestAnimationFrame(q); }
function ofrPc() { // o computador, com o mesmo desenho do app na tela larga
  return `<div class="ofr-pc" aria-hidden="true"><div class="ofr-pc-t"><div class="a"><b>cifrão</b><span><i>Início</i><i>Gastos</i><i>Patrimônio</i></span><u></u></div><div class="b"><small>Patrimônio</small><strong>R$ ••••••</strong></div><div class="c"><div><svg viewBox="0 0 200 70" preserveAspectRatio="none"><path class="f" d="M0 60C40 56 70 48 100 40S160 24 200 10V70H0Z"/><path d="M0 60C40 56 70 48 100 40S160 24 200 10"/></svg></div><div><img src="${onbImg((ONB_QUERO[ofrO().quero] || ONB_QUERO.calma)[1])}" alt=""><i style="--pc:46%"></i></div><div><i style="--pc:72%"></i><i style="--pc:44%"></i><i style="--pc:58%"></i></div></div></div><s></s></div>`;
}

/* ---------- o app dela sendo montado (passo `monta`) ---------- */
function ofrCelPoe() { ONB.cel.innerHTML = ofrCelHtml(); ONB.el.classList.add('com-cel'); return ONB.cel.firstElementChild; }
async function onbMontaApp(c) {
  const C = ONB.cena; onbPose('fora', 18); C.some(0); C.clima('fundo'); C.expr('atento'); C.perto(0); const cel = ofrCelPoe(), P = [...cel.querySelectorAll('[data-pc]')]; ofrPlano(cel, 'completo'); ONB.el.classList.remove('vende', 'par'); P.forEach((p) => p.classList.add('ofr-vem')); await c.diz('Estou montando o *seu* Cifrão.');
  for (const p of P) { p.classList.remove('ofr-vem'); onbSom('encaixa'); onbVibra(8); const r = p.getBoundingClientRect(); C.olha(r.left + r.width / 2, r.top); if (!onbCalmo()) cel.animate([{ scale: 1 }, { scale: .985 }, { scale: 1 }], { duration: 260, delay: 240 }); await c.pausa(720); }
  ONB.el.classList.add('par'); onbPose('atras', 18); C.expr('feliz'); C.salta(); C.clima('azul'); onbSom('conquista'); await c.diz(`Pronto${obPn(S.ob) ? `, *${obPn(S.ob)}*` : ''}. É todo seu.`); await c.pausa(1200);
}

/* ---------- a tela ---------- */
const ofrMesDe = (id, anual) => (anual ? precoAnual(id) / 12 : precoPlano(id));
// põe a oferta em `host`; `fim(plano, botão)` recebe a escolha ('gratis' = fechou no X). `cel` = o celular que já está na tela, para deslizar até o lugar
function ofrPoe(host, fim, cel) {
  const o = ofrO(), largo = onbLargo(), de = cel && cel.getBoundingClientRect(), R$ = (v) => brl(v).replace(/\u00a0/g, ' '); o.plano = o.plano || 'investidor'; if (o.anual == null) o.anual = true;
  const legal = `<nav class="ofr-lg" aria-label="Mais opções"><button type="button" class="ofr-tem" data-f="convite">Tenho um convite</button>${naLoja() ? '<button type="button" data-f="restaura">Restaurar compras</button>' : ''}<button type="button" data-f="termos">Termos</button><button type="button" data-f="termos">Privacidade</button>${S.user ? '<button type="button" data-f="sair">Sair</button><button type="button" data-f="apagar">Apagar conta</button>' : ''}</nav>`;
  const d = document.createElement('div'); d.className = 'ofr'; d.innerHTML = `<div class="ofr-rola"><section class="ofr-palco" aria-label="O que o Cifrão faz por você"><div class="ofr-pts" role="tablist" aria-label="Cenas"></div><h2 class="ofr-leg" aria-live="polite"></h2><div class="ofr-pal"></div></section>
    <section class="ofr-gn"><span class="ofr-tag"></span><ul></ul></section>
    <button type="button" class="ofr-cx" data-v="completo">${ofrPc()}<b>No computador também</b><small></small><span class="ofr-so">${OFR_CAD}<span></span></span></button>
    <form class="ofr-cv2" hidden><input name="cod" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="9" enterkeyhint="done" placeholder="Código do convite" aria-label="Código do convite"><button>Usar</button></form>${legal}<p class="ofr-ex">Os valores das cenas são exemplos.</p></div>
    <section class="ofr-folha" aria-label="Escolha o seu plano"><div class="ofr-seg" role="radiogroup" aria-label="Plano"><i aria-hidden="true"></i>${OFR_PLANOS.map((id) => `<button type="button" role="radio" data-v="${id}">${esc(nomePlano(id))}</button>`).join('')}</div>
      <div class="ofr-per" role="radiogroup" aria-label="Pagamento"><button type="button" role="radio" data-p="0"><span>Mensal</span><b></b></button><button type="button" role="radio" data-p="1"><span>Anual <em>2 meses grátis</em></span><b></b></button></div>
      <button type="button" class="ofr-ok" data-f="ok"><span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12.500 6l6 6-6 6"/></svg></button><p class="ofr-n" aria-live="polite"></p></section><button type="button" class="ofr-x" data-f="gratis" aria-label="Fechar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg></button>`;
  const q = (s) => d.querySelector(s), rola = q('.ofr-rola'), folha = q('.ofr-folha'), pal = q('.ofr-pal'); host.append(d);
  const mede = () => { if (!largo) d.style.setProperty('--folha', `${folha.offsetHeight}px`); }; mede(); new ResizeObserver(mede).observe(folha);
  let aba = '', mexeu = 0, trava = 0; const lista = () => OFR_ABAS[o.plano], teste = () => o.plano === 'investidor' && !!o.anual && tgMostra();
  const cena = (k) => pal.querySelector(`[data-c="${k}"]`) || (() => { const x = document.createElement('div'); x.className = 'ofr-cn'; x.dataset.c = k; x.innerHTML = OFR_CENAS[k](); pal.append(x); if (k === 'planos') { if (!cel) { const t = document.createElement('div'); t.innerHTML = ofrCelHtml(); cel = t.firstElementChild; ofrPlano(cel, 'gratis'); } x.firstElementChild.append(cel); } return x; })();
  const vai = (k, dela) => {
    if (dela) { mexeu = 1; onbSom('dente', lista().indexOf(k)); onbVibra(5); } const L = lista(), i = L.indexOf(k), t = q('.ofr-leg');
    q('.ofr-pts').querySelectorAll('button').forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.classList.toggle('foi', j < i); }); d.classList.toggle('dela', !!mexeu); const novoT = t.textContent !== ofrTit(k); t.textContent = ofrTit(k); if (novoT && !onbCalmo()) t.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 460, easing: ONB_CURVA }); if (k === aba) return; aba = k; const x = cena(k); void x.offsetWidth;
    pal.querySelectorAll('.ofr-cn').forEach((y) => { y.style.setProperty('--x', L.indexOf(y.dataset.c) < i ? -1 : 1); y.classList.toggle('on', y === x); }); if (!onbCalmo()) x.querySelectorAll('[data-ct]').forEach(ofrConta);
  };
  const muda = (id, dela) => {
    const antes = o.plano, novo = antes !== id || !q('.ofr-pts button'); o.plano = id; if (S.ob) obGuarda(); const an = !!o.anual && temAnual(id), tt = teste(), nome = nomePlano(id), abriu = cel ? ofrPlano(cel, id) : 0;
    q('.ofr-seg').style.setProperty('--i', OFR_PLANOS.indexOf(id)); d.querySelectorAll('.ofr-seg button').forEach((b) => b.setAttribute('aria-checked', b.dataset.v === id));
    d.querySelectorAll('.ofr-per button').forEach((b) => { const a = b.dataset.p === '1'; b.hidden = a && !temAnual(id); b.setAttribute('aria-checked', a === an); b.querySelector('b').textContent = `${R$(ofrMesDe(id, a))}/mês`; });
    q('.ofr-per').classList.toggle('so', !temAnual(id));
    q('.ofr-ok span').textContent = tt ? `Começar ${CFG.testeDias} dias grátis` : `Assinar ${id === 'completo' ? 'a' : 'o'} ${nome}`;
    q('.ofr-n').textContent = tt ? (naLoja() ? `Depois, ${R$(precoAnual(id))} por ano. Cancele antes e não paga.` : `Sem cartão. Depois, ${R$(precoAnual(id))} por ano, se quiser.`) : an ? `${R$(precoAnual(id))} por ano, num pagamento só.` : `${R$(precoPlano(id))} por mês. Cancele quando quiser.`;
    q('.ofr-tag').textContent = tt ? `${CFG.testeDias} dias grátis para testar tudo` : id === 'completo' ? `O Cifrão e o ${primeiroNome()}` : 'O que você destrava';
    const cx = q('.ofr-cx'), tem = id === 'completo'; cx.classList.toggle('preso', !tem); cx.querySelector(':scope > small').textContent = tem ? 'A mesma conta, em tela inteira.' : 'Seu dinheiro em tela inteira.'; q('.ofr-so > span').textContent = tem ? 'Incluso' : `Só na ${nomePlano('completo')}`;
    if (novo) { q('.ofr-pts').innerHTML = lista().map((k) => `<button type="button" role="tab" data-aba="${k}" aria-label="${esc(ofrTit(k))}"><i><u></u></i></button>`).join(''); q('.ofr-gn ul').innerHTML = ofrGanhos(id).map(([k, t], i) => `<li style="--i:${i}">${k === 'foto' ? `<i class="ofr-ic ft">${ofrFoto()}</i>` : ofrIc(k)}<span>${t}</span></li>`).join(''); ve(); }
    if (dela && antes !== id) { mexeu = 1; onbSom(abriu ? 'cadeado' : 'cor'); onbVibra(8); rola.scrollTo({ top: 0, behavior: onbCalmo() ? 'auto' : 'smooth' }); vai('planos'); } else if (dela) vai('planos', true); else if (novo && aba) vai(aba);
  };
  // os benefícios entram um a um quando aparecem na tela
  const olho = new IntersectionObserver((L) => L.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('viu'); olho.unobserve(e.target); } }), { root: rola, rootMargin: '0px 0px -8% 0px' }), ve = () => d.querySelectorAll('.ofr-gn li:not(.viu)').forEach((x) => (onbCalmo() ? x.classList.add('viu') : olho.observe(x)));
  // o celular entra trancado e as partes do plano abrem à vista dela
  cena('planos'); muda(o.plano); ofrPlano(cel, 'gratis'); vai('planos'); trava = setTimeout(() => { if (d.isConnected && ofrPlano(cel, o.plano)) { onbSom('cadeado'); onbVibra(10); } }, onbCalmo() ? 0 : 900);
  if (!onbCalmo()) {
    if (de) { const pa = cel.getBoundingClientRect(); cel.animate([{ translate: `${de.left + de.width / 2 - pa.left - pa.width / 2}px ${de.top - pa.top}px`, scale: de.width / pa.width }, { translate: '0 0', scale: 1 }], { duration: 760, easing: ONB_CURVA }); }
    folha.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 760, easing: ONB_CURVA }); [q('.ofr-pts'), q('.ofr-leg'), q('.ofr-gn')].forEach((x, i) => x.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 640, delay: 320 + i * 80, easing: ONB_CURVA, fill: 'backwards' }));
  }
  // a barrinha de cima enche e chama a próxima cena; para quando a pessoa mexe, rola ou abre outra tela
  d.addEventListener('animationend', (e) => { if (e.animationName !== 'ofr-tempo' || mexeu || (typeof BVM !== 'undefined' && BVM)) return; const l = lista(); vai(l[(l.indexOf(aba) + 1) % l.length]); });
  rola.addEventListener('scroll', () => d.classList.toggle('para', rola.scrollTop > 30), { passive: true });
  let x0 = null, y0 = 0; const palco = q('.ofr-palco'); palco.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; }); palco.addEventListener('pointerup', (e) => { if (x0 == null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(e.clientY - y0) * 1.4) { const l = lista(); vai(l[(l.indexOf(aba) + (dx < 0 ? 1 : -1) + l.length) % l.length], true); } x0 = null; });
  // convite: 8 letras juntam à família (confirmado depois da conta, que é quando o servidor confere); 6 letras dizem quem indicou
  const tem = q('.ofr-tem'), fo = q('.ofr-cv2'), guardado = (t) => { d.querySelectorAll('.ofr-tem').forEach((x) => { x.classList.add('ok'); x.textContent = t; }); fo.hidden = true; };
  try { if (sessionStorage.getItem('fp:famConvite')) guardado('Família guardada'); else if (sessionStorage.getItem('fp:ind')) guardado('Indicação guardada'); } catch (e) { /* ignora */ }
  fo.addEventListener('submit', (e) => { e.preventDefault(); const cod = fo.elements.cod.value.toUpperCase().replace(/[^A-Z0-9]/g, ''), fam = /^[A-HJKMNP-Z2-9]{8}$/.test(cod); if (!fam && !/^[A-HJKMNP-Z2-9]{6}$/.test(cod)) { onbSom('erro'); fo.elements.cod.select(); return onbNega(fo); } try { sessionStorage.setItem(fam ? 'fp:famConvite' : 'fp:ind', cod); } catch (er) { /* ignora */ } fo.elements.cod.blur(); onbSom('ok'); onbVibra(10); guardado(fam ? 'Família guardada' : 'Indicação guardada'); });
  d.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.form) return; const f = b.dataset.f; clearTimeout(trava); if (b.dataset.v) return muda(b.dataset.v, true); if (b.dataset.aba) return vai(b.dataset.aba, true); if (b.dataset.p) { o.anual = b.dataset.p === '1'; onbSom('cor'); onbVibra(6); return muda(o.plano); }
    if (f === 'convite') { fo.hidden = !fo.hidden; if (!fo.hidden) fo.elements.cod.focus(); return; } if (f === 'termos') return openTerms(); if (f === 'restaura') return lojaRestaurar(); if (f === 'sair') { ofrFecha(); return sair(); }
    if (f === 'apagar') return openModal({ title: 'Apagar a conta', ok: 'Apagar para sempre', body: '<p class="mmsg keep">Isso apaga o cadastro e tudo o que você guardou aqui. Não dá para desfazer.</p>', onOk: () => { excluirConta().then(ofrFecha).catch(() => toast('Não foi possível apagar a conta agora.')); } });
    if (f === 'gratis') { o.teste = o.primeiro = false; if (o.ultima || !pmPode()) return fim('gratis', b); o.ultima = true; if (S.ob) obGuarda(); d.classList.add('para'); return ofrUltima(d, (id, x) => { if (id !== 'gratis') { o.plano = id; o.anual = false; o.primeiro = id === 'investidor'; } fim(id, x ? q('.ofr-ok') : b); }); }
    if (f === 'ok') { o.teste = teste(); o.primeiro = false; fim(o.plano, b); } });
  return d;
}
// quem toca no X vê, uma vez por conta, a última condição: o 1º mês do Investidor mais barato ou o Organizador. Arrastar para baixo = agora não
function ofrUltima(host, fim) {
  const R$ = (v) => brl(v).replace(/\u00a0/g, ' '), pm = R$(+CFG.precoPrimeiroMes), n = ofrNums().n, u = document.createElement('div'); u.className = 'ofr-ul'; u.setAttribute('role', 'dialog'); u.setAttribute('aria-modal', 'true'); u.setAttribute('aria-label', 'Última condição');
  u.innerHTML = `<i class="veu"></i><section><span class="eu" aria-hidden="true">${bvCif('cifrao', '#FFFFFF')}</span><i class="alca" aria-hidden="true"></i><h2>${n ? `${esc(n)}, leve` : 'Leve'} o 1º mês<br>por menos</h2>
    <p class="pr"><b>${pm}</b><span><s>${R$(precoPlano('investidor'))}</s>no 1º mês</span></p>
    <ul>${['<b>Bancos e cartões</b> sem digitar', '<b>Onde investir</b> este mês', '<b>“Posso gastar?”</b> Ele responde'].map((t, i) => `<li style="--i:${i}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12.500 4 4 8-9"/></svg><span>${t}</span></li>`).join('')}</ul>
    <button type="button" class="ofr-ok" data-u="investidor"><span>Começar por ${pm}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12.500 6l6 6-6 6"/></svg></button><p class="ofr-n">Depois, ${R$(precoPlano('investidor'))} por mês. Cancele quando quiser.</p>
    <button type="button" class="or" data-u="organizacao"><span>Só o ${esc(nomePlano('organizacao'))}</span><b>${R$(precoPlano('organizacao'))}/mês</b></button><button type="button" class="nao" data-u="gratis">Agora não</button></section>`;
  host.append(u); onbSom('abre'); onbVibra(8); const s = u.querySelector('section'), v = u.querySelector('.veu'); let y0 = null, dy = 0;
  if (!onbCalmo()) { v.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350 }); s.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 720, easing: ONB_CURVA }); }
  u.querySelector('.ofr-ok').focus({ preventScroll: true });
  const vai = (id, b) => { if (u.dataset.sai) return; u.dataset.sai = 1; const f = () => { u.remove(); fim(id, id === 'gratis' ? null : b); }; if (id !== 'gratis' || onbCalmo()) return f(); onbSom('fecha'); v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }); s.animate([{ transform: `translateY(${dy}px)` }, { transform: 'translateY(110%)' }], { duration: 320, easing: 'cubic-bezier(.4, 0, .7, .2)', fill: 'forwards' }).onfinish = f; };
  u.addEventListener('click', (e) => { e.stopPropagation(); const b = e.target.closest('[data-u]'); if (b) vai(b.dataset.u, b); });
  s.addEventListener('pointerdown', (e) => { if (!e.target.closest('button')) { y0 = e.clientY; s.setPointerCapture(e.pointerId); } }); s.addEventListener('pointermove', (e) => { if (y0 != null) { dy = Math.max(0, e.clientY - y0); s.style.transform = `translateY(${dy}px)`; } });
  const solta = () => { if (y0 == null) return; y0 = null; if (dy > 110) return vai('gratis'); s.style.transform = ''; if (dy && !onbCalmo()) s.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 420, easing: ONB_CURVA }); dy = 0; }; s.addEventListener('pointerup', solta); s.addEventListener('pointercancel', solta);
}
async function onbOferta(c) {
  const C = ONB.cena; let cel = ONB.cel.querySelector('.ofr-cel'); if (!cel) cel = ofrCelPoe(); S.ob.plano = 'investidor'; ofrPlano(cel, 'gratis');
  onbUsoSai(); ONB.fala.innerHTML = ''; onbPose('fora', 18); C.clima('azul'); C.some(0); ONB.el.classList.add('vende', 'par'); ONB.el.querySelector('.ofr')?.remove(); ofrPoe(ONB.el, onbFim, cel); ONB.el.classList.remove('com-cel');
  try { sessionStorage.setItem('fp:ofr', '1'); } catch (e) { /* ignora */ }
  await new Promise(() => {}); // a conversa termina aqui: daqui em diante é a conta, o teste ou o pagamento
}

/* ---------- dentro do app: quem não assina vê o Início travado, e qualquer toque traz a oferta ---------- */
function ofrFecha() { const t = document.querySelector('.ofr-tela'); if (!t || t.dataset.sai) return; t.dataset.sai = 1; removeEventListener('keydown', ofrEsc); document.documentElement.classList.remove('com-ofr'); OFR_O = null; if (onbCalmo()) return t.remove(); t.animate([{ transform: 'none' }, { transform: 'translateY(100%)' }], { duration: 420, easing: 'cubic-bezier(.4, 0, .7, .2)', fill: 'forwards' }).onfinish = () => t.remove(); }
const ofrEsc = (e) => { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) ofrFecha(); };
function ofrAbrir(plano) {
  if (document.querySelector('.ofr-tela') || !S.profile) return; const p = S.profile, g = (p.objetivos || [])[0], pl = S.plan && S.plan.settings; try { sessionStorage.setItem('fp:ofr', '1'); } catch (e) { /* ignora */ }
  OFR_O = { nome: p.apelido || p.nome || '', inst: p.instituicoes || [], renda: p.rendaMensal, metaAporte: pl && pl.metaAporte, patrimonio: p.patrimonioInicial, quero: g && { imovel: 'casa', viagem: 'viagem', independencia: 'livre', filhos: 'familia' }[g.tipo], plano: OFR_ABAS[plano] ? plano : 'investidor', anual: true, ultima: !!p.ultimaVista };
  const t = document.createElement('div'); t.className = 'ofr-tela'; t.setAttribute('role', 'dialog'); t.setAttribute('aria-modal', 'true'); t.setAttribute('aria-label', 'Escolha o seu plano'); t.dataset.glassSkip = ''; document.body.append(t); document.documentElement.classList.add('com-ofr'); addEventListener('keydown', ofrEsc); basSom('abre');
  ofrPoe(t, (id) => { const o = OFR_O; if (p.ultimaVista !== !!o.ultima || !!p.primeiroMes !== !!o.primeiro) { p.ultimaVista = !!o.ultima; p.primeiroMes = !!o.primeiro; touch('profile'); } if (id === 'gratis') { basSom('fecha'); return ofrFecha(); } S.checkoutAnual = !!o.anual; const teste = o.teste && tgPode(); ofrFecha(); if (teste) tgComeca(); else iniciarCheckout(id); });
  if (!onbCalmo()) t.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320 }); t.querySelector('.ofr-ok').focus({ preventScroll: true });
}
// telas que continuam abertas sem plano: a conta, a segurança, a ajuda, os próprios dados (LGPD) e a família de quem foi convidado
const ofrLivre = (t) => /^(perfil$|config|pf-|privacidade|contato|excluir|novidade|familia)/.test(t) && !['pf-conexoes', 'pf-inst'].includes(t);
const ofrNoPerfil = () => { const t = (S.basPilha || []).slice(-1)[0]; return t ? ofrLivre(t.t) : basAba() === 'perfil'; };
function ofrAppSync() { // fim do render()
  const on = semPlano() && modoBasico(); document.body.toggleAttribute('data-travado', on && !ofrNoPerfil()); if (on) document.querySelectorAll('#view .bas-secs .card').forEach((x) => { if (x.parentElement.closest('.card') || x.querySelector(':scope > .ofr-lk')) return; const k = document.createElement('span'); k.className = 'ofr-lk'; k.innerHTML = OFR_CAD; x.append(k); }); let b = document.getElementById('ofr-cta');
  if (!on || (S.basPilha || []).length || basAba() === 'perfil') { if (b) b.remove(); if (on && !ofrNoPerfil()) { S.basPilha = []; S.basAba = 'inicio'; setTimeout(render); } return; }
  if (!['inicio', 'perfil'].includes(basAba())) { S.basAba = 'inicio'; return void setTimeout(render); }
  if (!b) { b = document.createElement('button'); b.id = 'ofr-cta'; b.type = 'button'; b.dataset.glassSkip = ''; b.innerHTML = `${OFR_CAD}<span><b>Destravar o meu Cifrão</b><small>A partir de ${esc(brl(precoPlano('organizacao')))} por mês</small></span>`; b.addEventListener('click', () => ofrAbrir()); document.body.append(b); }
  let viu = 1; try { viu = sessionStorage.getItem('fp:ofr'); } catch (e) { /* sem armazenamento: não insiste */ } if (!viu) setTimeout(() => { if (semPlano() && !document.querySelector('.ofr-tela, dialog[open]')) ofrAbrir(); }, 1400); // uma vez por visita
}
// no Início travado, o toque em qualquer coisa abre a oferta; só a foto (Perfil) passa. Os gestos da barra também param aqui
for (const tipo of ['click', 'pointerdown', 'touchstart']) document.addEventListener(tipo, (e) => {
  if (!document.body.hasAttribute('data-travado') || !e.target.closest || !e.target.closest('#view, #tabbar, .bas-cif-solto') || e.target.closest('[data-v="perfil"]')) return;
  e.stopImmediatePropagation(); if (tipo !== 'click') return; e.preventDefault(); if (e.target.closest('button, a, input, .card, .bas-wg, #tabbar, .bas-cif-solto')) ofrAbrir();
}, { capture: true, passive: tipo === 'touchstart' });
