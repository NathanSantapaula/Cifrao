/* Novidades do plano: tela cheia que abre quando o cliente compra um plano (site ou loja).
   Abertura (o Cifrão destranca), uma cena por recurso liberado e o fim com a grade do que ficou disponível e o tour.
   Cada cena é um pequeno comercial: um palco de vidro de desenho fixo (340 × 490, escalado para caber) mostra o app em uso,
   com um gesto próprio (arrastar, tocar, digitar, percorrer), som em cada batida e câmera leve em 3D. Título em cima e
   legenda embaixo ficam em faixas fixas: nada sai da tela. Um relógio próprio dirige tudo: segurar pausa batidas, contas,
   barras e animações. Toque à direita avança, à esquerda volta, arrastar troca, setas e Esc.
   Cores fixas: o azul oficial da marca e a cor de cada plano (--pl). */
'use strict';

const NV_IC = {
  carteira: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5V12l6 6"/></svg>',
  proventos: '<svg viewBox="0 0 24 24"><path d="M4 20V11M9.3 20V7M14.6 20v-6M20 20V4"/></svg>',
  patrimonio: '<svg viewBox="0 0 24 24"><path d="M3 17l5-5 4 3 8-9"/><path d="M15 6h5v5"/></svg>',
  importar: '<svg viewBox="0 0 24 24"><path d="M12 4v10m-4-4 4 4 4-4"/><path d="M5 18h14"/></svg>',
  assessor: '<svg viewBox="0 0 24 24"><path d="M5 18.5 4 21l3.2-1.3A8.5 8.5 0 1 0 5 18.5Z"/><path d="M8.5 11h7M8.5 14h4"/></svg>',
  recomendada: '<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7Z"/></svg>',
  relatorio: '<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4M9 13h6M9 17h4"/></svg>',
  computador: '<svg viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="11" rx="1.5"/><path d="M2 19h20"/></svg>',
  gastos: '<svg viewBox="0 0 24 24"><path d="M4 7h16v12H4Z"/><path d="M4 11h16M8 15h3"/></svg>',
  sonho: '<svg viewBox="0 0 24 24"><path d="M12 3l2.2 5 5.3.5-4 3.6 1.2 5.3L12 14.6 7.3 17.4l1.2-5.3-4-3.6 5.3-.5Z"/></svg>',
  ia: '<svg viewBox="0 0 24 24"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2"/><circle cx="12" cy="12" r="3"/></svg>',
};

// dados do cliente para as cenas (todos opcionais; sem dado, a cena usa um exemplo e diz que é exemplo)
function nvDados() {
  const C = S.C; const m = Math.min(11, S.mes != null ? S.mes : 11);
  const serie = C && C.patrimonio ? C.patrimonio.slice(0, m + 1).map((v) => +v || 0) : [];
  const prov = C && C.faturamento ? C.faturamento.slice(0, m + 1).map((v) => +v || 0) : [];
  let classes = [];
  try { const K = typeof cartAnalise === 'function' ? cartAnalise() : null; classes = ((K && K.itens) || []).filter((g) => +g.valor > 0).slice(0, 4).map((g) => ({ nome: g.nome || g.classe, v: +g.valor })); } catch (e) { /* sem carteira */ }
  return { pat: serie.length ? serie[serie.length - 1] : 0, serie, prov, provAno: prov.reduce((a, b) => a + b, 0), classes, nome: ((S.profile && S.profile.nome) || '').split(' ')[0], mes: m };
}

// as novidades de cada plano (t = nome, o = o que é, usado no tour; ir = [aba do computador, aba do App, tela do App])
function nvCenas(plano, D, antes) {
  const inv = [
    { k: 'carteira', p: 'investidor', t: 'Carteira inteligente', o: 'Veja como o seu dinheiro está dividido e para onde vai o próximo aporte.', ir: ['cart', 'investir', 'carteira'] },
    { k: 'proventos', p: 'investidor', t: 'Proventos', o: 'Todo dividendo e rendimento, mês a mês, num lugar só.', ir: ['pro', 'investir', 'proventos'] },
    { k: 'patrimonio', p: 'investidor', t: 'Patrimônio ao vivo', o: 'A evolução de tudo o que você tem, mês a mês, até o seu sonho.', ir: ['inv', 'investir', ''] },
    { k: 'importar', p: 'investidor', t: 'Tudo entra sozinho', o: 'Conecte bancos e corretoras (Open Finance) ou importe extratos e relatórios da B3.', ir: ['inv', 'investir', 'contas'] },
    { k: 'computador', p: 'investidor', t: 'Versão para computador', o: 'O painel completo na tela grande, com os mesmos dados do celular.', ir: ['geral', 'inicio', ''] },
  ];
  const ass = [
    { k: 'assessor', p: 'completo', t: `${primeiroNome()} ao seu lado`, o: 'O seu assessor acompanha o seu planejamento de perto.', ir: ['geral', 'investir', 'assessoria'] },
    { k: 'recomendada', p: 'completo', t: 'Carteira recomendada', o: `A divisão ideal para o seu perfil, montada por ${primeiroNome()}.`, ir: ['cart', 'investir', 'assessoria'] },
    { k: 'relatorio', p: 'completo', t: 'Relatório completo', o: 'Um resumo do mês pronto para imprimir ou levar para a reunião.', ir: ['relatorio', 'investir', ''] },
  ];
  const org = [
    { k: 'gastos', p: 'organizacao', t: 'Seus gastos no lugar', o: 'Cada gasto com categoria, banco e limite do mês.', ir: ['despesas', 'gastos', ''] },
    { k: 'sonho', p: 'organizacao', t: 'Seus sonhos com data', o: 'Diga o que quer conquistar e veja quanto guardar e quando chega.', ir: ['futuro', 'investir', 'sonhos'] },
    { k: 'ia', p: 'organizacao', t: 'Assistente do seu mês', o: 'Pergunte se uma compra cabe, quanto sobrou ou o que fazer agora.', ir: ['geral', 'inicio', 'ia'] },
  ];
  // só o que este plano libera além do que o cliente já tinha (do mais novo para o mais básico)
  const rk = (p) => (p === 'nenhum' ? -1 : PLANOS[E.planoNorm(p)].rank); const de = rk(antes || 'nenhum'), ate = rk(plano);
  return [['completo', ass], ['investidor', inv], ['organizacao', org]].filter(([p]) => rk(p) > de && rk(p) <= ate).flatMap(([, l]) => l);
}

function nvIr(c) {
  const [view, aba, tela] = c.ir; nvFechar();
  if (modoBasico()) { if (typeof basGuiaIr === 'function') basGuiaIr(aba, tela || null)(); return; }
  S.view = view; render(); window.scrollTo(0, 0);
}
function nvFechar() { const el = document.querySelector('.nv4'); if (!el) return; el.classList.add('sai'); setTimeout(() => el.remove(), 420); }

/* ---------- relógio: rAF para a suavidade e um intervalo de reserva (rAF para quando a página não está à vista) ---------- */
function nv4Relogio(el) {
  const R = { t: 0, pausa: false, batidas: [], anims: [], quadro: null };
  let ult = performance.now();
  const anda = (agora, max) => { const dt = Math.min(max, agora - ult); if (dt <= 0) return; ult = agora; if (!R.pausa) R.t += dt;
    // tira as vencidas antes de rodar: uma batida pode agendar outras
    const ja = R.batidas.filter(([ms]) => R.t >= ms); if (ja.length) { R.batidas = R.batidas.filter(([ms]) => R.t < ms); ja.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => { try { fn(); } catch (e) { /* a cena segue */ } }); }
    if (R.quadro) R.quadro(); };
  const passo = () => { if (!el.isConnected) return; anda(performance.now(), 64); requestAnimationFrame(passo); };
  requestAnimationFrame(passo); const iv = setInterval(() => (el.isConnected ? anda(performance.now(), 300) : clearInterval(iv)), 200);
  R.em = (ms, fn) => R.batidas.push([R.t + ms, fn]);
  R.pausar = (p) => { R.pausa = p; R.anims = R.anims.filter((a) => a.playState !== 'finished' && a.playState !== 'idle'); R.anims.forEach((a) => (p ? a.pause() : a.play())); el.classList.toggle('pausa', p); };
  R.limpar = () => { R.batidas = []; R.anims.forEach((a) => { try { a.cancel(); } catch (e) { /* */ } }); R.anims = []; };
  return R;
}

