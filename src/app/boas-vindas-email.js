/* Entrar e Criar conta (boas-vindas do App): a palavra "Entrar" vira uma folha fosca que ocupa a tela, com as bordas à mostra e a tela das boas-vindas viva atrás.
   Abertura: as molas e a conta da forma são as do GlassMenu (liquidglass.onemorethink.dev, MIT, opening 'grow'): a borda que lidera e o tamanho correm em
   molas separadas, a forma vai como pílula e só ganha os cantos da folha no fim; aqui a pílula também afina no caminho, porque o botão já nasce largo.
   A própria palavra tocada voa até virar o título da folha (B.voa) e volta ao fechar.
   O desenho é o do Face ID (a mesma placa de vidro, bvmPlaca, que flutua por bvFaceLigar) e o de Dados pessoais (cartão com linhas). Passos em B.passo: 'email' (Entrar) → 'senha' (tem conta)
   ou 'nova' (Criar conta: e-mail e senha juntos; com a senha pronta, desce o campo de confirmar); quem responde se há conta é Store.contaExiste
   (migration 016); sem resposta, 'talvez' pede a senha. "Não tem conta? Criar agora" leva de um ao outro com as letras rolando (bvRola).
   Conta criada segue para o Começo da jornada ou, se o diagnóstico já foi respondido, para o fim dele.
   Duas partes: .bvm-a (ícone, campos e Continuar, que com o teclado encolhe para caber acima dele) e .bvm-z (ou, Google, Apple e a troca, que ficam atrás dele). */
'use strict';
let BVM = null;
// os ícones cheios de dois tons do Perfil (PF_IC), em relevo: cópias empilhadas em profundidade (translateZ), então a espessura aparece quando o quadrado inclina
const BVM_ICS = { email: 'email', senha: 'cadeado', nova: 'user', verifica: 'email' };
const bvmRelevo = (svg) => `<i class="sb">${svg}</i>${[0, 2].map((k) => `<i style="--z:${k}">${svg}</i>`).join('')}<i class="tp">${svg}</i>`;
const bvmPlaca = (svg) => `${[7, 4.7, 2.4].map((k) => `<b style="--z:${k}"></b>`).join('')}<span>${svg ? bvmRelevo(svg) : ''}</span>`; // a placa de vidro com espessura (aqui e na tela do Face ID)
const BVM_VAI = { email: 'Conferindo', senha: 'Entrando', talvez: 'Entrando', nova: 'Criando a conta', verifica: 'Conferindo' };
const BVM_T = {
  email: ['Entrar', 'Que bom ter você por aqui.', 'Continuar'],
  senha: ['Que bom te ver de novo', 'Digite a sua senha para entrar.', 'Entrar'],
  nova: ['Criar conta', 'Só um e-mail e uma senha.', 'Criar conta'],
  talvez: ['Agora, a sua senha', 'Digite a sua senha para entrar.', 'Entrar'],
  verifica: ['Confirme seu e-mail', '', 'Criar conta'] };
