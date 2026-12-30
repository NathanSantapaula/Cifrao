/* Cobranças que se repetem (App; prefixo cbr): uma conversa que o Cifrão puxa (pedido do Nathan, 29/12/2026: nada disso mora na aba Gastos).
   Quem avisa é ele, na bolinha da barra (uma luz pisca e ele fica estranho, como se algo o puxasse: cbrSente); na tela da IA, em pé na primeira mensagem do começo ao fim, mostra o gráfico de pontos, pergunta e abre a folha: o cartão compacto cresce até virar
   a folha, as cobranças marcadas mudam uma a uma, um painel desce do alto com quanto volta quando ela cancelar e o gráfico encolhe nos meses à frente.
   O app NÃO cancela nada: a marca fica em S.profile.cortes = { chave: 'AAAA-MM' }, pode ser desfeita e não muda lançamento nem conta do mês (E.cobrancas e E.horaDeRever, testadas). */
'use strict';
const CBR_VOZ = {
  consultivo: { cbr_fala: 'Olhei o que sai da sua conta todo mês. São {n}, {valor} no total.', cbr_volta: '{nome} cobrou de novo em {mes}: {valor}. Você tinha marcado para cancelar.', cbr_perg: 'Você ainda usa tudo isso?', cbr_perg_v: 'Quer rever a lista?', cbr_tit: 'O que você não usa mais?',
    cbr_fim: 'Combinado. Quando cancelar, sobram {valor} por mês. Se cobrarem de novo, eu te chamo.', cbr_uso: 'Ótimo, então está tudo no lugar. Volto a olhar isso daqui a três meses.', cbr_ch: 'Posso te perguntar uma coisa?', cbr_ch_s: 'É sobre o que sai todo mês' },
  direto: { cbr_fala: 'Todo mês saem {valor} em {n}.', cbr_volta: '{nome} cobrou de novo em {mes}: {valor}.', cbr_perg: 'Usa todas?', cbr_perg_v: 'Vai cancelar?', cbr_tit: 'O que dá para cortar?', cbr_fim: 'Marcado. Cancelando, sobram {valor} por mês. Se cobrarem de novo, eu aviso.', cbr_uso: 'Certo. Pergunto de novo em três meses.', cbr_ch: 'Uma pergunta rápida', cbr_ch_s: 'Sobre o que sai todo mês' },
  acolhedor: { cbr_fala: 'Dei uma olhada no que sai da sua conta todo mês. São {n}, {valor} no total.', cbr_volta: 'Reparei que {nome} cobrou de novo em {mes}: {valor}. Você tinha marcado para cancelar.', cbr_perg: 'Será que você ainda usa tudo isso?', cbr_perg_v: 'Vamos rever juntos?', cbr_tit: 'O que você não usa mais?',
    cbr_fim: 'Combinado! Quando cancelar, sobram {valor} por mês. Se cobrarem de novo, eu te chamo.', cbr_uso: 'Que bom! Então está tudo no lugar. Volto a olhar isso com você em três meses.', cbr_ch: 'Posso te contar uma coisa?', cbr_ch_s: 'Reparei no que sai todo mês' },
  parceiro: { cbr_fala: 'Olha só: todo mês saem {valor} da sua conta em {n}.', cbr_volta: 'Ó, {nome} cobrou de novo em {mes}: {valor}. Você tinha marcado para cancelar.', cbr_perg: 'Tá usando tudo isso mesmo?', cbr_perg_v: 'Bora rever?', cbr_tit: 'O que não tá usando?',
    cbr_fim: 'Fechou! Cancelando, sobram {valor} por mês. Se cobrarem de novo, eu te chamo.', cbr_uso: 'Boa, tá tudo no lugar então. Daqui a três meses eu pergunto de novo.', cbr_ch: 'Deixa eu te perguntar', cbr_ch_s: 'É sobre o que sai todo mês' },
};
Object.keys(CBR_VOZ).forEach((t) => { if (VOZ[t]) Object.assign(VOZ[t], CBR_VOZ[t]); });
let CBR = null; // a folha aberta
const cbrCalmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate;
const cbrRola = (el, html) => { if (!el) return; if (typeof numRola === 'function') numRola(el, html); else el.innerHTML = html; };
const cbrMistura = (a, b, q) => a + (b - a) * q;
const cbrLim = (q) => Math.max(0, Math.min(1, q));
function cbrDados() {
  const f = () => E.cobrancas({ lancamentos: Object.values(Object.assign({}, S.plans, { [S.plan.year || S.year]: S.plan })).flatMap((p) => p.lancamentos || []), hoje: { ano: NOW_Y, mes: NOW_M }, marcas: S.profile.cortes });
  return S.famReal ? f() : famComFiltro(f); // dentro do desenho o filtro de pessoas já está valendo
}

