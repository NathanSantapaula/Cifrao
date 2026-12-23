/* Continuar com e-mail (boas-vindas do App): o botão vira uma folha fosca que ocupa a tela, com as bordas à mostra e a tela das boas-vindas viva atrás.
   Abertura: as molas e a conta da forma são as do GlassMenu (liquidglass.onemorethink.dev, MIT, opening 'grow'): a borda que lidera e o tamanho correm em
   molas separadas, a forma vai como pílula e só ganha os cantos da folha no fim; aqui a pílula também afina no caminho, porque o botão já nasce largo.
   O desenho é o do Face ID (a mesma placa de vidro, bvmPlaca, que flutua por bvFaceLigar) e o de Dados pessoais (cartão com linhas). Passos em B.passo: e-mail → 'senha' (tem conta)
   ou 'nova' (cria a conta e segue para o diagnóstico); quem responde é Store.contaExiste (migration 016); sem resposta, 'talvez' pede a senha e
   oferece criar a conta. */
'use strict';
let BVM = null;
// os ícones cheios de dois tons do Perfil (PF_IC), em relevo: cópias empilhadas em profundidade (translateZ), então a espessura aparece quando o quadrado inclina
const BVM_ICS = { email: 'email', senha: 'cadeado', nova: 'user', verifica: 'email' };
const bvmRelevo = (svg) => `<i class="sb">${svg}</i>${[0, 2].map((k) => `<i style="--z:${k}">${svg}</i>`).join('')}<i class="tp">${svg}</i>`;
const bvmPlaca = (svg) => `${[7, 4.7, 2.4].map((k) => `<b style="--z:${k}"></b>`).join('')}<span>${svg ? bvmRelevo(svg) : ''}</span>`; // a placa de vidro com espessura (aqui e na tela do Face ID)
const BVM_VAI = { email: 'Conferindo', senha: 'Entrando', talvez: 'Entrando', nova: 'Criando a conta', verifica: 'Conferindo' };
const BVM_T = {
  email: ['Entre ou crie sua conta', 'Comece pelo seu e-mail.', 'Continuar'],
  senha: ['Que bom te ver de novo', 'Digite a sua senha para entrar.', 'Entrar'],
  nova: ['Vamos criar a sua conta', 'Só falta uma senha.', 'Criar conta'],
  talvez: ['Agora, a sua senha', 'Digite a sua senha para entrar.', 'Continuar'],
  verifica: ['Confirme o seu e-mail', '', 'Já confirmei'] };
