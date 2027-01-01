/* O planeta destravado (01/01/2027, referência do Nathan: o mapa de viagens do Airbnb): quando a pessoa termina de contar tudo o que o app precisa, o globo
   dela nasce. Três pontinhos esperam; ele surge de perto, enorme e girando depressa, a onda faz os continentes brotarem e a câmera se afasta enquanto o
   giro acalma; em volta pousam coisas que são dela (a foto, o sonho, o banco, o que guarda). Continuar junta tudo, o planeta cresce até a capa de sempre
   e o Cifrão cai em pé nele. É o globo de verdade (globo.js), só com a câmera comandada daqui (A.nasce): nenhum desenho novo de planeta.
   globoPreso(): conta nova (de 2027 em diante) com os primeiros passos pela metade ainda não abre o globo; quem já o viu, nunca mais perde. */
'use strict';
const NAS_T = { perto: .5, longe: 3.1, troca: 3.3, fim: 4.6 }; // segundos depois que o globo está pronto
function globoPreso() { const p = S.profile; if (!p || p.globoEm || p.trilhaOculta || S.isAdmin || String(p.criadoEm || '') < '2027-01-01') return false; const T = trilhaDados(); return !!T && !T.completa && trilhaMostrar(T); }
// o que é dela, em volta, com o nome de cada coisa: a foto, o sonho e os bancos. Só o que existe; faltando, entram as partes da carteira
function nasMeus() {
  const L = [], p = S.profile, g = objFoco(objAnalise()), nome = (p.apelido || p.nome || '').trim(), ins = [...new Set((p.instituicoes || []).concat((S.plan.ativos || []).map((a) => a.of && a.of.inst)))].filter((i) => i && instDe(i));
  if (g) L.push(['sonho', `<img src="assets/img/o3/${esc(typeof obj3dDe === 'function' ? obj3dDe(g) : g.tipo)}.webp?v=7" alt="">`, objNomeDe(g)]);
  L.push(['eu', avatarHtml(p, 'nas-av'), nome.split(' ')[0] || 'Você']); ins.slice(0, 2).forEach((i) => L.push(['banco', `<img src="assets/img/inst/pronto/${i}.png" alt="" draggable="false">`, instDe(i)[1]]));
  (AB ? AB.D.classes : []).slice(0, 4 - L.length).forEach((c) => L.push(['parte', `<b>${Math.round(c.pct * 100)}%</b>`, c.nome])); return L.slice(0, 4);
}
function gboNasce() {
  if (AB || !aberturaPode()) return false; S.profile.globoEm = hojeISO(); S.profile.trilhaFesta = 'vista'; touch('profile'); try { sessionStorage.setItem('fp:abertura', '1'); } catch (e) { /* ignora */ }
  abAbrir(true, true); const A = AB; if (!A.g || A.leve || abCalmo()) { basSom('conquista'); return true; } // sem o globo novo, ou com menos movimento: direto na capa
  const nome = (S.profile.apelido || S.profile.nome || '').trim().split(' ')[0], el = document.createElement('div'); el.className = 'nas'; el.tabIndex = -1; A.el.classList.add('ab-nas');
  el.innerHTML = `<div class="nas-p" aria-hidden="true"><i></i><i></i><i></i></div><h1 class="nas-t" aria-live="polite"></h1><div class="nas-m" aria-hidden="true">${nasMeus().map(([k, h, n], i) => `<span class="${k}" style="--i:${i}"><i>${h}</i><em>${esc(n)}</em></span>`).join('')}</div><div class="nas-pe"><p>Cada parte do que você tem vira um pedaço dele.</p><button type="button" class="nas-ok">Continuar</button></div>`;
  A.el.append(el); A.nasce = { t0: 0, el, diz: 0, rx: A.rotX }; const ok = el.querySelector('.nas-ok'), t = el.querySelector('.nas-t');
  A.nasce.fala = (x) => { const n = document.createElement('span'); n.textContent = x; [...t.children].forEach((v) => { v.classList.add('foi'); setTimeout(() => v.remove(), 500); }); t.append(n); };
  A.nasce.textos = [nome ? `${nome}, seu planeta nasceu` : 'Seu planeta nasceu', 'Tudo o que é seu, num lugar só'];
  ok.addEventListener('click', () => { const N = A.nasce; if (!N || N.sai) return; N.sai = .001; N.de = [A.cx, A.cy, A.R]; el.classList.add('sai'); basSom('globo'); basVibraSeguro(12); }); return true;
}
const nasE = (k) => { k = Math.max(0, Math.min(1, k)); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
// um quadro da câmera: chamado por abQuadro antes de desenhar
function nasAnda(A, agora) {
  const N = A.nasce, W = A.W, H = A.H, G = A.g; if (!G) return nasFim(A); const R1 = Math.min(W * .33, H * .2), lugar = (k, a, b) => a + (b - a) * k, perto = [W / 2, H * .36 + W * 1.5, W * 1.5], longe = [W / 2, H * .52, R1];
  if (!G.pronto) { [A.cx, A.cy, A.R] = perto; G.w = 0; A.t0 = agora; return; } const dt = Math.min(.05, (agora - (N.ult || agora)) / 1000); N.ult = agora;
  if (!N.t0) { N.t0 = agora; N.t = 0; G.w = 0; N.el.classList.add('veio'); N.fala(N.textos[0]); basSom('globo'); basVibraSeguro(10); } const t = N.t += dt; /* relógio da cena, não do mundo: num engasgo ela espera, não pula */
  if (N.sai) { const k = nasE((N.sai += dt) / 1.15), g = A.gc; [A.cx, A.cy, A.R] = [0, 1, 2].map((i) => lugar(k, N.de[i], [g.cx, g.cy, g.R][i])); A.rotY += dt * 2.4 * Math.sin(Math.PI * k); A.rotX = lugar(k, .12, N.rx); if (k >= 1) nasFim(A); return; }
  const k = nasE((t - NAS_T.perto) / (NAS_T.longe - NAS_T.perto)); [A.cx, A.cy, A.R] = [0, 1, 2].map((i) => i === 2 ? perto[2] * Math.pow(longe[2] / perto[2], k) : lugar(k, perto[i], longe[i])); if (k < 1) A.cy = lugar(k, H * .36, H * .52 - longe[2]) + A.R; // o alto do planeta é que anda: ele nunca sobe por cima do título
  A.rotY += dt * (.16 + 3.1 * (1 - nasE(t / (NAS_T.longe + .5)))); A.rotX = .12; A.vX = A.vY = 0;
  if (!N.diz && t > NAS_T.troca) { N.diz = 1; N.fala(N.textos[1]); N.el.classList.add('meus'); [0, 1, 2, 3].forEach((i) => setTimeout(() => { if (A.nasce === N && !N.sai) { basSom('bolha'); basVibraSeguro(6); } }, 120 + i * 190)); }
  if (N.diz === 1 && t > NAS_T.fim) { N.diz = 2; N.el.classList.add('pe'); N.el.focus({ preventScroll: true }); }
}
// a capa de sempre assume: os textos sobem e o Cifrão cai em pé no planeta
function nasFim(A) {
  const N = A.nasce; if (!N) return; A.nasce = null; N.el.remove(); abGeo(); A.quadroSig = null; A.el.classList.remove('ab-nas'); A.el.classList.add('ab-nas2'); const c = A.cena; if (c && !c.el.hidden) { c.el.animate([{ transform: `translateY(${-A.H * .7}px)`, easing: 'cubic-bezier(.5, 0, .9, .6)' }, { transform: 'none' }], { duration: 430 }).onfinish = () => { if (AB !== A) return; c.pulo = c.t; basSom('conquista'); basVibraSeguro([14, 40, 10]); if (A.g) { A.g.tq = 0; A.g.tp = [0, 1, 0]; } if (window.Cifrao) Cifrao.expressao(c.cif, 'festa'); }; } else basSom('conquista');
}
