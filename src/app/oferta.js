/* A oferta: o que cada plano abre e a compra. Aparece logo depois da conta criada (onbFecha) e dentro do app para quem não assina, sempre por ofrAbrir.
   Só a primeira cena tem o celular: cada parte da tela é de um plano e tranca ou destranca conforme a escolha. As outras são cenas próprias, uma ideia cada, sem aparelho.
   Abre sempre no Investidor, o plano do meio. Quem fecha no X entra no app travado (ofrAppSync). Só prometa o que existe (E.RECURSOS).
   7 dias grátis: só no Investidor anual (tgPode, migration 017). */
'use strict';
let OFR_O = null; // o que ela já disse e a escolha em andamento (sai do perfil, em ofrAbrir)
const ofrO = () => OFR_O || {};
const OFR_ABAS = { organizacao: ['planos', 'gastos', 'sonho', 'ia'], investidor: ['planos', 'bancos', 'gastos', 'rende', 'sonhos', 'ia'], completo: ['planos', 'nathan', 'bancos', 'rende', 'sonhos', 'ia'] };
const OFR_TIT = { planos: 'Seus bancos numa tela só', bancos: 'Tudo atualiza sozinho', gastos: 'Nenhum gasto escapa', rende: 'Veja seu dinheiro crescer', sonho: 'Seu sonho ganha uma data', sonhos: 'Seu sonho ganha uma data', ia: 'Pergunte antes de gastar', nathan: () => `O ${primeiroNome()} diz onde investir` };
const OFR_TIT1 = { organizacao: 'Seu dinheiro organizado', investidor: OFR_TIT.planos, completo: 'Saiba onde investir' }; // a primeira cena fala do plano escolhido
const ofrTit = (k) => (k === 'planos' ? OFR_TIT1[ofrO().plano] || OFR_TIT.planos : typeof OFR_TIT[k] === 'function' ? OFR_TIT[k]() : OFR_TIT[k]);
const OFR_CARGO = (typeof CFG === 'object' && CFG.consultorCargo) || 'Assessor de investimentos';
const ofrInveste = () => [['Renda fixa', .6], ['Ações', .25], ['Fundos imobiliários', .15]].map(([n, f]) => [n, f, nf0(ofrNums().ap * f)]); // exemplo com o valor que ela quer guardar, na média do perfil moderado (E.PERFIS: 60/40)
const OFR_PLANOS = ['organizacao', 'investidor', 'completo'], ofrRank = (id) => PLANOS[id].rank;
const OFR_CAD = icn('cadeado');
const ofrRosto = () => (CFG.fotoRosto ? `<i class="ofr-ro"><img src="${esc(CFG.fotoRosto)}" alt="" decoding="sync"></i>` : `<i class="ofr-ro so">${ofrFoto()}</i>`);
const ofrFoto = () => `<img src="${esc(CFG.foto || '')}" alt="">`;
const ofrBancos = () => { const eu = ofrO().inst || []; return eu.concat(ONB_BANCOS.filter((k) => !eu.includes(k))).slice(0, 5); };
// os números da pessoa, ou um exemplo quando ela não informou
function ofrNums() { const o = ofrO(), v = +o.metaAporte || 0, renda = +o.renda || 0, lim = renda > v ? renda - v : 3000, ap = v || 500; return { n: obPn({ nome: o.nome || '' }), lim, gasto: Math.round(lim * .62), sobra: Math.round(lim * .38), ap, patr: +o.patrimonio || ap * 4, q: ONB_QUERO[o.quero] || ONB_QUERO.calma }; }
const OFR_PETRO = '<img src="assets/img/inst/pronto/petrobras.png" alt="">'; // o dividendo de exemplo no aviso da cena "Veja seu dinheiro crescer"
const ofrN = (v) => `R$ <span data-ct="${Math.round(v)}">${nf0(v)}</span>`;
// o que a pessoa ganha em cada plano: [ícone, texto, extra]. Ícones cheios, em dois tons: a metade clara (.c) e a escura
const OFR_IC = { cofre: '<path class="c" d="M12 2a9.500 9.500 0 0 0 0 19Z"/><path d="M12 2a9.500 9.500 0 0 1 0 19Z"/><path class="f" d="M12 6.500 16.500 11.500 12 16.500 7.500 11.500Z"/>',
  sobe: '<rect class="c" x="2.500" y="13" width="5" height="8.500" rx="1.700"/><rect x="9.500" y="8" width="5" height="13.500" rx="1.700"/><rect class="c" x="16.500" y="2.500" width="5" height="19" rx="1.700"/>',
  predio: '<path class="c" d="M3 9.500A1.500 1.500 0 0 1 4.500 8H10v13.500H3Z"/><path d="M10 4a1.500 1.500 0 0 1 1.500-1.500h8A1.500 1.500 0 0 1 21 4v17.500H10Z"/><path class="f" d="M13 6.500h2v2h-2Zm3.500 0h2v2h-2ZM13 11h2v2h-2Zm3.500 0h2v2h-2ZM13 15.500h2v2h-2Zm3.500 0h2v2h-2Z"/>', estrela: '<path class="c" d="m10 3.500-2 6.300-6.300 2.200L8 14.200l2 6.300Z"/><path d="m10 3.500 2 6.300 6.300 2.200-6.300 2.200-2 6.300Z"/><path class="c" d="m19 1.800.9 2.500 2.500.9-2.500.9-.9 2.500-.9-2.500-2.500-.9 2.500-.9Z"/><path d="m19.700 16.200.6 1.700 1.700.6-1.700.6-.6 1.700-.6-1.700-1.700-.6 1.700-.6Z"/>', voz: '<path class="c" d="M12 2a4 4 0 0 0-4 4v5a4 4 0 0 0 4 4ZM4.800 10.500h2.400A4.800 4.800 0 0 0 12 16.300v2.300A7.200 7.200 0 0 1 4.800 11.500ZM8 20h4v2H8Z"/><path d="M12 2a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4ZM19.200 10.500h-2.400a4.800 4.800 0 0 1-4.800 5.800v2.300a7.200 7.200 0 0 0 7.200-7.100ZM12 18h1.200v2H16v2h-4Z"/>', papel: '<path class="c" d="M12 2H7a2.500 2.500 0 0 0-2.500 2.500v15A2.500 2.500 0 0 0 7 22h5Z"/><path d="M12 2h2.500l5 5v12.500A2.500 2.500 0 0 1 17 22h-5Z"/><path class="f" d="M8 11.500h8v1.800H8ZM8 15.500h5.500v1.800H8Z"/>' };