const BVM_MOLA = { k: [.66, .14], ea: [.38, .2], sa: [.33, 0], ex: [.42, .24], sx: [.44, .16], fecha: [.46, .08] }; // período (s) e balanço, uns 25% mais rápidos que o original; ea balança menos que o original (.47) porque a folha encosta no alto da tela
// ensaio: a primeira abertura engasgava (o navegador prepara desfoque, camadas e fontes na hora). Logo que a tela assenta, a folha abre uma vez invisível; no toque, já está tudo pronto
function bvEmailAbrir(bt, ensaio) {
  if (BVM && BVM.ensaio && !ensaio) BVM.some(); if (BVM) return; const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches; const bv = bt.closest('.bv'); const demo = Store.mode === 'local';
  const el = document.createElement('div'); el.className = 'bvm'; el.dataset.passo = 'email'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'bvm-t');
  const linha = (cls, rot, inp, fim) => `<label class="bvm-li ${cls}"><span class="bvm-nm"><small>${rot}</small>${inp}</span>${fim}</label>`;
  el.innerHTML = `<div class="bvm-fora"></div><div class="bvm-pele" data-glass-skip><i class="bvm-cor"></i><i class="bvm-brilho"></i><i class="bvm-cheia"></i><i class="bvm-luz"></i><span class="bvm-rot" aria-hidden="true">${bt.textContent.trim()}</span>
    <form class="bvm-f" novalidate><i class="bvm-alca" aria-hidden="true"></i><button type="button" class="bvm-x bvm-mt" aria-label="Voltar">${I.chev}</button>
      <div class="bvm-palco" style="--i:0"><div class="bvm-vira"><div class="bv-fid-ic bvm-ic" aria-hidden="true">${bvmPlaca()}</div></div></div>
      <div class="bvm-tx" style="--i:1"><h2 id="bvm-t"></h2><p></p></div>
      <div class="bvm-cd bvm-mt" style="--i:2"><i class="bvm-corre" aria-hidden="true"><b></b></i>${linha('bvm-m', 'E-mail', '<input name="email" type="email" inputmode="email" autocomplete="username" autocapitalize="none" spellcheck="false" enterkeyhint="go" placeholder="voce@email.com">', `<i class="bvm-ok" aria-hidden="true">${I.check}</i>`)}
        <div class="bvm-abre"><div>${linha('bvm-s', '<span class="bvm-rs">Senha</span>', '<input name="password" type="password" enterkeyhint="go" placeholder="Digite aqui" tabindex="-1">', '<button type="button" class="bvm-ver" tabindex="-1" aria-pressed="false">Mostrar</button>')}<i class="bvm-forca" aria-hidden="true"><b></b></i></div></div></div>
      <p class="bvm-e" role="alert"></p>
      <div class="bvm-pe" style="--i:3"><button type="button" class="bvm-l" hidden></button><button type="submit" class="bvm-b bvm-mt"><span></span></button></div></form></div><i class="bv-topo bvm-topo" aria-hidden="true"></i>`;
  const q = (s) => el.querySelector(s), pele = q('.bvm-pele'), form = q('.bvm-f'), rot = q('.bvm-rot'), cheia = q('.bvm-cheia'), vira = q('.bvm-vira'), im = form.elements.email, is = form.elements.password, cta = q('.bvm-b'); const vv = window.visualViewport;
  const som = (n, x) => { if (typeof basSom === 'function') basSom(n, 0, x); }, vibra = (ms) => { if (typeof basVibra === 'function') basVibra(ms); };
  const L = (v) => Math.max(0, Math.min(1, v)), S3 = (a, b, v) => { v = L((v - a) / (b - a)); return v * v * (3 - 2 * v); }, mix = (a, b, k) => a + (b - a) * k;

  /* ---- a forma ---- */
  const B = BVM = { ensaio: !!ensaio, el, passo: 'email', alvo: 1, vivo: true, q: 0, ms: 0, puxa: [0, 0], z: [0, 0] }; ['k', 'ea', 'sa', 'ex', 'sx'].forEach((n) => { B[n] = [0, 0]; });
  const mola = (m, a, [per, bal], dt) => { const o = 2 * Math.PI / per, z = 1 - bal; for (let i = 0; i < 4; i++) { const d = dt / 4; m[1] += (o * o * (a - m[0]) - 2 * z * o * m[1]) * d; m[0] += m[1] * d; } if (Math.abs(m[0] - a) < .0008 && Math.abs(m[1]) < .01) { m[0] = a; m[1] = 0; return false; } return true; };
  const lt = parseFloat(getComputedStyle(bv.querySelector('.bvg-logo')).top) || 14; const alto = lt > 24 ? lt : 8; // abaixo do relógio no app; no navegador, a 8 px da barra
  let A; const mede0 = () => { const r = bt.getBoundingClientRect(); A = { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width / 2, h: r.height / 2 }; }; mede0();
  const casa = () => { const w = Math.min(innerWidth - 16, 440) / 2, h = (innerHeight - alto - 8) / 2; return { x: innerWidth / 2, y: alto + h, w, h }; };
  const eixo = (c0, h0, c1, h1, e, s) => { const dh = h1 - h0, w = L(Math.abs(c1 - c0) / Math.max(Math.abs(dh), 1)), qq = mix(e, s, w); return [c0 + (c1 - c0) * e + w * Math.sign(c1 - c0) * dh * (e - qq), Math.max(h0 + dh * qq, 10)]; };
  const pinta = () => {
    const C = casa(), k = B.k[0], z = B.z[0]; let [x, w] = eixo(A.x, A.w, C.x, C.w, B.ex[0], B.sx[0]), [y, h] = eixo(A.y, A.h, C.y, C.h, B.ea[0], B.sa[0]);
    { const mais = 150 * S3(.5, 1, L(k)); y += mais / 2; h += mais / 2; } // no fim ela passa do fim da tela: nenhum vão embaixo, com ou sem a barra do Safari
    const u = L(B.sa[0]); w *= 1 - .36 * Math.pow(4 * u * (1 - u), .8); // gota: o que sobe em altura sai da largura
    y += B.puxa[0] * (1 - z); const ap = 1 - Math.min(.06, Math.max(0, B.puxa[0]) / 4000); w *= ap;
    if (z) { x = mix(x, innerWidth / 2, z); y = mix(y, innerHeight / 2 + 75, z); w = mix(w, innerWidth / 2 + 2, z); h = mix(h, innerHeight / 2 + 80, z); }
    const meia = Math.min(w, h), own = mix(A.h, Math.min(40, meia), L(k)), r = Math.min(meia, mix(own, meia, 1 - S3(.55, .85, L(k)))) * (1 - L(z));
    pele.style.width = (w * 2).toFixed(1) + 'px'; pele.style.height = (h * 2).toFixed(1) + 'px'; pele.style.borderRadius = r.toFixed(1) + 'px'; pele.style.transform = `translate(${(x - w).toFixed(2)}px,${(y - h).toFixed(2)}px)`;
    const a = S3(.01, .12, k); rot.style.opacity = 1 - a; rot.style.filter = a > 0 && a < 1 ? `blur(${(3 * a).toFixed(1)}px)` : 'none';
    if (B.alvo) { if (k > .34 && !B.entrou) { B.entrou = true; form.classList.add('entra'); } } else form.style.opacity = B.c = Math.max(0, B.c);
    cheia.style.opacity = z ? S3(0, .7, z) : 0;
  };
  const parou = () => { if (!B.alvo || B.q < 6 || B.ms / B.q < 30) { bv.classList.remove('bv-para'); } /* aparelho lento: a cena de trás fica parada enquanto a folha está aberta, e o fosco não é recalculado */ if (!B.alvo) some(); else el.classList.add('assentou'); };
  let ant = 0; const quadro = (agora) => {
    if (!B.vivo) return; const dt = Math.min(.05, (agora - (ant || agora - 8)) / 1000); if (ant) { B.q++; B.ms += agora - ant; } ant = agora; let m = false; const go = B.alvo;
    ['k', 'ea', 'sa', 'ex', 'sx'].forEach((n) => { m = mola(B[n], go, go ? BVM_MOLA[n] : BVM_MOLA.fecha, dt) || m; }); if (!B.dedo) m = mola(B.puxa, 0, [.42, .12], dt) || m; if (B.cheio) m = mola(B.z, 1, [.5, 0], dt) || m; if (!go) B.c -= dt / .12;
    pinta(); if (B.cheio && B.chegou && B.z[0] > .97) { const f = B.chegou; B.chegou = null; f(); }
    if (m || B.dedo) B.raf = requestAnimationFrame(quadro); else { B.raf = 0; ant = 0; parou(); }
  };
  const anda = () => { if (calmo) { ['k', 'ea', 'sa', 'ex', 'sx'].forEach((n) => { B[n] = [B.alvo, 0]; }); B.puxa = [0, 0]; if (B.cheio) B.z = [1, 0]; pinta(); if (B.chegou) { const f = B.chegou; B.chegou = null; f(); } parou(); } else if (!B.raf) { if (!ensaio) bv.classList.add('bv-para'); B.raf = requestAnimationFrame(quadro); } }; // a cena de trás congela só durante o movimento

  /* ---- o teclado: a folha não muda, só o que está dentro sobe para caber acima dele ---- */
  const toque = matchMedia('(pointer: coarse)').matches; const ler = () => { try { return +localStorage.getItem('fp:teclado') || 0; } catch (e) { return 0; } };
  let tecl = toque ? ler() || Math.round(innerHeight * .42) : 0, subiu = false;
  // tudo é medido pela parte visível (visualViewport): se o iPhone empurra a página ao abrir o teclado, a folha acompanha e o botão encosta nele
  const cabe = () => { const C = casa(), pan = vv ? Math.round(vv.offsetTop) : 0; let vh = vv ? Math.min(innerHeight, vv.height) : innerHeight; if (!subiu && tecl) vh = Math.min(vh, innerHeight - tecl); const te = vh < innerHeight - 60; el.style.translate = pan > 0 ? `0 ${pan}px` : ''; form.style.width = C.w * 2 + 'px'; form.style.height = Math.max(250, vh - alto - (te ? 0 : 8)) + 'px'; q('.bvm-cor').style.width = q('.bvm-brilho').style.width = C.w * 2 + 'px'; el.classList.toggle('com-teclado', te); };
  const mede = () => { if (!vv) return; const t = Math.round(innerHeight - vv.height); if (t > 120) { tecl = t; subiu = true; try { localStorage.setItem('fp:teclado', t); } catch (e) { /* sem espaço */ } } else if (subiu) tecl = 0; if (B.alvo && !B.cheio) { cabe(); if (!B.raf) pinta(); } };
  if (vv) { vv.addEventListener('resize', mede); vv.addEventListener('scroll', mede); } addEventListener('resize', mede); const semTeclado = setTimeout(() => { if (!subiu && B.alvo) { tecl = 0; cabe(); } }, 1100);
  const some = () => { if (!B.vivo) return; B.vivo = false; clearTimeout(semTeclado); cancelAnimationFrame(B.raf); if (vv) { vv.removeEventListener('resize', mede); vv.removeEventListener('scroll', mede); } removeEventListener('resize', mede); el.remove(); if (BVM === B) BVM = null; if (ensaio) return; bt.style.visibility = ''; if (bt.isConnected && !B.cheio) bt.focus({ preventScroll: true }); };
  const fecha = () => { if (!B.alvo || B.ocupado) return; B.alvo = 0; B.c = 1; el.classList.remove('assentou'); document.activeElement?.blur(); el.classList.remove('on'); bv.inert = false; bv.classList.remove('bv-atras'); som('fecha'); mede0(); anda(); };

  // puxar a folha para baixo (alça ou qualquer lugar sem campo): ela segue o dedo e, solta com força ou longe, volta a ser o botão
  form.addEventListener('pointerdown', (e) => { if (e.target.closest('input, button, .bvm-ic') || !B.alvo || B.ocupado) return; B.toca = { y: e.clientY, u: e.clientY, t: e.timeStamp, v: 0, id: e.pointerId }; });
  form.addEventListener('pointermove', (e) => { const d = B.toca; if (!d) return; const dy = e.clientY - d.y; if (!B.dedo && Math.abs(dy) < 6) return; if (!B.dedo) { B.dedo = true; try { form.setPointerCapture(d.id); } catch (x) { /* sintético */ } anda(); }
    d.v = mix(d.v, (e.clientY - d.u) / Math.max(1, e.timeStamp - d.t), .5); d.u = e.clientY; d.t = e.timeStamp; B.puxa = [dy > 0 ? dy : dy * .12, 0]; });
  const larga = () => { const d = B.toca; B.toca = null; if (!d || !B.dedo) return; B.dedo = false; B.puxa[1] = d.v * 1000; if (B.puxa[0] > 120 || (d.v > .55 && B.puxa[0] > 24)) fecha(); else anda(); }; form.addEventListener('pointerup', larga); form.addEventListener('pointercancel', larga);

  /* ---- os passos ---- */
  const valido = () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(im.value.trim()); const comSenha = () => B.passo === 'senha' || B.passo === 'nova' || B.passo === 'talvez';
  const ic = q('.bvm-ic'), pulso = (o) => { if (ic._pulso) ic._pulso(o); };
  // o vidro tem expressões: olha para o que está sendo escrito, vira o rosto enquanto a senha é digitada, olha em volta enquanto confere e, parado, espia de vez em quando
  const humor = () => { const f = document.activeElement; ic._pose = B.ocupado ? { pensa: 1, y: -3 } : f === is ? (is.type === 'password' && is.value ? { ry: -30, rz: -5, x: -5 } : { rx: -14, y: 5 }) : f === im && im.value ? { rx: -13, ry: Math.min(22, im.value.length * 1.9) - 18, y: 5, x: Math.min(8, im.value.length * .7) - 6 } : {}; };
  const espia = setInterval(() => { if (!el.isConnected) return clearInterval(espia); if (B.ocupado || !B.alvo || Object.keys(ic._pose || {}).length || calmo) return; const l = Math.random() < .5 ? -1 : 1; ic._pose = { ry: 26 * l, rz: 7 * l, rx: -4, x: 5 * l }; setTimeout(humor, 1000); }, 4300);
  let eraBom = false; const pronto = () => { const bom = valido(); if (bom && !eraBom) pulso({ rx: -190, y: 90, q: 1.2 }); eraBom = bom; humor(); cta.classList.toggle('ap', !(B.passo === 'verifica' || (valido() && (B.passo === 'email' || (B.passo === 'nova' ? is.value.length > 7 : is.value.length > 0))))); const n = Math.min(8, is.value.length); q('.bvm-forca b').style.scale = `${n / 8} 1`; q('.bvm-forca').classList.toggle('ok', n > 7); };
  const link = (t, f) => { const b = q('.bvm-l'); b.textContent = t || ''; b.hidden = !t; b.onclick = f || null; };
  const erro = (t, l) => { q('.bvm-e').textContent = t || ''; el.classList.toggle('com-erro', !!t); [im, is].forEach((i) => i.removeAttribute('aria-invalid')); if (t) { pulso({ q: 1.6 }); som('erro'); vibra(20); (B.passo === 'email' ? im : is).setAttribute('aria-invalid', 'true'); if (!calmo) vira.animate([0, -16, 13, -9, 5, 0].map((x) => ({ transform: `rotateY(${x * 1.6}deg) translateX(${x * .5}px)` })), { duration: 460, easing: 'ease-out' }); } if (l) link(...l); }; // o ícone faz que não
  const icone = (n) => { const s = q('.bvm-ic > span'); if (B.ic === n) return; const troca = () => { /* sempre o passo mais novo */ s.innerHTML = bvmRelevo(PF_IC[BVM_ICS[B.ic]]); }; const primeiro = !B.ic; B.ic = n; if (primeiro || calmo) return troca(); // vira como uma moeda e volta com o desenho novo
    vira.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(90deg) scale(.92)' }], { duration: 150, easing: 'cubic-bezier(.5, 0, .9, .5)' }).onfinish = () => { troca(); vira.animate([{ transform: 'rotateY(-90deg) scale(.92)' }, { transform: 'rotateY(16deg) scale(1.05)', offset: .55 }, { transform: 'rotateY(-5deg) scale(1)', offset: .8 }, { transform: 'rotateY(0)' }], { duration: 520, easing: 'cubic-bezier(.2, .8, .3, 1)' }); }; };
  const escreve = (n, t) => { if (n._t === t) return; const some1 = n._t && n.textContent !== n._t; n._t = t; if (!n.textContent || calmo) { n.textContent = t; return; } if (some1) return; /* já está saindo: entra com o texto mais novo */ n.animate([{ opacity: 1, filter: 'blur(0)', translate: '0 0' }, { opacity: 0, filter: 'blur(6px)', translate: '0 -8px' }], { duration: 140, easing: 'ease-in', fill: 'forwards' }).onfinish = (e) => { n.textContent = n._t; n.animate([{ opacity: 0, filter: 'blur(6px)', translate: '0 10px' }, { opacity: 1, filter: 'blur(0)', translate: '0 0' }], { duration: 380, easing: 'cubic-bezier(.23, 1, .32, 1)' }); e.target.cancel(); }; };
  const esqueci = async () => { if (B.ocupado) return; ocupa(1); try { await Store.resetPassword(im.value.trim()); erro(''); escreve(q('.bvm-tx p'), 'Enviamos um link para criar uma senha nova. Confira o seu e-mail.'); link(''); icone('verifica'); som('recado'); } catch (e) { erro(e && e.amigavel ? e.message : 'Não foi possível enviar agora. Tente de novo.'); } ocupa(0); };
  const vai = (p) => {
    const antes = B.passo; B.passo = p; el.dataset.passo = p; const [t, s, b] = BVM_T[p], cs = comSenha(); erro(''); el.classList.toggle('com-senha', cs);
    is.tabIndex = q('.bvm-ver').tabIndex = cs ? 0 : -1; is.autocomplete = p === 'nova' ? 'new-password' : 'current-password'; q('.bvm-rs').textContent = p === 'nova' ? 'Crie uma senha' : 'Senha'; is.placeholder = p === 'nova' ? '8 caracteres ou mais' : 'Digite aqui'; if (p === 'email') is.value = '';
    escreve(q('h2'), t); escreve(q('.bvm-tx p'), p === 'verifica' ? `Enviamos um link para ${im.value.trim()}. Abra, confirme e volte aqui.` : s); escreve(q('.bvm-b span'), b); icone(p === 'talvez' ? 'senha' : p);
    if (p === 'senha' || p === 'talvez') link(demo ? '' : 'Esqueci minha senha', esqueci); else link('');
    if (cs) { is.focus({ preventScroll: true }); som('mostra'); vibra(8); } else if (p === 'email' && antes !== p) im.focus({ preventScroll: true }); else if (p === 'verifica') { cta.focus({ preventScroll: true }); som('recado'); } pronto();
  };
  const ocupa = (v) => { B.ocupado = !!v; el.classList.toggle('ocupa', !!v); form.setAttribute('aria-busy', !!v); escreve(q('.bvm-b span'), v ? BVM_VAI[B.passo] : BVM_T[B.passo][2]); humor(); };
  const respiro = () => new Promise((r) => setTimeout(r, calmo ? 0 : 620)); // a luz dá ao menos meia volta, para não piscar quando a resposta vem na hora
  // entrou: o cadeado abre, a folha cresce até tomar a tela e some mostrando o que vem depois (a jornada ou o app)
  const entra = async (user, nova) => {
    const ok = await entrarSeguro(user); if (nova && ok) { S.profile.consentimento = { versao: POLITICA_VERSAO, em: new Date().toISOString() }; S.profile.politicaVista = POLITICA_VERSAO; touch('profile'); }
    el.classList.add('abriu'); ic._pose = {}; pulso({ y: -420, q: -2.4, rx: 120 }); som('ok'); vibra(12); document.activeElement?.blur(); await new Promise((r) => setTimeout(r, calmo ? 0 : 300)); el.classList.add('sai'); B.cheio = true; el.classList.remove('on');
    B.chegou = () => { render(); el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: calmo ? 1 : 420, easing: 'ease', fill: 'forwards' }).onfinish = some; }; anda();
  };
  const criar = async () => { const r = await Store.signUp({ nome: '', email: im.value.trim(), whatsapp: '', password: is.value }); if (r.needsVerify) { vai('verifica'); return; } await entra(r.user, true); };
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (B.ocupado || !B.alvo) return; const mail = im.value.trim(), p = B.passo; erro('');
    if (!valido()) return erro('Confira o e-mail, ele parece incompleto.');
    if (p !== 'email' && !is.value) return erro(p === 'nova' ? 'Crie uma senha para continuar.' : 'Digite a sua senha.'); if (p === 'nova' && is.value.length < 8) return erro('Use pelo menos 8 caracteres.');
    ocupa(1);
    try {
      if (p === 'email') { const [r] = await Promise.all([Store.contaExiste(mail), respiro()]); B.mail = mail; if (im.value.trim() !== mail) { ocupa(0); return; } /* mudou o e-mail enquanto conferia */ if (r === 'social') erro('Esta conta entra com Google ou Apple. Volte e toque no botão deles.', ['Criar uma senha para ela', esqueci]); else vai(r === 'senha' ? 'senha' : r === 'nao' ? 'nova' : 'talvez'); }
      else if (p === 'nova') await criar();
      else { const { user } = await Store.signIn({ email: mail, password: is.value }); await entra(user); }
    } catch (x) { const t = x && x.amigavel ? x.message : 'Não foi possível concluir agora. Tente de novo.'; if (p === 'talvez' && /incorret|Não encontramos/.test(t)) erro('Não encontramos essa conta com essa senha.', ['Ainda não tenho conta: criar agora', () => vai('nova')]); else if (p === 'verifica') { vai('senha'); erro(t); } else erro(t); }
    ocupa(0);
  });
  const digitou = () => { if (el.classList.contains('com-erro')) erro(''); if (B.passo !== 'email' && im.value.trim() !== B.mail) vai('email'); pronto(); };
  [im, is].forEach((i) => { i.addEventListener('input', () => { pulso({ q: .55, y: 26 }); digitou(); }); i.addEventListener('focus', humor); i.addEventListener('blur', humor); });
  q('.bvm-ver').addEventListener('click', (e) => { const v = is.type === 'password'; is.type = v ? 'text' : 'password'; e.currentTarget.textContent = v ? 'Ocultar' : 'Mostrar'; e.currentTarget.setAttribute('aria-pressed', v); som('esconde'); humor(); is.focus({ preventScroll: true }); });
  form.addEventListener('mousedown', (e) => { if (!e.target.closest('input')) e.preventDefault(); }); // o teclado não desce ao tocar nos botões, arrastar o quadrado ou puxar a folha
  form.addEventListener('touchstart', (e) => { if (!e.target.closest('.bvm-li, button') && e.cancelable) e.preventDefault(); }, { passive: false });
  q('.bvm-x').addEventListener('click', fecha); q('.bvm-fora').addEventListener('click', fecha); el.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); fecha(); } });

  B.some = some; if (ensaio) { el.classList.add('ensaio', 'on'); el.setAttribute('aria-hidden', 'true'); document.body.appendChild(el); vai('email'); cabe(); pinta(); bvFaceLigar(ic); anda(); setTimeout(some, 900); return; }
  bv.inert = true; bv.classList.add('bv-atras', 'bv-para'); bt.style.visibility = 'hidden'; document.body.appendChild(el); vai('email'); cabe(); pinta(); bvFaceLigar(q('.bvm-ic')); im.focus({ preventScroll: true }); // no mesmo toque: o iPhone só abre o teclado assim (e tudo muda antes, para o navegador recalcular uma vez só)
  requestAnimationFrame(() => el.classList.add('on')); som('abre'); vibra(8); anda();
}