/* ---------- peças ---------- */
// "PAG*NETFLIX.COM 3/12" vira "Netflix"; nome escrito pela pessoa fica como está
const cbrNome = (t) => (/^[A-ZÀ-Ú][a-zà-ú]/.test(t) && !/[*\d/]/.test(t) ? t : E.nomeEstab(t).split(' ').filter((w) => !/^(com|bill|www|br)$/.test(w)).map(cap).join(' ') || t);
const CBR_VISTO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.4 12.6l3.7 3.7 7.6-8.2" pathLength="1"/></svg>';
const cbrIc = (x, i) => `<span class="cbr-i t${i % 4}${x.marcada ? ' ok' : ''}" data-k="${esc(x.chave)}" aria-hidden="true">${basGfImg(x.nome) || `<b>${esc(cbrNome(x.nome)[0] || '?')}</b>`}<em>${CBR_VISTO}</em></span>`;
const cbrQt = (n) => `${n} ${n === 1 ? 'cobrança' : 'cobranças'}`;
// os três ícones da pilha: as marcadas, se houver; senão as primeiras da lista
const cbrPilha = (d) => { const L = d.itens.map((x, i) => [x, i]); const m = L.filter(([x]) => x.marcada); return (m.length ? m : L).slice(0, 3); };
function cbrCartaoHtml(d) {
  const v = d.voltaram; const b = v.length ? esc(cbrNome(v[0].nome)) : d.marcadas ? `${d.marcadas} ${d.marcadas === 1 ? 'marcada' : 'marcadas'}` : cbrQt(d.itens.length);
  const s = v.length ? `Cobrou em ${MES_LONGO[v[0].volta.mes].toLowerCase()}` : d.marcadas ? `−${brl0(d.sai)} por mês` : esc(cbrNome(d.itens[0].nome)) + (d.itens.length > 1 ? ` e mais ${d.itens.length - 1}` : '');
  return `<button class="wd cbr-c${v.length ? ' volta' : d.marcadas ? ' fez' : ''}" data-cbr="abrir"><span class="cbr-pi">${cbrPilha(d).map(([x, i]) => cbrIc(x, i)).join('')}</span><span class="cbr-ct"><b>${b}</b><small>${s}</small></span><span class="cbr-rv">Rever</span></button>`;
}
// quanto vale cada ponto: o menor valor redondo que faz o maior mês caber em 14 pontos (7 de altura, 2 por mês)
const cbrUnidade = (d) => { const mx = Math.max(1, ...d.meses.map((m) => m.fica + m.sai + m.volta)); return [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 75, 100, 125, 150, 200, 250, 300, 400, 500, 750, 1000, 1500, 2000, 3000, 5000, 1e4, 2e4, 5e4, 1e5].find((u) => mx / u <= 14) || mx / 14; };
const cbrMeses = (d) => d.meses.slice(3); // 9 meses de verdade e 3 à frente
function cbrPontos(m, u) { // de baixo para cima: o que fica, o que voltou a ser cobrado e o que foi marcado
  const t = m.fica + m.sai + m.volta; const n = t > 0 ? Math.max(1, Math.round(t / u)) : 0; const f = m.fica > 0 ? Math.max(1, Math.min(n - (m.sai + m.volta > 0 ? 1 : 0), Math.round(m.fica / u))) : 0; const v = m.volta > 0 ? Math.max(1, Math.min(n - f, Math.round(m.volta / u))) : 0;
  return Array.from({ length: n }, (_, i) => `<i class="${i < f ? 'f' : i < f + v ? 'v' : 's'}">${m.frente ? '<u></u>' : ''}</i>`).join('');
}
const cbrFrase = (d) => (d.marcadas ? 'por mês quando cancelar' : `por mês em ${cbrQt(d.itens.length)}`);
const cbrAria = (d) => `${cbrMeses(d).filter((m) => !m.frente).map((m) => `${MES_LONGO[m.mes]}, ${brl0(m.fica + m.sai + m.volta)}`).join('; ')}. Nos próximos meses, ${brl0(d.fica)}${d.marcadas ? ' depois de cancelar as marcadas' : ''}.`;
function cbrGrafHtml(d) {
  const u = cbrUnidade(d); const L = cbrMeses(d);
  return `<section class="wd cbr-g${d.marcadas ? ' fez' : ''}"><div class="wd-t"><b class="cbr-v">${basCent(d.fica)}</b><em class="cbr-s">${cbrFrase(d)}</em></div>
    <div class="cbr-pt" role="img" aria-label="${esc(cbrAria(d))}">${L.map((m, i) => `<span class="cbr-m${m.frente ? ' fr' : ''}" data-i="${i}" style="--i:${i}">${cbrPontos(m, u)}</span>`).join('')}</div>
    <div class="cbr-mx" aria-hidden="true"><span>${MES[L[0].mes].toLowerCase()}</span><span>${MES[L[4].mes].toLowerCase()}</span><b>${MES[L[8].mes].toLowerCase()}</b><span>à frente</span></div>
    <p class="cbr-lg">${oculto() ? '' : `<span>Cada ponto vale ${brl0(u)}</span>`}<span class="cbr-vt"><i></i>volta quando cancelar</span></p></section>`;
}

