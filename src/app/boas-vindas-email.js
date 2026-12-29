/* Entrar e Criar conta do App: uma folha fosca que sobe da borda de baixo, com a cena das boas-vindas viva atrás.
   Entrar é a segunda opção: quem chega agora vai pelo "Descobrir meu plano" e só cria a conta no fim do onboarding (abre aqui direto em Criar conta).
   As duas telas têm a mesma planta (ícone, título, e-mail, senha, botão, Google e Apple): ao trocar, só as palavras rolam (bvRola).
   Nada some nem muda de lugar: os campos moram na metade de cima, então o teclado abre sem empurrar a página (no iOS 26, empurrar deixava uma faixa preta
   embaixo). A ajuda mora dentro do campo da senha (lado): "Esqueceu?" ou "8+ caracteres" com ele vazio, Mostrar com algo escrito. Só um erro abre uma linha acima do botão. Sem "repita a senha": o Mostrar resolve, e o iPhone preenche os dois campos de uma vez.
   Passos em B.passo: 'email' (Entrar), 'nova' (Criar conta) e 'verifica' (código por e-mail, só se a confirmação estiver ligada no Supabase).
   No fim do onboarding (`tela`) ela ocupa a tela inteira, sem moldura e com o logo só no primeiro passo: 'nova', 'verifica', 'fone' (dá para pular) e 'pais' (define o idioma; o botão é Criar conta). O login nasce no primeiro passo, porque é ele que faz o Supabase mandar o código; o perfil e o plano só são gravados no último. O que falta sai de bvFalta; no fim, onbFecha grava o plano e abre a oferta.
   O quadrado do alto é o do Face ID (bvmPlaca, que flutua por bvFaceLigar) e reage ao que acontece. */