const ofrIc = (k) => `<svg class="ofr-ic" viewBox="0 0 24 24" aria-hidden="true">${OFR_IC[k]}</svg>`;
// o anel da Carteira do app (basCtwHtml), que aqui escolhe sozinho uma classe por vez: as partes em vidro listrado, a da vez acesa e o peso dela no centro
function ofrAnel() {
  const v = ofrInveste(), pt = (r, a) => `${(150 + r * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(150 - r * Math.cos(a * Math.PI / 180)).toFixed(1)}`; let a = -135;
  const g = v.map(([, f], k) => { const x = a + 4, y = a + f * 270 - 4, m = (x + y) / 2 * Math.PI / 180, q = y - x > 180 ? 1 : 0; a += f * 270; const d = `M${pt(122, x)}A122 122 0 ${q} 1 ${pt(122, y)}L${pt(84, y)}A84 84 0 ${q} 0 ${pt(84, x)}Z`; return `<g style="--k:${k};--dx:${(Math.sin(m) * 9).toFixed(1)}px;--dy:${(-Math.cos(m) * 9).toFixed(1)}px"><path class="v" d="${d}"/><path class="z" d="${d}"/></g>`; }).join('');
  return `<svg viewBox="0 0 300 262"><defs><linearGradient id="ofr-an-c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#d3e6ff"/><stop offset="1" stop-color="#7fc4ff"/></linearGradient><pattern id="ofr-an-l" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="9" height="9" fill="#fff" fill-opacity=".13"/><path d="M1.500 0v9" stroke="#fff" stroke-opacity=".5" stroke-width="2.200"/></pattern></defs>${g}</svg>${v.map(([n, f], k) => `<span style="--k:${k}"><b>${Math.round(f * 100)}%</b><small>${k === 2 ? 'Fundos' : n}</small></span>`).join('')}`;
}
// o que cada plano dá, em blocos vivos: um desenho que conta a história e uma linha. `w` = a largura toda
const ofrGanhosTit = (id) => (id === 'organizacao' ? 'O mês na sua mão' : `Tudo do ${nomePlano(id === 'completo' ? 'investidor' : 'organizacao')}, e mais`);
function ofrGanhos(id) {
  const N = ofrNums(), nat = esc(primeiroNome()), q = N.q, v = ofrInveste(), t = (c, des, b, sub) => `<li class="${c}"><div class="ds" aria-hidden="true">${des}</div><p><b>${b}</b>${sub ? `<small>${sub}</small>` : ''}</p></li>`;
  const voz = t('voz', `<span class="on">${Array.from({ length: 13 }, (_, i) => `<i style="--k:${i};--h:${[22, 44, 70, 38, 86, 58, 100, 64, 90, 46, 72, 34, 20][i]}%"></i>`).join('')}</span><em>Pode!</em>`, '“Posso gastar?”', 'O Cifrão responde na hora');
  return (id === 'organizacao' ? [
    t('w azul esc', `<span class="cxa">Mercado 50<u></u></span><span class="pi">${basCatIc('Alimentação')}Alimentação<b>R$ 50</b></span>`, 'Anote em segundos', 'Escreva ou fale. Ele separa sozinho'),
    t('lim', '<svg viewBox="0 0 120 66"><path class="f" d="M10 60a50 50 0 0 1 100 0"/><path class="p" d="M10 60a50 50 0 0 1 100 0"/></svg><b>62%</b>', 'Limite do mês', 'Avisa antes de passar'), voz,
    t('w con', [['05', 'Luz', 1], ['10', 'Internet', 1], ['15', 'Aluguel', 0]].map(([d, n, ok], i) => `<span class="${ok ? 'ok' : ''}" style="--k:${i}"><b>${d}</b>${n}<i>${ok ? icn('check') : ''}</i></span>`).join(''), 'Nenhuma conta esquecida', 'Lembrete antes de vencer')]
    : id === 'investidor' ? [
      t('w azul ban', `<span class="fi">${[0, 1].map(() => ofrBancos().concat(ONB_BANCOS.filter((k) => !ofrBancos().includes(k)).slice(0, 4)).map((k) => `<img src="assets/img/inst/pronto/${k}.png" alt="">`).join('')).join('')}</span>`, 'Bancos e cartões', 'Conecte uma vez. Nunca mais digite um gasto'),
      t('pro', `<span class="mo">+ R$ 56,10</span>${[30, 44, 38, 58, 72, 100].map((h, i) => `<i style="--h:${h}%;--k:${i}"></i>`).join('')}`, 'Proventos', 'O que cai, mês a mês'),
      t('son', `<i class="fx"></i><i class="pl"></i>${[18, 34, 47, 60, 72, 84].map((x, i) => `<i class="pt" style="--k:${i};left:${x}%"></i>`).join('')}<div class="ofr-o3" data-tipo="${q[1]}"><img src="${onbImg(q[1])}" alt=""><div class="ob3d"><div class="ob3d-gl"></div></div></div><span class="ofr-px"><i></i></span>`, esc(q[2]), '46% do caminho'),
      t('w inv', `<strong>R$ ${nf0(N.ap)}</strong><span class="ba">${v.map(([, f], k) => `<i style="--f:${f};--k:${k}"></i>`).join('')}</span><span class="le">${v.map(([n], k) => `<em class="k${k}">${k === 2 ? 'Fundos' : n}</em>`).join('')}</span>`, 'Onde investir este mês', 'Pela média do perfil de investidor moderado')]
      : [
        t('w azul nat', `${ofrRosto()}<span class="fa">${N.n ? `${esc(N.n)}, vi` : 'Vi'} o seu mês. Vamos conversar?</span>`, `O ${nat} com você`, 'Uma pessoa de verdade, no seu WhatsApp'),
        t('car', ofrAnel(), 'Carteira pronta', `Montada pelo ${nat}`),
        t('rlt', '<span class="fo b"></span><span class="fo"><b>Relatório</b><i></i><i></i><u></u><i></i></span>', 'Relatório', 'Pronto para a reunião'),
        t('w fam', `<svg viewBox="0 0 320 60" preserveAspectRatio="none">${[40, 120, 200, 280].map((x, k) => `<path d="M${x} 60C${x} 26 160 40 160 0"/><path class="lz2" style="--k:${k}" d="M${x} 60C${x} 26 160 40 160 0"/>`).join('')}</svg><span class="jt"><small>Juntos</small><b>${ofrN(N.patr * 3.4)}</b></span><span class="pe">${[['coracao', 'Mãe'], ['balao', 'Pai'], ['mais', 'Lia'], ['seta', 'Você']].map(([f, n], k) => `<i style="--k:${k}"><img src="assets/img/formas/${f}.webp" alt=""><em>${n}</em></i>`).join('')}</span>`, 'A família junta', `Cada convidado paga só ${famPrecoTxt('completo')} por mês`)]).join('');
}