/* ---------- a conversa ---------- */
const cbrVars = (d) => { const v = d.voltaram[0]; return v ? { nome: cbrNome(v.nome), mes: MES_LONGO[v.volta.mes].toLowerCase(), valor: brl(v.volta.valor) } : { n: cbrQt(d.itens.length), valor: brl0(d.total) }; };
const cbrBalao = (t, cls) => `<div class="ia-m ia ${cls}"><p>${iaRealca(esc(t))}</p></div>`;
// a mensagem em partes, que chegam uma depois da outra (m.fase): o que ele viu, o gráfico, a pergunta e o cartão com as respostas
function cbrPartes(m) {
  const d = cbrDados(); if (!d.itens.length) return [cbrBalao('Não achei nenhuma cobrança que se repita todo mês.', 'cbr-b1')]; const v = d.voltaram.length > 0;
  return [cbrBalao(voz(v ? 'cbr_volta' : 'cbr_fala', cbrVars(d)), 'cbr-b1'), `<div class="cbr-bl g">${cbrGrafHtml(d)}</div>`, 
    `<div class="cbr-q">${cbrBalao(voz(v ? 'cbr_perg_v' : 'cbr_perg'), 'cbr-b2')}${m.uso || d.marcadas ? '' : '<button type="button" class="np-chip ia-ficha cbr-us" data-cbr="uso">Uso todas</button>'}</div>`, `<div class="cbr-bl">${cbrCartaoHtml(d)}</div>`];
}
const cbrMsgHtml = (m) => cbrPartes(m).slice(0, m.fase || 9).join('');
const cbrVisto = (o) => { S.profile.cbrVista = Object.assign({}, S.profile.cbrVista, o); touch('profile'); };
let cbrT = 0;
function cbrConta() { // ele apresenta e pergunta; devolve false se não há nada que se repita
  const d = cbrDados(); if (!d.itens.length || !modoBasico()) return false; if (iaModo() === 'invest') { iaNovoChat(); S.profile.prefs.iaModo = 'advisor'; } const st = iaEstado(); if (st.pend) return false;
  const mes = hojeISO().slice(0, 7); cbrVisto(Object.assign({ em: mes, n: 0, dia: '' }, d.voltaram.length ? { volta: mes } : {})); cbrQuer = ''; clearInterval(cbrRel); cbrAcalma(document.querySelector('.bas-ia-fab')); clearTimeout(cbrT);
  st.msgs = st.msgs.filter((x) => !x.cbr); const m = { de: 'ia', cbr: 1, fase: cbrCalmo() ? 9 : 1, r: { id: 'cobrancas', chave: 'cbr_fala', vars: cbrVars(d), sug: ['gastos', 'orcamento'] } }; st.msgs.push(m);
  const topo = basPilha()[basPilha().length - 1]; if (topo && topo.t === 'ia' && document.querySelector('.bas-iax-log')) iaRefresh(); else { S.basIaAba = 'conversa'; S.iaComecou = true; basAbrir('ia'); }
  const vai = () => { const log = document.querySelector('.bas-iax-log'); if (m.fase > 3 || !log || !st.msgs.includes(m) || S.ia !== st) { m.fase = 9; return; } const h = document.createElement('template'); h.innerHTML = cbrPartes(m)[m.fase++]; if (!h.innerHTML) { m.fase = 9; return; } const n = h.content.firstElementChild; n.classList.add('cbr-vem'); log.appendChild(n);
    log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' }); basSom(m.fase === 3 ? 'ia-fala' : 'encaixa'); if (m.fase === 3) setTimeout(() => basCifFaz('curioso'), 900); if (m.fase > 3) m.fase = 9; cbrT = setTimeout(vai, m.fase === 2 ? 1250 : 850); };
  if (m.fase === 1) cbrT = setTimeout(vai, 1300); return true;
}
// perguntou na conversa: "assinaturas", "o que se repete", "cobranças"
function cbrPergunta(q) {
  if (iaModo() === 'invest' || !/assinatura|se repete|cobranc|todo mes sai|streaming/.test(basSemAcento(q)) || /cancelar a (minha )?assinatura|do cifrao|do app/.test(basSemAcento(q))) return false; const st = iaEstado(); st.pend = false; st.pendTxt = ''; if (cbrConta()) return true; st.pend = true; return false;
}
function cbrDiz(eu, k, vars) { const st = iaEstado(); st.msgs.push({ de: 'eu', txt: eu }, { de: 'ia', ai: voz(k, vars), r: { id: 'cobrancas', chave: k, vars, sug: ['gastos', 'aporte'] } }); iaHistGuardar(); iaRefresh(); }

/* ---------- o Cifrão sente algo ----------
   Nada de balão (pedido do Nathan): o aviso é ele. Na bolinha da barra, uma luz pisca duas vezes e se espalha; ele arregala, os olhos acendem na cor do tema e o corpo anda aos trancos, como puxado por fora;
   depois sacode a cabeça e volta a si, e a luz recomeça. Meio minuto assim e acalma, mas só para quando a pessoa toca nele (e a conversa começa). Com a bolinha vazia (ele grande no Início), espera ele voltar.
   Chamado por chegaVez, quando a tela está calma. */
let cbrQuer = '', cbrRel = 0, cbrDesde = 0;
function cbrChama() {
  if (cbrQuer) return false; const que = E.horaDeRever(cbrDados(), S.profile.cbrVista, hojeISO()); if (!que) return false; cbrQuer = que; cbrDesde = 0; clearInterval(cbrRel); cbrRel = setInterval(cbrSente, 700); return cbrSente();
}
// põe (ou repõe, se a barra foi refeita) a luz e a pose na bolinha; devolve true na hora em que o aviso aparece
function cbrSente() {
  const b = document.querySelector('.bas-ia-fab'); if (!cbrQuer || !b || S.screen !== 'app') return false; const h = b.querySelector('.cifrao'); if (b.classList.contains('vazia') || !h || !h.cifrao || basPilha().length) { cbrAcalma(b); return false; }
  if (cbrDesde && performance.now() - cbrDesde > 30000) b.classList.add('manso'); if (b._cbr) { if (!h.cifrao.junta && b._pose) h.cifrao.junta = b._pose; return false; } // o vigia do mascote zera a pose quando o celular engasga
  const era = b.getAttribute('aria-label'), luz = document.createElement('span'); luz.className = 'cbr-lz'; luz.setAttribute('aria-hidden', 'true'); luz.innerHTML = '<i></i><i></i>'; b.prepend(luz); b.classList.add('cbr-sente'); b.setAttribute('aria-label', `${voz('cbr_ch')} ${voz('cbr_ch_s')}. Abrir a conversa com o Cifrão.`);
  const cor = cbrOlhoCor(luz), t0 = performance.now(); let acesos = false, k = 0; const olhos = (on) => { if (on === acesos) return; acesos = on; if (on) h.style.setProperty('--cif-eyes', cor); else h.style.removeProperty('--cif-eyes'); };
  const antes = h.cifrao.junta; if (!cbrCalmo()) h.cifrao.junta = b._pose = (a) => { const ciclo = b.classList.contains('manso') ? 15 : 6.6, t = ((performance.now() - t0) / 1000) % ciclo; const trance = t > 0.45 && t < 3.7; k += ((trance ? 1 : 0) - k) * 0.14; olhos(trance);
    const p = CBR_PUXA[Math.floor(t / 0.46) % CBR_PUXA.length], q = 1 - Math.exp(-9 * (t % 0.46)) * Math.cos(16 * (t % 0.46)), a0 = CBR_PUXA[(Math.floor(t / 0.46) + CBR_PUXA.length - 1) % CBR_PUXA.length]; const tremor = Math.sin(t * 95) * 0.007; // cada puxão chega de uma vez e balança
    const sac = t >= 3.7 && t < 4.6 ? Math.exp(-3.4 * (t - 3.7)) : 0, mola = Math.sin((t - 3.7) * 30) * sac, sus = t < 0.45 ? Math.sin(Math.PI * t / 0.45) : 0;
    const m = (x, y) => a[x] * (1 - k) + y * k; return Object.assign({}, a, { rotation: m('rotation', cbrMistura(a0, p, q)) + mola * 0.2, x: m('x', tremor + cbrMistura(a0, p, q) * 0.22) + mola * 0.03, y: m('y', -0.03 + Math.sin(t * 2.1) * 0.012) - sus * 0.03, scaleY: m('scaleY', 1.05), scaleX: m('scaleX', 0.965), gazeX: m('gazeX', 0), gazeY: m('gazeY', -0.012),
      leftEyeScaleY: m('leftEyeScaleY', 1.16) + sus * 0.2, rightEyeScaleY: m('rightEyeScaleY', 1.16) + sus * 0.2, eyeScaleX: m('eyeScaleX', 1.12), leftWink: Math.max(m('leftWink', 0), sac > 0.25 ? 1 : 0), rightWink: Math.max(m('rightWink', 0), sac > 0.25 ? 1 : 0), leftEyeSmile: m('leftEyeSmile', 0), rightEyeSmile: m('rightEyeSmile', 0), lid: m('lid', 0) }); };
  b._cbr = () => { b._cbr = b._pose = null; luz.remove(); b.classList.remove('cbr-sente', 'manso'); b.setAttribute('aria-label', era); olhos(false); h.style.removeProperty('--cif-eyes'); if (h.cifrao) h.cifrao.junta = antes; };
  if (cbrDesde) return false; cbrDesde = performance.now(); const hj = hojeISO(), vi = S.profile.cbrVista || {}; cbrVisto(cbrQuer === 'volta' ? { volta: hj.slice(0, 7), dia: hj } : { dia: hj, n: (vi.n || 0) >= 3 ? 1 : (vi.n || 0) + 1 }); basSom('recado'); basVibraSeguro(8); return true;
}
const CBR_PUXA = [-0.15, 0.11, 0.17, -0.06, -0.19, 0.08, 0.14]; // para onde ele é puxado a cada tranco
function cbrAcalma(b) { if (b && b._cbr) b._cbr(); }
// a cor dos olhos acesos: a do tema, clareada até brilhar (o 3D só pinta os olhos de uma cor quando ela é clara)
function cbrOlhoCor(e) { const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); c.fillStyle = getComputedStyle(e).color; c.fillRect(0, 0, 1, 1); let [r0, g0, b0] = c.getImageData(0, 0, 1, 1).data; for (let i = 0; i < 20 && r0 * 0.3 + g0 * 0.59 + b0 * 0.11 < 150; i++) { r0 += (255 - r0) * 0.12; g0 += (255 - g0) * 0.16; b0 += (255 - b0) * 0.12; } return `#${[r0, g0, b0].map((x) => Math.round(x).toString(16).padStart(2, '0')).join('')}`; }
document.addEventListener('click', (e) => { // tocou nele enquanto sente: ele conta (antes do toque comum da bolinha)
  const b = cbrQuer && e.target.closest && e.target.closest('.bas-ia-fab'); if (!b || !b._cbr || Date.now() - (S.basCifEm || 0) < 800) return; if (cbrConta()) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);

/* ---------- movimento: cada peça é um número de 0 (cartão) a 1 (folha) levado por uma mola ----------
   A mola é calculada antes e vira uma animação do navegador só com transform e opacity. No meio do caminho, a volta parte da posição e da velocidade em que a peça está. */
const CBR_Q = 1000 / 60;
function cbrTrilha(els, k, c, ini) {
  let L = [], am = [[ini || 0, 0]], atraso = 0, alvo = ini || 0;
  const agora = () => { const t = L[0] && L[0].playState !== 'finished' && L[0].currentTime != null ? (L[0].currentTime - atraso) / CBR_Q : L[0] && L[0].playState !== 'finished' ? 0 : am.length - 1;
    const i = Math.max(0, Math.min(am.length - 1, Math.floor(t))), j = Math.min(am.length - 1, i + 1), f = cbrLim(t - i); return [cbrMistura(am[i][0], am[j][0], f), cbrMistura(am[i][1], am[j][1], f)]; };
  const larga = () => { const v = L; L = []; v.forEach((a) => a.cancel()); };
  const poe = (q) => { am = [[q, 0]]; alvo = q; els.forEach(([e, f]) => Object.assign(e.style, f(q))); larga(); };
  return { agora, poe, get alvo() { return alvo; }, refaz: () => poe(alvo),
    vai(dest, espera, v0) {
      const [p0, v1] = agora(); if (cbrCalmo()) { poe(dest); return Promise.resolve(); }
      let p = p0, v = v0 != null ? v0 : v1; const esc0 = Math.max(1, Math.abs(dest - p0)); const novo = [[p, v]];
      for (let n = 0; n < 150; n++) { for (let s = 0; s < 4; s++) { v += (-k * (p - dest) - c * v) * (CBR_Q / 4000); p += v * (CBR_Q / 4000); } novo.push([p, v]); if (Math.abs(p - dest) < 0.0015 * esc0 && Math.abs(v) < 0.02 * esc0) break; }
      novo[novo.length - 1] = [dest, 0]; const velhas = L; alvo = dest; atraso = espera || 0; am = novo;
      const uso = novo.filter((_, i) => i % 2 === 0 || i === novo.length - 1); const off = (i) => Math.min(1, (i * 2) / (novo.length - 1)); // um quadro-chave a cada 33 ms basta: a mola não tem quina
      L = els.map(([e, f]) => { const a = e.animate(uso.map(([q], i) => Object.assign({ offset: i === uso.length - 1 ? 1 : off(i) }, f(q))), { duration: (novo.length - 1) * CBR_Q, delay: atraso, fill: 'backwards' }); Object.assign(e.style, f(dest)); return a; });
      velhas.forEach((a) => a.cancel()); return L[0] ? L[0].finished.catch(() => {}) : Promise.resolve();
    } };
}
// o Cifrão da folha: olhar e sorriso somados à pose dele (a.junta, cifrao.js)
function cbrAlma(h) {
  const A = { ri: 0, riA: 0, x: 0, xA: 0, y: 0, yA: 0, t: 0 };
  const liga = () => { if (!h.cifrao) return h.isConnected && setTimeout(liga, 60); h.cifrao.junta = (a) => { A.ri += (A.riA - A.ri) * 0.12; A.x += (A.xA - A.x) * 0.16; A.y += (A.yA - A.y) * 0.16;
    return Object.assign({}, a, { gazeX: a.gazeX + A.x, gazeY: a.gazeY + A.y, leftEyeSmile: Math.max(a.leftEyeSmile, A.ri), rightEyeSmile: Math.max(a.rightEyeSmile, A.ri) }); }; };
  liga(); return { ri: (v) => { A.riA = v; }, olha: (x, y, ms) => { A.xA = x; A.yA = y; clearTimeout(A.t); A.t = setTimeout(() => { A.xA = 0; A.yA = 0; }, ms || 900); }, faz: (n) => { try { window.Cifrao.expressao(h, n); } catch (e) { /* sem mascote */ } } };
}

/* ---------- a folha ---------- */
const cbrSub = (x) => (x.volta ? `<span class="v">Veio em ${MES_LONGO[x.volta.mes].toLowerCase()}</span> · <u>Desfazer</u>` : x.parou ? '<span class="p">Parou de cobrar</span> · <u>Desfazer</u>' : x.marcada ? 'Marcada para cancelar · <u>Desfazer</u>' : `${brl0(x.pago)} em ${x.meses} ${x.meses === 1 ? 'mês' : 'meses'}`);
const cbrLinhaHtml = (x, i) => `<li><button class="cbr-l${x.marcada ? ' ok' : ''}${x.volta ? ' volta' : ''}" role="checkbox" aria-checked="${x.marcada}" data-cbr="linha" data-k="${esc(x.chave)}">${cbrIc(x, i)}<span class="cbr-n"><b>${esc(cbrNome(x.nome))}</b><small>${cbrSub(x)}</small></span><b class="cbr-r">${brl(x.marcada && !x.volta ? 0 : x.valor)}</b><i class="cbr-an" aria-hidden="true"></i></button></li>`;
function cbrFolhaHtml(d) {
  return `<button class="cbr-ve" data-cbr="fechar" aria-label="Fechar"></button><div class="cbr-c1" aria-hidden="true"><div class="cbr-c2"><div class="cbr-c3"><span class="cifrao" data-frente data-sem-aviso></span></div></div></div>
    <div class="cbr-p"><div class="cbr-o"><div class="wd cbr-in"><div class="cbr-gh" aria-hidden="true"></div><i class="cbr-al" aria-hidden="true"></i>
      <header class="cbr-h"><h2 tabindex="-1">${voz('cbr_tit')}</h2><p>São ${brl0(d.total)} todo mês</p></header>
      <ul class="cbr-ls">${d.itens.map(cbrLinhaHtml).join('')}</ul>
      <footer class="cbr-f"><p class="cbr-so" aria-live="polite"></p><button class="cbr-b" data-cbr="ok"><span class="a"></span><span class="f">${CBR_VISTO}Feito</span></button><small class="cbr-av">O Cifrão não cancela por você: isso é no app ou no site de cada uma.</small></footer></div></div></div>`;
}
function cbrSoma() { // a frase da soma e o botão acompanham o que está escolhido
  const C = CBR; const e = C.d.itens.filter((x) => C.sel.has(x.chave)); const tot = C.d.sai + e.reduce((s, x) => s + x.valor, 0); const p = C.el.querySelector('.cbr-so'); const n = C.d.marcadas + e.length;
  if (!n) p.innerHTML = 'Escolha e eu faço a conta.'; else { if (!p.querySelector('b')) p.innerHTML = 'Quando cancelar, sobram <b></b> por mês'; cbrRola(p.querySelector('b'), brl0(tot)); }
  const b = C.el.querySelector('.cbr-b'); b.querySelector('.a').textContent = e.length ? `Marcar ${e.length} para cancelar` : C.d.marcadas ? 'Pronto' : 'Marcar para cancelar'; b.disabled = !e.length && !C.d.marcadas;
}
// onde a peça está na tela, descontado o quanto o fundo recuou
function cbrRet(e) { const r = e.getBoundingClientRect(); const s = 1 - 0.05 * (CBR ? cbrLim(CBR.tr.fundo.agora()[0]) : 0); const cx = innerWidth / 2, cy = innerHeight / 2;
  return { x: cx + (r.left - cx) / s, y: cy + (r.top - cy) / s, w: r.width / s, h: r.height / s }; }
const cbrCasa = () => document.querySelector('.bas-iax-av .cifrao, .bas-iax-orb .cifrao'); // o Cifrão da conversa: é ele que voa até a folha e volta
function cbrMede() { // o cartão e a pilha (ponto 0) e a folha e os ícones no lugar (ponto 1)
  const C = CBR; const c = document.querySelector('.bas-iax-log .cbr-c'); if (!c) return false; const r = cbrRet(c); C.carta = c; C.g.c = r; C.g.pi = {}; const casa = cbrCasa(); C.casa = casa; if (casa) casa.style.visibility = 'hidden'; const o = casa && cbrRet(casa); C.g.o = o && o.w ? { x: o.x + o.w / 2 - innerWidth / 2, y: o.y + o.h / 2 - (C.g.f.t - 40), s: o.w / 124 } : null;
  c.querySelectorAll('.cbr-i').forEach((e, i) => { const q = cbrRet(e); C.g.pi[e.dataset.k] = { x: q.x, y: q.y, w: q.w, z: 3 - i }; }); return true;
}
// o voo do Cifrão entre dois lugares ({ x, y, s }: centro e tamanho, contados de onde ele espia), num arco
const CBR_ESPIA = { x: 0, y: 0, s: 1 };
const cbrVoo = (a, b, v, arco, some) => ({ transform: `translate(${cbrMistura(a.x, b.x, v).toFixed(2)}px, ${(cbrMistura(a.y, b.y, v) - arco * Math.sin(Math.PI * cbrLim(v))).toFixed(2)}px) scale(${cbrMistura(a.s, b.s, cbrLim(v)).toFixed(4)})`, opacity: some ? cbrLim(v * 4) : 1 });
function cbrAbrir() {
  if (CBR) { if (!CBR.indo) CBR.abre(); return; }
  const c = document.querySelector('.bas-iax-log .cbr-c'); const d = c && cbrDados(); if (!d || !d.itens.length) return;
  const el = document.createElement('div'); el.className = 'cbr'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Cobranças que se repetem'); el.innerHTML = cbrFolhaHtml(d); document.body.appendChild(el);
  const q = (s) => el.querySelector(s), app = document.querySelector('.bas-iax'), p = q('.cbr-p'), g = {}; const C = CBR = { el, d, g, sel: new Set(), indo: 1, tr: { fundo: { agora: () => [0, 0] } }, mudou: false, novo: null, tempos: [] };
  q('.cbr-gh').innerHTML = c.outerHTML; g.f = { x: 0, t: 0, b: 0, w: 1 }; cbrMede(); el.style.setProperty('--gw', `${g.c.w}px`); cbrSoma(); const rp = p.getBoundingClientRect(); g.f = { x: rp.left, t: rp.top, b: rp.bottom, w: rp.width }; if (g.o) g.o.y -= g.f.t;
  const linhas = [...el.querySelectorAll('.cbr-l')].map((b) => { const i = b.querySelector('.cbr-i'), r = i.getBoundingClientRect(); return { b, i, k: b.dataset.k, x: r.left, y: r.top, w: r.width }; });
  C.linhas = linhas; C.lista = q('.cbr-ls'); C.cif = q('.cbr-c1'); C.cif.style.top = `${g.f.t}px`;
  const pilhaDe = (k) => g.pi[k]; const fim = () => Object.values(g.pi).sort((a, b) => a.z - b.z)[0] || { x: g.c.x, y: g.c.y, w: 34, z: 0 };
  const topo = (v) => (g.c.y - g.f.t) * (1 - v), base = (v) => (g.c.y + g.c.h - g.f.b) * (1 - v);
  // onde o ícone está dentro da folha quando ela ainda é o cartão: o lugar da pilha menos o quanto a folha já anda sozinha
  const icPose = (l) => (v) => { const o = pilhaDe(l.k) || fim(); const s = o.w / l.w; const sx = g.c.w / g.f.w; const meioF = g.f.x + g.f.w / 2; const x0 = meioF + (o.x - meioF) / sx; const rol = l.rol || 0;
    return { transform: `translate(${((x0 - l.x) * (1 - v)).toFixed(2)}px, ${((o.y - (l.y - rol) - topo(0)) * (1 - v)).toFixed(2)}px) scale(${cbrMistura(s / sx, 1, v).toFixed(4)}, ${cbrMistura(s, 1, v).toFixed(4)})`, opacity: pilhaDe(l.k) ? 1 : cbrLim(v * 1.6) }; };
  const surge = (y) => (v) => ({ opacity: cbrLim(v), transform: `translateY(${(y * (1 - v)).toFixed(2)}px)` });
  C.puxou = 0;
  C.tr = {
    caixa: cbrTrilha([[q('.cbr-o'), (v) => ({ transform: `translateY(${base(v).toFixed(2)}px) scaleX(${cbrMistura(g.c.w / g.f.w, 1, cbrLim(v)).toFixed(4)})` })], [q('.cbr-in'), (v) => ({ transform: `translateY(${(topo(v) - base(v)).toFixed(2)}px)` })]], 190, 23),
    fundo: cbrTrilha([[q('.cbr-ve'), (v) => ({ opacity: cbrLim(v) })], [app, (v) => ({ transform: v ? `scale(${(1 - 0.05 * cbrLim(v)).toFixed(4)})` : 'none' })]], 170, 27),
    gh: cbrTrilha([[q('.cbr-gh'), (v) => ({ opacity: cbrLim(1 - v * 1.3), transform: `scaleX(${(g.f.w / g.c.w).toFixed(4)})` })]], 900, 60),
    cab: cbrTrilha([[q('.cbr-h'), surge(16)], [q('.cbr-al'), (v) => ({ opacity: cbrLim(v) })]], 300, 32), pe: cbrTrilha([[q('.cbr-f'), surge(22)]], 260, 29),
    ics: linhas.map((l) => cbrTrilha([[l.i, icPose(l)]], 210, 23)), txs: linhas.map((l) => cbrTrilha([[l.b.querySelector('.cbr-n'), surge(12)], [l.b.querySelector('.cbr-r'), surge(12)], [l.b.querySelector('.cbr-an'), surge(12)]], 300, 32)),
    cif: cbrTrilha([[q('.cbr-c3'), (v) => (C.voo ? C.voo(v) : cbrVoo(g.o || { x: 0, y: 84, s: 0.62 }, CBR_ESPIA, v, g.o ? 34 : 0, !g.o))]], 190, 16),
    dedo: cbrTrilha([[p, (y) => ({ transform: `translateY(${y.toFixed(1)}px)` })], [q('.cbr-c2'), (y) => ({ transform: `translateY(${y.toFixed(1)}px)` })]], 210, 27),
  };
  linhas.forEach((l) => { l.i.style.zIndex = pilhaDe(l.k) ? pilhaDe(l.k).z : 0; });
  const T = C.tr; const todas = () => [T.caixa, T.fundo, T.gh, T.cab, T.pe, T.cif, ...T.ics, ...T.txs]; todas().forEach((t) => t.poe(0)); c.style.visibility = 'hidden';
  C.alma = cbrAlma(q('.cifrao'));
  // em voo a lista não recorta os ícones: ela para de rolar, guarda a rolagem num deslocamento e só mostra as linhas que cabem inteiras
  C.voa = (on) => { const L = C.lista; if (on === el.classList.contains('voa')) return; if (on) { const y = L.scrollTop, a = L.clientHeight; if (L.scrollHeight > a + 1) { L.style.height = `${a}px`; linhas.forEach((l) => { const t = l.b.offsetTop - L.offsetTop - y; l.b.classList.toggle('fora', t < -8 || t + l.b.offsetHeight > a + 8); }); } C.rol = y; el.classList.add('voa'); if (y) L.style.transform = `translateY(${-y}px)`; }
    else { el.classList.remove('voa'); L.style.transform = L.style.height = ''; if (C.rol) L.scrollTop = C.rol; linhas.forEach((l) => l.b.classList.remove('fora')); } };
  C.abre = () => { C.indo = 1; const vez = C.vez = (C.vez || 0) + 1; el.classList.remove('sai'); C.voa(true); T.caixa.vai(1); T.fundo.vai(1); T.gh.vai(1); T.cab.vai(1, 130); T.pe.vai(1, 210); Promise.all(T.ics.map((t, i) => t.vai(1, 50 + Math.min(i, 8) * 45))).then(() => { if (CBR === C && C.vez === vez) C.voa(false); }); T.txs.forEach((t, i) => t.vai(1, 120 + Math.min(i, 8) * 45)); T.cif.vai(1, g.o ? 40 : 250); T.dedo.vai(0); };
  C.fecha = async (vel) => {
    if (!C.indo) return; C.tempos.forEach(clearTimeout); C.auto = 0;
    if (C.mudou) { C.d = cbrDados(); const c1 = document.querySelector('.bas-iax-log .cbr-c'); if (c1) { c1.outerHTML = cbrCartaoHtml(C.d); q('.cbr-gh').innerHTML = cbrCartaoHtml(C.d); } if (C.d.marcadas) document.querySelectorAll('.cbr-us').forEach((x) => x.remove()); }
    C.voa(true); linhas.forEach((l) => { l.rol = C.rol; });
    if (C.novo) cbrEnquadra(); if (!cbrMede()) { cbrSome(); return; }
    C.carta.style.visibility = 'hidden'; C.indo = 0; const vez = C.vez = (C.vez || 0) + 1; el.classList.add('sai'); basSom('fecha'); linhas.forEach((l) => { l.i.style.zIndex = pilhaDe(l.k) ? pilhaDe(l.k).z : 0; });
    const pul = C.novo ? 90 : 0; if (C.novo) cbrPainel(C); else T.cif.vai(0);
    T.txs.forEach((t) => t.vai(0, pul)); T.cab.vai(0, pul); T.pe.vai(0, pul); T.dedo.vai(0, 0, vel);
    const ps = [...T.ics.map((t, i) => t.vai(0, pul + 20 + Math.min(linhas.length - 1 - i, 6) * 22)), T.gh.vai(0, pul + 230), T.fundo.vai(0, pul + 40), T.caixa.vai(0, pul + 30)];
    await Promise.all(ps);
    if (CBR !== C || C.indo || C.vez !== vez) return; // reaberta no meio do caminho
    if (C.carta.isConnected) { C.carta.style.visibility = ''; C.carta.focus({ preventScroll: true }); } if (C.novo) { q('.cbr-p').remove(); q('.cbr-ve').remove(); } else { cbrSome(); if (C.mudou) cbrReage(); }
  };
  C.esc = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); if (C.pn) C.pn(); else C.fecha(); }
    if (e.key === 'Tab') { const f = [...el.querySelectorAll('.cbr-p button:not(:disabled)')]; if (!f.length) return; const i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } }; addEventListener('keydown', C.esc, true); addEventListener('popstate', cbrSome); // voltar do celular: a conversa fecha e a folha vai junto
  cbrDedo(C); basSom('abre'); q('.cbr-h h2').focus({ preventScroll: true }); C.abre(); C.tempos.push(setTimeout(() => C.alma.olha(0, 0.035, 1100), 700));
}
function cbrSome() { const C = CBR; if (!C) return; removeEventListener('keydown', C.esc, true); removeEventListener('popstate', cbrSome); C.tempos.forEach(clearTimeout); C.el.remove(); C.tr.fundo.poe(0); const a = document.querySelector('.bas-iax'); if (a) a.style.transform = ''; const c = document.querySelector('.bas-iax-log .cbr-c'); if (c) c.style.visibility = ''; const h = cbrCasa(); if (h) h.style.visibility = ''; if (C.casa) C.casa.style.visibility = ''; CBR = null; }