const BVM_MOLA = { k: [.66, .14], ea: [.38, .2], sa: [.33, 0], ex: [.42, .24], sx: [.44, .16], fecha: [.46, .08] }; // período (s) e balanço, uns 25% mais rápidos que o original; ea balança menos que o original (.47) porque a folha encosta no alto da tela
// as palavras rolam: cada letra sobe e sai enquanto a nova chega de baixo, uma logo depois da outra (nas frases, palavra por palavra; em "Não tem conta? Criar agora", o convite depois do ? fica forte)
function bvRola(n, t, seco) {
  const frase = n.tagName === 'P' || n.classList.contains('bvm-tr'), forte = (x) => (frase ? esc(x).replace(/\? (.+)$/, '? <b>$1</b>') : esc(x));
  if (n._t == null) n._t = n.textContent || null; if (n._t === t) return; const era = n._t; n._t = t; if (era == null || seco) { n.innerHTML = forte(t); return; }
  const partes = frase ? (x) => { let f = 0; return x.split(' ').map((w) => { const h = `<i${f ? ' class="f"' : ''}>${esc(w)}</i>`; if (w.endsWith('?')) f = 1; return h; }).join(' '); } : (x) => x.split(' ').map((w) => `<u>${[...w].map((c) => `<i>${esc(c)}</i>`).join('')}</u>`).join(' ');
  n.classList.add('bvm-ro'); n.innerHTML = `<span aria-hidden="true">${partes(era)}</span><span>${partes(t)}</span>`; const [velho, novo] = n.children, passo = frase ? 24 : 13; let ult;
  velho.querySelectorAll('i').forEach((c, k) => c.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-95%)', opacity: 0 }], { duration: 300, delay: k * passo, easing: 'cubic-bezier(.5, 0, .3, 1)', fill: 'both' }));
  novo.querySelectorAll('i').forEach((c, k) => { ult = c.animate([{ transform: 'translateY(95%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 460, delay: 70 + k * passo, easing: 'cubic-bezier(.23, 1, .32, 1)', fill: 'both' }); });
  ult.onfinish = () => { if (velho.parentNode === n) { n.classList.remove('bvm-ro'); n.innerHTML = forte(t); } };
}
// ensaio: a primeira abertura engasgava (o navegador prepara desfoque, camadas e fontes na hora). Logo que a tela assenta, a folha abre uma vez invisível; no toque, já está tudo pronto
function bvEmailAbrir(bt, ensaio, abreEm = 'email') {
  if (BVM && BVM.ensaio && !ensaio) BVM.some(); if (BVM) return; const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches; const bv = bt.closest('.bv') || document.getElementById('view'); // fora das boas-vindas (fim do diagnóstico) a folha é opaca: atrás dela há texto
  const pal = bt.querySelector('b'), marca = pal || bt; // a palavra que voa
  const el = document.createElement('div'); el.className = bv.id ? 'bvm solida' : 'bvm'; el.dataset.passo = 'email'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'bvm-t');
  const linha = (cls, inp, fim) => `<label class="bvm-li bvm-mt ${cls}"><i class="bvm-corre" aria-hidden="true"><b></b></i>${inp}${fim}</label>`;
  el.innerHTML = `<div class="bvm-fora"></div><div class="bvm-pele" data-glass-skip><i class="bvm-cor"></i><i class="bvm-brilho"></i><i class="bvm-cheia"></i><i class="bvm-luz"></i><span class="bvm-rot" aria-hidden="true">${pal ? '' : bt.textContent.trim()}</span>
    <form class="bvm-f" novalidate><i class="bvm-alca" aria-hidden="true"></i><button type="button" class="bvm-x bvm-mt" aria-label="Voltar">${I.chev}</button>
      <div class="bvm-a"><div class="bvm-palco" style="--i:0"><div class="bvm-vira"><div class="bv-fid-ic bvm-ic" aria-hidden="true">${bvmPlaca()}</div></div></div>
      <div class="bvm-tx" style="--i:1"><h2 id="bvm-t"></h2><p></p></div>
      <div class="bvm-cd" style="--i:2">${linha('bvm-m', '<input name="email" type="email" inputmode="email" autocomplete="username" autocapitalize="none" spellcheck="false" enterkeyhint="go" placeholder="Seu e-mail" aria-label="E-mail">', `<i class="bvm-ok" aria-hidden="true">${I.check}</i>`)}
        <div class="bvm-abre"><div>${linha('bvm-s', '<input name="password" type="password" enterkeyhint="go" tabindex="-1">', '<button type="button" class="bvm-ver" tabindex="-1" aria-pressed="false">Mostrar</button>')}</div></div>
        <div class="bvm-abre bvm-conf"><div>${linha('bvm-c', '<input name="password2" type="password" autocomplete="new-password" enterkeyhint="go" tabindex="-1" placeholder="Repita a senha" aria-label="Confirmar senha">', '')}</div></div>
        <div class="bvm-abre bvm-rg"><div><p><i>${I.check}</i>Pelo menos 8 caracteres</p><p><i>${I.check}</i>As senhas coincidem</p></div></div></div>
      <div class="bvm-cod">${mfaOtp('', 'codigo')}</div>
      <p class="bvm-e" role="alert"></p>
      <div class="bvm-pe" style="--i:3"><div class="bvm-lk"><div><button type="button" class="bvm-l"></button></div></div><button type="submit" class="bvm-b bvm-mt"><span></span></button>
        <div class="bvm-ree"><button type="button"></button><p>Não chegou? Confira a caixa de spam.</p></div></div></div>
      <div class="bvm-z"><div class="bvm-so" style="--i:4"><div><p class="bvm-ou">ou</p>${bvSoc('bvm-mt')}</div></div><button type="button" class="bvm-tr" style="--i:5"></button>
        <p class="bvm-nota">Ao continuar, você concorda com os <button type="button" data-act="terms">Termos de uso</button> e a <button type="button" data-act="terms">Política de privacidade</button>.</p></div></form></div>${pal ? `<span class="bvm-voa" aria-hidden="true">${pal.textContent}</span>` : ''}<i class="bv-topo bvm-topo" aria-hidden="true"></i>`;
  const q = (s) => el.querySelector(s), pele = q('.bvm-pele'), form = q('.bvm-f'), rot = q('.bvm-rot'), cheia = q('.bvm-cheia'), vira = q('.bvm-vira'), ba = q('.bvm-a'), bz = q('.bvm-z'), im = form.elements.email, is = form.elements.password, cf = form.elements.password2, cod = form.elements.codigo, voa = q('.bvm-voa'), cta = q('.bvm-b'); const vv = window.visualViewport;
  const som = (n, x) => { if (typeof basSom === 'function') basSom(n, 0, x); }, vibra = (ms) => { if (typeof basVibra === 'function') basVibra(ms); };
  const L = (v) => Math.max(0, Math.min(1, v)), S3 = (a, b, v) => { v = L((v - a) / (b - a)); return v * v * (3 - 2 * v); }, mix = (a, b, k) => a + (b - a) * k;

  /* ---- a forma ---- */
  const B = BVM = { ensaio: !!ensaio, el, passo: 'email', voa: !!pal, alvo: 1, vivo: true, q: 0, ms: 0, puxa: [0, 0], z: [0, 0] }; ['k', 'ea', 'sa', 'ex', 'sx'].forEach((n) => { B[n] = [0, 0]; });
  const mola = (m, a, [per, bal], dt) => { const o = 2 * Math.PI / per, z = 1 - bal; for (let i = 0; i < 4; i++) { const d = dt / 4; m[1] += (o * o * (a - m[0]) - 2 * z * o * m[1]) * d; m[0] += m[1] * d; } if (Math.abs(m[0] - a) < .0008 && Math.abs(m[1]) < .01) { m[0] = a; m[1] = 0; return false; } return true; };
  const lg = bv.querySelector('.bvg-logo'), lt = lg ? parseFloat(getComputedStyle(lg).top) || 14 : 14; const alto = lt > 24 ? lt : 8; // abaixo do relógio no app; no navegador, a 8 px da barra
  let A; const mede0 = () => { const r = marca.getBoundingClientRect(); A = { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width / 2, h: r.height / 2 }; }; mede0();
  // onde o título mora dentro da folha, medido com ela já montada
  let tH = 0; const medeT = () => { if (!voa) return; const r = q('h2').getBoundingClientRect(); tH = r.top + r.height / 2 - form.getBoundingClientRect().top; };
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
    if (voa) { pele.style.opacity = S3(.0, .16, B.ea[0]); if (B.voa) { const e = L(B.ea[0]), s = mix(16 / 28, 1, e); voa.style.transform = `translate(${mix(A.x, x, S3(0, 1, e)).toFixed(2)}px,${mix(A.y, y - h + tH, e).toFixed(2)}px) translate(-50%,-50%) scale(${s.toFixed(4)})`; } }
    const a = S3(.01, .12, k); rot.style.opacity = 1 - a; rot.style.filter = a > 0 && a < 1 ? `blur(${(3 * a).toFixed(1)}px)` : 'none';
    if (B.alvo) { if (k > .34 && !B.entrou) { B.entrou = true; form.classList.add('entra'); } } else form.style.opacity = B.c = Math.max(0, B.c);
    cheia.style.opacity = z ? S3(0, .7, z) : 0;
  };
  const parou = () => { if (!B.alvo || B.q < 6 || B.ms / B.q < 30) { bv.classList.remove('bv-para'); } /* aparelho lento: a cena de trás fica parada enquanto a folha está aberta, e o fosco não é recalculado */ if (!B.alvo) some(); else { el.classList.add('assentou'); el.classList.remove('voa'); } };
  let ant = 0; const quadro = (agora) => {
    if (!B.vivo) return; const dt = Math.min(.05, (agora - (ant || agora - 8)) / 1000); if (ant) { B.q++; B.ms += agora - ant; } ant = agora; let m = false; const go = B.alvo;
    ['k', 'ea', 'sa', 'ex', 'sx'].forEach((n) => { m = mola(B[n], go, go ? BVM_MOLA[n] : BVM_MOLA.fecha, dt) || m; }); if (!B.dedo) m = mola(B.puxa, 0, [.42, .12], dt) || m; if (B.cheio) m = mola(B.z, 1, [.5, 0], dt) || m; if (!go) B.c -= dt / .12;
    pinta(); if (B.cheio && B.chegou && B.z[0] > .97) { const f = B.chegou; B.chegou = null; f(); }
    if (m || B.dedo) B.raf = requestAnimationFrame(quadro); else { B.raf = 0; ant = 0; parou(); }
  };
  const anda = () => { if (calmo) { ['k', 'ea', 'sa', 'ex', 'sx'].forEach((n) => { B[n] = [B.alvo, 0]; }); B.puxa = [0, 0]; if (B.cheio) B.z = [1, 0]; pinta(); if (B.chegou) { const f = B.chegou; B.chegou = null; f(); } parou(); } else if (!B.raf) { if (!ensaio) bv.classList.add('bv-para'); B.raf = requestAnimationFrame(quadro); } }; // a cena de trás congela só durante o movimento

  /* ---- o teclado: a folha não muda, só o que está dentro sobe para caber acima dele ---- */
  const toque = matchMedia('(pointer: coarse)').matches; const ler = () => { try { return +localStorage.getItem('fp:teclado') || 0; } catch (e) { return 0; } };
  // o teclado só aparece quando a pessoa toca num campo (pedido do Nathan): aqui o cursor só muda de campo se ele já estiver aberto
  const aberto = () => !toque || (form.contains(document.activeElement) && document.activeElement.tagName === 'INPUT'), foca = (i) => { if (aberto()) i.focus({ preventScroll: true }); };
  let tecl = 0, subiu = false, semTeclado = 0; // a folha abre sem teclado; no toque do campo, já se arruma pela altura da última vez
  const espera = () => { if (!toque || subiu || B.alvo === 0) return; tecl = ler() || Math.round(innerHeight * .42); cabe(); clearTimeout(semTeclado); semTeclado = setTimeout(() => { if (!subiu && B.alvo) { tecl = 0; cabe(); } }, 1100); };
  // tudo é medido pela parte visível (visualViewport): se o iPhone empurra a página ao abrir o teclado, a folha acompanha e o botão encosta nele
  const cabe = () => { const C = casa(), pan = vv ? Math.round(vv.offsetTop) : 0; let vh = vv ? Math.min(innerHeight, vv.height) : innerHeight; if (!subiu && tecl) vh = Math.min(vh, innerHeight - tecl); const te = vh < innerHeight - 60; el.style.translate = pan > 0 ? `0 ${pan}px` : ''; form.style.width = C.w * 2 + 'px'; form.style.height = innerHeight - alto + 'px'; { const cheio = innerHeight - alto - 8 - (bz.offsetHeight - q('.bvm-so').offsetHeight + (comSenha() || B.passo === 'verifica' ? 0 : q('.bvm-so > div').scrollHeight)); /* a altura final, mesmo no meio da troca */ ba.style.height = Math.max(250, te ? vh - alto - 12 : cheio - (B.passo === 'nova' ? 0 : Math.max(0, cheio - 460) * .4)) + 'px'; } q('.bvm-cor').style.width = q('.bvm-brilho').style.width = C.w * 2 + 'px'; el.classList.toggle('com-teclado', te); };
  const mede = () => { if (!vv) return; const t = Math.round(innerHeight - vv.height); if (t > 120) { tecl = t; subiu = true; try { localStorage.setItem('fp:teclado', t); } catch (e) { /* sem espaço */ } } else if (subiu) { tecl = 0; subiu = false; } if (B.alvo && !B.cheio) { cabe(); if (!B.raf) pinta(); } };
  if (vv) { vv.addEventListener('resize', mede); vv.addEventListener('scroll', mede); } addEventListener('resize', mede);
  const some = () => { if (!B.vivo) return; B.vivo = false; clearTimeout(semTeclado); cancelAnimationFrame(B.raf); if (vv) { vv.removeEventListener('resize', mede); vv.removeEventListener('scroll', mede); } removeEventListener('resize', mede); el.remove(); if (BVM === B) BVM = null; if (ensaio) return; marca.style.visibility = ''; if (bt.isConnected && !B.cheio) bt.focus({ preventScroll: true }); };
  const fecha = () => { if (!B.alvo || B.ocupado) return; B.alvo = 0; B.c = 1; el.classList.remove('assentou'); document.activeElement?.blur(); el.classList.remove('on'); bv.inert = false; bv.classList.remove('bv-atras'); som('fecha'); mede0(); medeT(); B.voa = B.passo === 'email'; if (voa) { el.classList.toggle('voa', B.voa); voa.style.display = B.voa ? '' : 'none'; } anda(); };

  // puxar a folha para baixo (alça ou qualquer lugar sem campo): ela segue o dedo e, solta com força ou longe, volta a ser o botão
  form.addEventListener('pointerdown', (e) => { if (e.target.closest('input, button, .bvm-ic') || !B.alvo || B.ocupado) return; B.toca = { y: e.clientY, u: e.clientY, t: e.timeStamp, v: 0, id: e.pointerId }; });
  form.addEventListener('pointermove', (e) => { const d = B.toca; if (!d) return; const dy = e.clientY - d.y; if (!B.dedo && Math.abs(dy) < 6) return; if (!B.dedo) { B.dedo = true; try { form.setPointerCapture(d.id); } catch (x) { /* sintético */ } anda(); }
    d.v = mix(d.v, (e.clientY - d.u) / Math.max(1, e.timeStamp - d.t), .5); d.u = e.clientY; d.t = e.timeStamp; B.puxa = [dy > 0 ? dy : dy * .12, 0]; });
  const larga = () => { const d = B.toca; B.toca = null; if (d && !B.dedo) document.activeElement?.blur(); /* tocar no vazio recolhe o teclado e mostra o resto */ if (!d || !B.dedo) return; B.dedo = false; B.puxa[1] = d.v * 1000; if (B.puxa[0] > 120 || (d.v > .55 && B.puxa[0] > 24)) fecha(); else anda(); }; form.addEventListener('pointerup', larga); form.addEventListener('pointercancel', larga);

  /* ---- os passos ---- */
  const valido = () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(im.value.trim()); const comSenha = () => B.passo === 'senha' || B.passo === 'nova' || B.passo === 'talvez';
  const ic = q('.bvm-ic'), pulso = (o) => { if (ic._pulso) ic._pulso(o); };
  // o vidro tem expressões: olha para o que está sendo escrito, vira o rosto enquanto a senha é digitada, olha em volta enquanto confere e, parado, espia de vez em quando
  const humor = () => { const f = document.activeElement; ic._pose = B.ocupado ? { pensa: 1, y: -3 } : f === is || f === cf ? (is.type === 'password' && is.value ? { ry: -30, rz: -5, x: -5 } : { rx: -14, y: 5 }) : f === im && im.value ? { rx: -13, ry: Math.min(22, im.value.length * 1.9) - 18, y: 5, x: Math.min(8, im.value.length * .7) - 6 } : {}; };
  const espia = setInterval(() => { if (!el.isConnected) return clearInterval(espia); if (B.ocupado || !B.alvo || Object.keys(ic._pose || {}).length || calmo) return; const l = Math.random() < .5 ? -1 : 1; ic._pose = { ry: 26 * l, rz: 7 * l, rx: -4, x: 5 * l }; setTimeout(humor, 1000); }, 4300);
  const oito = () => is.value.length > 7, igual = () => cf.value === is.value;
  // com a senha pronta, desce o campo de confirmar; preenchida de uma vez (senha forte do iPhone, colada), a confirmação já vem junto
  const confirma = (de) => { const ab = B.passo === 'nova' && (el.classList.contains('com-conf') ? is.value.length > 0 : oito()); if (ab && !el.classList.contains('com-conf')) { if (!cf.value && is.value.length - de > 7) cf.value = is.value; som('mostra'); vibra(6); } else if (!ab) cf.value = ''; el.classList.toggle('com-conf', ab); cf.tabIndex = ab ? 0 : -1; };
  let eraBom = false; const pronto = () => { const bom = valido(); if (bom && !eraBom) pulso({ rx: -190, y: 90, q: 1.2 }); eraBom = bom; humor(); cta.classList.toggle('ap', !(B.passo === 'verifica' ? cod.value.length === 6 : (valido() && (B.passo === 'email' || (B.passo === 'nova' ? oito() && igual() : is.value.length > 0))))); const [r1, r2] = el.querySelectorAll('.bvm-rg p'); r1.classList.toggle('ok', oito()); r2.classList.toggle('ok', oito() && igual()); };
  const link = (t, f) => { const b = q('.bvm-l'); el.classList.toggle('com-link', !!t); b.tabIndex = t ? 0 : -1; if (t) b.textContent = t; b.onclick = f || null; };
  const linkPadrao = () => (B.passo === 'verifica' || B.passo === 'nova' ? link('') : link('Esqueceu a senha?', esqueci));
  const erro = (t, l, campo) => { q('.bvm-e').textContent = t || ''; el.classList.toggle('com-erro', !!t); [im, is, cf, cod].forEach((i) => i.removeAttribute('aria-invalid')); if (t) { pulso({ q: 1.6 }); som('erro'); vibra(20); (campo || (B.passo === 'email' ? im : is)).setAttribute('aria-invalid', 'true'); if (!calmo) vira.animate([0, -16, 13, -9, 5, 0].map((x) => ({ transform: `rotateY(${x * 1.6}deg) translateX(${x * .5}px)` })), { duration: 460, easing: 'ease-out' }); } if (l) link(...l); else if (t) linkPadrao(); }; // o ícone faz que não
  const icone = (n) => { const s = q('.bvm-ic > span'); if (B.ic === n) return; const troca = () => { /* sempre o passo mais novo */ s.innerHTML = bvmRelevo(PF_IC[BVM_ICS[B.ic]]); }; const primeiro = !B.ic; B.ic = n; if (primeiro || calmo) return troca(); // vira como uma moeda e volta com o desenho novo
    vira.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(90deg) scale(.92)' }], { duration: 150, easing: 'cubic-bezier(.5, 0, .9, .5)' }).onfinish = () => { troca(); vira.animate([{ transform: 'rotateY(-90deg) scale(.92)' }, { transform: 'rotateY(16deg) scale(1.05)', offset: .55 }, { transform: 'rotateY(-5deg) scale(1)', offset: .8 }, { transform: 'rotateY(0)' }], { duration: 520, easing: 'cubic-bezier(.2, .8, .3, 1)' }); }; };
  const rola = (n, t) => bvRola(n, t, calmo || ensaio || !B.abriu); const textos = () => BVM_T[B.passo];
  const esqueci = async () => { if (B.ocupado) return; if (!valido()) { foca(im); return erro('Digite o seu e-mail para receber o link.'); } ocupa(1); try { await Store.resetPassword(im.value.trim()); erro(''); rola(q('.bvm-tx p'), 'Enviamos um link para o seu e-mail.'); link(''); icone('verifica'); som('recado'); } catch (e) { erro(e && e.amigavel ? e.message : 'Não foi possível enviar agora. Tente de novo.'); } ocupa(0); };
  const vai = (p, foco, sub) => {
    const ab = aberto(); B.passo = p; el.dataset.passo = p; if (p === 'verifica' && ab) cod.focus({ preventScroll: true }); /* antes de o campo antigo sumir, senão o teclado fecharia */ const nova = p === 'nova', [t, s, b] = textos(), cs = comSenha(); erro(''); el.classList.toggle('com-senha', cs);
    is.tabIndex = q('.bvm-ver').tabIndex = cs ? 0 : -1; is.autocomplete = p === 'nova' ? 'new-password' : 'current-password'; is.placeholder = p === 'nova' ? 'Crie uma senha' : 'Sua senha'; is.setAttribute('aria-label', is.placeholder); if (p === 'email' || nova) is.value = ''; confirma(0);
    rola(q('h2'), t); rola(q('.bvm-tx p'), p === 'verifica' ? `Enviamos um código para ${im.value.trim()}.` : sub || s); rola(q('.bvm-b span'), b); rola(q('.bvm-tr'), nova ? 'Já tem conta? Entrar' : 'Não tem conta? Criar agora'); icone(p === 'talvez' ? 'senha' : p);
    linkPadrao(); B.abriu = true; if (el.isConnected) cabe();
    if (cs && foco !== false) { foca(is); som('mostra'); vibra(8); } else if (p === 'verifica') { cod.value = ''; mfaOtpPinta(cod); som('recado'); conta(); } pronto();
  };
  // Reenviar código: libera depois de um minuto
  const ree = q('.bvm-ree button'); let tRee = 0; const conta = () => { clearInterval(tRee); const fim = Date.now() + 60000; const diz = () => { const s = Math.ceil((fim - Date.now()) / 1000); ree.disabled = s > 0; ree.textContent = s > 0 ? `Reenviar código em ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : 'Reenviar código'; if (s <= 0 || !el.isConnected || B.passo !== 'verifica') clearInterval(tRee); }; diz(); tRee = setInterval(diz, 1000); };
  ree.addEventListener('click', async () => { if (B.ocupado) return; erro(''); conta(); foca(cod); try { await Store.reenviaCodigo(im.value.trim()); rola(q('.bvm-tx p'), `Enviamos outro código para ${im.value.trim()}.`); som('recado'); } catch (e) { erro(e && e.amigavel ? e.message : 'Não foi possível enviar agora. Tente de novo.', null, cod); } });
  const ocupa = (v) => { B.ocupado = !!v; el.classList.toggle('ocupa', !!v); form.setAttribute('aria-busy', !!v); rola(q('.bvm-b span'), v ? BVM_VAI[B.passo] : textos()[2]); humor(); };
  const respiro = () => new Promise((r) => setTimeout(r, calmo ? 0 : 620)); // a luz dá ao menos meia volta, para não piscar quando a resposta vem na hora
  // entrou: o cadeado abre, a folha cresce até tomar a tela e some mostrando o que vem depois (a jornada ou o app)
  const entra = async (user, nova) => {
    const ok = await entrarSeguro(user); if (nova && ok) { S.profile.consentimento = { versao: POLITICA_VERSAO, em: new Date().toISOString() }; S.profile.politicaVista = POLITICA_VERSAO; touch('profile'); }
    el.classList.add('abriu'); ic._pose = {}; pulso({ y: -420, q: -2.4, rx: 120 }); som('ok'); vibra(12); document.activeElement?.blur(); await new Promise((r) => setTimeout(r, calmo ? 0 : 300)); el.classList.add('sai'); B.cheio = true; el.classList.remove('on');
    B.chegou = () => { render(); el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: calmo ? 1 : 420, easing: 'ease', fill: 'forwards' }).onfinish = some; }; anda();
  };
  const falta = (r) => { if (r.needsVerify) vai('verifica'); return r.needsVerify; };
  const criar = async () => { const r = await Store.signUp({ nome: '', email: im.value.trim(), whatsapp: '', password: is.value }); if (!falta(r)) await entra(r.user, true); };
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (B.ocupado || !B.alvo) return; const mail = im.value.trim(), p = B.passo; erro('');
    if (!valido()) return erro('Confira o e-mail, ele parece incompleto.');
    if (p !== 'email' && p !== 'verifica' && !is.value) { foca(is); return erro(p === 'nova' ? 'Crie uma senha para continuar.' : 'Digite a sua senha.'); }
    if (p === 'nova' && !oito()) { foca(is); return erro('Use pelo menos 8 caracteres.'); } if (p === 'nova' && !igual()) { foca(cf); return erro(cf.value ? 'As senhas estão diferentes.' : 'Repita a senha para confirmar.', null, cf); }
    if (p === 'verifica' && cod.value.length < 6) { foca(cod); return erro('Digite os 6 números do código.', null, cod); }
    ocupa(1);
    try {
      if (p === 'verifica') { const { user } = await Store.confirmaEmail(mail, cod.value); await entra(user, true); } else
      if (p === 'email') { const [r] = await Promise.all([Store.contaExiste(mail), respiro()]); B.mail = mail; if (im.value.trim() !== mail) { ocupa(0); return; } /* mudou o e-mail enquanto conferia */ if (r === 'social') erro('Esta conta entra com Google ou Apple. Toque no botão deles, logo abaixo.', ['Criar uma senha para ela', esqueci]); else if (r === 'nao') { B.novo = mail; vai('nova', true, 'Seu e-mail é novo por aqui. Crie uma senha.'); } else vai(r === 'senha' ? 'senha' : 'talvez'); }
      else if (p === 'nova') { const r = B.novo === mail ? 'nao' : await Store.contaExiste(mail); B.mail = mail; if (r === 'senha') erro('Este e-mail já tem conta.', ['Entrar com ela', () => vai('senha')], im); else if (r === 'social') erro('Esta conta entra com Google ou Apple.', ['Ir para Entrar', () => vai('email')], im); else await criar(); }
      else { const { user } = await Store.signIn({ email: mail, password: is.value }); await entra(user); }
    } catch (x) { const t = x && x.amigavel ? x.message : 'Não foi possível concluir agora. Tente de novo.'; if (p === 'talvez' && /incorret|Não encontramos/.test(t)) erro('Não encontramos essa conta com essa senha.', ['Ainda não tenho conta: criar agora', () => vai('nova')]); else if (p === 'verifica') { cod.value = ''; mfaOtpPinta(cod); cod.closest('.otp').classList.add('erro'); foca(cod); erro(t, null, cod); } else if (x && x.confirmar) { vai('verifica'); Store.reenviaCodigo(mail).catch(() => {}); } /* conta criada e nunca confirmada: manda outro código */ else erro(t); }
    ocupa(0);
  });
  const digitou = () => { if (el.classList.contains('com-erro')) erro(''); if ((B.passo === 'senha' || B.passo === 'talvez') && im.value.trim() !== B.mail) vai('email'); pronto(); };
  let tam = 0; is.addEventListener('input', () => { confirma(tam); tam = is.value.length; });
  [im, is, cf, cod].forEach((i) => { i.addEventListener('input', () => { pulso({ q: .55, y: 26 }); digitou(); }); i.addEventListener('focus', () => { humor(); espera(); }); i.addEventListener('blur', humor); });
  q('.bvm-ver').addEventListener('click', (e) => { const v = is.type === 'password'; is.type = cf.type = v ? 'text' : 'password'; e.currentTarget.textContent = v ? 'Ocultar' : 'Mostrar'; e.currentTarget.setAttribute('aria-pressed', v); som('esconde'); humor(); foca(is); });
  form.addEventListener('mousedown', (e) => { if (!e.target.closest('input')) e.preventDefault(); }); // o teclado não desce ao tocar nos botões, arrastar o quadrado ou puxar a folha
  form.addEventListener('touchstart', (e) => { if (!e.target.closest('.bvm-li, button') && e.cancelable) e.preventDefault(); }, { passive: false });
  // Entrar ↔ Criar conta: abre sem teclado, para a pessoa ver a tela inteira; o e-mail já escrito fica
  q('.bvm-tr').addEventListener('click', () => { if (B.ocupado || !B.alvo) return; vibra(6); som('mostra'); tam = 0; vai(B.passo === 'nova' ? 'email' : 'nova', false); if (form.contains(document.activeElement) && document.activeElement !== im && el.classList.contains('com-teclado')) foca(im); });
  q('.bvm-x').addEventListener('click', () => (B.passo === 'verifica' && !B.ocupado ? vai('nova', false) : fecha())); // no código, Voltar corrige o e-mail q('.bvm-fora').addEventListener('click', fecha); el.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); fecha(); } });

  B.some = some; if (ensaio) { el.classList.add('ensaio', 'on'); el.setAttribute('aria-hidden', 'true'); el.classList.add('voa'); document.body.appendChild(el); vai('email'); cabe(); medeT(); pinta(); bvFaceLigar(ic); anda(); setTimeout(some, 900); return; }
  bv.inert = true; bv.classList.add('bv-atras', 'bv-para'); marca.style.visibility = 'hidden'; if (voa) el.classList.add('voa'); document.body.appendChild(el); vai(abreEm, false, abreEm === 'nova' && 'Guarde o seu plano e abra em qualquer aparelho.'); cabe(); medeT(); pinta(); bvFaceLigar(q('.bvm-ic')); q('h2').tabIndex = -1; q('h2').focus({ preventScroll: true }); // abre sem teclado: primeiro a pessoa vê todas as formas de entrar
  requestAnimationFrame(() => el.classList.add('on')); som('abre'); vibra(8); anda();
}