/* ---------- as cenas ---------- */
// o celular (só na primeira; desenho escolhido pelo Nathan): em cima o total, com os bancos ao vivo no Investidor e "A custo" no Organizador; embaixo, uma linha por coisa que o app faz. O que o plano não inclui fica apagado, com o cadeado e o nome do plano que abre
function ofrCelHtml() {
  const N = ofrNums(), nat = esc(primeiroNome());
  return `<div class="ofr-cel"><div class="ofr-ecra"><i class="ofr-il" aria-hidden="true"></i>
    <div class="ofr-cima"><div class="ofr-alto" data-pc><small>${N.n ? `Oi, ${esc(N.n)}. Você tem` : 'Você tem'}</small><b class="ofr-v">${ofrN(N.patr)}</b><button type="button" class="ofr-zn ofr-av" data-v="investidor" data-min="investidor" tabindex="-1"><span class="ofr-cus">A custo</span><span class="ofr-pil">${OFR_CAD}Ao vivo</span></button></div>
    <button type="button" class="ofr-zn ofr-ics" data-v="investidor" data-min="investidor" data-pc tabindex="-1" aria-label="Bancos conectados"><span class="ofr-in">${ofrBancos().map((k, i) => `<i style="--k:${i}">${instIcone(k)}</i>`).join('')}</span><span class="ofr-cd">${OFR_CAD}${esc(nomePlano('investidor'))}</span></button></div>
    <button type="button" class="ofr-zn ofr-as" data-v="completo" data-min="completo" data-pc tabindex="-1"><span class="ofr-as-t">${ofrRosto()}<span><b>${nat}</b><small>${OFR_CARGO}</small></span></span>
      <span class="ofr-as-f"><b>${N.n ? `${esc(N.n)}, invista` : 'Invista'} assim</b><span class="ofr-cd">${OFR_CAD}${esc(nomePlano('completo'))}</span></span>
      <span class="ofr-as-b">${ofrInveste().map(([, f], k) => `<i style="--f:${f};--k:${k}"></i>`).join('')}</span>
      <span class="ofr-as-l">${ofrInveste().map(([n, , v], k) => `<span class="k${k}"><b>${n}</b><em>R$ ${v}</em></span>`).join('')}</span><small class="ofr-as-x">Exemplo</small></button>
    <div class="ofr-2"><button type="button" class="ofr-zn ofr-mi" data-v="investidor" data-min="investidor" data-pc tabindex="-1"><small>Proventos</small><b>R$ 148</b><span class="bs">${[38, 52, 46, 70, 64, 100].map((h) => `<i style="height:${h}%"></i>`).join('')}</span></button><button type="button" class="ofr-zn ofr-mi" data-v="investidor" data-min="investidor" data-pc tabindex="-1"><small>${esc(N.q[2])}</small><b>46%</b><img src="${onbImg(N.q[1])}" alt=""><span class="ofr-an"><i></i></span></button></div></div></div>`;
}
const OFR_CENAS = {
  planos: () => '<div class="ofr-jan"></div>',
  // o globo de vidro (canvas, ofrGlobo) com os bancos em órbita mandando luz para o total
  bancos: () => `<div class="ofr-gl" aria-hidden="true"><canvas></canvas><span><small>Você tem</small><b>${ofrN(ofrNums().patr)}</b></span></div><div class="ofr-nv" aria-hidden="true"><img src="assets/img/inst/pronto/${ofrBancos()[0]}.png" alt=""><span><b>Caiu na conta</b><small>agora mesmo</small></span><b>+ R$ 320</b></div>`,
  // os cartões dela em leque, com chip e brilho, e as compras saindo deles já separadas
  gastos: () => { const nome = esc((ofrNums().n || 'Você').toUpperCase()), nfc = '<svg class="ofr-nf" viewBox="0 0 24 24"><path d="M7 8c1.500 2.500 1.500 5.500 0 8M11 6c2.300 3.700 2.300 8.300 0 12M15 4c3 5 3 11 0 16"/></svg>';
    return `<div class="ofr-leq" aria-hidden="true"><i class="lz"></i>${ofrBancos().slice(0, 3).reverse().map((k, i) => `<i class="ct ${'abc'[i]}" style="--cc:${instDe(k)[2]}"><img src="assets/img/inst/pronto/${k}.png" alt=""><i class="ofr-ch"></i>${nfc}<b>${nome}</b><em>•••• ${[4821, 7305, 1946][i]}</em><u></u></i>`).join('')}${[['Mercado', 'Alimentação', 214, '#12a36f'], ['Uber', 'Transporte', 38, '#1c3cf0'], ['Farmácia', 'Saúde', 63, '#f0436b']].map(([n, c, v, cor], i) => `<span class="cp" style="--k:${i};--c:${cor}"><i>${basCatIc(c)}</i><span><b>${n}</b><small>${c}</small></span><b>R$ ${v}</b></span>`).join('')}</div>`; },
  // os proventos de cada mês sobem em colunas de vidro e a moeda pula em cima da última
  rende: () => `<div class="ofr-ren" aria-hidden="true"><i class="lz"></i>${[.24, .35, .31, .48, .6, .78, 1].map((h, i) => `<i class="co" style="--k:${i};--h:${h}"><u></u></i>`).join('')}<span class="eu">${bvCif('moeda', '#FFC23D')}</span></div><div class="ofr-nv paga" aria-hidden="true">${OFR_PETRO}<span><b>Petrobras pagou você</b><small>Dividendo, agora mesmo</small></span><b>+ R$ 56,10</b></div>`,
  // o caminho dos sonhos: cada um no mês em que chega. Do Investidor para cima (basPago), ela guarda mais e o dela anda para mais perto; a conta é simples, sem rendimento
  sonho: () => ofrCaminho(false), sonhos: () => ofrCaminho(true),
  // o Cifrão de verdade (cifrao.js), a pergunta e a resposta
  // como na conversa do app: ele fica em pé atrás do cartão de vidro da resposta
  ia: () => { const N = ofrNums(), pode = N.sobra > 200; return `<div class="ofr-con" aria-hidden="true"><i class="lz"></i><p class="q">Posso gastar R$ 200 hoje?</p><span class="eu">${bvCif('cifrao', '#FFFFFF')}</span><div class="r"><span class="dg"><i></i><i></i><i></i></span><span class="tx"><b>${pode ? 'Pode, sim!' : 'Melhor esperar.'}</b>${pode ? `Ainda sobram <em>R$ ${nf0(N.sobra - 200)}</em> este mês.` : 'Passa do limite do mês.'}</span><span class="ba"><i style="--f:${Math.min(1, (N.gasto + 200) / N.lim).toFixed(2)}"></i></span></div></div>`; },
  nathan: () => { const N = ofrNums(); return `<div class="ofr-nat" aria-hidden="true"><i class="lz"></i><i class="ob"><b></b></i><i class="ob o2"><b></b></i><span class="ft">${ofrRosto()}</span>${[['cofre', 'Renda fixa', '#2f55ff'], ['sobe', 'Renda variável', '#12a36f']].map(([ic, n, c], k) => `<span class="tg t${k}" style="--k:${k};--c:${c}"><span><i>${ofrIc(ic)}</i>${n}</span></span>`).join('')}<span class="nm"><svg viewBox="0 0 24 24"><path class="s" d="m12 1.800 2.700 2.100 3.400-.3 1 3.200 2.900 1.800-1.100 3.200 1.100 3.200-2.900 1.800-1 3.200-3.400-.3-2.700 2.100-2.700-2.100-3.400.3-1-3.200L2 15l1.100-3.200L2 8.600l2.900-1.800 1-3.200 3.400.3Z"/><path class="v" d="m8 11.900 2.800 2.800L16 9.300"/></svg>${OFR_CARGO}</span><p class="r">${N.n ? `${esc(N.n)}, invista` : 'Invista'} em<br><b>renda fixa</b> este mês</p></div>`; },
};
function ofrCaminho(mais) {
  const N = ofrNums(), [oi] = ofrOutro(), m2 = Math.round(N.ap * 1.4 / 10) * 10, perto = Math.ceil(24 * N.ap / m2), antes = 24 - perto, par = (a, b) => (mais ? `<span class="tr"><i>${a}</i><i>${b}</i></span>` : a);
  return `<div class="ofr-cam${mais ? ' mais' : ''}" aria-hidden="true"><i class="lz"></i><svg viewBox="0 0 344 200" preserveAspectRatio="none"><defs><linearGradient id="ofr-cam-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d9dff" stop-opacity=".6"/><stop offset="1" stop-color="#2447ff" stop-opacity="0"/></linearGradient></defs><path class="ar" d="M0 176C120 160 220 118 344 40V200H0Z"/><path class="li" d="M0 176C120 160 220 118 344 40"/></svg>
    <span class="pt a"><img src="${onbImg(oi)}" alt=""></span><span class="pt eu"><img src="${onbImg(N.q[1])}" alt=""></span>
    <div class="ca"><p><small>Guardando por mês</small><b>${par(`R$ ${nf0(N.ap)}`, `R$ ${nf0(m2)}`)}</b></p><p><small>${esc(N.q[2])}</small><b>${par(ofrMes(24), ofrMes(perto))}</b></p>${mais ? `<i class="re"><u></u></i><em>${antes} meses antes</em>` : ''}</div></div>`;
}
// o globo: esfera de vidro com continentes em pontos girando e os bancos em duas órbitas cruzadas, cada um com o seu rastro. Tudo num canvas só, porque o Safari perde a máscara dos ícones em peças que giram em 3D. O canvas passa GF px da cena em cima e embaixo, para o brilho nunca ser cortado. Para sozinho quando a cena sai
let OFR_TERRA = null;
function ofrGlobo(cn) {
  const cv = cn.querySelector('canvas'), g = cv.getContext('2d'), GF = 60, W = cn.clientWidth, H = cn.clientHeight + GF * 2, k = Math.min(3, devicePixelRatio || 1), calmo = onbCalmo(); if (!g || cv._on || !W) return; cv._on = 1; cv.width = W * k; cv.height = H * k;
  const R = Math.min(W * .265, (H - GF * 2 - 70) * .375, 122), cx = W / 2, cy = GF + (H - GF * 2 - 72) * .5 + 6, OA = R * 1.52, OB = R; { const tx = cn.querySelector('.ofr-gl > span'), z = Math.min(1, R / 98); tx.style.scale = z; tx.style.top = `${cy - GF}px`; }
  if (!OFR_TERRA) { const t = (x, y, z) => Math.sin(3.4 * x + 1.6 * Math.sin(5.1 * z)) + Math.sin(4.2 * z + 1.4 * Math.sin(4.6 * y)) + .8 * Math.sin(5.3 * y + 2 * Math.sin(3.9 * x)) > .6; OFR_TERRA = []; for (let i = 0; i < 2600; i++) { const y = 1 - i / 1299.5, r = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996, x = Math.cos(a) * r, z = Math.sin(a) * r; if (t(x, y, z)) OFR_TERRA.push(x, y, z); } }
  // cada banco com a sombra já pintada (sombra por quadro pesa no celular)
  const pl = cv._pl = cv._pl || ofrBancos().concat(ONB_BANCOS.filter((b) => !ofrBancos().includes(b))).slice(0, 6).map((id) => { const c = document.createElement('canvas'), m = new Image(); c.width = c.height = 256; m.onload = () => { const x = c.getContext('2d'), f = () => { x.beginPath(); x.moveTo(80, 28); x.arcTo(220, 28, 220, 220, 52); x.arcTo(220, 220, 28, 220, 52); x.arcTo(28, 220, 28, 28, 52); x.arcTo(28, 28, 220, 28, 52); x.closePath(); }; x.save(); x.shadowColor = 'rgba(0,0,40,.75)'; x.shadowBlur = 26; x.shadowOffsetY = 14; f(); x.fillStyle = '#0a1787'; x.fill(); x.restore(); x.save(); f(); x.clip(); x.drawImage(m, 28, 28, 192, 192); x.restore(); f(); x.lineWidth = 3; x.strokeStyle = 'rgba(255,255,255,.34)'; x.stroke(); if (calmo) pinta(2000); }; m.src = `assets/img/inst/pronto/${id}.png`; return c; });
  const rad = (x, y, a, b, L) => { const q = g.createRadialGradient(x, y, a, x, y, b); L.forEach(([p, c]) => q.addColorStop(p, c)); return q; }, bola = (x, y, r, f) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = f; g.fill(); }, RH = Math.min(R * 2, cy - 2, H - cy - 2);
  const halo = rad(cx, cy, R * .7, RH, [[0, 'rgba(110,150,255,.8)'], [.3, 'rgba(70,105,255,.36)'], [.62, 'rgba(45,80,255,.11)'], [1, 'rgba(30,60,255,0)']]), corpo = rad(cx - R * .3, cy - R * .45, R * .06, R * 1.75, [[0, '#8fb0ff'], [.24, '#3a60ff'], [.52, '#1428d8'], [.8, '#070f6e'], [1, '#03083c']]), miolo = rad(cx, cy, R * .1, R * .86, [[0, 'rgba(7,16,110,.74)'], [.6, 'rgba(10,22,140,.4)'], [1, 'rgba(10,22,140,0)']]), lx = cx - R * .38, ly = cy - R * .6, lr = R * .56, luz = rad(lx, ly, 0, lr, [[0, 'rgba(255,255,255,.66)'], [.4, 'rgba(220,232,255,.2)'], [1, 'rgba(255,255,255,0)']]), borda = rad(cx, cy, R * .78, R, [[0, 'rgba(150,190,255,0)'], [.72, 'rgba(120,165,255,.18)'], [1, 'rgba(214,230,255,.9)']]);
  // duas órbitas cruzadas: uma sobe para a direita, a outra para a esquerda
  const IN = [-.5, .5], em = (o, a, q = 1) => { const x = Math.cos(a) * OA * q, y = Math.sin(a) * OB * q, c = Math.cos(IN[o]), n = Math.sin(IN[o]); return [cx + x * c - y * n, cy + x * n + y * c]; };
  const orbita = (o, de, ate, a) => { g.beginPath(); g.ellipse(cx, cy, OA, OB, IN[o], de, ate); g.lineWidth = 1.2; g.strokeStyle = `rgba(165,195,255,${a})`; g.stroke(); };
  const rastro = (b, frente) => { for (let i = 0; i < 9; i++) { const d = b.a - i * .085, m = d - .0425; if ((Math.sin(m) >= 0) !== frente) continue; g.beginPath(); g.ellipse(cx, cy, OA, OB, IN[b.o], d - .09, d); g.lineWidth = 3.6 - i * .3; g.strokeStyle = `rgba(205,222,255,${(1 - i / 9) * .85 * b.q})`; g.stroke(); } };
  const banco = (b) => { const l = Math.max(48, R * .62) * b.e; g.globalAlpha = b.op; g.drawImage(b.c, b.x - l / 2, b.y - l / 2, l, l); g.globalAlpha = 1; };
  const pinta = (ms) => {
    const t = ms / 1000, ent = calmo ? 1 : Math.min(1, t / 1.1), sai = 1 - Math.pow(1 - ent, 3); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, W, H); bola(cx, cy, RH, halo);
    const B = pl.map((c, i) => { const o = i % 2, a = t * .3 + (i >> 1) * 2.0944 + (o ? 2 : 0) + (1 - sai) * 2.6, z = Math.sin(a), q = calmo ? 1 : Math.min(1, Math.max(0, (t - .2 - i * .1) / .55)), p = 1 + 2.7 * Math.pow(q - 1, 3) + 1.7 * Math.pow(q - 1, 2), [x, y] = em(o, a, .4 + .6 * sai); return { c, o, a, z, q, x, y, e: Math.max(.01, (.86 + z * .16) * p), op: z < 0 ? .8 + z * .18 : 1 }; }).sort((a, b) => a.z - b.z);
    for (const o of [0, 1]) orbita(o, Math.PI, 6.2832, .22); B.forEach((b) => rastro(b, false)); B.filter((b) => b.z < 0).forEach(banco); bola(cx, cy, R, corpo);
    const c = Math.cos(t * .32), n = Math.sin(t * .32), T = OFR_TERRA, e = R / 90; for (const f of [0, 1]) for (let v = 0; v < 4; v++) { g.beginPath(); for (let i = 0; i < T.length; i += 3) { const x = T[i] * c - T[i + 2] * n, z0 = T[i] * n + T[i + 2] * c, y = T[i + 1] * .94 - z0 * .34, z = T[i + 1] * .34 + z0 * .94; if ((z > 0) !== !!f) continue; const w = Math.min(3, Math.abs(z) * 4 | 0); if (w !== v) continue; const r = (f ? .7 + z * .75 : .6) * e; g.rect(cx + x * R * .985 - r, cy - y * R * .985 - r, r * 2, r * 2); } g.fillStyle = f ? `rgba(214,229,255,${.3 + v * .2})` : `rgba(150,185,255,${.05 + v * .03})`; g.fill(); }
    bola(cx, cy, R, miolo); bola(cx, cy, R, borda); bola(lx, ly, lr, luz);
    for (const o of [0, 1]) orbita(o, 0, Math.PI, .5); B.forEach((b) => rastro(b, true)); B.filter((b) => b.z >= 0).forEach(banco);
  };
  if (calmo) { pinta(2000); return void (cv._on = 0); } const t0 = performance.now(); let u = 0; const q = (a) => { if (!cv.isConnected || !cn.classList.contains('on')) return void (cv._on = 0); if (a - u > 24) { u = a; pinta(Math.max(0, a - t0)); } requestAnimationFrame(q); }; requestAnimationFrame(q);
}
// o objeto 3D do que ela quer (o mesmo do app, sonhos-3d.js), virando de um lado para o outro; sem WebGL fica a imagem
function ofrObjeto(li) {
  const x = li.querySelector('.ofr-o3'); if (!x || x.dataset.on || onbCalmo() || typeof o3Ligar !== 'function') return; x.dataset.on = 1; x.dataset.o3m = '1'; // sem os gestos do app: aqui o dedo rola a página
  try { if (O3) O3.tipo = ''; o3Ligar(x, x.dataset.tipo, () => {}); } catch (e) { return; }
  const t0 = performance.now(), q = (a) => { if (!x.isConnected) { if (O3) { O3.gesto.ativo = false; } return; } if (O3 && x.contains(O3.host)) { O3.gesto.ativo = true; O3.gesto.x = .06; O3.gesto.y = Math.sin((a - t0) / 1500) * .75; } requestAnimationFrame(q); }; requestAnimationFrame(q);
}
// nas lojas, pergunta à loja; no site, confere a assinatura no servidor
async function ofrRestaura() {
  if (naLoja()) { await lojaRestaurar(); if (!semPlano()) ofrFecha(); return; }
  try { if (Store.mode !== 'local') S.assinatura = await Store.lerAssinatura(S.user); } catch (e) { return toast('Não deu para restaurar agora. Tente de novo.'); }
  if (semPlano()) return toast('Nenhuma assinatura encontrada nesta conta.'); toast('Assinatura restaurada.'); ofrFecha(); render();
}
// o seletor dos planos com a lente de vidro da barra de abas (GlassTabs, onda-lib.js): tocar faz a escolha viajar inchada e entortando os nomes; segurar e arrastar a leva com o dedo. É esta e não a do vidro.js porque compila em segundo plano (a outra segurava a tela por segundos)
function ofrLente(seg, pista = '#22307a') {
  if (onbCalmo() || !window.OndaLib) return; const st = OndaLib.glassEngineState(); if (!seg || !seg.isConnected || st === 'none') return; if (st === 'building') return void setTimeout(ofrLente, 250, seg, pista);
  const i = seg.querySelector(':scope > i'), L = OndaLib.ligaLente(seg, { itens: 'button', escolhido: () => seg.querySelector('[aria-checked="true"]'), marca: () => i, fundo: (x, w, h) => { x.fillStyle = pista; x.fillRect(0, 0, w, h); }, cores: () => ({ cor: '#ffffff', pista, texto: '#5476ff' }) });
  if (L) { seg._lente = L; seg.classList.add('vidro'); L.aquece(); }
}
// tranca e destranca as partes conforme o plano. Devolve quantas abriram
function ofrPlano(raiz, id) {
  let k = 0; raiz.querySelectorAll('[data-min]').forEach((x) => { const fora = ofrRank(x.dataset.min) > ofrRank(id), antes = x.classList.contains('fora'); x.classList.toggle('fora', fora); x.classList.toggle('sel', x.dataset.min === id); x.style.setProperty('--d', `${antes && !fora ? k++ * 140 : 0}ms`); }); return k;
}
function ofrConta(el) { const fim = +el.dataset.ct, t0 = performance.now(), v = (el._v = (el._v || 0) + 1); const q = (t) => { if (el._v !== v || !el.isConnected) return; const p = Math.min(1, Math.max(0, (t - t0) / 1100)); el.textContent = nf0(fim * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(q); }; requestAnimationFrame(q); }
/* O computador (o SaaS): um notebook que passeia pelas páginas de verdade, cada uma com os seus quadros no lugar em que ficam no painel: Início, Gastos, Carteira e Sonhos, que fica mais tempo.
   O cartão azul protagonista é um só (`.ct`): muda de lugar e de forma de uma página para a outra e vira o patrimônio, a maior bolha, a carteira e o caminho dos sonhos. Mudou o painel? Confira com assets/img/pc. */
const OFR_PC_MENU = [['casa', 'Início'], ['carteira', 'Dinheiro'], ['barras', 'Investir'], ['bandeira', 'Sonhos'], ['relatorio', 'Relatório']], OFR_PC_TEMPO = [3800, 3800, 3800, 6400];
const OFR_PC_BOLHAS = [['Alimentação', 16.8, 6.6, 5.3, 1], ['Transporte', 3.4, 4.4, 4.4], ['Lazer', 1.9, 9.4, 4.8], ['Saúde', 5, 14, 3.4], ['Compras', 15.8, 12.8, 4]];
const ofrMes = (n) => { const d = new Date(NOW_Y, NOW_M + n, 1); return `${MES[d.getMonth()].toLowerCase()} de ${d.getFullYear()}`; };
const ofrOutro = () => (ofrNums().q[1] === 'viagem' ? ['imovel', 'Sua casa'] : ['viagem', 'Viagem']); // o sonho que acompanha o dela nos desenhos
function ofrPc() {
  const N = ofrNums(), R = (v) => `R$ ${nf0(v)}`, [oi, on] = ofrOutro(), eu = esc(N.q[2]), I = ofrInveste(), y = (x) => 130 - 72 * Math.pow(x / 463, 1.25), C = 264;
  const cd = (x, t, w, h, c, html) => `<div class="cd ${c}" style="left:${x}em;top:${t}em;width:${w}em;height:${h}em">${html}</div>`, pg = (k, t, bt, html) => `<div class="pg k${k}"><strong>${t}</strong>${bt}${html}</div>`, ba = (f) => `<i class="ba"><u style="width:${f}%"></u></i>`;
  const cam = Array.from({ length: 24 }, (_, i) => `${i * 20.2} ${y(i * 20.2).toFixed(1)}`).join('L'), so = (x, img, n, q, g) => `<i class="so2${g ? ' g' : ''}" style="left:${x / 10}em;top:${(y(x) / 10).toFixed(2)}em"><img src="${onbImg(img)}" alt=""><b>${n}</b><small>${ofrMes(q)}</small></i>`;
  const sonho = (x, img, n, v, f) => cd(x, 22.4, 22.5, 6.8, 'sn', `<img src="${onbImg(img)}" alt=""><span><b>${n}</b><em>${v}</em>${ba(f)}</span>`);
  return `<div class="ofr-pc" aria-hidden="true" data-k="0"><p class="lg">${['O mês inteiro numa tela só', 'Para onde foi cada real', 'Onde pôr o próximo aporte', 'Cada sonho no mês em que chega'].map((t, k) => `<span class="k${k}">${t}</span>`).join('')}</p><i class="ha"></i><div class="nb"><div class="tp"><div class="te"><header><b>cifrão</b><i class="bu">${icn('lupa')}</i><span><i></i><i></i><em></em></span></header>
    <nav><u></u>${OFR_PC_MENU.map(([ic, n]) => `<span>${icn(ic)}<small>${n}</small></span>`).join('')}</nav>
    <div class="fo">
      ${pg(0, `${R(N.ap)} livres para investir`, '<i class="bt"></i>', cd(30.9, 5.2, 15.4, 16, 'ob', `<svg viewBox="0 0 120 104"><path d="M26 92a48 48 0 1 1 68 0"/><path class="p" d="M26 92a48 48 0 1 1 68 0"/></svg><img src="${onbImg(N.q[1])}" alt=""><b>46%</b><small>${eu}</small>`)
        + cd(0, 22.4, 46.3, 6.4, 'kp', [['Poupança', `${Math.round(N.ap / (N.lim + N.ap) * 100)}%`], ['Limite do mês', '62%', 62], ['Meta de aportes', '80%', 80], ['Proventos', 'R$ 148']].map(([a, b, f]) => `<span><small>${a}</small><b>${b}</b>${f ? ba(f) : ''}</span>`).join('')) + cd(0, 30, 22.5, 8, '', '') + cd(23.8, 30, 22.5, 8, '', ''))}
      ${pg(1, 'Gastos', '<i class="bt az">+ Novo gasto</i>', cd(0, 5.2, 22.5, 18, 'bo', `<small>Para onde foi</small>${OFR_PC_BOLHAS.map(([n, x, t, d, c], i) => `<i class="${c ? 'c' : ''}" style="--i:${i};left:${x}em;top:${t}em;width:${d}em;height:${d}em">${basCatIc(n)}</i>`).join('')}`)
        + cd(23.8, 5.2, 22.5, 18, 'co', `<small>Contas do mês</small>${[['Aluguel', 1.4, 4, 8, 12.6, 1], ['Luz', 10, 4, 5.3, 6, 1], ['Água', 15.9, 4, 5.2, 6, 1], ['Academia', 10, 10.6, 11.1, 6]].map(([n, x, t, w, h, ok], i) => `<i class="${ok ? 'ok' : ''}" style="--i:${i};left:${x}em;top:${t}em;width:${w}em;height:${h}em"><u></u><b>${n}</b></i>`).join('')}`)
        + cd(0, 24.4, 22.5, 9, 'an', [72, 40, 88].map((f) => `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16"/><circle class="p" cx="20" cy="20" r="16" stroke-dasharray="${f} 101"/></svg>`).join('')) + cd(23.8, 24.4, 22.5, 9, 'ca', Array.from({ length: 14 }, (_, i) => `<i style="--o:${[.2, .5, 0, .8, .3, 0, .6, .15, .9, .4, 0, .55, .25, .7][i]}"></i>`).join('')))}
      ${pg(2, 'Carteira', '<i class="bt"></i>', cd(17.7, 5.2, 28.6, 13.6, 'iv', `<small>Onde investir <b>${R(N.ap)}</b></small><span>${I.map(([n, f, v], k) => `<i style="--i:${k};flex:${Math.max(.36, f)}"><em>${k === 2 ? 'Fundos' : n}</em><b>R$ ${v}</b></i>`).join('')}</span>`) + cd(17.7, 20, 28.6, 13, 'pv', `<small>Proventos</small><span>${[30, 44, 38, 58, 50, 72, 64, 100].map((h, i) => `<i style="--i:${i};height:${h}%"></i>`).join('')}</span>`))}
      ${pg(3, 'Sonhos', '<i class="bt az">+ Novo sonho</i>', sonho(0, oi, on, 'No ritmo', 72) + sonho(23.8, N.q[1], eu, 'No ritmo', 46))}
      <div class="ct"><svg width="0" height="0"><defs><pattern id="ofr-pc-p" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.500" cy="4.500" r="1.200" fill="#fff"/></pattern></defs></svg>
        <div class="h k0"><small>Patrimônio</small><strong>${R(N.patr)}</strong><svg viewBox="0 0 296 160"><path class="ar" d="M0 134C70 126 96 98 146 90S226 62 268 40V160H0Z"/><path class="li" d="M0 134C70 126 96 98 146 90S226 62 268 40"/></svg><i class="fi"></i></div>
        <div class="h k1">${icn('casa')}<b>Casa</b><small>45%</small></div>
        <div class="h k2"><svg viewBox="0 0 120 120">${I.map(([, f], k) => { const d = I.slice(0, k).reduce((a, q) => a + q[1], 0); return `<circle class="a${k}" cx="60" cy="60" r="42" stroke-dasharray="${(f * C - 5).toFixed(1)} ${C}" stroke-dashoffset="${(-d * C).toFixed(1)}"/>`; }).join('')}</svg><small>Total hoje</small><strong>${R(N.patr)}</strong>${I.map(([n, f], k) => `<p class="a${k}"><i></i>${k === 2 ? 'Fundos' : n}<b>${Math.round(f * 100)}%</b></p>`).join('')}</div>
        <div class="h k3"><small>O seu caminho</small><strong>${eu} chega em ${ofrMes(24)}</strong><svg viewBox="0 0 463 160"><path class="ar" d="M${cam}V160H0Z"/><path class="li" d="M${cam}"/></svg>${so(150, oi, on, 8)}${so(384, N.q[1], eu, 24, 1)}</div></div></div>
    <svg class="cu" viewBox="0 0 24 24"><path d="M5 3l14 8.500-6.200 1.300-3.300 5.700Z"/></svg><i class="rf"></i></div></div><div class="bs"><i class="te2"></i><i class="tr"></i></div></div></div>`;
}
// o passeio: a seta escolhe a aba e o data-k leva o resto (menu, câmera, quadros) pelo CSS. Só anda à vista
function ofrPcLiga(pc) {
  if (!pc || pc.dataset.on) return; pc.dataset.on = 1; const nav = pc.querySelector('nav'), cu = pc.querySelector('.cu'), PASSO = 200, VAI = 400; let k = 0, t = 0, visto = false;
  const vai = (n) => { k = n; pc.dataset.k = n; nav.style.setProperty('--m', n); nav.querySelectorAll('span').forEach((s, i) => s.classList.toggle('on', i === n)); };
  vai(0); if (onbCalmo()) return void pc.classList.add('foi', 'calmo'); cu.addEventListener('animationend', () => cu.classList.remove('to'));
  const olho = new IntersectionObserver((L) => { visto = L[L.length - 1].isIntersecting; if (visto) pc.classList.add('foi'); }, { threshold: .25 }); olho.observe(pc);
  const rel = setInterval(() => { if (!pc.isConnected) { clearInterval(rel); return olho.disconnect(); } if (!visto || document.hidden) return; t += PASSO; const fim = OFR_PC_TEMPO[k]; if (t === fim - VAI) { cu.style.setProperty('--m', (k + 1) % 4); cu.classList.add('to'); } if (t >= fim) { t = 0; vai((k + 1) % 4); } }, PASSO);
}

/* ---------- a tela ---------- */
const ofrMesDe = (id, anual) => (anual ? precoAnual(id) / 12 : precoPlano(id));
// põe a oferta em `host`; `fim(plano)` recebe a escolha ('gratis' = fechou no X)
function ofrPoe(host, fim) {
  if (typeof apcOferta === 'function' && apcPc()) return apcOferta(host, fim); // computador: os três planos lado a lado (src/saas/anuncio-pc.js)
  const paga = S.profile && S.screen === 'app' && Store.mode !== 'local' && !S.isAdmin && !tgAtivo() && planoAtual() !== 'gratis' ? planoAtual() : ''; // o plano que ela já paga
  const o = ofrO(), largo = onbLargo(), R$ = (v) => brlP(v).replace(/\u00a0/g, ' '); o.plano = o.plano || 'investidor'; if (o.anual == null) o.anual = true;
  const legal = `<nav class="ofr-lg" aria-label="Mais opções"><button type="button" data-f="restaura">Restaurar compra</button><button type="button" data-f="termos">Termos</button><button type="button" data-f="termos">Privacidade</button></nav>`; let cel = null;
  const d = document.createElement('div'); d.className = 'ofr'; d.innerHTML = `<div class="ofr-rola"><section class="ofr-palco" aria-label="O que o Cifrão faz por você"><header class="ofr-topo"><button type="button" class="ofr-x" data-f="gratis" aria-label="Fechar">${icn('x')}</button><div class="ofr-pts" role="tablist" aria-label="Cenas"></div><button type="button" data-f="conta" aria-label="Sua conta" aria-haspopup="menu" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.200" r="4"/><path d="M4.500 19.400c0-3.700 3.300-6 7.500-6s7.500 2.300 7.500 6v.6h-15z"/></svg></button></header><h2 class="ofr-leg" aria-live="polite"></h2><div class="ofr-pal"></div></section>
    <section class="ofr-gn"><span class="ofr-tag"></span><h3></h3><ul></ul></section>
    <button type="button" class="ofr-cx" data-v="investidor"><span class="ofr-so">${OFR_CAD}<span></span></span><b>No computador também</b>${ofrPc()}</button>
    ${legal}<p class="ofr-ex">Os valores das cenas são exemplos.</p></div>
    <section class="ofr-folha" aria-label="Escolha o seu plano"><div class="ofr-seg" role="radiogroup" aria-label="Plano"><i aria-hidden="true" data-lente-fora></i>${OFR_PLANOS.map((id) => `<button type="button" role="radio" data-v="${id}">${esc(nomePlano(id))}</button>`).join('')}</div>
      <div class="ofr-per" role="radiogroup" aria-label="Pagamento"><button type="button" role="radio" data-p="0"><span>Mensal</span><b></b></button><button type="button" role="radio" data-p="1"><span>Anual <em>2 meses grátis</em></span><b></b></button></div>
      <button type="button" class="ofr-ok" data-f="ok"><span></span>${icn('seta_d')}</button><p class="ofr-n" aria-live="polite"></p><button type="button" class="ofr-tem" data-f="convite">Tenho um convite</button><form class="ofr-cv2" hidden><input name="cod" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="9" enterkeyhint="done" placeholder="Código do convite" aria-label="Código do convite"><button>Usar</button></form></section>`;
  const q = (s) => d.querySelector(s), rola = q('.ofr-rola'), folha = q('.ofr-folha'), pal = q('.ofr-pal'); if (largo) { q('.ofr-leg').before(q('.ofr-pts')); d.append(q('.ofr-topo')); } host.append(d); // no celular o topo (X, barrinhas e conta) sobe com a página
  const mede = () => { if (!largo) d.style.setProperty('--folha', `${folha.offsetHeight}px`); }; mede(); new ResizeObserver(mede).observe(folha);
  let aba = '', mexeu = 0, trava = 0; const lista = () => OFR_ABAS[o.plano], teste = () => o.plano === 'investidor' && !!o.anual && tgMostra();
  const cena = (k) => pal.querySelector(`[data-c="${k}"]`) || (() => { const x = document.createElement('div'); x.className = 'ofr-cn'; x.dataset.c = k; x.innerHTML = OFR_CENAS[k](); pal.append(x); if (k === 'planos') { if (!cel) { const t = document.createElement('div'); t.innerHTML = ofrCelHtml(); cel = t.firstElementChild; ofrPlano(cel, 'gratis'); } x.firstElementChild.append(cel); } return x; })();
  const vai = (k, dela) => {
    if (dela) { mexeu = 1; onbSom('dente', lista().indexOf(k)); onbVibra(5); } const L = lista(), i = L.indexOf(k), t = q('.ofr-leg');
    q('.ofr-pts').querySelectorAll('button').forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.classList.toggle('foi', j < i); }); d.classList.toggle('dela', !!mexeu); const novoT = t.textContent !== ofrTit(k); t.textContent = ofrTit(k); if (novoT && !onbCalmo()) t.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 460, easing: ONB_CURVA }); if (k === aba) return; aba = k; const x = cena(k); void x.offsetWidth;
    pal.querySelectorAll('.ofr-cn').forEach((y) => { y.style.setProperty('--x', L.indexOf(y.dataset.c) < i ? -1 : 1); y.classList.toggle('on', y === x); }); if (!onbCalmo()) x.querySelectorAll('[data-ct]').forEach(ofrConta); if (k === 'bancos') ofrGlobo(x);
  };
  const anoDe = (id) => !!(id === 'organizacao' ? o.anoOrg : o.anual); // o Organizador abre no mensal: o anual dele não tem desconto
  const muda = (id, dela) => {
    const antes = o.plano, novo = antes !== id || !q('.ofr-pts button'); o.plano = id; const an = anoDe(id), tt = teste(), nome = nomePlano(id), abriu = cel ? ofrPlano(cel, id) : 0;
    q('.ofr-seg').style.setProperty('--i', OFR_PLANOS.indexOf(id)); d.querySelectorAll('.ofr-seg button').forEach((b) => b.setAttribute('aria-checked', b.dataset.v === id)); if (q('.ofr-seg')._lente) q('.ofr-seg')._lente.sync(true);
    d.querySelectorAll('.ofr-per button').forEach((b) => { const a = b.dataset.p === '1'; b.setAttribute('aria-checked', a === an); b.querySelector('b').textContent = a && !descAnual(id) ? `${R$(precoAnual(id))}/ano` : `${R$(ofrMesDe(id, a))}/mês`; const em = b.querySelector('em'); if (em) em.hidden = !descAnual(id); });
    const desce = paga && ofrRank(id) < ofrRank(paga); q('.ofr-ok span').textContent = id === paga ? 'Este já é o seu plano' : desce ? `Mudar para o ${nome}` : tt ? `Começar ${CFG.testeDias} dias grátis` : `Assinar ${id === 'completo' ? 'a' : 'o'} ${nome}`;
    q('.ofr-n').textContent = id === paga ? 'Tudo isto já está aberto para você.' : tt ? (naLoja() ? `Depois, ${R$(precoAnual(id))} por ano. Cancele antes e não paga.` : `Depois, ${R$(precoAnual(id))} por ano, se quiser.`) : an ? `${R$(precoAnual(id))} por ano, num pagamento só.` : `${R$(precoPlano(id))} por mês. Cancele quando quiser.`;
    q('.ofr-tag').textContent = id === paga ? 'O seu plano de hoje' : desce ? 'O que continua com você' : tt ? `${CFG.testeDias} dias grátis para testar tudo` : id === 'completo' ? `O Cifrão e o ${primeiroNome()}` : 'O que você destrava';
    const cx = q('.ofr-cx'), tem = ofrRank(id) >= ofrRank('investidor'); cx.classList.toggle('preso', !tem); q('.ofr-so > span').textContent = tem ? `Incluso ${id === 'completo' ? 'na' : 'no'} ${nome}` : `A partir do ${nomePlano('investidor')}`;
    if (novo) { q('.ofr-pts').innerHTML = lista().map((k) => `<button type="button" role="tab" data-aba="${k}" aria-label="${esc(ofrTit(k))}"><i><u></u></i></button>`).join(''); q('.ofr-gn h3').textContent = ofrGanhosTit(id); q('.ofr-gn ul').innerHTML = ofrGanhos(id); ve(); }
    if (dela && antes !== id) { mexeu = 1; onbSom(abriu ? 'cadeado' : 'cor'); onbVibra(8); rola.scrollTo({ top: 0, behavior: onbCalmo() ? 'auto' : 'smooth' }); vai('planos'); } else if (dela) vai('planos', true); else if (novo && aba) vai(aba);
  };
  setTimeout(ofrLente, 900, q('.ofr-seg'));
  setTimeout(() => { if (!d.isConnected || !window.LiquidGlass) return; vidroListaPrepara(q('[data-f="conta"]'), OFR_VIDRO); LiquidGlass.ligar(q('.ofr-x'), { tint: OFR_VIDRO.tinta, backdrop: OFR_VIDRO.raiz, optics: { mirror: 0 } }); }, 1300); // o X e a pessoa em vidro, depois da entrada
  // os benefícios entram um a um quando aparecem na tela
  const olho = new IntersectionObserver((L) => L.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('viu'); if (e.target.matches('.son')) ofrObjeto(e.target); if (e.target.matches('.ofr-cx')) ofrPcLiga(e.target.querySelector('.ofr-pc')); if (!onbCalmo()) e.target.querySelectorAll('[data-ct]').forEach(ofrConta); olho.unobserve(e.target); } }), { root: rola, rootMargin: '0px 0px -8% 0px' }), ve = () => d.querySelectorAll('.ofr-gn li:not(.viu), .ofr-cx:not(.viu)').forEach((x) => (onbCalmo() ? (x.classList.add('viu'), x.matches('.ofr-cx') && ofrPcLiga(x.querySelector('.ofr-pc'))) : olho.observe(x)));
  // o celular entra trancado e as partes do plano abrem à vista dela
  cena('planos'); muda(o.plano); ofrPlano(cel, 'gratis'); vai('planos'); trava = setTimeout(() => { if (d.isConnected && ofrPlano(cel, o.plano)) { onbSom('cadeado'); onbVibra(10); } }, onbCalmo() ? 0 : 900);
  if (!onbCalmo()) {
    folha.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 760, easing: ONB_CURVA }); [q('.ofr-pts'), q('.ofr-leg'), q('.ofr-gn')].forEach((x, i) => x.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 640, delay: 320 + i * 80, easing: ONB_CURVA, fill: 'backwards' }));
  }
  // a barrinha de cima enche e chama a próxima cena; para quando a pessoa mexe, rola ou abre outra tela
  d.addEventListener('animationend', (e) => { if (e.animationName !== 'ofr-tempo' || mexeu || !d.isConnected) return; const l = lista(); vai(l[(l.indexOf(aba) + 1) % l.length]); });
  rola.addEventListener('scroll', () => d.classList.toggle('para', rola.scrollTop > 30), { passive: true });
  let x0 = null, y0 = 0; const palco = q('.ofr-palco'); palco.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; }); palco.addEventListener('pointerup', (e) => { if (x0 == null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(e.clientY - y0) * 1.4) { const l = lista(); vai(l[(l.indexOf(aba) + (dx < 0 ? 1 : -1) + l.length) % l.length], true); } x0 = null; });
  // convite: 8 letras juntam à família (confirmado depois da conta, que é quando o servidor confere); 6 letras dizem quem indicou
  const tem = q('.ofr-tem'), fo = q('.ofr-cv2'), guardado = (t) => { d.querySelectorAll('.ofr-tem').forEach((x) => { x.classList.add('ok'); x.textContent = t; x.hidden = false; }); fo.hidden = true; };
  try { if (sessionStorage.getItem('fp:famConvite')) guardado('Família guardada'); else if (sessionStorage.getItem('fp:ind')) guardado('Indicação guardada'); } catch (e) { /* ignora */ }
  fo.addEventListener('submit', (e) => { e.preventDefault(); const cod = fo.elements.cod.value.toUpperCase().replace(/[^A-Z0-9]/g, ''), fam = /^[A-HJKMNP-Z2-9]{8}$/.test(cod); if (!fam && !/^[A-HJKMNP-Z2-9]{6}$/.test(cod)) { onbSom('erro'); fo.elements.cod.select(); return onbNega(fo); } try { sessionStorage.setItem(fam ? 'fp:famConvite' : 'fp:ind', cod); } catch (er) { /* ignora */ } fo.elements.cod.blur(); onbSom('ok'); onbVibra(10); guardado(fam ? 'Família guardada' : 'Indicação guardada'); });
  d.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.form) return; const f = b.dataset.f; clearTimeout(trava); if (b.dataset.v) return muda(b.dataset.v, true); if (b.dataset.aba) return vai(b.dataset.aba, true); if (b.dataset.p) { o[o.plano === 'organizacao' ? 'anoOrg' : 'anual'] = b.dataset.p === '1'; onbSom('cor'); onbVibra(6); return muda(o.plano); }
    if (f === 'convite') { b.hidden = true; fo.hidden = false; return fo.elements.cod.focus(); } if (f === 'termos') return openTerms(); if (f === 'restaura') return ofrRestaura(); if (f === 'conta') return ofrMenu(d, b);
    if (f === 'gratis') { o.teste = o.primeiro = false; if (o.ultima || !pmPode()) return fim('gratis'); o.ultima = true; ofrUltimaVista(); d.classList.add('para'); return ofrUltima(d, (id) => { if (id !== 'gratis') { o.plano = id; o.anual = false; o.primeiro = id === 'investidor'; } fim(id); }); }
    if (f === 'ok' && o.plano === paga) return ofrFecha(); if (f === 'ok') { o.teste = teste(); o.primeiro = false; o.anual = anoDe(o.plano); fim(o.plano); } });
  return d;
}
// a pessoa no alto: trocar de conta, a assinatura na loja do aparelho (só no app; no site não há), o WhatsApp e excluir a conta. O botão cresce até virar o menu (vidroLista)
const OFR_VIDRO = { raiz: '.ofr-tela', tinta: .16 };
function ofrMenu(d, b) {
  const so = naLoja() && window.Capacitor.getPlatform(), faz = { loja: () => pfGerenciar(), zap: () => pfAbrirUrl(waLink(baseMsg())),
    outra: async () => { await sair(); ofrFecha(); const en = document.querySelector('[data-bv-entra]'); if (en) en.click(); },
    apagar: excluirFolha };
  d.classList.add('para'); vidroLista(b, { ...OFR_VIDRO, host: d, direita: true, rotulo: 'Sua conta', fechou: () => d.classList.toggle('para', d.querySelector('.ofr-rola').scrollTop > 30), ao: (k) => faz[k](),
    itens: [{ v: 'outra', t: 'Entrar em outra conta' }, so && { v: 'loja', t: `Gerenciar assinatura ${so === 'ios' ? 'na Apple' : 'no Google Play'}` }, waLink() && { v: 'zap', t: `Falar com o ${primeiroNome()} no WhatsApp` }, { v: 'apagar', t: 'Excluir conta', perigo: true }].filter(Boolean) });
}
// a última condição aparece uma vez só: gravada na hora em que surge (fechar o app no meio não a traz de volta), na conta e no aparelho
const ofrUltimaViu = () => { try { if (localStorage.getItem('fp:ultVista')) return true; } catch (e) { /* sem armazenamento: vale a da conta */ } return !!S.profile.ultimaVista; };
function ofrUltimaVista() { try { localStorage.setItem('fp:ultVista', '1'); } catch (e) { /* ok */ } S.profile.ultimaVista = true; touch('profile'); flush('profile'); }
// quem toca no X vê, uma vez só, a última condição: o 1º mês do Investidor mais barato. Arrastar para baixo = agora não
function ofrUltima(host, fim) {
  funil('ultima');
  const R$ = (v) => brlP(v).replace(/\u00a0/g, ' '), pm = R$(+CFG.precoPrimeiroMes), n = ofrNums().n, u = document.createElement('div'); u.className = 'ofr-ul'; u.setAttribute('role', 'dialog'); u.setAttribute('aria-modal', 'true'); u.setAttribute('aria-label', 'Última condição');
  u.innerHTML = `<i class="veu"></i><i class="sir" aria-hidden="true"></i><section><span class="eu" aria-hidden="true">${bvCif('cifrao', '#FFFFFF')}</span><i class="alca" aria-hidden="true"></i><h2>${n ? `${esc(n)}, leve` : 'Leve'} o 1º mês<br>por menos</h2>
    <p class="pr"><b>${pm}</b><span><s>${R$(precoPlano('investidor'))}</s>no 1º mês</span></p>
    <ul>${['<b>Bancos e cartões</b> sem digitar', '<b>Onde investir</b> este mês', '<b>“Posso gastar?”</b> Ele responde'].map((t, i) => `<li style="--i:${i}">${icn('check')}<span>${t}</span></li>`).join('')}</ul>
    <button type="button" class="ofr-ok" data-u="investidor"><span>Começar por ${pm}</span>${icn('seta_d')}</button><p class="ofr-n">Depois, ${R$(precoPlano('investidor'))} por mês. Cancele quando quiser.</p>
    <button type="button" class="nao" data-u="gratis">Agora não</button></section>`;
  host.append(u); onbSom('abre'); onbVibra(8); const s = u.querySelector('section'), v = u.querySelector('.veu'); let y0 = null, dy = 0;
  if (!onbCalmo()) { v.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350 }); s.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 720, easing: ONB_CURVA }); }
  u.querySelector('.ofr-ok').focus({ preventScroll: true });
  // o primeiro "agora não" avisa que ela não volta (é verdade: ultimaVista vale para sempre) e dá a chance de ficar
  const avisa = () => { u.dataset.certeza = 1; const a = s.offsetHeight, cif = s.querySelector('.cifrao'); u.classList.add('alerta'); u.querySelector('h2').innerHTML = 'Última chance'; s.querySelector('ul').remove(); u.querySelector('.ofr-ok span').textContent = `Quero por ${pm}`; u.querySelector('.nao').textContent = 'Perder a oferta'; onbSom('serio'); onbVibra([20, 60, 30]); const n = s.offsetHeight; s.style.transform = ''; if (window.Cifrao) { Cifrao.expressao(cif, 'susto'); setTimeout(() => Cifrao.tristeza(cif, .45), 1500); } if (!onbCalmo()) { s.animate([{ transform: `translateY(${dy + n - a}px)` }, { transform: 'none' }], { duration: 460, easing: ONB_CURVA }); onbNega(s.querySelector('h2')); } dy = 0; };
  const vai = (id) => { if (u.dataset.sai) return; if (id === 'gratis' && !u.dataset.certeza) return avisa(); u.dataset.sai = 1; const f = () => { u.remove(); fim(id); }; if (id !== 'gratis' || onbCalmo()) return f(); onbSom('fecha'); v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }); s.animate([{ transform: `translateY(${dy}px)` }, { transform: 'translateY(110%)' }], { duration: 320, easing: 'cubic-bezier(.4, 0, .7, .2)', fill: 'forwards' }).onfinish = f; };
  u.addEventListener('click', (e) => { e.stopPropagation(); const b = e.target.closest('[data-u]'); if (b) vai(b.dataset.u); });
  s.addEventListener('pointerdown', (e) => { if (!e.target.closest('button')) { y0 = e.clientY; s.setPointerCapture(e.pointerId); } }); s.addEventListener('pointermove', (e) => { if (y0 != null) { dy = Math.max(0, e.clientY - y0); s.style.transform = `translateY(${dy}px)`; } });
  const solta = () => { if (y0 == null) return; y0 = null; if (dy > 110) return vai('gratis'); s.style.transform = ''; if (dy && !onbCalmo()) s.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 420, easing: ONB_CURVA }); dy = 0; }; s.addEventListener('pointerup', solta); s.addEventListener('pointercancel', solta);
}
/* ---------- dentro do app: quem não assina vê o Início travado, e qualquer toque traz a oferta ---------- */
function ofrFecha() { const t = document.querySelector('.ofr-tela'); if (!t || t.dataset.sai) return; t.dataset.sai = 1; removeEventListener('keydown', ofrEsc); document.documentElement.classList.remove('com-ofr'); OFR_O = null; if (typeof O3 !== 'undefined' && O3 && O3.host && t.contains(O3.host)) setTimeout(render, 460); /* o app pega de volta o 3D emprestado */ if (onbCalmo()) return t.remove(); t.animate([{ transform: 'none' }, { transform: 'translateY(100%)' }], { duration: 420, easing: 'cubic-bezier(.4, 0, .7, .2)', fill: 'forwards' }).onfinish = () => t.remove(); }
const ofrEsc = (e) => { if (e.key === 'Escape' && !document.querySelector('dialog[open], .exc')) ofrFecha(); };
// o que ela já contou, para as cenas falarem com os números dela (aqui e em novidades.js)
function ofrDeQuem(plano) {
  const p = S.profile, g = (p.objetivos || [])[0], pl = S.plan && S.plan.settings;
  return { nome: p.apelido || p.nome || '', inst: p.instituicoes || [], renda: p.rendaMensal, metaAporte: pl && pl.metaAporte, patrimonio: (S.C && cvtPatr()) || p.patrimonioInicial, quero: ONB_QUERO[(p.focos || [])[0]] ? p.focos[0] : g && { imovel: 'casa', viagem: 'viagem', independencia: 'livre', filhos: 'familia' }[g.tipo], plano: OFR_ABAS[plano] ? plano : 'investidor', anual: true, ultima: ofrUltimaViu() };
}
function ofrAbrir(plano) {
  funil('oferta');
  if (document.querySelector('.ofr-tela') || !S.profile) return; try { sessionStorage.setItem('fp:ofr', '1'); } catch (e) { /* ignora */ }
  OFR_O = ofrDeQuem(plano);
  const t = document.createElement('div'); t.className = 'ofr-tela'; t.setAttribute('role', 'dialog'); t.setAttribute('aria-modal', 'true'); t.setAttribute('aria-label', 'Escolha o seu plano'); t.dataset.glassSkip = ''; document.body.append(t); document.documentElement.classList.add('com-ofr'); addEventListener('keydown', ofrEsc); basSom('abre');
  ofrPoe(t, (id) => { const o = OFR_O; if (!!S.profile.primeiroMes !== !!o.primeiro) { S.profile.primeiroMes = !!o.primeiro; touch('profile'); } if (id === 'gratis') { basSom('fecha'); return ofrFecha(); } S.checkoutAnual = !!o.anual; const teste = o.teste && tgPode(); ofrFecha(); if (teste) tgComeca(); else iniciarCheckout(id); });
  if (!onbCalmo()) t.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320 }); t.querySelector('.ofr-ok, .pl[data-id="investidor"] .apc-ok').focus({ preventScroll: true, focusVisible: false });
}