// a folha no dedo: de qualquer ponto quando a lista está no topo; pegar no meio da descida traz de volta
function cbrDedo(C) {
  const p = C.el.querySelector('.cbr-p'); let y0 = null, base = 0, puxa = false, u = [0, 0], vel = 0, y = 0;
  const pega = (cy, alvo) => { if (!C.indo) { if (C.novo) { y0 = null; return; } C.abre(); } y0 = C.lista.contains(alvo) && C.lista.scrollTop > 0 ? null : cy; base = C.tr.dedo.agora()[0]; puxa = false; vel = 0; u = [performance.now(), cy]; };
  const anda = (cy, e) => { if (y0 == null) return; const d = cy - y0; if (!puxa) { if (Math.abs(d) < 7) return; if (d < 0 && C.lista.scrollHeight > C.lista.clientHeight + 1) { y0 = null; return; } puxa = true; y0 = cy; C.puxou = 1; return; }
    if (e.cancelable) e.preventDefault(); const t = performance.now(); if (t > u[0]) vel = 0.6 * vel + 0.4 * ((cy - u[1]) / (t - u[0])); u = [t, cy]; y = base + d; if (y < 0) y *= 0.18; C.tr.dedo.poe(y); };
  const solta = () => { if (!puxa) { y0 = null; return; } y0 = null; puxa = false; setTimeout(() => { C.puxou = 0; }, 60); if (performance.now() - u[0] > 90) vel = 0; if (y > 110 || (vel > 0.5 && y > 24)) C.fecha(vel * 1000); else C.tr.dedo.vai(0, 0, vel * 1000); };
  p.addEventListener('touchstart', (e) => { if (e.touches.length > 1) { y0 = null; return; } pega(e.touches[0].clientY, e.target); }, { passive: true }); p.addEventListener('touchmove', (e) => anda(e.touches[0].clientY, e), { passive: false }); p.addEventListener('touchend', solta); p.addEventListener('touchcancel', solta);
  p.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button) return; pega(e.clientY, e.target); const m = (x) => anda(x.clientY, x), f = () => { removeEventListener('pointermove', m); removeEventListener('pointerup', f); solta(); }; addEventListener('pointermove', m); addEventListener('pointerup', f); });
}

