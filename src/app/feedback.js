/* Feedback (01/01/2027; a faixa de estrelas é a da referência do Nathan, o Exoplan): um cartão solto embaixo, com a estrela 3D do app (a mesma forma do
   Cifrão, na cor do tema e de olhos brancos) em cima, no lugar que ele pediu. Ela é a nota: cada passo da faixa a faz girar e pular, com mola, ela cresce e a luz atrás
   dela também; no 5 dá a volta inteira. A cor anda com a nota (pedido dele): vermelho, laranja, amarelo, verde e, no 5, a cor do tema pulsando; a estrela, a
   luz atrás dela e a faixa mudam juntas, sem salto, enquanto o dedo anda. A luz da faixa se enche sozinha até as cinco (pedido dele: começa na nota alta) e a pessoa puxa para onde
   quiser; a pergunta e as fichas mudam com a nota. Ao enviar, ela gira e comemora, a resposta aparece no mesmo cartão e só então o WhatsApp abre.
   Recusados: o Cifrão em pé na borda, o Cifrão em close numa cena azul ("pouco premium") e só o ícone do app pequeno no canto ("muito simples").
   fbkAbrir(modo): vazio = pelo menu; 'problema' = sem nota, só o que aconteceu; 'vez' = a mensagem que aparece sozinha, de vez em quando, para quem
   ainda não deu nota (fbkTalvez, chamada por chegaVez; regra em E.horaDeFeedback, testada). Guardado em S.profile.feedbacks. */
'use strict';
const FBK_NOTAS = ['Muito ruim', 'Ruim', 'Dá para melhorar', 'Muito bom', 'Ótimo'];
const FBK_BOM = ['O assistente', 'Os gráficos', 'O visual', 'A rapidez', 'Os cartões', 'Anotar gastos'];
const FBK_RUIM = ['Está lento', 'Difícil de achar', 'Número errado', 'Banco não conecta', 'Faltou algo', 'O visual'];
const FBK_PERG = (n) => (!n ? 'O que aconteceu?' : n > 4 ? 'O que você mais gosta?' : n > 3 ? 'O que falta para o 5?' : n > 2 ? 'O que podemos melhorar?' : 'O que deu errado?');
const FBK_CARA = [null, 'nao', 'espiando', 'curioso', 'sim', 'festa'];
// a cor de cada nota, no vivo das cores do app; a do 5 é a do tema da pessoa e fica pulsando entre as duas vizinhas (FBK_PULSA)
const FBK_COR = ['#F23A4E', '#F23A4E', '#FF7430', '#FFAE14', '#14B374'], FBK_PULSA = ['#8B4DFF', '#0FAEE0'], FBK_RABO = ['#A3122A', '#A3122A', '#E5303F', '#FF6A2E', '#5DB53A']; // FBK_RABO: o começo da faixa em cada nota, vizinho da cor dela (misturar de longe dava cinza)
const fbkMix = (a, b, k) => { const A = hexRgb(a), B = hexRgb(b); return '#' + A.map((x, i) => Math.round(Math.sqrt(x * x * (1 - k) + B[i] * B[i] * k)).toString(16).padStart(2, '0')).join(''); };
const FBK_EST = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.9c.5 0 .9.3 1.2.8l2.2 4.6 5 .7c1.1.2 1.5 1.5.7 2.3l-3.6 3.5.9 5c.2 1.1-1 1.9-1.9 1.4L12 18.8l-4.5 2.4c-.9.5-2.1-.3-1.9-1.4l.9-5L2.9 11.3c-.8-.8-.4-2.1.7-2.3l5-.7 2.2-4.6c.3-.5.7-.8 1.2-.8Z"/></svg>';