'use strict';
let BVM = null;
// os ícones cheios de dois tons do Perfil (PF_IC), em relevo: cópias empilhadas em profundidade (translateZ), então a espessura aparece quando o quadrado inclina
const BVM_ICS = { email: 'cadeado', nova: 'user', verifica: 'email', pais: 'idioma', fone: 'tel' };
const bvFalta = () => (!S.profile.whatsapp && !S.ob.fone && !S.ob.semFone ? 'fone' : !S.profile.pais && !S.ob.paisOk ? 'pais' : ''); // o que a conta nova ainda não disse
const bvmRelevo = (svg) => `<i class="sb">${svg}</i>${[0, 2].map((k) => `<i style="--z:${k}">${svg}</i>`).join('')}<i class="tp">${svg}</i>`;
const bvmPlaca = (svg) => `${[7, 4.7, 2.4].map((k) => `<b style="--z:${k}"></b>`).join('')}<span>${svg ? bvmRelevo(svg) : ''}</span>`; // a placa de vidro com espessura (aqui e na tela do Face ID)
const BVM_T = { email: ['Que bom te ver', 'Entrar', 'Entrando'], nova: ['Crie a sua conta', 'Criar conta', 'Criando a conta'], verifica: ['Confirme seu e-mail', 'Confirmar', 'Conferindo'], pais: ['Onde você mora?', 'Criar conta', 'Criando a conta'], fone: ['Qual é o seu telefone?', 'Continuar', 'Salvando'] };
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
// iOS 26: ao fechar o teclado, a tela pode ficar mais curta (faixa preta embaixo) até alguém rolar; como aqui a página não rola, rolamos 1 px por ela e voltamos
function bvSolta() {
  const r = document.documentElement; [80, 450].forEach((ms) => setTimeout(() => { if (document.activeElement && document.activeElement.tagName === 'INPUT') return; r.classList.add('bv-solta'); scrollTo(0, 1); requestAnimationFrame(() => requestAnimationFrame(() => { scrollTo(0, 0); r.classList.remove('bv-solta'); })); }, ms));
}
// ensaio: a primeira abertura engasgava (o navegador prepara desfoque, camadas e fontes na hora). Logo que a tela assenta, a folha abre uma vez invisível; no toque, já está tudo pronto
function bvEmailAbrir(bt, ensaio, abreEm = 'email') {
  if (BVM && BVM.ensaio && !ensaio) BVM.some(); if (BVM) return; const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches; const bv = bt.closest('.bv'), tela = bv.classList.contains('onb');
  const el = document.createElement('div'); el.className = tela ? 'bvm tela' : 'bvm'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'bvm-t');
  const linha = (cls, inp, fim) => `<label class="bvm-li bvm-mt ${cls}"><i class="bvm-corre" aria-hidden="true"><b></b></i>${inp}${fim}</label>`;
  el.innerHTML = `<div class="bvm-fora"></div><div class="bvm-pele" data-glass-skip><i class="bvm-cor"></i><i class="bvm-cheia"></i><i class="bvm-luz"></i>
    <form class="bvm-f" novalidate><i class="bvm-alca" aria-hidden="true"></i><button type="button" class="bvm-x bvm-mt" aria-label="Voltar">${I.chev}</button>${tela ? `<div class="bvm-lg">${logoMarca()}</div>` : ''}
      <div class="bvm-palco"><div class="bvm-vira"><div class="bv-fid-ic bvm-ic" aria-hidden="true">${bvmPlaca()}</div></div><div class="bvm-rosto" aria-hidden="true"></div></div>
      <h2 id="bvm-t" tabindex="-1"></h2>
      <div class="bvm-cp"><div class="bvm-cd">${linha('bvm-m', '<input name="email" type="email" inputmode="email" autocomplete="username" autocapitalize="none" spellcheck="false" enterkeyhint="next" placeholder="Seu e-mail" aria-label="E-mail">', '<button type="button" class="bvm-esq" aria-label="Esquecer esta conta neste aparelho">Esquecer</button>')}
          ${linha('bvm-s', '<input name="password" type="password" enterkeyhint="go" placeholder="Sua senha" aria-label="Senha">', `<i class="bvm-ok" aria-hidden="true">${I.check}</i><button type="button" class="bvm-ver"></button>`)}</div>
        <div class="bvm-cod"><p></p>${mfaOtp('', 'codigo')}<div class="bvm-re" role="status"></div></div>${tela ? `
        <div class="bvm-pa"><button type="button" class="bvm-li bvm-mt bvm-se" aria-haspopup="listbox" aria-expanded="false" aria-label="País onde você mora"><b class="bd" translate="no"></b><span></span>${I.chev}</button>
          <div class="bvm-id" role="radiogroup" aria-label="Idioma do app" translate="no" style="--n:${IDIOMAS.length}"><i aria-hidden="true" data-lente-fora></i>${IDIOMAS.map(([c, n]) => `<button type="button" role="radio" data-id="${c}" aria-label="${esc(n)}">${c.toUpperCase()}</button>`).join('')}</div></div>
        <div class="bvm-fo"><div class="bvm-fl"><button type="button" class="bvm-li bvm-mt bvm-se" aria-haspopup="listbox" aria-expanded="false" aria-label="Código do país"><span translate="no"></span>${I.chev}</button>
          <label class="bvm-li bvm-mt"><input name="fone" type="tel" inputmode="tel" autocomplete="tel-national" enterkeyhint="go" maxlength="22" aria-label="Telefone com DDD"></label></div><p>Para o ${esc(primeiroNome())} te ajudar quando você precisar.</p></div>` : ''}</div>
      <div class="bvm-aj" role="status"></div>
      ${bvBotao('', '').replace('type="button"', 'type="submit"')}
      <div class="bvm-so"><p class="bvm-ou">ou continue com</p><div>${bvSoc('bvm-mt', true)}</div></div><p class="bvm-spam">Não chegou? Confira a caixa de spam.</p>
      <div class="bvm-z"><button type="button" class="bvm-tr"></button>
        <p class="bvm-nota">${tela ? '<span class="ac">Ao criar a conta, você aceita os</span>' : ''}<button type="button" data-act="terms">Termos de uso</button><span aria-hidden="true">${tela ? 'e a' : '·'}</span><button type="button" data-act="terms">Privacidade</button></p></div></form></div><i class="bv-topo bvm-topo" aria-hidden="true"></i>`;
  const q = (s) => el.querySelector(s), pele = q('.bvm-pele'), form = q('.bvm-f'), vira = q('.bvm-vira'), ic = q('.bvm-ic'), aj = q('.bvm-aj'), im = form.elements.email, is = form.elements.password, cod = form.elements.codigo, sp = { value: 'BR' }, sd = { value: 'BR' }, bp = q('.bvm-pa .bvm-se'), bd = q('.bvm-fo .bvm-se'), ifo = form.elements.fone, cta = q('.bv-b'), ver = q('.bvm-ver'), re = q('.bvm-re'), trilho = ensaio ? null : bv.querySelector('.bv-trilho'); /* o ensaio não encosta na cena: ela encolhia e voltava sozinha logo depois da abertura */ const vv = window.visualViewport;
  const som = (n, x) => { if (typeof basSom === 'function') basSom(n, 0, x); }, vibra = (ms) => { if (typeof basVibra === 'function') basVibra(ms); }, pulso = (o) => { if (ic._pulso) ic._pulso(o); if (B.disco && B.disco._pulso) B.disco._pulso(o); }; // o disco com a foto sente o mesmo que a placa
  const L = (v) => Math.max(0, Math.min(1, v)); const B = BVM = { ensaio: !!ensaio, el, passo: '', vivo: true, alvo: 1, y: 1, v: 0, conta: !tela && !ensaio && abreEm === 'email' ? contaLida() : null };
  const presa = () => B.passo === 'email' && !!B.conta && B.conta.preso;

  /* ---- subir e descer: uma mola só (y: 1 embaixo, 0 no lugar); a cena de trás recua um pouco enquanto a folha sobe ---- */
  const lg = bv.querySelector('.bvg-logo'), lt = lg ? parseFloat(getComputedStyle(lg).top) || 14 : 14, alto = tela ? 0 : lt > 44 ? lt : 8; // abaixo do relógio no app; no navegador, a 8 px da barra. Em tela cheia, a faixa do logo
  const H = () => innerHeight - alto; const pinta = () => { const f = 1 - L(B.y); pele.style.transform = `translate3d(0,${(Math.max(-.02, B.y) * H()).toFixed(1)}px,0)`; q('.bvm-fora').style.opacity = f; if (trilho) trilho.style.transform = f ? `scale(${(1 - f * .07).toFixed(4)})` : ''; };
  let ant = 0; const quadro = (t) => {
    if (!B.vivo) return; const dt = Math.min(.08, (t - (ant || t - 8)) / 1000); if (ant) { B.q = (B.q || 0) + 1; B.ms = (B.ms || 0) + t - ant; } ant = t; const a = B.alvo ? 0 : 1, w = 2 * Math.PI / (B.alvo ? .46 : .38), z = B.alvo ? .84 : 1;
    if (!B.dedo) for (let i = 0; i < 8; i++) { const d = dt / 8; B.v += (w * w * (a - B.y) - 2 * z * w * B.v) * d; B.y += B.v * d; }
    const fim = !B.dedo && (B.alvo ? Math.abs(B.y) < .0006 && Math.abs(B.v) < .01 : B.y > .985); if (fim) B.y = a; pinta(); if (!fim) { B.raf = requestAnimationFrame(quadro); return; } B.raf = 0; ant = 0; if (!(B.alvo && B.q > 6 && B.ms / B.q > 30)) bv.classList.remove('bv-para'); /* aparelho lento: a cena de trás fica parada enquanto a folha está aberta */ if (!B.alvo) some();
  };
  const anda = () => { if (calmo) { B.y = B.alvo ? 0 : 1; pinta(); if (!B.alvo) some(); } else if (!B.raf) { if (!ensaio) bv.classList.add('bv-para'); /* em movimento, a cena congela: o fosco não é refeito à toa */ B.raf = requestAnimationFrame(quadro); } };
  const some = () => { if (!B.vivo) return; B.vivo = false; cancelAnimationFrame(B.raf); clearInterval(tRee); if (vv) { vv.removeEventListener('resize', cabe); vv.removeEventListener('scroll', cabe); } removeEventListener('resize', cabe); el.remove(); if (trilho) trilho.style.transform = ''; if (BVM === B) BVM = null; if (tinha) bvSolta(); if (!ensaio) bv.classList.remove('bv-para'); if (!ensaio && !toque && bt.isConnected && !B.foi) bt.focus({ preventScroll: true }); };
  const fecha = () => { if (!B.alvo || B.ocupado) return; B.alvo = 0; document.activeElement?.blur(); bv.inert = false; bv.classList.remove('bv-atras'); som('fecha'); anda(); };

  // puxar para baixo (alça ou qualquer lugar sem campo): a folha segue o dedo e, solta com força ou longe, desce
  form.addEventListener('pointerdown', (e) => { if (tela || e.target.closest('input, button, .bvm-ic') || !B.alvo || B.ocupado) return; B.toca = { y: e.clientY, u: e.clientY, t: e.timeStamp, v: 0, id: e.pointerId }; });
  form.addEventListener('pointermove', (e) => { const d = B.toca; if (!d) return; const dy = e.clientY - d.y; if (!B.dedo && Math.abs(dy) < 6) return; if (!B.dedo) { B.dedo = true; try { form.setPointerCapture(d.id); } catch (x) { /* sintético */ } }
    d.v += ((e.clientY - d.u) / Math.max(1, e.timeStamp - d.t) - d.v) * .5; d.u = e.clientY; d.t = e.timeStamp; B.y = (dy > 0 ? dy : dy * .1) / H(); if (!B.raf) pinta(); });
  const larga = () => { const d = B.toca; B.toca = null; if (d && !B.dedo) document.activeElement?.blur(); /* tocar no vazio recolhe o teclado */ if (!d || !B.dedo) return; B.dedo = false; B.v = d.v * 1000 / H(); if (B.y * H() > 120 || (d.v > .55 && B.y * H() > 24)) fecha(); else anda(); }; form.addEventListener('pointerup', larga); form.addEventListener('pointercancel', larga);

  /* ---- o teclado: os campos ficam parados; se faltar altura para o botão, só o espaço do ícone cede ---- */
  const PAL = 154; let tinha = false;
  const cabe = () => {
    if (B.foi || !el.isConnected) return; const pan = vv ? Math.round(vv.offsetTop) : 0, te = !!vv && innerHeight - vv.height > 120; const util = (te ? vv.height - 12 : innerHeight - 8) - alto; el.style.translate = te && pan > 0 ? `0 ${pan}px` : '';
    if (tinha && !te) bvSolta(); tinha = te; el.classList.toggle('com-teclado', te); el.classList.remove('aperta'); form.style.height = innerHeight - alto + 'px'; const y0 = q('h2').offsetTop, num = (e, k) => parseFloat(getComputedStyle(e)[k]) || 0, on = aj.classList.contains('on'); // do título ao pé do botão, já com os respiros do fim da animação (CSS: 20, 14 e 24 com o teclado; 28, 16 e 30 sem)
    const alvo = (te ? [20, 14, 24] : [28, 16, 30]), vao = num(q('h2'), 'marginBottom') + num(q('.bvm-cd'), 'rowGap') + (on ? 0 : num(aj, 'height')); const pe = cta.offsetTop + cta.offsetHeight - y0 - vao + alvo[0] + alvo[1] + (on ? 0 : alvo[2]);
    const resto = q('.bvm-so').offsetHeight + q('.bvm-z').offsetHeight + 14, sobra = util - num(form, 'paddingTop') - PAL - pe - (te ? 0 : resto); const pal = Math.max(80, PAL + (te ? Math.min(0, sobra) : Math.min(34, sobra > 0 ? sobra * .3 : sobra)));
    el.style.setProperty('--pal', pal.toFixed(0) + 'px'); el.style.setProperty('--ic', Math.min(1, (pal - 33) / 108).toFixed(3)); el.classList.toggle('aperta', sobra < -(PAL - 80) - 2);
  };
  if (vv) { vv.addEventListener('resize', cabe); vv.addEventListener('scroll', cabe); } addEventListener('resize', cabe);
  // o teclado só aparece quando a pessoa toca num campo (pedido do Nathan): aqui o cursor só muda de campo se ele já estiver aberto
  const toque = matchMedia('(pointer: coarse)').matches, aberto = () => !toque || (form.contains(document.activeElement) && document.activeElement.tagName === 'INPUT'), foca = (i) => { if (aberto()) i.focus({ preventScroll: true }); };

  /* ---- os passos ---- */
  const valido = () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(im.value.trim()), oito = () => is.value.length > 7; const rola = (n, t) => bvRola(n, t, calmo || ensaio || !B.abriu);
  // o vidro tem expressões: olha para o que está sendo escrito, vira o rosto enquanto a senha é digitada e olha em volta enquanto confere
  const humor = () => { const f = document.activeElement; ic._pose = B.ocupado ? { pensa: 1, y: -3 } : f === is ? (is.type === 'password' && is.value ? { ry: -30, rz: -5, x: -5 } : { rx: -14, y: 5 }) : f === im && im.value ? { rx: -13, ry: Math.min(22, im.value.length * 1.9) - 18, y: 5 } : {}; };
  const icone = (n) => { const s = q('.bvm-ic > span'), troca = () => { const bd = B.passo === 'pais' && paisBandeira(sp.value); s.innerHTML = bd ? `<i class="tp bd">${bd}</i>` : bvmRelevo(PF_IC[BVM_ICS[B.passo]]); }; if (!B.abriu || calmo) return troca(); // vira como uma moeda e volta com o desenho novo
    vira.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(90deg) scale(.92)' }], { duration: 150, easing: 'cubic-bezier(.5, 0, .9, .5)' }).onfinish = () => { troca(); vira.animate([{ transform: 'rotateY(-90deg) scale(.92)' }, { transform: 'rotateY(16deg) scale(1.05)', offset: .55 }, { transform: 'rotateY(-5deg) scale(1)', offset: .8 }, { transform: 'rotateY(0)' }], { duration: 520, easing: 'cubic-bezier(.2, .8, .3, 1)' }); }; };
  // o canto do campo da senha: vazio, ajuda (esqueci a senha ou a regra dos 8); com algo escrito, mostra ou oculta
  const lado = () => { const nova = B.passo === 'nova', v = !!is.value; ver.textContent = v ? (is.type === 'password' ? 'Mostrar' : 'Ocultar') : nova ? '8+ caracteres' : 'Esqueceu?'; ver.disabled = !v && nova; ver.setAttribute('aria-label', v || nova ? (v ? ver.textContent + ' a senha' : 'Use 8 caracteres ou mais') : 'Esqueci a senha'); q('.bvm-ok').classList.toggle('on', nova && oito()); };
  // aviso acima do botão (só quando há o que dizer) e a linha do reenvio, embaixo do código
  let tRee = 0, ate = 0; const linhaDe = (t, l, cls) => { const n = B.passo === 'verifica' ? re : aj; n.innerHTML = t ? `<span class="${cls || ''}">${esc(t)}${l ? ` <button type="button">${esc(l[0])}</button>` : ''}</span>` : ''; if (l) n.querySelector('button').onclick = l[1]; if (n === aj) { aj.classList.toggle('on', !!t); if (el.isConnected) cabe(); } };
  const ajuda = () => {
    B.erro = false; [im, is, cod].concat(ifo || []).forEach((i) => i.removeAttribute('aria-invalid')); clearInterval(tRee); if (B.passo !== 'verifica') return linhaDe('');
    const conta = () => { const s = Math.ceil((ate - Date.now()) / 1000); re.innerHTML = s > 0 ? `Reenviar código em ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : '<button type="button">Reenviar código</button>'; if (s <= 0) { clearInterval(tRee); re.firstChild.onclick = reenvia; } }; conta(); tRee = setInterval(conta, 1000);
  };
  const erro = (t, l, campo) => { clearInterval(tRee); B.erro = true; linhaDe(t, l, 'erro'); if (campo) campo.setAttribute('aria-invalid', 'true'); pulso({ q: 1.6 }); som('erro'); vibra(20);
    if (!calmo) (B.conta ? q('.bvm-rosto') : vira).animate([0, -16, 13, -9, 5, 0].map((x) => ({ transform: `rotateY(${x * 1.6}deg) translateX(${x * .5}px)` })), { duration: 460, easing: 'ease-out' }); }; // o ícone faz que não
  const diz = (e, padrao) => (e && e.amigavel ? e.message : padrao);
  const esqueci = async () => { if (B.ocupado) return; if (!valido()) { foca(im); return erro('Escreva o seu e-mail para receber o link.', null, im); } ocupa(1); try { await Store.resetPassword(im.value.trim()); ajuda(); linhaDe('Pronto, o link está no seu e-mail.'); som('recado'); } catch (e) { erro(diz(e, 'Não foi possível enviar agora. Tente de novo.')); } ocupa(0); };
  const reenvia = async () => { if (B.ocupado) return; ate = Date.now() + 60000; ajuda(); foca(cod); try { await Store.reenviaCodigo(im.value.trim()); som('recado'); } catch (e) { erro(diz(e, 'Não foi possível enviar agora. Tente de novo.')); } };
  let eraBom = false; const pronto = () => { if (presa()) { humor(); return cta.classList.remove('ap'); } if (B.passo === 'pais' || B.passo === 'fone') { humor(); return cta.classList.toggle('ap', B.passo === 'fone' && !E.telefone(paisDdi(sd.value), ifo.value)); } const bom = valido(); if (bom && !eraBom) pulso({ rx: -190, y: 90, q: 1.2 }); eraBom = bom; humor(); cta.classList.toggle('ap', B.passo === 'verifica' ? cod.value.length < 6 : !(bom && (B.passo === 'nova' ? oito() : is.value))); lado(); };
  const rot = (v) => (presa() ? [`Entrar com ${travaCom()}`, 'Entrando'] : tela && B.passo === 'nova' ? ['Continuar', 'Conferindo'] : BVM_T[B.passo].slice(1))[v];
  const vai = (p) => {
    if (tela && !ensaio) funil('c-' + p); const ab = aberto(); B.passo = p; el.dataset.passo = p; if (p !== 'email') B.conta = null; const C = B.conta, nova = p === 'nova', t = C ? `Oi de novo${C.nome ? `, ${C.nome.split(' ')[0]}` : ''}` : BVM_T[p][0], b = rot(0); el.classList.toggle('volta', !!C); el.classList.toggle('presa', presa()); if (C) { im.value = C.email; const r = q('.bvm-rosto'); if (!r.firstChild) { r.innerHTML = discoVidro(C); const d = r.firstChild; Object.defineProperty(d, '_pose', { get: () => ic._pose || {}, set() {} }); setTimeout(() => d.isConnected && bvFaceLigar(d), 0); B.disco = d; } } im.readOnly = !!C; if (p === 'verifica') { if (ab) cod.focus({ preventScroll: true }); cod.value = ''; mfaOtpPinta(cod); q('.bvm-cod p').textContent = `Digite o código enviado para ${im.value.trim()}`; ate = Date.now() + 60000; som('recado'); }
    is.autocomplete = nova ? 'new-password' : 'current-password'; rola(q('h2'), nova && tela ? 'Guarde o seu plano' : t); rola(cta.firstElementChild, b); rola(q('.bvm-tr'), C ? 'Entrar com outra conta' : p === 'fone' ? 'Agora não' : nova || p === 'pais' ? 'Já tem conta? Entrar' : 'Não tem conta? Criar agora'); if (p === 'pais') document.activeElement?.blur(); if (p === 'fone') { sd.value = S.ob.ddi || sp.value; mostraDdi(); foca(ifo); } is.placeholder = nova ? 'Crie uma senha' : 'Sua senha'; is.setAttribute('aria-label', is.placeholder);
    icone(); ajuda(); B.abriu = true; if (el.isConnected) cabe(); pronto();
  };
  // país: a bandeira vira na placa, o idioma do app acompanha (dá para trocar) e o código do telefone já vem pronto
  const idioma = (c) => { B.idioma = c; const g = q('.bvm-id'); g.style.setProperty('--i', IDIOMAS.findIndex(([x]) => x === c)); g.querySelectorAll('[data-id]').forEach((b) => b.setAttribute('aria-checked', b.dataset.id === c)); if (g._lente) g._lente.sync(true); };
  const mostraPais = () => { q('.bvm-pa .bd').textContent = paisBandeira(sp.value); q('.bvm-pa .bvm-se > span').textContent = paisNome(sp.value); }, mostraDdi = () => { q('.bvm-fo .bvm-se > span').textContent = '+' + paisDdi(sd.value); ifo.placeholder = sd.value === 'BR' ? '11 96123-4567' : 'Seu número'; };
  const ocupa = (v) => { B.ocupado = !!v; el.classList.toggle('ocupa', !!v); form.setAttribute('aria-busy', !!v); rola(cta.firstElementChild, rot(v ? 1 : 0)); humor(); };
  const aceita = () => { S.profile.consentimento = { versao: POLITICA_VERSAO, em: new Date().toISOString() }; S.profile.politicaVista = POLITICA_VERSAO; touch('profile'); }; // o aceite vale onde os termos aparecem: em tela cheia, no botão Criar conta do último passo
  // entrou: o cadeado abre, a folha cobre a tela e some mostrando o que vem depois (o onboarding, o pagamento ou o app)
  const entra = async (user, nova) => {
    const ob = S.ob, ok = await entrarSeguro(user); S.pfTravaOk = true; /* acabou de provar quem é: a trava só na próxima abertura */ if (nova && ok && !tela) aceita();
    if (tela && ok && !S.profile.onboarded) { S.ob = ob; S.ob.guarda = 1; obGuarda(); som('ok'); vibra(12); pulso({ y: -420, q: -2.4, rx: 120 }); ocupa(0); return segue(); } // e-mail confirmado (ou veio do Google): segue para o telefone e o país
    await sai();
  };
  const segue = async () => { const p = bvFalta(); if (p) return vai(p); S.idiomaNovo = B.idioma; await sai(onbFecha); };
  const sai = async (fim) => {
    B.foi = true; el.classList.add('abriu'); ic._pose = {}; pulso({ y: -420, q: -2.4, rx: 120 }); som('ok'); vibra(12); document.activeElement?.blur(); await new Promise((r) => setTimeout(r, calmo ? 0 : 320)); el.classList.add('sai'); await new Promise((r) => setTimeout(r, calmo ? 0 : 340)); el.style.translate = '';
    if (fim) await fim(); else render(); el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: calmo ? 1 : 420, easing: 'ease', fill: 'forwards' }).onfinish = some;
  };
  const existe = async (mail) => (B.novo === mail ? 'nao' : Store.contaExiste(mail));
  const naoTem = (mail) => { B.novo = mail; erro('Ainda não há conta com este e-mail.', ['Criar agora', () => vai('nova')], im); };
  /* ---- a conta guardada no aparelho (core.js): abre pela trava ou, sem ela, pede só a senha ---- */
  const semTrava = async (msg) => { B.conta = Object.assign({}, B.conta, { preso: false }); try { await contaSolta(); } catch (e) { /* sem rede: a sessão já não vale aqui */ } vai('email'); if (msg) linhaDe(msg); };
  const destranca = () => nativoTrava(async (ok) => { if (!ok) return semTrava('Entre com a senha da sua conta.'); ocupa(1);
    try { const u = await Store.sessao(); if (u && u.id === B.conta.id) await entra(u); else { ocupa(0); await semTrava('Faz tempo que você não entra. Confirme a sua senha.'); } } catch (e) { erro(diz(e, 'Não foi possível entrar agora. Tente de novo.')); } if (B.vivo && !B.foi) ocupa(0); });
  const outra = async (esquece) => { if (B.ocupado || !B.alvo || B.foi) return; ocupa(1); try { await contaSolta(); } catch (e) { /* sem rede */ } if (esquece) contaEsquece(); ocupa(0); B.conta = null; im.value = is.value = ''; vai('email'); if (esquece) linhaDe('Pronto, esta conta saiu do aparelho.'); };
  q('.bvm-esq').addEventListener('click', () => { vibra(6); outra(true); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (B.ocupado || !B.alvo || B.foi) return; if (presa()) { document.activeElement?.blur(); return destranca(); } const mail = im.value.trim(), p = B.passo;
    if (p === 'pais') { S.ob.pais = sp.value; S.ob.paisOk = 1; obGuarda(); aceita(); som('ok'); vibra(8); return segue(); }
    if (p === 'fone') { const t = E.telefone(paisDdi(sd.value), ifo.value); if (!t) { foca(ifo); return erro(sd.value === 'BR' ? 'Confira o número, com o DDD.' : 'Confira o número.', null, ifo); } S.ob.fone = t; obGuarda(); som('ok'); vibra(8); return segue(); }
    if (p !== 'verifica') {
      if (!valido()) { foca(im); return erro(mail ? 'Confira o e-mail, ele parece incompleto.' : 'Escreva o seu e-mail.', null, im); } if (!is.value) { foca(is); return document.activeElement === is && !B.pediu ? (B.pediu = true) : erro(p === 'nova' ? 'Crie uma senha.' : 'Digite a sua senha.', null, is); }
      if (p === 'nova' && !oito()) { foca(is); return erro('A senha precisa de pelo menos 8 caracteres.', null, is); }
    } else if (cod.value.length < 6) { foca(cod); return erro('Digite os 6 números do código.', null, cod); }
    ajuda(); ocupa(1);
    try {
      if (p === 'verifica') await entra((await Store.confirmaEmail(mail, cod.value)).user, true);
      else if (p === 'email') await entra((await Store.signIn({ email: mail, password: is.value })).user);
      else { const r = await existe(mail); // já tem conta: se a senha for a dela, entra direto
        if (r === 'senha') { let u = null; try { u = (await Store.signIn({ email: mail, password: is.value })).user; } catch (x) { if (x && x.confirmar) throw x; } if (u) await entra(u); else erro('Este e-mail já tem conta.', ['Entrar', () => { is.value = ''; vai('email'); }], im); }
        else if (r === 'social') erro('Esta conta entra com Google ou Apple.', null, im);
        else { const c = await Store.signUp({ nome: (tela && S.ob.nome) || '', email: mail, whatsapp: '', password: is.value }); if (c.needsVerify) vai('verifica'); else await entra(c.user, true); } }
    } catch (x) {
      const t = diz(x, 'Não foi possível concluir agora. Tente de novo.');
      if (p === 'verifica') { cod.value = ''; mfaOtpPinta(cod); cod.closest('.otp').classList.add('erro'); foca(cod); erro(t, null, cod); }
      else if (x && x.confirmar) { vai('verifica'); Store.reenviaCodigo(mail).catch(() => {}); } // conta criada e nunca confirmada: manda outro código
      else if (p === 'email' && /incorret|Não encontramos/.test(t)) { const r = await existe(mail); if (r === 'nao') naoTem(mail); else if (r === 'social') erro('Esta conta entra com Google ou Apple.', null, im); else erro('E-mail ou senha não conferem.', ['Recuperar', esqueci], is); }
      else erro(t);
    }
    if (B.vivo && !B.foi) ocupa(0);
  });
  if (tela) {
    sp.value = S.profile.pais || (S.ob && S.ob.pais) || paisDaqui(); mostraPais(); idioma(idiomaAtual() === 'pt' ? paisIdioma(sp.value) : idiomaAtual()); /* quem já escolheu um idioma continua nele */
    const lista = (b, est, rot, ao) => b.addEventListener('click', () => { document.activeElement?.blur(); vidroLista(b, { raiz: '.bvm-pele', host: el, larga: b === bp, rotulo: b.getAttribute('aria-label'), itens: paisItens(rot), escolhido: est.value, ao: (v) => { est.value = v; ao(); } }); });
    lista(bp, sp, paisNome, () => { S.ob.pais = sp.value; obGuarda(); mostraPais(); idioma(paisIdioma(sp.value)); icone(); som('cor'); vibra(6); });
    lista(bd, sd, (c, d) => `${paisNome(c)} +${d}`, () => { S.ob.ddi = S.ob.pais = sp.value = sd.value; obGuarda(); mostraPais(); idioma(paisIdioma(sp.value)); mostraDdi(); ajuda(); pronto(); });
    q('.bvm-id').addEventListener('click', (e) => { const b = e.target.closest('[data-id]'); if (b) { idioma(b.dataset.id); som('cor'); vibra(6); } });
    ifo.addEventListener('input', () => { if (sd.value !== 'BR' || /^\s*\+/.test(ifo.value) || ifo.selectionStart < ifo.value.length) return; ifo.value = E.foneBR(ifo.value.replace(/\D/g, '').slice(0, 11)); });
  }
  [im, is, cod].concat(ifo || []).forEach((i) => { i.addEventListener('input', () => { pulso({ q: .55, y: 26 }); if (B.erro || aj.classList.contains('on')) ajuda(); pronto(); }); i.addEventListener('focus', humor); i.addEventListener('blur', humor); });
  ver.addEventListener('click', () => { if (!is.value) return esqueci(); is.type = is.type === 'password' ? 'text' : 'password'; lado(); som('esconde'); humor(); });
  form.addEventListener('mousedown', (e) => { if (!e.target.closest('input')) e.preventDefault(); }); // o teclado não desce ao tocar nos botões, arrastar o quadrado ou puxar a folha
  form.addEventListener('touchstart', (e) => { if (!e.target.closest('.bvm-li, button, .otp') && e.cancelable) e.preventDefault(); }, { passive: false });
  q('.bvm-tr').addEventListener('click', () => { if (B.ocupado || !B.alvo || B.foi) return; vibra(6); som('mostra'); if (B.conta) return outra(); if (B.passo === 'fone') { S.ob.semFone = 1; S.ob.fone = ''; return segue(); } if (B.passo === 'pais') return jaTenho(); vai(B.passo === 'email' ? 'nova' : 'email'); });
  // no último passo ela lembra que já tinha conta: sai da que acabou de nascer (ainda vazia) e entra na dela; o plano feito agora fica guardado
  const jaTenho = async () => { ocupa(1); try { await flush(); await Store.signOut(); travaSaiu(); S.user = null; im.value = is.value = ''; } catch (e) { ocupa(0); return erro('Não deu para trocar de conta agora. Tente de novo.'); } ocupa(0); vai('email'); };
  q('.bvm-x').addEventListener('click', () => (B.passo === 'verifica' && !B.ocupado ? vai('nova') : B.ocupado ? 0 : B.passo === 'pais' && !S.profile.whatsapp ? vai('fone') : fecha())); // Voltar anda um passo; no código, corrige o e-mail
  q('.bvm-fora').addEventListener('click', fecha); el.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); fecha(); } });

  B.some = some; B.entra = entra; if (tela) setTimeout(() => { if (B.vivo && window.LiquidGlass) LiquidGlass.estado(); ofrLente(q('.bvm-id'), '#1c2a86'); }, 900); /* os dois vidros são montados em segundo plano, antes de serem precisos */ vai(abreEm); document.body.appendChild(el); cabe(); pinta(); bvFaceLigar(ic);
  if (ensaio) { el.classList.add('ensaio'); el.setAttribute('aria-hidden', 'true'); anda(); setTimeout(some, 900); return; }
  bv.inert = true; bv.classList.add('bv-atras'); q('h2').focus({ preventScroll: true }); som('abre'); vibra(8); anda(); if (!calmo) setTimeout(() => pulso({ y: -210, ry: 260, q: -.8 }), 210); // a placa chega depois da folha, com o próprio peso
}