/* ---------- escolher, confirmar em cascata e desfazer ---------- */
function cbrTroca(el, html) { // o texto antigo sobe e some, o novo chega no lugar
  if (cbrCalmo()) { el.innerHTML = html; return; }
  const v = document.createElement('span'); v.className = 'cbr-tx'; v.innerHTML = el.innerHTML; v.setAttribute('aria-hidden', 'true'); const n = document.createElement('span'); n.innerHTML = html; el.replaceChildren(n, v);
  v.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-8px)' }], { duration: 200, easing: 'ease-in', fill: 'forwards' }).onfinish = () => v.remove(); n.className = 'cbr-tx2'; n.animate([{ opacity: 0, transform: 'translateY(9px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: 110, easing: 'cubic-bezier(.2, .9, .25, 1)', fill: 'backwards' });
}
function cbrPoeLinha(k, on) { // a linha muda de estado: visto no ícone, texto e valor
  const C = CBR; const l = C.linhas.find((x) => x.k === k); const x = C.d.itens.find((y) => y.chave === k); if (!l || !x) return; const mar = Object.assign({}, x, { marcada: on, volta: null, parou: false });
  l.b.classList.remove('sel', 'volta'); l.b.classList.toggle('ok', on); l.i.classList.toggle('ok', on); l.b.setAttribute('aria-checked', String(on)); cbrTroca(l.b.querySelector('small'), cbrSub(mar)); const r = l.b.querySelector('.cbr-r'); cbrRola(r, brl(on ? 0 : x.valor));
  if (!cbrCalmo()) r.animate([{ transform: `translateX(${on ? -39 : 39}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2, 1, .3, 1)' }); // o anel sai e o valor escorrega até a borda
}
const cbrGrava = (ks, on) => { const m = Object.assign({}, S.profile.cortes); ks.forEach((k) => { if (on) m[k] = hojeISO().slice(0, 7); else delete m[k]; }); S.profile.cortes = m; touch('profile'); CBR.mudou = true; };
function cbrLinha(b) {
  const C = CBR; const k = b.dataset.k; const i = C.linhas.findIndex((l) => l.k === k); C.alma.olha(-0.012 + i * 0.004, 0.04, 800);
  if (b.classList.contains('ok')) { // já marcada: o toque desfaz na hora
    C.tempos.forEach(clearTimeout); C.auto = 0; cbrPoeLinha(k, false); cbrGrava([k], false); C.novo = null; C.d = cbrDados(); C.el.querySelector('.cbr-b').classList.remove('fez'); C.alma.ri(0); basSom('desliga'); cbrSoma(); return; }
  if (C.auto) return; const on = !C.sel.has(k); C.sel[on ? 'add' : 'delete'](k); b.classList.toggle('sel', on); b.setAttribute('aria-checked', String(on)); basSom(on ? 'encaixa' : 'desliga'); basVibraSeguro(6); if (on) C.alma.faz(C.sel.size === 1 ? 'curioso' : 'sim'); cbrSoma();
}
function cbrConfirma() {
  const C = CBR; if (C.auto) { C.fecha(); return; } const ks = C.linhas.map((l) => l.k).filter((k) => C.sel.has(k)); if (!ks.length) { C.fecha(); return; }
  const v = E.r2(C.d.itens.filter((x) => C.sel.has(x.chave)).reduce((s, x) => s + x.valor, 0)); C.novo = { n: ks.length, mes: v, ano: E.r2(v * 12) }; cbrGrava(ks, true); // gravado antes de animar: fechar no meio não perde nada
  C.sel.clear(); const calmo = cbrCalmo(); const em = (ms, f) => { if (calmo && ms < 2000) f(); else C.tempos.push(setTimeout(() => { if (CBR === C) f(); }, ms)); }; C.auto = 1; const passo = Math.min(210, 1500 / ks.length); const fim = 60 + (ks.length - 1) * passo + 330;
  ks.forEach((k, i) => em(60 + i * passo, () => { cbrPoeLinha(k, true); C.alma.ri(0.35 + 0.65 * (i + 1) / ks.length); C.alma.olha(-0.01, 0.035, 500); basSom('vidrinho', 0, { h: (i + 1) / ks.length }); basVibraSeguro(8); const li = C.linhas.find((l) => l.k === k).b; if (li.scrollIntoView && C.lista.scrollHeight > C.lista.clientHeight) li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }));
  em(fim, () => { C.el.querySelector('.cbr-b').classList.add('fez'); C.alma.faz('feliz'); basSom('pago'); });
  if (!acLigado('tempo')) C.tempos.push(setTimeout(() => { if (CBR === C && C.auto) C.fecha(); }, (calmo ? 0 : fim) + 1500));
}

/* ---------- o painel que desce do alto: quanto volta por mês e, depois, no ano ---------- */
function cbrPainel(C) {
  const N = C.novo, calmo = cbrCalmo(); const w = document.createElement('button'); w.className = 'cbr-pn'; w.type = 'button'; w.setAttribute('aria-label', 'Recolher');
  w.innerHTML = `<span class="cbr-pa"><span class="cbr-pb"><span class="cbr-pc"><small>Quando você cancelar, ${N.n === 1 ? 'volta' : 'voltam'}</small><b>${brl0(N.mes)}</b><em>todo mês</em></span></span></span><span class="cbr-pl" role="status">Quando você cancelar, sobram ${brl0(N.mes)} todo mês, ${brl0(N.ano)} em um ano.</span>`;
  C.el.appendChild(w); const q = (s) => w.querySelector(s); const W = w.offsetWidth, H = w.offsetHeight, seg = parseFloat(getComputedStyle(w).paddingTop) || 0; const L0 = 118;
  const dx = (v) => Math.max(0, (W - L0) / 2 * (1 - Math.min(1, v * 1.15))), dy = (v) => -(H + 8) * (1 - v);
  const pn = cbrTrilha([[q('.cbr-pa'), (v) => ({ transform: `translate(${dx(v).toFixed(2)}px, ${dy(v).toFixed(2)}px)` })], [q('.cbr-pb'), (v) => ({ transform: `translateX(${(-2 * dx(v)).toFixed(2)}px)` })], [q('.cbr-pc'), (v) => ({ transform: `translate(${dx(v).toFixed(2)}px, ${(-dy(v) * 0.72).toFixed(2)}px)` })]], 165, 20);
  const tx = cbrTrilha([...q('.cbr-pc').children].map((e, i) => [e, (v) => ({ opacity: cbrLim(v * 1.4 - i * 0.2), transform: `translateY(${(14 * (1 - v)).toFixed(2)}px)` })]), 190, 24); pn.poe(0); tx.poe(0);
  // o Cifrão salta da borda da folha para dentro do painel; na metade do salto passa para a frente de tudo
  const la = { x: 0, y: seg + 58 - (C.g.f.t - 40), s: 0.72 }; C.voo = (v) => cbrVoo(CBR_ESPIA, la, v, 0); C.tr.cif.poe(0); C.tr.cif.vai(1);
  C.tempos.push(setTimeout(() => { C.cif.style.zIndex = 5; }, calmo ? 0 : 190)); C.alma.ri(1); C.alma.olha(0, 0, 10);
  pn.vai(1, 150); tx.vai(1, 420); let foi = false;
  const recolhe = () => { if (foi || CBR !== C) return; foi = true; C.pn = null; C.tempos.forEach(clearTimeout); C.cif.style.zIndex = 5; tx.vai(0); cbrMede(); C.carta.style.visibility = ''; const vo = C.g.o; C.voo = vo ? (v) => cbrVoo(la, vo, v, -26) : (v) => cbrVoo(la, { x: 0, y: la.y - H - 30, s: la.s }, v, 0); C.tr.cif.poe(0); const cf = C.tr.cif.vai(1, 90); const f = pn.vai(0, 40); w.style.pointerEvents = 'none';
    setTimeout(cbrReage, calmo ? 0 : 260); Promise.all([f, cf]).then(() => { if (CBR === C) cbrSome(); setTimeout(() => cbrDiz(`Marquei ${N.n} para cancelar`, 'cbr_fim', { valor: `⟦${N.mes}⟧` }), calmo ? 0 : 1500); }); }; // e ele volta para o lugar dele na conversa, onde fecha o assunto
  C.pn = recolhe; w.addEventListener('click', recolhe); let ty = null; w.addEventListener('pointerdown', (e) => { ty = e.clientY; }); w.addEventListener('pointermove', (e) => { if (ty != null && ty - e.clientY > 14) recolhe(); });
  C.tempos.push(setTimeout(() => { cbrRola(q('b'), brl0(N.ano)); cbrTroca(q('em'), 'em um ano'); basSom('moeda'); C.alma.faz('feliz'); }, 2100)); if (!acLigado('tempo')) C.tempos.push(setTimeout(recolhe, 4600));
}
// o gráfico fica à vista para a mudança ser vista (a conversa rola com o fundo desfocado)
function cbrEnquadra() { const log = document.querySelector('.bas-iax-log'), g = log && log.querySelector('.cbr-g'); if (g) log.scrollTop += (cbrRet(g).y - cbrRet(log).y) - 96; }

/* ---------- o gráfico reage: nos meses à frente, o marcado solta a massinha e deixa o molde ---------- */
function cbrReage() {
  const g = document.querySelector('.bas-iax-log .cbr-g'); if (!g) return; const d = cbrDados(); if (!d.itens.length) return render(); const u = cbrUnidade(d); const calmo = cbrCalmo(); const L = cbrMeses(d);
  cbrRola(g.querySelector('.cbr-v'), basCent(d.fica)); cbrTroca(g.querySelector('.cbr-s'), cbrFrase(d)); g.classList.toggle('fez', d.marcadas > 0); g.querySelector('.cbr-pt').setAttribute('aria-label', cbrAria(d)); let k = 0;
  g.querySelectorAll('.cbr-m').forEach((c, i) => { const antes = [...c.children].map((e) => e.className); const t = document.createElement('span'); t.innerHTML = cbrPontos(L[i], u); const novo = [...t.children].map((e) => e.className); if (novo.length !== antes.length) { c.innerHTML = t.innerHTML; return; }
    [...c.children].forEach((e, j) => { if (novo[j] === antes[j]) return; e.className = novo[j]; const b = e.firstChild; if (!b || calmo) return; const some = novo[j] === 's'; const at = (i - 9) * 150 + (some ? novo.length - 1 - j : j) * 34; k++;
      b.animate(some ? [{ transform: 'none', opacity: 1 }, { transform: 'scale(1.32)', opacity: 1, offset: 0.35 }, { transform: 'scale(0)', opacity: 1 }] : [{ transform: 'scale(0)' }, { transform: 'scale(1.18)', offset: 0.6 }, { transform: 'none' }], { duration: some ? 460 : 420, delay: at, easing: some ? 'cubic-bezier(.5, 0, .7, .4)' : 'cubic-bezier(.2, .9, .3, 1)', fill: 'backwards' }); }); });
  if (k) basSom(d.marcadas ? 'bom' : 'encaixa');
}
// o dedo no gráfico: o número grande vira o do mês tocado e volta ao soltar
function cbrMes(pt, x) {
  const g = pt.closest('.cbr-g'); const cs = [...pt.children]; const r = pt.getBoundingClientRect(); const i = x == null ? -1 : Math.max(0, Math.min(cs.length - 1, Math.floor((x - r.left) / r.width * cs.length))); if (+(g.dataset.sel || -1) === i) return; g.dataset.sel = i; const d = cbrDados(); const m = i >= 0 && cbrMeses(d)[i];
  cs.forEach((c, j) => c.classList.toggle('on', j === i)); g.classList.toggle('dedo', i >= 0); cbrRola(g.querySelector('.cbr-v'), basCent(m ? (m.frente ? m.fica : m.fica + m.sai + m.volta) : d.fica)); g.querySelector('.cbr-s').textContent = m ? `em ${MES_LONGO[m.mes].toLowerCase()}${m.frente ? (d.marcadas ? ', se cancelar' : ', se nada mudar') : ''}` : cbrFrase(d); if (m) basSom('vidrinho', 0, { h: Math.min(1, pt.children[i].children.length / 14) });
}
document.addEventListener('pointerdown', (e) => { const pt = e.target.closest && e.target.closest('.cbr-pt'); if (!pt || e.button) return; cbrMes(pt, e.clientX); const m = (x) => { if (x.pointerId === e.pointerId) cbrMes(pt, x.clientX); }; const f = (x) => { if (x.pointerId !== e.pointerId) return; ['pointerup', 'pointercancel'].forEach((t) => removeEventListener(t, f)); removeEventListener('pointermove', m); if (pt.isConnected) cbrMes(pt, null); }; addEventListener('pointermove', m); addEventListener('pointerup', f); addEventListener('pointercancel', f); });
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-cbr]'); if (!b) return; if (CBR && CBR.puxou) return; const a = b.dataset.cbr; if (a === 'abrir') cbrAbrir(); else if (a === 'uso') { const m = iaEstado().msgs.find((x) => x.cbr); if (m) m.uso = 1; basSom('toque'); cbrDiz('Uso todas', 'cbr_uso', {}); } else if (!CBR || !CBR.indo) return; else if (a === 'fechar') CBR.fecha(); else if (a === 'linha') cbrLinha(b); else if (a === 'ok') cbrConfirma(); });