/* ---------- peças de desenho ---------- */
const nv4Curva = (pts) => (typeof basCurva === 'function' ? basCurva(pts) : 'M' + pts.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L'));
const nv4Ex = (tem) => `<em class="nv4-ex">${tem ? 'seus dados' : 'exemplo'}</em>`;
const nv4Mes = (m) => MES_LONGO[Math.max(0, Math.min(11, m))];
const nv4Mai = (s) => s[0].toUpperCase() + s.slice(1);
// anel: cada parte é um arco com ponta redonda; --len e --ini mudam por estilo e o CSS faz a transição
function nv4Anel(partes, r, id) {
  const tot = partes.reduce((a, p) => a + p.v, 0) || 1; let acc = 0;
  return partes.map((p, i) => { const f = (p.v / tot) * 100; const s = `<circle data-arc="${i}" class="nv4-arc" cx="0" cy="0" r="${r}" pathLength="100" stroke="url(#${id}${i})" style="--ini:${acc.toFixed(2)};--len:${Math.max(0.6, f - 2.4).toFixed(2)};--i:${i}"/>`; acc += f; return s; }).join('');
}
const nv4ArcosNovos = (F, vals) => { const t = vals.reduce((a, b) => a + b, 0) || 1; let acc = 0;
  vals.forEach((v, i) => { const f = (v / t) * 100; const a = F.q(`[data-arc="${i}"]`); if (a) { a.style.setProperty('--ini', acc.toFixed(2)); a.style.setProperty('--len', Math.max(0.6, f - 2.4).toFixed(2)); } acc += f; }); return t; };
const NV4_COR = [['#ffffff', '#a9c4ff'], ['#9cc0ff', '#3d6bff'], ['#8ff5c4', '#21c07c'], ['#ffe3a1', '#f0a92a']];
const nv4Grad = (id) => NV4_COR.map(([a, b], i) => `<linearGradient id="${id}${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('');
// ícone real da instituição (o mesmo do app); sem ele, a sigla na cor do banco
const nv4Banco = (n, c, id) => (id && typeof instIcone === 'function' && instDe(id) ? instIcone(id, 'nv4-bi') : `<i class="nv4-bco" style="--c:${c}">${n}</i>`);
const nv4Faisca = () => `<div class="nv4-faisca" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i style="--a:${i * 30}deg;--d:${60 + (i % 3) * 22}px"></i>`).join('')}</div>`;

/* ---------- as cenas: cada uma devolve título, legenda, o desenho e o roteiro (F = ferramentas da cena) ---------- */
function nv4Cena(k, D) {
  const mes = D.mes;
  if (k === 'carteira') {
    // gesto: tubos de vidro, um por classe, com a linha da meta; o tubo abaixo da meta acende e o aporte cai nele como líquido
    const tem = D.classes.length >= 2; const cl = (tem ? D.classes : [{ nome: 'Renda fixa', v: 46 }, { nome: 'Ações', v: 26 }, { nome: 'FIIs', v: 20 }, { nome: 'Exterior', v: 8 }]).slice(0, 4);
    const tot = cl.reduce((a, b) => a + b.v, 0) || 1; const pc = cl.map((x) => (x.v / tot) * 100); const alvo = pc.map(() => 100 / cl.length);
    const im = pc.reduce((b, x, i) => (x - alvo[i] < pc[b] - alvo[b] ? i : b), 0); const ap = tot * 0.09; const tot2 = tot + ap;
    const pc2 = cl.map((x, i) => ((x.v + (i === im ? ap : 0)) / tot2) * 100); const vAp = tem ? ap : 1000; const esc2 = (v) => Math.min(100, (v / 55) * 100).toFixed(1) + '%';
    return { h: 'Onde investir<br>agora?', leg: 'O aporte vai para <em>onde falta</em>. Sem planilha, sem achismo.', dur: 8800,
      html: `<div class="nv4-tela tb"><header><span><small>Carteira</small><b>Cada classe no seu nível</b></span>${nv4Ex(tem)}</header>
        <div class="nv4-tubos">${cl.map((x, i) => `<div class="nv4-tubo" data-t="${i}" style="--c1:${NV4_COR[i][0]};--c2:${NV4_COR[i][1]};--n:${esc2(pc[i])};--m:${esc2(alvo[i])};--i:${i}"><div class="nv4-vidro"><i class="nv4-liq"></i><i class="nv4-meta"></i></div><b data-v>${Math.round(pc[i])}%</b><small>${esc(x.nome)}</small></div>`).join('')}</div>
        <p class="nv4-tb-leg"><i></i>Meta para o seu perfil</p>
        <button type="button" tabindex="-1" class="nv4-bt" data-ap>Aportar ${brl0(vAp)}</button></div><i class="nv4-gota"></i><span class="nv4-tb-ok">Carteira em equilíbrio ✓</span>`,
      roda: (F) => {
        F.em(450, () => { F.liga('.nv4-tubos', 'on'); cl.forEach((_, i) => F.em(i * 150, () => F.som('tick', { f: 1300 + i * 220, v: 0.03 }))); });
        F.em(2000, () => { F.liga(`[data-t="${im}"]`, 'falta'); F.som('pop', { f: 520, v: 0.035 }); });
        F.em(3000, () => F.dedo('[data-ap]'));
        F.em(3500, () => F.voa('.nv4-gota', '[data-ap]', `[data-t="${im}"] .nv4-vidro`, 800));
        F.em(4300, () => { F.som('sobe', { d: 0.9 }); F.vibra(); cl.forEach((_, i) => { const t = F.q(`[data-t="${i}"]`); t.style.setProperty('--n', esc2(pc2[i])); F.conta(`[data-t="${i}"] [data-v]`, pc[i], pc2[i], 900, (v) => Math.round(v) + '%'); });
          F.liga(`[data-t="${im}"]`, 'enche'); });
        F.em(5300, () => { F.liga(`[data-t="${im}"]`, 'ok'); F.liga('.nv4-tb-ok', 've'); F.som('sonho-ok'); });
        F.em(5600, () => F.leg());
      } };
  }
  if (k === 'proventos') {
    // a roleta do app: um traço por provento num arco; chega girando, o pagamento novo nasce na ponta e o dedo gira pelos anteriores
    const tem = D.prov.filter((x) => x > 0).length >= 3; const tk = [['ITSA4', 'IT'], ['KNRI11', 'KN'], ['BBAS3', 'BB'], ['HGLG11', 'HG'], ['TAEE11', 'TA']];
    const ex = [62, 48, 91, 55, 70, 104, 66, 83, 118, 97, 112, 74, 58, 88, 95, 61, 79, 92.1];
    const E2 = (tem ? D.prov.map((v, m) => [tk[m % 5], m, v]).filter((e) => e[2] > 0) : ex.map((v, i) => [tk[i % 5], Math.floor((i * 12) / ex.length), v]));
    if (!tem) E2[E2.length - 1] = [tk[1], new Date().getMonth(), 92.1];
    const n = E2.length; const mx = Math.max(...E2.map((e) => e[2])); const tot0 = E2.slice(0, -1).reduce((a, e) => a + e[2], 0); const ult = E2[n - 1]; const st = 10, RR = 118;
    const TOP = tk.map(([t, ab]) => [t, ab, E2.filter((e) => e[0][0] === t).reduce((a, e) => a + e[2], 0)]).sort((x, y) => y[2] - x[2]).slice(0, 3);
    return { h: 'Quanto o seu dinheiro<br>te paga?', leg: 'Caiu um provento, <em>ele entra na conta sozinho</em>. Gire e veja quem pagou.', dur: 9600,
      html: `<div class="nv4-tela pv"><header><span><small>Proventos</small><b>Recebido em ${new Date().getFullYear()}</b></span>${nv4Ex(tem)}</header>
        <div class="nv4-rl"><i class="nv4-rl-luz"></i><div class="nv4-rl-c"><b data-c>${brl0(tot0)}</b><em data-q>${n - 1} proventos</em></div>
          <div class="nv4-rl-arco">${E2.map((e, i) => `<i class="${i === n - 1 ? 'novo' : ''}" style="--l:${(14 + 22 * (e[2] / mx)).toFixed(1)}px"></i>`).join('')}${Array.from({ length: 16 }, (_, k) => `<i class="g" data-g="${k < 8 ? -1 - k : n + k - 8}"></i>`).join('')}</div><span class="nv4-rl-knob"></span></div>
        <div class="nv4-rl-pill"><i data-pi></i><span><b data-pn></b><small data-pm></small></span><b data-pv></b></div>
        <div class="nv4-rl-top"><small>Quem mais pagou no ano</small>${TOP.map(([t, ab, v], i) => `<span style="--i:${i}"><i>${ab}</i><b>${t}</b><s style="--w:${((v / TOP[0][2]) * 100).toFixed(0)}%"></s><em>${brl0(v)}</em></span>`).join('')}</div></div>
        <div class="nv4-not gs pv" data-n><i class="nv4-moe">$</i><span><b>${ult[0][0]} · agora</b>Pagou ${brl(ult[2])} de proventos</span></div><i class="nv4-moeda">$</i><i class="nv4-rl-mais">+ ${brl(ult[2])}</i>`,
      roda: (F) => {
        const T = [...F.q('.nv4-rl-arco').querySelectorAll('i:not(.g)')]; const G = [...F.q('.nv4-rl-arco').querySelectorAll('i.g')]; let sel = -1;
        const pinta = (pos) => { T.forEach((t, i) => { const a = (pos - i) * st; const o = Math.abs(a) > 100 ? 0 : 1 - (Math.abs(a) / 100) ** 3; const L = parseFloat(t.style.getPropertyValue('--l'));
            t.style.transform = `rotate(${a.toFixed(2)}deg) translateY(${RR - L}px)`; t.style.opacity = t.classList.contains('novo') ? 0 : o.toFixed(3); });
          G.forEach((g) => { const a = (pos - +g.dataset.g) * st; const o = Math.abs(a) > 100 ? 0 : 1 - (Math.abs(a) / 100) ** 3; g.style.transform = `rotate(${a.toFixed(2)}deg) translateY(${RR - 12}px)`; g.style.opacity = (o * 0.25).toFixed(3); });
          const k = Math.max(0, Math.min(n - 1, Math.round(pos))); if (k === sel || T[k].classList.contains('novo')) return; if (T[sel]) T[sel].classList.remove('on'); sel = k; T[k].classList.add('on');
          const e = E2[k]; F.q('[data-pi]').textContent = e[0][1]; F.q('[data-pn]').textContent = e[0][0]; F.q('[data-pm]').textContent = nv4Mai(nv4Mes(e[1])); F.q('[data-pv]').textContent = brl(e[2]); F.som('tick', { f: 2000 + (k % 6) * 120, v: 0.02 }); };
        const vai = (de, ate, dur, ez) => F.anda(dur, (p) => pinta(de + (ate - de) * (ez ? ez(p) : 1 - (1 - p) ** 3)));
        pinta(n - 2 + 9);
        F.em(350, () => { F.liga('.nv4-rl', 'on'); F.som('whoosh', { d: 1.1, v: 0.03, de: 300, para: 1500 }); vai(n - 2 + 9, n - 2, 1250, (x) => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2); });
        F.em(1800, () => { F.liga('.nv4-rl-pill', 've'); F.liga('.nv4-rl-top', 've'); });
        F.em(2300, () => { F.liga('[data-n]', 've'); F.som('pop', { f: 880, v: 0.045 }); F.vibra(); });
        F.em(3100, () => { F.voa('.nv4-moeda', '[data-n] .nv4-moe', '.nv4-rl-knob', 850); F.liga('[data-n]', 'sai'); });
        F.em(3950, () => { F.liga('.nv4-rl', 'bate'); F.liga('.nv4-rl-mais', 've'); const t = T[n - 1]; t.classList.remove('novo'); t.classList.add('nasce'); vai(n - 2, n - 1, 500); F.conta('[data-c]', tot0, tot0 + ult[2], 700); F.txt('[data-q]', `caiu agora · + ${brl(ult[2])}`); F.liga('[data-q]', 'novo');
          F.liga('.nv4-rl', 'pulso'); F.som('ok'); F.vibra(); });
        F.em(5100, () => F.dedo('.nv4-rl-knob', { ate: [120, 0], dur: 1300 }));
        F.em(5750, () => vai(n - 1, n - 8, 1300, (p) => p));
        F.em(7200, () => { vai(n - 8, n - 1, 900); F.som('whoosh', { d: 0.5, v: 0.02, de: 1200, para: 400 }); });
        F.em(7500, () => F.leg());
      } };
  }
  if (k === 'patrimonio') {
    // gesto: a curva se desenha; o dedo percorre os meses com o balão; no fim, o recorde estoura em faíscas
    const tem = D.serie.filter((x) => x > 0).length >= 3; const sr = tem ? D.serie : [100, 104, 102, 109, 114, 112, 121, 127, 131, 138, 142, 151].map((x) => x * 1000);
    const mn = Math.min(...sr), mx = Math.max(...sr), rg = mx - mn || 1; const W = 304, H = 190; const gan = Math.max(0, sr[sr.length - 1] - sr[0]);
    const pts = sr.map((val, i) => [10 + (i * (W - 20)) / Math.max(1, sr.length - 1), H - 18 - ((val - mn) / rg) * (H - 60)]);
    const d = nv4Curva(pts), u = pts[pts.length - 1]; const cres = sr[0] > 0 ? (sr[sr.length - 1] / sr[0] - 1) * 100 : 0;
    return { h: 'Quanto você<br>já construiu?', leg: 'Cada aporte vira história. <em>Mês a mês</em>, até o seu sonho.', dur: 8600,
      html: `<div class="nv4-tela"><header><span><small>Patrimônio</small><b>Tudo o que você tem</b></span>${nv4Ex(tem)}</header>
        <div class="nv4-tot"><b data-c>${brl0(sr[0])}</b>${cres > 0 ? `<span class="nv4-chip" data-cr>▲ ${cres.toFixed(1).replace('.', ',')}% no ano</span>` : ''}</div>
        <div class="nv4-graf"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs><linearGradient id="nv4A" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0ff" stop-opacity=".45"/><stop offset="1" stop-color="#7fa6ff" stop-opacity="0"/></linearGradient>
          <linearGradient id="nv4L" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7fb0ff"/><stop offset=".6" stop-color="#fff"/><stop offset="1" stop-color="#8ff5c4"/></linearGradient><filter id="nv4Br" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="5"/></filter></defs>
          ${[50, 90, 130].map((y) => `<line class="nv4-gl" x1="0" x2="${W}" y1="${y}" y2="${y}"/>`).join('')}
          <path class="nv4-area" d="${d}L${u[0].toFixed(1)} ${H}L${pts[0][0].toFixed(1)} ${H}Z" fill="url(#nv4A)"/><path class="nv4-traco br" d="${d}" pathLength="100" stroke="url(#nv4L)" filter="url(#nv4Br)"/><path class="nv4-traco" d="${d}" pathLength="100" stroke="url(#nv4L)"/>
          ${pts.slice(0, -1).map((q, i) => `<circle class="nv4-pm" style="--i:${i}" cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="2.6"/>`).join('')}<circle class="nv4-pt-h" cx="${u[0].toFixed(1)}" cy="${u[1].toFixed(1)}" r="5"/>
          <circle class="nv4-pt" cx="${u[0].toFixed(1)}" cy="${u[1].toFixed(1)}" r="5"/></svg>
          <i class="nv4-cur"></i><i class="nv4-cpt"></i><div class="nv4-tip"><small data-tm></small><b data-tv></b></div></div>
        <div class="nv4-meses">${['jan', 'abr', 'jul', 'out', 'dez'].map((m) => `<span>${m}</span>`).join('')}</div>
        <div class="nv4-par"><span><small>Você aportou</small><b data-ap>${brl0(0)}</b></span><span><small>O dinheiro rendeu</small><b data-rd>${brl0(0)}</b></span><i class="nv4-split"><s></s><s></s></i></div></div>
        <span class="nv4-selo">Novo recorde</span>${nv4Faisca()}`,
      roda: (F) => {
        F.em(450, () => { F.liga('.nv4-graf', 'on'); F.liga('.nv4-par', 'on'); F.som('sobe', { d: 1.8 }); F.conta('[data-c]', sr[0], sr[sr.length - 1], 1900); F.conta('[data-ap]', 0, gan * 0.7, 1900); F.conta('[data-rd]', 0, gan * 0.3, 1900); });
        F.em(1900, () => F.liga('[data-cr]', 've'));
        F.em(2600, () => F.dedo('.nv4-graf', { de: [pts[0][0] - W / 2, pts[0][1] - H / 2], ate: [u[0] - W / 2, u[1] - H / 2], dur: 1700 }));
        F.em(3250, () => { const g = F.q('.nv4-graf'); g.classList.add('scrub'); let ult = -1;
          F.anda(1700, (p) => { const i = Math.min(pts.length - 1, Math.round(p * (pts.length - 1))); const j = Math.min(pts.length - 1, i + 1); const f = p * (pts.length - 1) - Math.floor(p * (pts.length - 1));
            const a = pts[Math.floor(p * (pts.length - 1))], b = pts[Math.min(pts.length - 1, Math.floor(p * (pts.length - 1)) + 1)];
            g.style.setProperty('--x', (a[0] + (b[0] - a[0]) * f).toFixed(1) + 'px'); g.style.setProperty('--y', (a[1] + (b[1] - a[1]) * f).toFixed(1) + 'px'); void j;
            if (i !== ult) { ult = i; F.q('[data-tm]').textContent = nv4Mai(nv4Mes(i)); F.q('[data-tv]').textContent = brl0(sr[i]); F.som('tick', { f: 1800 + i * 90, v: 0.02 }); } }); });
        F.em(5050, () => { F.q('.nv4-graf').classList.remove('scrub'); F.liga('.nv4-selo', 've'); F.liga('.nv4-faisca', 've'); F.som('conquista'); F.vibra(); });
        F.em(5400, () => F.leg());
      } };
  }
  if (k === 'importar') {
    // gesto: ligar o interruptor; os bancos se conectam ao app e os lançamentos chegam sozinhos
    const B = [['Nu', '#8a05be', 'Mercado', '− R$ 186,40', 'Nubank', 'nubank'], ['It', '#ec7000', 'Combustível', '− R$ 220,00', 'Itaú', 'itau'], ['XP', '#1f2937', 'Dividendo KNRI11', '+ R$ 92,10', 'XP', 'xp'], ['BB', '#f8d117', 'Farmácia', '− R$ 64,90', 'BB', 'bb']];
    return { h: 'Cansou de<br>digitar tudo?', leg: 'Bancos e corretora conectados. Tudo <em>entra sozinho</em>.', dur: 8600,
      html: `<div class="nv4-tela"><header><span><small>Contas conectadas</small><b>Open Finance</b></span><em class="nv4-ex">exemplo</em></header>
        <div class="nv4-hub"><svg viewBox="-120 -50 240 100">${[[-88, -30], [88, -30], [-88, 30], [88, 30]].map(([x, y], i) => `<path class="nv4-fio" data-f="${i}" d="M0 0L${x} ${y}"/>`).join('')}</svg>
          <img class="nv4-hub-c" src="assets/img/icon-192.png" alt="">${B.map(([n, c, , , , id], i) => `<span class="nv4-hub-b" data-b="${i}" style="--x:${i % 2 ? 88 : -88}px;--y:${i < 2 ? -30 : 30}px;--i:${i}">${nv4Banco(n, c, id)}</span>`).join('')}</div>
        <div class="nv4-sw"><span><b>Atualizar sozinho</b><small>Seus bancos direto no app</small></span><i data-sw><s></s></i></div>
        <ul class="nv4-lista imp">${B.map(([n, c, o, val, nm, id], i) => `<li data-p="${i}">${nv4Banco(n, c, id)}<span><b>${o}</b><small>${nm} · <s class="nv4-vivo">Ao vivo</s></small></span><em class="${val[0] === '+' ? '' : 'neg'}">${val}</em></li>`).join('')}</ul></div>
        <span class="nv4-carimbo">Sem digitar nada</span>`,
      roda: (F) => {
        F.em(450, () => { F.liga('.nv4-hub', 'on'); B.forEach((_, i) => F.em(i * 160, () => F.som('pop', { f: 600 + i * 140, v: 0.03 }))); });
        F.em(1900, () => F.dedo('[data-sw]'));
        F.em(2450, () => { F.liga('.nv4-sw', 'on'); F.liga('.nv4-hub', 'liga'); F.som('ok'); F.vibra(); });
        B.forEach((_, i) => F.em(3000 + i * 430, () => { F.liga(`[data-p="${i}"]`, 've'); F.liga(`[data-b="${i}"]`, 'manda'); F.liga(`[data-f="${i}"]`, 'manda'); F.som('tick', { f: 2000 + i * 200, v: 0.03 }); }));
        F.em(5000, () => { F.liga('.nv4-carimbo', 've'); F.som('cadeado'); F.vibra(); });
        F.em(5300, () => F.leg());
      } };
  }
  if (k === 'gastos') {
    // gesto: o aviso do banco chega, o Cifrão põe na categoria sozinho, o valor cai no anel e um toque mostra a área
    const ar = [{ n: 'Moradia', v: 1080 }, { n: 'Mercado', v: 690 }, { n: 'Transporte', v: 460 }, { n: 'Lazer', v: 340 }]; const tot = ar.reduce((a, b) => a + b.v, 0); const lim = 3000; const nv = 158.9; const mx = 1080;
    const depois = ar.map((x, i) => x.v + (i === 3 ? nv : 0)); const p0 = (tot / lim) * 100, p1 = ((tot + nv) / lim) * 100;
    return { h: 'Para onde vai<br>o seu dinheiro?', leg: 'O gasto chega, <em>já na categoria certa</em>, e o limite avisa antes.', dur: 9200,
      html: `<div class="nv4-tela gs"><header><span><small>Gastos</small><b>${esc(nv4Mai(nv4Mes(mes)))}</b></span><em class="nv4-ex">exemplo</em></header>
        <div class="nv4-not gs" data-n>${nv4Banco('Nu', '#8a05be', 'nubank')}<span><b>Nubank · agora</b>Compra de ${brl(nv)} em Show Ingressos</span><i class="nv4-gs-cat">✦ Lazer</i></div>
        <div class="nv4-ct-anel gs"><svg viewBox="-100 -100 200 200"><defs>${nv4Grad('nv4g')}</defs><circle class="nv4-aro" r="76"/><g>${nv4Anel(ar.map((x) => ({ v: x.v })), 76, 'nv4g')}</g></svg>
          <div class="nv4-ct-c"><small data-cs>Gasto no mês</small><b data-c>${brl0(tot)}</b><span data-cl>${Math.round(p0)}% do limite</span></div></div>
        <ul class="nv4-gs-l">${ar.map((x, i) => `<li data-r="${i}" style="--c1:${NV4_COR[i][0]};--c2:${NV4_COR[i][1]};--w:${((x.v / mx) * 100).toFixed(1)}%;--i:${i}"><i></i><span>${x.n}</span><b data-gv="${i}">${brl0(x.v)}</b><s></s></li>`).join('')}</ul>
        <span class="nv4-gs-al"><i></i>${Math.round(p1)}% do limite · vá com calma</span></div><i class="nv4-ficha">${brl0(nv)}</i>`,
      roda: (F) => {
        F.em(450, () => { F.liga('.nv4-ct-anel', 'on'); F.liga('.nv4-gs-l', 'on'); ar.forEach((_, i) => F.em(i * 140, () => F.som('tick', { f: 1400 + i * 200, v: 0.03 }))); });
        F.em(1700, () => { F.liga('[data-n]', 've'); F.som('pop', { f: 880, v: 0.045 }); F.vibra(); });
        F.em(2600, () => { F.liga('.nv4-gs-cat', 've'); F.som('brilho', { b: 84 }); });
        F.em(3300, () => { F.voa('.nv4-ficha', '.nv4-gs-cat', '.nv4-ct-anel', 800); F.liga('[data-n]', 'sai'); });
        F.em(4100, () => { F.som('pop', { f: 500, v: 0.04 }); nv4ArcosNovos(F, depois); F.liga('.nv4-ct-anel', 'pulso'); F.conta('[data-c]', tot, tot + nv, 700);
          F.liga('.nv4-ct-anel', 'alerta'); F.conta('[data-cl]', p0, p1, 900, (v) => Math.round(v) + '% do limite');
          const r = F.q('[data-r="3"]'); r.style.setProperty('--w', ((depois[3] / mx) * 100).toFixed(1) + '%'); r.classList.add('novo'); F.conta('[data-gv="3"]', ar[3].v, depois[3], 700); });
        F.em(5100, () => F.dedo('[data-r="3"]'));
        F.em(5600, () => { F.liga('.nv4-ct-anel', 'foco'); { const a3 = F.q('[data-arc="3"]'); const m = (parseFloat(a3.style.getPropertyValue('--ini')) + parseFloat(a3.style.getPropertyValue('--len')) / 2) / 100 * Math.PI * 2; a3.style.translate = `${(Math.cos(m) * 9).toFixed(1)}px ${(Math.sin(m) * 9).toFixed(1)}px`; } F.liga('[data-r="3"]', 'foco'); F.txt('[data-cs]', 'Lazer'); F.txt('[data-c]', brl0(depois[3])); F.txt('[data-cl]', `${Math.round((depois[3] / (tot + nv)) * 100)}% do mês`); F.som('tick', { f: 1900, v: 0.04 }); });
        F.em(6400, () => { F.liga('.nv4-gs-al', 've'); F.som('tick', { f: 880, v: 0.05 }); F.vibra(); });
        F.em(6700, () => F.leg());
      } };
  }
  if (k === 'sonho') {
    // roleta de sonhos: os objetos 3D do app passam girando, param na viagem e ela sobe grande; depois, guardar mais faz chegar antes
    const ano = new Date().getFullYear(); const dt = (m) => `${MES_LONGO[((m % 12) + 12) % 12].slice(0, 3)} ${ano + Math.floor(m / 12)}`; const m0 = 38, m1 = 27;
    const OB = [['imovel', 'Casa própria'], ['carro', 'Carro novo'], ['viagem', 'Viagem'], ['casamento', 'Casamento'], ['aposentadoria', 'Aposentadoria'], ['educacao', 'Estudos']];
    const L = Array.from({ length: 24 }, (_, i) => OB[i % OB.length]); const alvo = 20; // L[20] = viagem
    return { h: 'Quanto falta<br>para o seu sonho?', leg: 'Escolha o sonho e veja <em>quando ele chega</em>. Guardando mais, chega antes.', dur: 10200,
      html: `<div class="nv4-tela sn3"><header><span><small>Seu sonho</small><b data-sn>Qual é o seu sonho?</b></span><em class="nv4-ex">exemplo</em></header>
        <div class="nv4-sn3-v"><b data-g>${brl0(0)}</b><span>de ${brl0(30000)}</span><em data-pc>0%</em></div><i class="nv4-sn3-bar"><s></s></i>
        <div class="nv4-sn3-mapa"><i class="nv4-sn3-halo"></i><i class="nv4-sn3-base"></i><div class="nv4-sn3-rol">${L.map(([t, n], i) => `<span data-o="${i}"><img src="assets/img/o3/${t}.png?v=4" alt=""><small>${n}</small></span>`).join('')}</div><i class="nv4-sn3-seta"></i></div>
        <div class="nv4-sn3-p"><span><small>Guardando por mês</small><b data-ap>${brl0(500)}</b></span><span><small>Chega em</small><b data-dt2>${dt(m0)}</b></span></div>
        <button type="button" tabindex="-1" class="nv4-bt" data-mais>Guardar + R$ 300 por mês</button></div>
        <span class="nv4-chip nv4-sn3-chip">${m0 - m1} meses antes ✦</span>${nv4Faisca()}`,
      roda: (F) => {
        const O = [...F.q('.nv4-sn3-rol').children]; let ult = -1;
        const pinta = (pos) => { O.forEach((o, i) => { const d = i - pos; const ad = Math.abs(d); o.style.transform = `translateX(${(d * 92).toFixed(1)}px) scale(${Math.max(0.45, 1 - ad * 0.28).toFixed(3)})`; o.style.opacity = Math.max(0, 1 - ad * 0.38).toFixed(3); o.style.zIndex = 10 - Math.round(ad); });
          const k = Math.round(pos); if (k !== ult) { ult = k; F.som('tick', { f: 1800 + (k % 6) * 90, v: 0.025 }); } };
        pinta(2);
        F.em(300, () => { F.liga('.nv4-tela', 'on'); F.som('whoosh', { d: 2.2, v: 0.03, de: 1800, para: 500 }); F.anda(2600, (p) => pinta(2 + (alvo - 2) * (1 - (1 - p) ** 4))); });
        F.em(3000, () => { F.liga('.nv4-tela', 'esc'); O[alvo].classList.add('sel'); F.txt('[data-sn]', 'Viagem ao Japão'); F.som('sonho-ok'); F.vibra();
          F.conta('[data-g]', 0, 12600, 1300); F.conta('[data-pc]', 0, 42, 1300, (v) => Math.round(v) + '%'); });
        F.em(4900, () => F.dedo('[data-mais]'));
        F.em(5400, () => { F.liga('.nv4-tela', 'antes'); F.conta('[data-ap]', 500, 800, 900); F.som('whoosh', { d: 1.2, v: 0.03, de: 1600, para: 600 }); let u2 = m0;
          F.anda(1400, (p) => { const mm = Math.round(m0 - (m0 - m1) * (1 - (1 - p) ** 3)); if (mm !== u2) { u2 = mm; F.q('[data-dt2]').textContent = dt(mm); F.som('tick', { f: 1600 + (m0 - mm) * 130, v: 0.03 }); } }); });
        F.em(6900, () => { F.liga('.nv4-sn3-chip', 've'); F.liga('.nv4-faisca', 've'); F.som('sonho-ok'); F.vibra(); });
        F.em(7300, () => F.leg());
      } };
  }
  if (k === 'ia') {
    // a tela real do assistente: saudação, a pergunta digitada no campo, "Olhando seus gastos…", a resposta e o cartão com o número
    const per = 'Posso comprar um celular de R$ 3 mil?'; const resp = 'Cabe. Em 3 parcelas de R$ 1.000 você fica R$ 420 abaixo do seu limite do mês.';
    const oi = `${new Date().getHours() < 12 ? 'Bom dia' : new Date().getHours() < 18 ? 'Boa tarde' : 'Boa noite'}${D.nome ? ', ' + esc(D.nome) : ''}! Em que posso ajudar com o seu planejamento hoje?`;
    return { h: 'Isso cabe<br>no meu mês?', leg: 'Ele responde <em>com os seus números</em>, sem nada sair do aparelho.', dur: 10000,
      html: `<div class="nv4-tela ia2"><i class="nv4-ia2-luz"></i><header><i class="nv4-ia2-bt">‹</i><em class="nv4-ex">exemplo</em><i class="nv4-ia2-bt dois"><s>✎</s><s>◷</s></i></header>
        <div class="nv4-ia2-conv"><span class="nv4-ia2-cif"><span class="cifrao" data-volume></span></span><p class="nv4-ia2-oi">${oi}</p>
          <p class="nv4-ia2-eu"></p><p class="nv4-ia2-pen"><i>$</i><span>Olhando seus gastos…</span></p><p class="nv4-ia2-r"></p>
          <div class="nv4-ia2-card"><span><small>Limite do mês depois da compra</small><b>87%</b></span><i><s></s></i><small>Sobra prevista <b>${brl0(420)}</b></small></div></div>
        <div class="nv4-ia2-fichas"><span>Onde mais gastei?</span><span>Quanto sobrou?</span><span>Bati a meta?</span></div>
        <div class="nv4-ia2-campo"><span class="nv4-dig" data-d></span><small class="nv4-ia2-ph">Pergunte sobre o seu dinheiro</small><div><i>+</i><b>Cifrão Intelligence</b><i class="mic">●</i><button type="button" tabindex="-1" data-env>↑</button></div></div></div>`,
      roda: (F) => {
        F.em(300, () => { F.liga('.nv4-tela', 'on'); F.som('brilho', { b: 81 }); });
        F.em(700, () => { F.liga('.nv4-ia2-oi', 've'); F.som('pop', { f: 760, v: 0.03 }); });
        F.em(1300, () => { F.liga('.nv4-ia2-campo', 'foco'); F.digita('[data-d]', per, 20); });
        F.em(3450, () => F.dedo('[data-env]'));
        F.em(3950, () => { F.q('[data-d]').textContent = ''; F.q('.nv4-ia2-campo').classList.remove('foco'); F.q('.nv4-ia2-eu').textContent = per; F.liga('.nv4-ia2-eu', 've'); F.som('whoosh', { d: 0.35, v: 0.03, de: 800, para: 3000 }); });
        F.em(4400, () => { F.liga('.nv4-ia2-pen', 've'); try { window.Cifrao.expressao(F.q('.nv4-ia2-cif .cifrao'), 'pensando'); } catch (e) { /* */ } });
        F.em(5600, () => { F.liga('.nv4-ia2-pen', 'sai'); F.liga('.nv4-ia2-r', 've'); const t = F.q('.nv4-ia2-r'); const w = resp.split(' ');
          w.forEach((_, i) => F.em(i * 75, () => { t.textContent = w.slice(0, i + 1).join(' '); if (i % 3 === 0) F.som('tick', { f: 2600, v: 0.012 }); })); });
        F.em(7000, () => { F.liga('.nv4-ia2-card', 've'); F.som('ok'); F.vibra(); try { window.Cifrao.expressao(F.q('.nv4-ia2-cif .cifrao'), 'feliz'); } catch (e) { /* */ } });
        F.em(7400, () => F.leg());
      } };
  }
  if (k === 'assessor') {
    // gesto: o aviso chega na tela de bloqueio; um toque abre a conversa com o assessor e a reunião fica marcada
    const av = esc(CFG.consultorFoto || 'assets/img/nathan.jpg'); const nm = esc(primeiroNome()); const hr = new Date(); const hh = `${String(hr.getHours()).padStart(2, '0')}:${String(hr.getMinutes()).padStart(2, '0')}`;
    const ola = `Olhei o seu planejamento de ${esc(nv4Mes(mes))}${D.nome ? ', ' + esc(D.nome) : ''}.`;
    return { h: 'E se você não<br>decidisse sozinho?', leg: `${nm} acompanha o seu planejamento <em>de perto</em>.`, dur: 9400,
      html: `<div class="nv4-tela as"><div class="nv4-bloq"><small>${esc(['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'][hr.getDay()])}, ${hr.getDate()} de ${esc(nv4Mes(hr.getMonth()))}</small><b>${hh}</b>
          <div class="nv4-not"><img src="${av}" alt=""><span><b>${nm}</b>${ola}</span><small>agora</small></div></div>
        <div class="nv4-chat"><header><img src="${av}" alt=""><span><b>${esc(CFG.consultor || 'Seu assessor')}</b><small><i></i>online</small></span></header>
          <div class="nv4-msgs"><p class="ele" data-m="0">${ola}</p><p class="ele" data-m="1">A sua reserva está quase pronta. Que tal falarmos da carteira?</p>
          <p class="nv4-pensa cx" data-m="2"><i></i><i></i><i></i></p><p class="eu" data-m="3">Bora! Pode ser amanhã? <i class="nv4-lido">✓✓</i></p>
          <div class="nv4-agenda" data-m="4"><i>${new Date(Date.now() + 864e5).getDate()}</i><span><b>Conversa com ${nm}</b><small>amanhã · 10:00</small></span><em>✓</em></div></div>
          <div class="nv4-campo"><span class="nv4-dig" data-d></span></div></div></div>`,
      roda: (F) => {
        F.em(900, () => { F.liga('.nv4-not', 've'); F.som('pop', { f: 880, v: 0.045 }); F.vibra(); });
        F.em(2000, () => F.dedo('.nv4-not'));
        F.em(2600, () => { F.liga('.nv4-tela', 'abre'); F.som('whoosh', { d: 0.5, v: 0.03, de: 400, para: 2400 }); });
        F.em(3200, () => { F.liga('[data-m="0"]', 've'); F.som('pop', { f: 700, v: 0.03 }); });
        F.em(3600, () => F.liga('[data-m="2"]', 've'));
        F.em(4400, () => { F.q('[data-m="2"]').classList.remove('ve'); F.liga('[data-m="1"]', 've'); F.som('pop', { f: 760, v: 0.03 }); });
        F.em(4800, () => F.digita('[data-d]', 'Bora! Pode ser amanhã?', 30));
        F.em(6000, () => { F.q('[data-d]').textContent = ''; F.liga('[data-m="3"]', 've'); F.som('whoosh', { d: 0.3, v: 0.025, de: 900, para: 3200 }); });
        F.em(6500, () => { F.liga('.nv4-lido', 'azul'); F.liga('[data-m="4"]', 've'); F.som('sonho-ok'); F.vibra(); });
        F.em(6800, () => F.leg());
      } };
  }
  if (k === 'recomendada') {
    // gesto: o radar da carteira de hoje; a recomendação do assessor aparece tracejada em dourado; um toque em Aplicar transforma uma na outra
    const nm = ['Renda fixa', 'Ações', 'FIIs', 'Exterior']; const hj = [62, 20, 18, 0], rc = [40, 25, 20, 15]; const pn = esc(primeiroNome());
    const ang = [-90, 0, 90, 180].map((a) => (a * Math.PI) / 180); const r = (v) => 12 + (v / 65) * 96;
    const pol = (vs) => vs.map((v, i) => `${(Math.cos(ang[i]) * r(v)).toFixed(1)},${(Math.sin(ang[i]) * r(v)).toFixed(1)}`).join(' ');
    return { h: 'Qual é a carteira<br>certa para você?', leg: `A divisão ideal para o seu perfil, <em>montada por ${pn}</em>.`, dur: 9000,
      html: `<div class="nv4-tela rd"><header><span><small>Carteira</small><b>Hoje × recomendada</b></span><em class="nv4-ex">exemplo</em></header>
        <div class="nv4-rd"><svg viewBox="-150 -125 300 250">${[0.33, 0.66, 1].map((f) => `<polygon class="nv4-rd-g" points="${pol([65, 65, 65, 65].map((v) => v * f - 12 * (1 - f) * 0))}"/>`).join('')}
          ${ang.map((a) => `<line class="nv4-rd-g" x1="0" y1="0" x2="${(Math.cos(a) * 108).toFixed(1)}" y2="${(Math.sin(a) * 108).toFixed(1)}"/>`).join('')}
          <polygon class="nv4-rd-rc" points="${pol(rc)}"/><polygon class="nv4-rd-hj" data-pol points="${pol(hj)}"/>
          ${hj.map((v, i) => `<circle class="nv4-rd-pt" data-pt="${i}" r="4" cx="${(Math.cos(ang[i]) * r(v)).toFixed(1)}" cy="${(Math.sin(ang[i]) * r(v)).toFixed(1)}"/>`).join('')}</svg>
          ${nm.map((x, i) => `<span class="nv4-rd-l" data-i="${i}"><small>${x}</small><b data-v="${i}">${hj[i]}%</b></span>`).join('')}</div>
        <div class="nv4-rd-aj">${nm.map((x, i) => `<span data-aj="${i}" class="${rc[i] >= hj[i] ? 'up' : 'dn'}" style="--i:${i}">${rc[i] >= hj[i] ? '▲ +' : '▼ '}${rc[i] - hj[i]}% ${x}</span>`).join('')}</div>
        <div class="nv4-rec"><img src="${esc(CFG.consultorFoto || 'assets/img/nathan.jpg')}" alt=""><span><b>Recomendação de ${pn}</b><small data-rs>feita para o seu perfil</small></span><button type="button" tabindex="-1" class="nv4-bt mini" data-apl>Aplicar</button></div></div>`,
      roda: (F) => {
        F.em(300, () => { F.liga('.nv4-rd', 'on'); F.som('brilho', { b: 74 }); nm.forEach((_, i) => F.em(300 + i * 120, () => F.som('tick', { f: 1400 + i * 200, v: 0.025 }))); });
        F.em(1700, () => { F.liga('.nv4-rec', 've'); F.som('pop', { f: 820, v: 0.04 }); });
        F.em(2300, () => { F.liga('.nv4-rd', 'rc'); F.som('whoosh', { d: 0.7, v: 0.025, de: 1800, para: 600 }); });
        F.em(3300, () => F.dedo('[data-apl]'));
        F.em(3800, () => { F.liga('.nv4-rd', 'muda'); F.som('sobe', { d: 1.2 }); const pg = F.q('[data-pol]');
          F.anda(1200, (p) => { const e = 1 - (1 - p) ** 3; const vs = hj.map((v, i) => v + (rc[i] - v) * e); pg.setAttribute('points', pol(vs));
            vs.forEach((v, i) => { const c = F.q(`[data-pt="${i}"]`); c.setAttribute('cx', (Math.cos(ang[i]) * r(v)).toFixed(1)); c.setAttribute('cy', (Math.sin(ang[i]) * r(v)).toFixed(1)); F.q(`[data-v="${i}"]`).textContent = Math.round(v) + '%'; }); });
          nm.forEach((_, i) => F.em(300 + i * 180, () => { F.liga(`[data-aj="${i}"]`, 've'); F.som('tick', { f: 1700 + i * 250, v: 0.025 }); })); });
        F.em(5300, () => { F.liga('.nv4-rd', 'ok'); F.liga('.nv4-rec', 'ok'); F.txt('[data-rs]', 'Carteira ajustada ✓'); F.som('sonho-ok'); F.vibra(); });
        F.em(5600, () => F.leg());
      } };
  }
  if (k === 'relatorio') {
    // gesto: tocar em Gerar; a folha sai da impressora já desenhada e ganha o carimbo
    const m = nv4Mes(mes);
    return { h: 'O mês inteiro<br>numa página.', leg: 'Pronto para imprimir ou <em>levar à reunião</em>.', dur: 8600,
      html: `<div class="nv4-tela rl"><header><span><small>Relatório</small><b>${esc(nv4Mai(m))}</b></span><button type="button" tabindex="-1" class="nv4-bt mini" data-ger>Gerar</button></header>
        <div class="nv4-impr"><i class="nv4-fenda"></i><div class="nv4-folha"><i class="nv4-filete"></i><b>Relatório de ${esc(m)}</b><small>${esc(CFG.marca || '')} · exemplo</small>
          <div class="nv4-kpi">${[['Entrou', 12480], ['Gastou', 8120], ['Investiu', 3200]].map(([t, v]) => `<span><small>${t}</small><b data-k="${v}">${brl0(0)}</b></span>`).join('')}</div>
          <div class="nv4-mini-b">${[38, 62, 50, 80, 70, 95, 66, 88].map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`).join('')}</div>
          <span class="nv4-ln" style="--i:0"></span><span class="nv4-ln c" style="--i:1"></span><span class="nv4-ln" style="--i:2"></span><span class="nv4-ln c" style="--i:3"></span></div></div></div>
        <span class="nv4-carimbo">Pronto para a reunião</span>`,
      roda: (F) => {
        F.em(1000, () => F.dedo('[data-ger]'));
        F.em(1600, () => { F.liga('.nv4-impr', 'imprime'); F.som('whoosh', { d: 1.6, v: 0.025, de: 200, para: 900 }); [0, 1, 2, 3, 4, 5].forEach((i) => F.em(i * 260, () => F.som('tick', { f: 900 + i * 60, v: 0.02 }))); });
        F.em(3300, () => F.q('.nv4-kpi').querySelectorAll('[data-k]').forEach((b, i) => F.em(i * 180, () => F.conta(b, 0, +b.dataset.k, 800))));
        F.em(5000, () => { F.liga('.nv4-carimbo', 've'); F.som('conquista'); F.vibra(); });
        F.em(5300, () => F.leg());
      } };
  }
  // computador: o celular cresce e vira o painel completo do computador; cada área acende com o que ela traz; um toque no celular chega no computador
  const v0 = D.pat > 0 ? Math.round(D.pat) : 48320, ap = 1000; const bs = [40, 55, 48, 70, 62, 80];
  const nav = ['Hoje', 'Gastos', 'Entradas', 'Futuro', 'Carteira', 'Relatório'];
  const kp = [['Patrimônio', brl0(v0), 'n1'], ['Entradas', brl0(12480), ''], ['Gastos', brl0(8120), ''], ['Aportes', brl0(3200), '']];
  const pts = [[0, 50], [30, 44], [60, 46], [90, 34], [120, 30], [150, 20], [180, 12]];
  const ds = [['menu', 'Todas as áreas num menu lateral'], ['kpi', 'Os números do ano lado a lado'], ['graf', 'Gráficos grandes e detalhados'], ['tab', 'Relatórios e listas completas']];
  return { h: 'Agora,<br>na tela grande.', leg: 'O painel completo no computador. <em>A mesma conta</em> do celular.', dur: 9800,
    html: `<div class="nv4-dev"><div class="nv4-dev-t"><div class="nv4-pc">
        <aside data-z="menu"><b>${esc(CFG.marca || '')}</b>${nav.map((x, i) => `<span class="${i ? '' : 'on'}"><i></i>${x}</span>`).join('')}</aside>
        <main><header><i class="bus">Pergunte ou busque</i><i class="av"></i></header>
          <div class="kpis" data-z="kpi">${kp.map(([t, v, d]) => `<span><small>${t}</small><b ${d ? `data-${d}` : ''}>${v}</b></span>`).join('')}</div>
          <div class="lin"><div class="gr" data-z="graf"><small>Patrimônio mês a mês</small><svg viewBox="0 0 180 56" preserveAspectRatio="none"><path class="ar" d="${nv4Curva(pts)}L180 56L0 56Z"/><path class="ln" d="${nv4Curva(pts)}"/></svg></div><div class="dn"><i></i></div></div>
          <div class="tab" data-z="tab">${['Mercado · Nubank', 'Aporte · XP', 'Dividendo · KNRI11'].map((x) => `<span><i></i>${x}<b></b></span>`).join('')}</div></main></div></div><i class="nv4-dev-base"></i></div>
      <p class="nv4-dev-cap" data-cap></p>
      <div class="nv4-cel2"><small>Patrimônio</small><b data-n2>${brl0(v0)}</b><span class="nv4-db mini">${bs.map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`).join('')}</span><button type="button" tabindex="-1" data-ap>+ Aporte</button></div>
      <span class="nv4-sync-t"><i></i><b data-st>Mesma conta nos dois</b></span>`,
    roda: (F) => {
      F.em(700, () => { F.liga('.nv4-dev', 'cresce'); F.som('whoosh', { d: 1, v: 0.035, de: 250, para: 1400 }); });
      F.em(1600, () => { F.liga('.nv4-dev', 'liga'); F.som('sobe', { d: 1 }); [0, 1, 2, 3].forEach((i) => F.em(200 + i * 150, () => F.som('tick', { f: 1500 + i * 220, v: 0.025 }))); });
      ds.forEach(([z, t], i) => F.em(2500 + i * 800, () => { F.q('.nv4-pc .dest')?.classList.remove('dest'); F.liga(`[data-z="${z}"]`, 'dest'); F.txt('[data-cap]', t); F.som('pop', { f: 700 + i * 120, v: 0.03 }); }));
      F.em(5800, () => { F.q('.nv4-pc .dest')?.classList.remove('dest'); F.txt('[data-cap]', 'E a mesma conta no celular'); F.liga('.nv4-cel2', 've'); F.liga('.nv4-sync-t', 've'); F.som('pop', { f: 900, v: 0.035 }); });
      F.em(6500, () => F.dedo('[data-ap]'));
      F.em(7000, () => { F.conta('[data-n2]', v0, v0 + ap, 600); F.som('whoosh', { d: 0.5, v: 0.03, de: 600, para: 2600 }); });
      F.em(7650, () => { F.liga('.nv4-dev', 'pisca'); F.conta('[data-n1]', v0, v0 + ap, 600); F.txt('[data-st]', 'Atualizou nos dois ✓'); F.liga('.nv4-sync-t', 'ok'); F.som('sonho-ok'); F.vibra(); });
      F.em(8000, () => F.leg());
    } };
}

// antes = plano que o cliente tinha ('nenhum' se ainda não tinha plano): as cenas mostram só o que ficou novo
function novidadesAbrir(plano, origem, antes) {
  document.querySelector('.nv4')?.remove(); plano = E.planoNorm(plano);
  const menos = matchMedia('(prefers-reduced-motion: reduce)').matches; const D = nvDados(); const C = nvCenas(plano, D, antes); if (!C.length) return;
  const via = { mercadopago: 'pelo Mercado Pago', ios: 'pela App Store', android: 'pelo Google Play' }[origem] || '';
  const total = C.length + 2;
  const el = document.createElement('div'); el.className = 'nv4' + (menos ? ' menos' : ''); el.dataset.plano = plano; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', `Novidades do plano ${nomePlano(plano)}`);
  el.innerHTML = `<div class="nv4-fundo" aria-hidden="true"><i class="nv4-au a"></i><i class="nv4-au b"></i><i class="nv4-au c"></i><i class="nv4-grao"></i>${Array.from({ length: 16 }, (_, k) => `<b class="nv4-bk" style="--x:${(k * 41) % 100}%;--y:${(k * 67) % 100}%;--s:${2 + (k % 4) * 2}px;--d:${8 + (k % 5) * 3}s;--k:${-k * 1.1}s"></b>`).join('')}<i class="nv4-horiz"></i></div>
    <div class="nv4-barras" aria-hidden="true">${Array.from({ length: total }, () => '<i></i>').join('')}</div><button type="button" class="nv-x" aria-label="Fechar">×</button>
    <section class="nv4-cena" aria-live="polite"></section><i class="nv4-dedo" aria-hidden="true"></i>`;
  document.body.appendChild(el);
  const sec = el.querySelector('.nv4-cena'), dedoEl = el.querySelector('.nv4-dedo'), barras = [...el.querySelectorAll('.nv4-barras i')]; const R = nv4Relogio(el);
  let at = -1, durAt = 0, t0 = 0, trocando = false;
  const som = (t, x) => { try { if (typeof basSom === 'function') basSom(t, 0, x); } catch (e) { /* sem som */ } };
  const an = (n, kf, o) => { if (!n || menos) return null; const a = n.animate(kf, Object.assign({ easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'both' }, o)); if (R.pausa) a.pause(); R.anims.push(a); return a; };
  const caber = () => { const p = sec.querySelector('.nv4-palco'); if (!p || p.classList.contains('fim')) return; const r = p.getBoundingClientRect(); el.style.setProperty('--k', Math.max(0.5, Math.min(1.2, r.width / 340, r.height / 490) * 0.94).toFixed(3)); };
  addEventListener('resize', caber);
  // barra de progresso e avanço automático seguem o relógio (param juntos na pausa)
  R.quadro = () => { if (at < 0) return; const p = durAt ? Math.min(1, (R.t - t0) / durAt) : 1; barras.forEach((b, i) => b.style.setProperty('--p', i < at ? 1 : i === at ? p : 0)); };
  const cif = (n, f) => { try { const h = sec.querySelector('.cifrao'); if (f) window.Cifrao.forma(h, f); if (n) window.Cifrao.expressao(h, n); } catch (e) { /* sem mascote */ } };

  // ferramentas da cena: tudo que move passa pelo relógio
  const ferr = () => { const q = (s) => (typeof s === 'string' ? sec.querySelector(s) : s);
    const rel = (n) => { const a = n.getBoundingClientRect(), b = sec.getBoundingClientRect(); return [a.left - b.left + a.width / 2, a.top - b.top + a.height / 2]; };
    const F = { q, som, an,
      em: (ms, fn) => (menos ? fn() : R.em(ms, fn)),
      liga: (s, c) => q(s)?.classList.add(c),
      vibra: () => { try { if (typeof basRetorno === 'function') basRetorno('toque'); } catch (e) { /* */ } },
      leg: () => q('.nv4-leg')?.classList.add('ve'),
      // percorre p de 0 a 1 em dur ms do relógio
      anda: (dur, fn) => { if (menos) return fn(1); const ini = R.t, cena = at; let fim = false;
        const f = () => { if (fim || cena !== at || !sec.isConnected) return; const p = Math.min(1, (R.t - ini) / dur); fn(p); if (p >= 1) fim = true; else requestAnimationFrame(f); };
        f(); const iv = setInterval(() => { if (fim || cena !== at) return clearInterval(iv); if (R.t - ini >= dur) { fim = true; clearInterval(iv); fn(1); } }, 250); },
      conta: (s, de, ate, dur, fmt) => { const n = q(s); if (!n) return; const fm = fmt || brl0; F.anda(dur, (p) => { n.textContent = fm(de + (ate - de) * (1 - Math.pow(1 - p, 3))); }); },
      txt: (s, t) => { const n = q(s); if (!n) return; n.textContent = t; an(n, [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 450 }); },
      brilha: (n) => an(n, [{ filter: 'brightness(2.2)' }, { filter: 'brightness(1)' }], { duration: 700, easing: 'ease-out', fill: 'none' }),
      tira: (s) => { const n = q(s); if (n) F.em(220, () => n.classList.add('sai')); },
      digita: (s, t, vel) => { const n = q(s); if (!n) return; if (menos) { n.textContent = t; return; } n.classList.add('dig'); let i = 0;
        const passo = () => { n.textContent = t.slice(0, ++i); if (i % 2) som('tick', { f: 2200 + (i % 5) * 160, v: 0.012 }); if (i < t.length) R.em((vel || 55) + Math.random() * 35, passo); else n.classList.remove('dig'); }; passo(); },
      // dedo: chega, aperta e solta; com "ate" arrasta (deslocamento em px de desenho; com "de", ambos relativos ao centro do alvo)
      dedo: (s, o = {}) => { const n = q(s); if (!n || menos) return; const k = +getComputedStyle(el).getPropertyValue('--k') || 1; let [x, y] = rel(n); const sr = sec.getBoundingClientRect();
        if (o.de) { x += o.de[0] * k; y += o.de[1] * k; } dedoEl.style.left = x + sr.left + 'px'; dedoEl.style.top = y + sr.top + 'px';
        const dx = o.ate ? (o.de ? (o.ate[0] - o.de[0]) * k : o.ate[0] * k) : 0, dy = o.ate ? (o.de ? (o.ate[1] - o.de[1]) * k : o.ate[1] * k) : 0; const dur = o.ate ? o.dur || 1200 : 0;
        an(dedoEl, [{ opacity: 0, transform: 'translate(46px, 70px) scale(1.1)' }, { opacity: 1, transform: 'translate(0, 0) scale(1)', offset: 0.5 }, { opacity: 1, transform: 'scale(.8)', offset: 0.75 }, { opacity: 1, transform: o.ate ? 'scale(.8)' : 'scale(1)' }], { duration: 650, easing: 'cubic-bezier(.3, 0, .2, 1)' });
        F.em(500, () => { n.classList.add('toque'); som('pop', { f: 640, v: 0.04 }); F.vibra(); F.em(280, () => n.classList.remove('toque')); });
        if (o.ate) { F.em(650, () => an(dedoEl, [{ opacity: 1, transform: 'translate(0, 0) scale(.8)' }, { opacity: 1, transform: `translate(${dx}px, ${dy}px) scale(.8)` }], { duration: dur, easing: 'cubic-bezier(.45, 0, .3, 1)' }));
 }
        F.em(650 + dur, () => an(dedoEl, [{ opacity: 1, transform: `translate(${dx}px, ${dy}px) scale(.8)` }, { opacity: 0, transform: `translate(${dx + 30}px, ${dy + 50}px) scale(1.1)` }], { duration: 450, easing: 'ease-in' })); },
      // algo voa em arco de um ponto a outro (posições lidas na hora, depois da escala do palco)
      voa: (s, de, para, dur) => { const n = q(s), a = q(de), b = q(para); if (!n || !a || !b || menos) return; const [x0, y0] = rel(a), [x1, y1] = rel(b); const D2 = dur || 850;
        n.style.left = x0 + 'px'; n.style.top = y0 + 'px'; som('whoosh', { d: D2 / 1600, v: 0.03, de: 900, para: 2800 }); F.em(D2 - 80, () => som('moeda'));
        const p = (f, dyc) => `translate(calc(-50% + ${((x1 - x0) * f).toFixed(1)}px), calc(-50% + ${((y1 - y0) * f + dyc).toFixed(1)}px))`;
        an(n, [{ opacity: 0, transform: p(0, 0) + ' scale(.6)' }, { opacity: 1, transform: p(0.05, -10) + ' scale(1.15)', offset: 0.15 }, { opacity: 1, transform: p(0.45, -60) + ' scale(1) rotate(160deg)', offset: 0.5 }, { opacity: 1, transform: p(1, 0) + ' scale(.55) rotate(360deg)', offset: 0.93 }, { opacity: 0, transform: p(1, 0) + ' scale(1.6)' }], { duration: D2, easing: 'cubic-bezier(.5, 0, .3, 1)', fill: 'none' }); },
    }; return F; };

  // título: cada palavra sobe de trás de uma máscara (o <em> fica inteiro numa máscara só)
  const titulo = (h) => h.split(/(<br>|<em>.*?<\/em>| )/).filter(Boolean).map((w) => (w === ' ' || w === '<br>' ? w : `<span class="w"><span>${w}</span></span>`)).join('');
  const montar = (n) => {
    const cab = (p, k, h) => `<header class="nv4-cab"><small class="nv4-kick" data-pl="${p}"><i></i>${esc(nomePlano(p))} · ${k}</small><h2>${titulo(h)}</h2></header>`;
    if (n === 0) return `${cab(plano, 'liberado', `${D.nome ? esc(D.nome) + ', bem-vindo' : 'Bem-vindo'} ${plano === 'completo' ? 'à' : 'ao'}<br><em>${esc(nomePlano(plano))}</em>`)}
      <div class="nv4-palco"><div class="nv4-cam nv4-abre"><i class="nv4-ab-luz"></i><i class="nv4-ab-aro"></i><i class="nv4-ab-aro b"></i><div class="nv4-orbita">${C.map((c, i) => `<span style="--a:${((360 / C.length) * i).toFixed(1)}deg;--i:${i}" data-pl="${c.p}"><i>${NV_IC[c.k]}</i></span>`).join('')}</div><span class="nv4-cif"><span class="cifrao" data-volume></span></span>
        <small class="nv4-ok"><i></i>Pagamento aprovado${via ? ' ' + via : ''}</small></div></div><p class="nv4-leg">Você liberou <em>${C.length} novidades</em>. Assista.</p>`;
    if (n === total - 1) return `${cab(plano, 'tudo pronto', 'Tudo liberado<br>para você.')}
      <div class="nv4-palco fim"><div class="nv4-mb"><i class="nv4-mb-foil"></i><img src="assets/img/icon-192.png" alt=""><small>${esc(CFG.marca || '')}</small><b>${esc(nomePlano(plano))}</b><span>${esc(D.nome || 'Você')} · membro desde ${esc(nv4Mes(new Date().getMonth()).slice(0, 3))} ${new Date().getFullYear()}</span><em>${C.length} novidades liberadas</em>${nv4Faisca()}</div><div class="nv4-grade">${C.map((c, i) => `<button type="button" data-nv-ir="${i}" data-pl="${c.p}"><span aria-hidden="true">${NV_IC[c.k]}</span><b>${esc(c.t)}</b><i>Liberado</i></button>`).join('')}</div></div>
      <div class="nv4-acoes"><button type="button" class="nv4-bt nv4-tour">Fazer o tour pelas novidades</button><button type="button" class="nv4-bt sec">Agora não</button></div>`;
    const c = C[n - 1], S2 = nv4Cena(c.k, D); el._cena = S2;
    return `${cab(c.p, 'novo', S2.h)}<div class="nv4-palco"><div class="nv4-cam" data-k="${c.k}">${S2.html}</div></div><p class="nv4-leg">${S2.leg}</p>`;
  };
  const entrar = (n, dir) => {
    sec.innerHTML = montar(n); el.dataset.cena = n === 0 ? 'abre' : n === total - 1 ? 'fim' : 'f'; el.dataset.pl = n > 0 && n < total - 1 ? C[n - 1].p : plano; caber();
    const F = ferr(); t0 = R.t;
    sec.querySelectorAll('.nv4-cab h2 .w > span').forEach((s, j) => an(s, [{ transform: 'translateY(110%) rotate(4deg)' }, { transform: 'none' }], { duration: 900, delay: 80 + j * 55 }));
    an(sec.querySelector('.nv4-kick'), [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 600 });
    const cam = sec.querySelector('.nv4-cam');
    if (n === 0) {
      durAt = 5600; cif('privado-off', 'cadeado'); som('cadeado'); F.em(1000, () => { cif('feliz', 'cifrao'); som('acorde', { b: 76 }); F.vibra(); F.liga('.nv4-cam', 'abriu'); });
      an(sec.querySelector('.nv4-cif'), [{ opacity: 0, transform: 'translateY(-50px) scale(.7)' }, { opacity: 1, transform: 'none' }], { duration: 1000, easing: 'cubic-bezier(.3, 1.4, .5, 1)' });
      F.em(1400, () => { F.liga('.nv4-orbita', 'on'); C.forEach((_, i) => F.em(120 + i * 110, () => som('tick', { f: 1400 + i * 160, v: 0.025 }))); });
      F.em(1800, () => F.liga('.nv4-ok', 've')); F.em(2500, F.leg);
    } else if (n === total - 1) {
      durAt = 0; som('fanfarra'); F.vibra(); an(sec.querySelector('.nv4-mb'), [{ opacity: 0, transform: 'perspective(900px) translateY(40px) rotateY(-160deg) scale(.7)' }, { opacity: 1, transform: 'perspective(900px) rotateY(12deg) scale(1.04)', offset: 0.7 }, { opacity: 1, transform: 'perspective(900px) rotateY(0) scale(1)' }], { duration: 1300, fill: 'none' });
      F.em(900, () => { F.liga('.nv4-mb .nv4-faisca', 've'); F.liga('.nv4-mb', 'vivo'); som('conquista'); });
      sec.querySelectorAll('.nv4-grade button').forEach((b, i) => an(b, [{ opacity: 0, transform: 'translateY(16px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 900 + i * 80 }));
      an(sec.querySelector('.nv4-acoes'), [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 1000 + C.length * 80 });
      sec.querySelector('.nv4-tour').focus({ preventScroll: true });
    } else {
      const S2 = el._cena; durAt = S2.dur; som('whoosh', { d: 0.6, v: 0.03, de: 300, para: 2000 });
      // câmera: chega de longe e inclinada (do lado de onde veio) e segue derivando devagar
      const lado = dir < 0 ? -1 : 1;
      an(cam, [{ opacity: 0, transform: `perspective(1200px) translate(${lado * 40}px, 50px) rotateX(22deg) rotateY(${-lado * 10}deg) scale(.86)`, filter: 'blur(12px)' }, { opacity: 1, transform: 'perspective(1200px) rotateX(6deg) scale(.97)', filter: 'blur(0)' }], { duration: 1200, delay: 150 });
      F.em(1350, () => an(cam, [{ transform: 'perspective(1200px) rotateX(6deg) rotateY(0) scale(.97)' }, { transform: 'perspective(1200px) rotateX(1deg) rotateY(-3deg) scale(1)' }], { duration: S2.dur - 1400, easing: 'cubic-bezier(.45, 0, .55, 1)' }));
      S2.roda(F);
    }
    if (!menos && n < total - 1) R.em(durAt, () => ir(n + 1));
  };
  const ir = (n) => {
    n = Math.max(0, Math.min(total - 1, n)); if (n === at || trocando) return; const d = n > at ? 1 : -1; const ant = at; at = n; R.limpar();
    if (ant < 0 || menos) return entrar(n, d);
    // saída: o palco recua e desfoca, o título sai por cima; a cena nova entra logo depois
    trocando = true; const cam = sec.querySelector('.nv4-cam, .nv4-grade');
    sec.querySelectorAll('.nv4-cab, .nv4-leg, .nv4-acoes').forEach((x) => x.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(-10px)' }], { duration: 260, easing: 'ease-in', fill: 'forwards' }));
    cam?.animate([{ opacity: 1, filter: 'blur(0)' }, { opacity: 0, transform: `perspective(1200px) translateX(${-d * 50}px) scale(.9) rotateY(${d * 12}deg)`, filter: 'blur(10px)' }], { duration: 320, easing: 'cubic-bezier(.4, 0, 1, 1)', fill: 'forwards' });
    setTimeout(() => { trocando = false; entrar(n, d); }, 300);
  };
  // toques: direita avança, esquerda volta, segurar pausa, arrastar troca; na tela final os botões agem
  let x0 = null, y0 = 0, tSeg = 0;
  el.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; x0 = e.clientX; y0 = e.clientY; tSeg = performance.now(); R.pausar(true); });
  el.addEventListener('pointerup', (e) => {
    if (x0 == null) return; const dx = e.clientX - x0, dy = e.clientY - y0, longo = performance.now() - tSeg > 350; x0 = null; R.pausar(false);
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) return ir(at + (dx < 0 ? 1 : -1));
    if (longo || at === total - 1) return; ir(at + (e.clientX < innerWidth * 0.3 ? -1 : 1));
  });
  el.addEventListener('pointercancel', () => { x0 = null; R.pausar(false); });
  const fechar = () => { R.limpar(); document.removeEventListener('keydown', tecla); removeEventListener('resize', caber); nvFechar(); };
  el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
    if (b.classList.contains('nv4-tour')) { fechar(); return setTimeout(() => nvTour(C), 440); } if (b.classList.contains('nv-x') || b.classList.contains('sec')) return fechar(); if (b.dataset.nvIr != null) { fechar(); return nvIr(C[+b.dataset.nvIr]); } });
  const tecla = (e) => { if (!el.isConnected) return document.removeEventListener('keydown', tecla); if (e.key === 'Escape') fechar(); else if (e.key === 'ArrowRight') ir(at + 1); else if (e.key === 'ArrowLeft') ir(at - 1); };
  document.addEventListener('keydown', tecla);
  requestAnimationFrame(() => { if (at < 0) ir(0); });
  return { ir: (n) => ir(n), R };
}

// tour depois das telas animadas: leva a cada novidade no próprio app e acende onde ela fica (motor em tour.js)
const NV_ALVO = {
  carteira: ['[data-t="carteira"]', '[data-act="nav"][data-view="cart"]'], proventos: ['[data-t="proventos"]', '[data-act="nav"][data-view="pro"]'],
  patrimonio: ['.bas-ev-g, .bas-comp', '[data-act="nav"][data-view="inv"]'], importar: ['[data-t="importar"], [data-act="bas-importar"], [data-t="contas"]', '[data-act="importar"], [data-act="nav"][data-view="inv"]'],
  assessor: ['[data-t="assessoria"]', '.advisor, [data-act="nav"][data-view="geral"]'], recomendada: ['[data-t="assessoria"]', '[data-act="nav"][data-view="cart"]'],
  relatorio: ['[data-t="assessoria"]', '[data-act="nav"][data-view="relatorio"]'], computador: ['.bas-eu-bt, [data-act="bas-perfil"]', '#side'],
  gastos: ['[data-act="bas-aba"][data-v="gastos"]', '[data-act="nav"][data-view="despesas"]'], sonho: ['[data-t="sonhos"], [data-act="bas-aba"][data-v="investir"]', '[data-act="nav"][data-view="futuro"]'],
  ia: ['.ia-btn, .bas-ia', '.ia-cmd, .ia-btn'],
};
function nvTour(C) {
  if (typeof tourIniciar !== 'function') return; const app = modoBasico();
  const passos = C.map((c) => ({ s: NV_ALVO[c.k][app ? 0 : 1], t: c.t, d: c.o,
    ir: () => { if (app) { if (typeof basGuiaIr === 'function') basGuiaIr(c.ir[1], null)(); } else { S.view = c.ir[0] === 'relatorio' && !abaLiberada('relatorio') ? 'geral' : c.ir[0]; render(); } } }));
  passos.unshift({ t: 'Onde fica cada novidade', d: 'Vamos passar por cada uma no próprio app. Dá para pular quando quiser.' });
  passos.push({ t: 'Pronto!', d: 'As novidades ficam também na aba Dúvidas do assistente, com um passo a passo de cada uma.' });
  tourIniciar(passos);
}