const fbkDeu = () => (S.profile.feedbacks || []).some((f) => f.nota);
function fbkTalvez() { // com a tela livre e no Início (chega.js)
  const p = S.profile, v = p.fbkVez || {}; if (S.fbkFoi || S.avalFoi || S.ppgFoi || basAba() !== 'inicio' || !E.horaDeFeedback({ dias: E.diasDeConta(p.criadoEm), deu: fbkDeu(), ultima: v.em, vezes: v.n })) return false;
  S.fbkFoi = true; p.fbkVez = { em: new Date().toISOString(), n: (v.n || 0) + 1 }; touch('profile'); fbkAbrir('vez'); return true;
}
function fbkAbrir(modo) {
  const problema = modo === 'problema';
  if (document.querySelector('.fbk')) return; document.querySelector('.bas-gp')?.remove(); const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, nome = (S.profile.apelido || S.profile.nome || '').trim().split(' ')[0], volta = document.activeElement;
  const w = document.createElement('div'); w.className = `bas-gp fbk${problema ? ' pb' : ''}`; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'fbk-t');
  w.innerHTML = `<button class="bas-gp-fundo" data-act="bas-gp-fechar" aria-label="Fechar"></button><div class="bas-gp-f" data-glass-skip tabindex="-1"><div class="fbk-h" aria-hidden="true"><i class="l"></i><i class="s"></i><span class="cifrao" data-sem-aviso data-frente data-olhos="liso" data-forma="estrela" style="--cif-eyes:#fff"></span></div><i class="bas-gp-alca" aria-hidden="true"></i>
    <button type="button" class="fbk-x" data-act="bas-gp-fechar" aria-label="Fechar">${icn('x')}</button>
    <div class="fbk-in"><h3 id="fbk-t">${problema ? 'Me conta o problema' : 'Como está o Cifrão para você?'}</h3>
      ${problema ? '' : `<div class="fbk-fx" role="slider" tabindex="0" aria-label="Nota" aria-valuemin="1" aria-valuemax="5" data-sem-puxar><i class="fbk-lz"></i>${FBK_NOTAS.map((_, i) => `<span style="--i:${i}">${FBK_EST}</span>`).join('')}</div>`}
      <div class="fbk-ab"><div><h4></h4><div class="fbk-fi" role="group"></div><label class="fbk-tx">${icn('lapis') || ''}<textarea rows="1" maxlength="1000" placeholder="Escreva, se quiser" aria-label="Comentário"></textarea></label>
        <button type="button" class="fbk-ok">Enviar</button></div></div></div>
    <div class="fbk-fim" role="status"></div></div>`;
  document.body.append(w); basSom('abre'); basVibraSeguro(8); basGpArrastar(w); requestAnimationFrame(() => w.classList.add('on'));
  const q = (s) => w.querySelector(s), fx = q('.fbk-fx'), lz = q('.fbk-lz'), E5 = [...w.querySelectorAll('.fbk-fx > span')], h = q('.cifrao'), cara = (e) => { try { Cifrao.expressao(h, e); } catch (x) { /* sem mascote */ } };
  const marcas = new Set(); let nota = 0, v = 0, vel = 0, alvo = 0, qd = 0, ult = 0, dedo = null, grupo = '';

  /* a faixa: v vai de 0 a 5. A luz é uma peça só, esticada por transform; cada estrela acende quando a luz passa por ela */
  const pinta = () => { lz.style.transform = `scaleX(${Math.max(0, Math.min(1.04, v / 5)).toFixed(4)})`; E5.forEach((s, i) => s.classList.toggle('on', v > i + .42)); };
  /* a estrela: gira (yaw, rad), pula (y) e cresce (z), cada um com a sua mola; passos seguidos somam o embalo até virar a volta inteira */
  const tema = Cif3D.lida(getComputedStyle(w).getPropertyValue('--bas-tom-1').trim() || '#2F55FF'), fundo = Cif3D.lida(getComputedStyle(w).getPropertyValue('--bas-tom-2').trim() || '#1428F5'), CORES = [...FBK_COR, tema], RABO = [...FBK_RABO, fundo], VOLTA = Math.PI * 2, G = { yaw: 0, vy: 0, ay: 0, y: 0, v: 0, z: .8, vz: 0, az: .8, t: 0, q: 0 };
  const de = (x, L = CORES) => { const c = Math.max(0, Math.min(5, x)), i = Math.min(4, Math.floor(c)); return fbkMix(L[i], L[i + 1], c - i); }; let corV = '', corT = -99; const nasceu = performance.now();
  const pintaCor = (t) => { if (t - corT < 33) return; corT = t; const n = problema ? 5 : v, puls = calmo ? 0 : Math.max(0, n - 4.5) * 2, o = Math.sin(t / 620), c = fbkMix(de(n), FBK_PULSA[o > 0 ? 0 : 1], puls * Math.abs(o) * .62); if (c === corV) return; corV = c; const a = h.cifrao;
    h.style.setProperty('--cif-body', c); h.style.setProperty('--cif-luz', c); if (a && a.b3 && a.nm > 3) a.nm = !a._fbkN && t > nasceu + 1000 ? (a._fbkN = 1, 0) : 8; /* a pele relê só a cor, já no próximo quadro; passada a entrada, mede uma vez o tamanho final */ q('.fbk-h .l').style.setProperty('--fc', c); if (lz) { lz.style.setProperty('--fa', de(n, RABO)); lz.style.setProperty('--fc', c); } };
  const anda = (t) => { if (!w.isConnected || w.classList.contains('sai')) return; G.q = requestAnimationFrame(anda); pintaCor(t); const a = h.cifrao; if (a && !a._fbk) { a._fbk = true; a.gestoEm = 1e15; a.junta = (p) => ({ ...p, yaw: (p.yaw || 0) + G.yaw, y: p.y - G.y * .03, scaleX: p.scaleX * G.z * (1 - G.v * .0016), scaleY: p.scaleY * G.z * (1 + G.v * .0016) }); }
    const dt = Math.min(.034, (t - (G.t || t)) / 1000) / 4; G.t = t; if (document.hidden) return; for (let i = 0; i < 4; i++) { G.vy += (38 * (G.ay - G.yaw) - 7.6 * G.vy) * dt; G.yaw += G.vy * dt; G.v += (-150 * G.y - 10 * G.v) * dt; G.y += G.v * dt; G.vz += (190 * (G.az - G.z) - 15 * G.vz) * dt; G.z += G.vz * dt; } };
  const roda = (sobe, cheia) => { if (calmo) return; G.v = Math.min(62, Math.max(0, G.v) * .4 + 44); G.vy += sobe ? 7 : -7; G.ay = cheia ? (Math.floor(G.yaw / VOLTA + .5) + 1) * VOLTA : Math.round((G.yaw + G.vy * .2) / VOLTA) * VOLTA; };
  pintaCor(performance.now()); /* já nasce na cor */ if (!calmo) G.q = requestAnimationFrame(anda);
  const perg = () => { // a pergunta e as fichas de cada nota
    const h = q('h4'), t = FBK_PERG(nota), g = nota > 4 ? 'bom' : 'ruim'; if (h.textContent !== t) { h.textContent = t; if (!calmo) h.animate([{ opacity: 0, filter: 'blur(6px)', transform: 'translateY(6px)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2, .8, .2, 1)' }); }
    if (g === grupo) return; grupo = g; marcas.clear(); q('.fbk-fi').innerHTML = (nota > 4 ? FBK_BOM : FBK_RUIM).map((x, i) => `<button type="button" aria-pressed="false" style="--i:${i}">${x}</button>`).join(''); };
  const poeNota = (n, quieto) => { if (n === nota) return;  const sobe = n > nota; nota = n; w.style.setProperty('--n', n); G.az = .8 + n * .05; roda(sobe, n === 5); fx.setAttribute('aria-valuenow', n); fx.setAttribute('aria-valuetext', FBK_NOTAS[n - 1]);
    if (quieto) return; perg(); basSom('vidrinho', 0, { h: n / 5 }); basVibraSeguro(6); clearTimeout(w._c); w._c = setTimeout(() => cara(FBK_CARA[n]), 160); };
  function passa(t) {
    qd = 0; if (!w.isConnected) return; const dt = Math.min(.034, (t - (ult || t)) / 1000); ult = t; for (let i = 0; i < 4; i++) { vel += (170 * (alvo - v) - 19 * vel) * dt / 4; v += vel * dt / 4; } pinta();
    if (Math.abs(alvo - v) > .003 || Math.abs(vel) > .02) qd = requestAnimationFrame(passa); else { v = alvo; ult = 0; pinta(); } }
  const vai = (n) => { alvo = n; if (calmo) { v = n; corT = 0; pinta(); return pintaCor(performance.now()); } if (!qd) { ult = 0; qd = requestAnimationFrame(passa); } };
  if (fx) {
    const de = (e) => { const r = fx.getBoundingClientRect(); return Math.max(.5, Math.min(5, (e.clientX - r.left) / r.width * 5)); }, no = (x) => Math.max(1, Math.min(5, Math.ceil(x - .08)));
    fx.addEventListener('pointerdown', (e) => { if (e.button > 0) return; try { fx.setPointerCapture(e.pointerId); } catch (x) { /* sintético */ } clearTimeout(w._abre); abre(); dedo = { mexeu: false, x: e.clientX }; const n = no(de(e)); poeNota(n); vai(n); });
    fx.addEventListener('pointermove', (e) => { if (!dedo) return; if (Math.abs(e.clientX - dedo.x) > 4) dedo.mexeu = true; if (!dedo.mexeu) return; poeNota(no(de(e))); vai(de(e)); });
    const solta = () => { if (!dedo) return; dedo = null; vai(nota); }; fx.addEventListener('pointerup', solta); fx.addEventListener('pointercancel', solta);
    fx.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!d) return; e.preventDefault(); abre(); const n = Math.max(1, Math.min(5, (nota || 5) + d)); poeNota(n); vai(n); });
  }
  const abre = () => w.classList.add('aberta');
  // a luz corre sozinha até o 5, uma estrela por vez, e a folha se abre junto
  if (problema) { perg(); abre(); }
  else if (calmo) { poeNota(5); vai(5); abre(); }
  else w._abre = setTimeout(() => { if (!w.isConnected) return; abre(); let n = 0; const sobe = () => { if (!w.isConnected || dedo || ++n > 5) return; poeNota(n, n < 5); if (n < 5) basSom('vidrinho', 0, { h: n / 5 }); vai(n); setTimeout(sobe, 105); }; sobe(); }, 620);

  q('.fbk-fi').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); marcas[on ? 'add' : 'delete'](b.textContent); basSom(on ? 'liga' : 'desliga'); basVibraSeguro(6); });
  const tx = q('textarea'); tx.addEventListener('input', () => { tx.style.height = 'auto'; tx.style.height = `${Math.min(132, tx.scrollHeight)}px`; });
  q('.fbk-ok').addEventListener('click', () => {
    const texto = tx.value.trim(), M = [...w.querySelectorAll('.fbk-fi [aria-pressed="true"]')].map((b) => b.textContent); if (!nota && !texto && !M.length) { basSom('erro'); tx.focus(); return onbNega(q('.fbk-ab')); }
    S.profile.feedbacks = (S.profile.feedbacks || []).concat({ em: new Date().toISOString(), tipo: problema ? 'problema' : nota > 4 ? 'elogio' : 'sugestao', nota: nota || null, temas: M, texto: texto.slice(0, 1000), versao: pfVersao() }).slice(-20); touch('profile');
    const url = waLink(baseMsg(`${nota ? `Minha nota para o app: ${nota} de 5.` : 'Tive um problema no app.'}${M.length ? ` ${M.join(', ')}.` : ''}${texto ? ` ${texto}` : ''} [versão ${pfVersao()}]`)), quem = esc(primeiroNome());
    document.activeElement.blur(); q('.fbk-fim').innerHTML = `<h3>${nota > 4 ? `Que bom${nome ? `, ${esc(nome)}` : ''}!` : nota > 2 ? `Valeu${nome ? `, ${esc(nome)}` : ''}!` : `Obrigado por contar${nome ? `, ${esc(nome)}` : ''}.`}</h3><p>${url ? (nota > 4 ? `Vou contar para o ${quem}.` : `O ${quem} precisa saber disso.`) + ' O WhatsApp abre com a mensagem pronta.' : 'Ficou guardado na sua conta.'}</p><button type="button" class="fbk-ok" ${url ? 'data-f="wa">Abrir o WhatsApp' : 'data-act="bas-gp-fechar">Voltar para o app'}</button>`;
    const f = q('.bas-gp-f'), h0 = f.offsetHeight; w.classList.add('foi'); G.az = 1.08; roda(true, true); cara(nota > 2 ? 'festa' : 'sim'); if (!calmo) { const h1 = f.offsetHeight; f.animate([{ height: `${h0}px` }, { height: `${h1}px` }], { duration: 620, easing: 'cubic-bezier(.2, 1, .25, 1)' }); } basSom(nota > 4 ? 'conquista' : 'ok'); basVibraSeguro([10, 40, 16]);
    const wa = q('[data-f="wa"]'); if (!wa) return; let foi = false; const ir = () => { foi = true; pfAbrirUrl(url); }; wa.addEventListener('click', ir); setTimeout(() => { if (!foi && w.isConnected && !w.classList.contains('sai')) ir(); }, 2100); });
  w._esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); basGastoFechar(); } }; addEventListener('keydown', w._esc, true);
  w._fecha = () => { removeEventListener('keydown', w._esc, true); cancelAnimationFrame(qd); cancelAnimationFrame(G.q); clearTimeout(w._abre); basSom('fecha'); if (volta && volta.isConnected) volta.focus({ preventScroll: true }); };
  setTimeout(() => q('.bas-gp-f').focus({ preventScroll: true }), 480);
}
