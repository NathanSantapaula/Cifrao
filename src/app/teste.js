/* O app travado e o convite ao teste grátis. Quem fecha a oferta anda pelo app inteiro, até a tela do assistente, com tudo à vista e nada funcionando.
   No Início, o toque num bloqueado abre a oferta (ofrAbrir). Nas outras telas, ou ao mandar algo para o assistente, abre esta tela (tstAbre): o teste em datas reais,
   sem cartão. Aceitou? O app abre e faz na hora o que a pessoa tentou (a pergunta é respondida, a tela é aberta). Recusou: uma vez por visita, o plano mais barato (tstMenos).
   Teste já usado: tstFim, com o que ela construiu. App das lojas: a oferta.
   Só diga aqui o que acontece de verdade: o teste não pede cartão, o aviso é dentro do app 2 dias antes (tgAviso) e nada é cobrado no fim. */
const TST_CTX = { // a = o que a pessoa ganha agora
  ia: 'Eu já respondo a sua pergunta.', gastos: 'E você já anota o primeiro gasto.', investir: 'E você já vê onde investir este mês.', entradas: 'E você já anota o que entra.',
  carteira: 'E você já vê a sua carteira inteira.', proventos: 'E você já acompanha o que cai na conta.', geral: 'E você continua de onde parou.' };
const tstR$ = (v) => brl(v).replace(/\u00a0/g, ' ');
const tstBt = (t, k) => `<button type="button" class="tst-ok" data-t="${k}"><span>${t}</span>${icn('seta_d')}</button>`, tstNao = (t, k = 'nao') => `<button type="button" class="tst-n" data-t="${k}">${t}</button>`;
const tstTopo = (h, sub, q) => `<span class="tst-eu" aria-hidden="true">${bvCif('cifrao', '#FFFFFF')}</span>${q ? `<p class="tst-q"><span>${esc(q)}</span></p>` : ''}<h2 id="tst-t">${h}</h2><p class="tst-s">${sub}</p>`;
// a moldura: ao(k, t, fim) recebe o botão tocado; fim(depois) fecha e, com "depois", o app se abre num círculo e roda o que estava guardado
function tstMostra(meio, pe, ao) {
  const t = document.createElement('div'); t.className = 'tst'; t.dataset.glassSkip = ''; t.setAttribute('role', 'dialog'); t.setAttribute('aria-modal', 'true'); t.setAttribute('aria-labelledby', 'tst-t');
  t.innerHTML = `<i class="tst-luz" aria-hidden="true"></i><button type="button" class="tst-x" data-t="x" aria-label="Fechar">${icn('x')}</button><div class="tst-c">${meio}</div><footer>${pe}</footer>`;
  document.body.append(t); document.documentElement.classList.add('com-ofr'); basSom('abre'); onbVibra(8); const volta = document.activeElement; let foi = false;
  const fim = (depois) => { if (foi) return; foi = true; removeEventListener('keydown', tecla); document.documentElement.classList.remove('com-ofr'); const f = () => { t.remove(); if (depois) return depois(); if (volta && volta.isConnected) volta.focus({ preventScroll: true }); }; if (!depois) basSom('fecha'); if (onbCalmo()) return f();
    t.animate(depois ? [{ clipPath: 'circle(150% at 50% 40%)' }, { clipPath: 'circle(0% at 50% 40%)' }] : [{ transform: 'none' }, { transform: 'translateY(100%)' }], { duration: depois ? 620 : 380, easing: depois ? 'cubic-bezier(.6, 0, .2, 1)' : 'cubic-bezier(.4, 0, .7, .2)', fill: 'forwards' }).onfinish = f; };
  const tecla = (e) => { if (e.key === 'Escape') return fim(); if (e.key !== 'Tab') return; const L = [...t.querySelectorAll('button')], a = L[0], z = L[L.length - 1]; if (document.activeElement === (e.shiftKey ? a : z)) { e.preventDefault(); (e.shiftKey ? z : a).focus(); } }; addEventListener('keydown', tecla);
  t.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b || foi || t.dataset.vai) return; if (b.dataset.t === 'x') return fim(); ao(b.dataset.t, t, fim, b); });
  if (!onbCalmo()) t.animate([{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: ONB_CURVA }); t.querySelector('.tst-ok').focus({ preventScroll: true });
}
const tstAssina = (id) => () => { S.checkoutAnual = false; iniciarCheckout(id); };
// tel: { q: pergunta, faz: o que rodar depois de aberto, k: chave de TST_CTX }
function tstAbre(tel) {
  if (document.querySelector('.tst, .ofr-tela') || !S.profile) return; if (!tgPode()) return tstUsou() ? tstFim() : ofrAbrir('investidor');
  funil('convite'); const n = +CFG.testeDias, q = String(tel.q || '').trim().slice(0, 90), nome = (S.profile.apelido || S.profile.nome || '').trim().split(' ')[0], dia = (x) => new Date(Date.now() + x * 864e5).toLocaleDateString(idiomaAtual(), { day: 'numeric', month: 'long' });
  const P = [['check', 'Hoje', dia(0), 'Tudo do Investidor aberto.'], ['sino', '', dia(n - 2), 'O app avisa que está acabando.'], ['cal', '', dia(n), 'O teste acaba. Nada é cobrado.'], ['estrela', 'Depois', '', `Só se você quiser: ${tstR$(precoAnual('investidor'))} por ano, ou ${tstR$(precoAnual('investidor') / 12)} por mês.`]];
  tstMostra(`${tstTopo(`${n} dias grátis.<br>Sem cartão.`, `${nome && !q ? `${esc(nome)}, é por minha conta. ` : ''}${TST_CTX[tel.k] || TST_CTX.geral}`, q)}
    <ol class="tst-l"><i class="tst-fio" aria-hidden="true"></i>${P.map(([ic, a, d, x], i) => `<li style="--i:${i}"><i aria-hidden="true">${icn(ic)}</i><span><b>${a ? `<em>${a}</em>` : ''}${d ? `${a ? ' ' : ''}<span>${esc(d)}</span>` : ''}</b><small>${x}</small></span></li>`).join('')}</ol>`, `${tstBt('Abrir tudo agora', 'sim')}<p>Nada é cobrado sozinho.</p>${tstNao('Agora não')}`,
  async (k, t, fim, b) => {
    if (k === 'org') return fim(tstAssina('organizacao')); if (k === 'nao') return S.tstNegou || t.dataset.menos ? fim() : tstMenos(t);
    t.dataset.vai = 1; b.classList.add('vai'); if (!await tgComeca()) { delete t.dataset.vai; b.classList.remove('vai'); if (!tgPode()) fim(); return; } // já usado: tgComeca leva à assinatura
    t.classList.add('aberto'); onbSom('conquista'); onbVibra([12, 40, 18]); const cif = t.querySelector('.tst-eu .cifrao'); if (window.Cifrao && cif) Cifrao.expressao(cif, 'festa'); setTimeout(() => fim(tel.faz), onbCalmo() ? 0 : 900); });
}
// recusou até o grátis: uma vez por visita, a mesma tela oferece o plano mais barato, com o teste ainda ao alcance
function tstMenos(t) {
  S.tstNegou = true; t.dataset.menos = 1; const v = tstR$(precoPlano('organizacao')); onbSom('serio'); onbVibra(12);
  t.querySelector('.tst-c').innerHTML = `${tstTopo('Nem de graça?', 'Então começa pequeno.')}<div class="tst-p"><p><b>${v}</b><span>por mês</span></p><ul>${['Gastos e contas num lugar só', 'Limite do mês, com aviso', 'Cancele quando quiser'].map((x, i) => `<li style="--i:${i}">${icn('check')}<span>${x}</span></li>`).join('')}</ul></div>`;
  t.querySelector('footer').innerHTML = `${tstBt(`Ficar por ${v}`, 'org')}${tstNao(`Prefiro os ${+CFG.testeDias} dias grátis`, 'sim')}${tstNao('Sair')}`; const c = t.querySelector('.tst-eu .cifrao'); if (window.Cifrao && Cifrao.expressao) setTimeout(() => { if (c.isConnected) Cifrao.expressao(c, 'susto'); }, 250);
  if (!onbCalmo()) t.querySelectorAll('.tst-c, footer').forEach((x) => x.animate([{ opacity: 0, transform: 'translateX(34px)' }, { opacity: 1, transform: 'none' }], { duration: 460, easing: ONB_CURVA })); t.querySelector('.tst-ok').focus({ preventScroll: true });
}
// o fim do teste: o que a pessoa já construiu, com os números dela, e o caminho para não perder
const tstUsou = () => !!(S.profile && S.profile.teste && S.profile.teste.fim);
function tstFim() {
  if (document.querySelector('.tst, .ofr-tela') || !S.profile) return; const on = tgAtivo(), tg = S.profile.teste, p = S.plan || {}, n = (x) => (x || []).length, g = n(p.lancamentos), a = n(p.ativos), s = n(S.profile.objetivos), m = +(p.settings && p.settings.metaAporte) || 0;
  { const v = on ? 'quase' : 'fim'; if (tg && tg.viu !== v) { tg.viu = v; touch('profile'); } } // esta tela já é o aviso (tgAviso)
  const L = [g && ['gasto', `${g} ${g === 1 ? 'gasto anotado' : 'gastos anotados'}`], a && ['barras', `${a} ${a === 1 ? 'investimento' : 'investimentos'} na carteira`], s && ['estrela', `${s} ${s === 1 ? 'sonho em andamento' : 'sonhos em andamento'}`], m && ['alvo', `${onbR(m)} por mês para você`]].filter(Boolean).slice(0, 3);
  tstMostra(`${tstTopo(on ? `Seu teste acaba<br>em ${tgAte()}` : `Seus ${+CFG.testeDias} dias<br>acabaram.`, on ? 'Garanta o seu plano e não pare no meio.' : 'O que você construiu está guardado, só que trancado.')}${L.length ? `<div class="tst-p"><ul>${L.map(([ic, x], i) => `<li style="--i:${i}">${icn(ic)}<span>${esc(x)}</span>${on ? '' : icn('cadeado', 'cad')}</li>`).join('')}</ul></div>` : ''}`,
    `${tstBt('Continuar com tudo', 'inv')}<p>${tstR$(precoPlano('investidor'))} por mês. Cancele quando quiser.</p>${tstNao(`Só o básico, por ${tstR$(precoPlano('organizacao'))}`, 'org')}${tstNao('Agora não')}`, (k, t, fim) => fim(k === 'nao' ? null : tstAssina(k === 'org' ? 'organizacao' : 'investidor')));
}
// o que foi tocado em algo bloqueado: guarda para fazer assim que o teste abrir
function tstBloqueio(el) {
  const p = basTopoPilha(), aba = p ? p.t : basAba(); if (!p && aba === 'inicio') return ofrAbrir();
  const a = el && el.closest('[data-act]'), ds = a ? { ...a.dataset } : null, naIa = aba === 'ia', f = naIa && document.querySelector('.bas-iax-f'), q = naIa ? (ds && ds.act === 'ia-perg' ? ds.q : f && f.elements.q.value) || '' : '';
  if (naIa && f && q && !(ds && ds.act === 'ia-perg')) f.elements.q.blur();
  tstAbre({ k: naIa && q ? 'ia' : TST_CTX[aba] && !naIa ? aba : 'geral', q, faz: () => { if (naIa) { if (!(basTopoPilha() && basTopoPilha().t === 'ia')) basAbrir('ia'); if (q) { const c = document.querySelector('.bas-iax-f'); if (c) c.elements.q.value = ''; return iaEnviar(q); } }
    if (ds && ds.act) { const b = document.createElement('button'); Object.assign(b.dataset, ds); b.hidden = true; document.body.append(b); b.click(); b.remove(); } } });
}
// telas que continuam abertas sem plano: a conta, a segurança, a ajuda, os próprios dados (LGPD) e a família de quem foi convidado
const ofrLivre = (t) => /^(perfil$|config|pf-|privacidade|contato|excluir|novidade|familia)/.test(t) && !['pf-conexoes', 'pf-inst'].includes(t);
const ofrNoPerfil = () => { const t = basTopoPilha(); return t ? ofrLivre(t.t) : basAba() === 'perfil'; };
function ofrAppSync() { // fim do render()
  const on = semPlano() && modoBasico(), t = on && basTopoPilha(); document.body.toggleAttribute('data-travado', on && !ofrNoPerfil()); let b = document.getElementById('ofr-cta');
  if (t && !ofrLivre(t.t) && t.t !== 'ia') { S.basPilha = []; return void setTimeout(render); } // tela que ficou aberta de quando havia plano
  if (on && !ofrNoPerfil()) document.querySelectorAll('#view :is(.bas-secs, .bas-gt-folha) .card').forEach((x) => { if (x.parentElement.closest('.card') || x.querySelector(':scope > .ofr-lk')) return; const k = document.createElement('span'); k.className = 'ofr-lk'; k.innerHTML = OFR_CAD; x.append(k); });
  if (!on || t || basAba() !== 'inicio') { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('button'); b.id = 'ofr-cta'; b.type = 'button'; b.dataset.glassSkip = ''; b.innerHTML = `${OFR_CAD}<span><b>Destravar o meu Cifrão</b><small>A partir de ${esc(brl(precoPlano('organizacao')))} por mês</small></span>`; b.addEventListener('click', () => ofrAbrir()); document.body.append(b); }
  let viu = 1; try { viu = sessionStorage.getItem('fp:ofr'); } catch (e) { /* sem armazenamento: não insiste */ } if (!viu) setTimeout(() => { if (semPlano() && !document.querySelector('.ofr-tela, .tst, dialog[open]')) { if (tstUsou()) { try { sessionStorage.setItem('fp:ofr', '1'); } catch (e) { /* ok */ } tstFim(); } else ofrAbrir(); } }, 1400); // uma vez por visita
}
// travado: trocar de aba, abrir o assistente, voltar e escrever no campo dele funcionam; todo o resto para aqui e chama o convite
for (const tipo of ['click', 'pointerdown', 'touchstart', 'submit']) document.addEventListener(tipo, (e) => {
  const el = e.target; if (!document.body.hasAttribute('data-travado') || !el.closest || !el.closest('#view, #tabbar, .bas-cif-solto')) return;
  if (el.closest('#tabbar .bas-tabs, [data-act="bas-aba"], [data-v="perfil"], [data-act="bas-voltar"], input[name="q"]') || (tipo === 'click' && el.closest('[data-act="bas-ia-fab"]'))) return;
  e.stopImmediatePropagation(); if (tipo !== 'click' && tipo !== 'submit') return; e.preventDefault(); if (tipo === 'submit' ? el.elements.q && el.elements.q.value.trim() : el.closest('button, a, input, label, [data-act], .card, .bas-wg, .bas-cif-solto')) tstBloqueio(el);
}, { capture: true, passive: tipo === 'touchstart' });
