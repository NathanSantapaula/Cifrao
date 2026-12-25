/* Pedir o microfone (25/12/2026, pedido do Nathan: folha com a cara do Cifrão e o cartão aceso do cadastro).
   micAntes(faz): na primeira vez explica antes de o celular perguntar; já liberado, segue direto. Depois da recusa o celular não pergunta de novo:
   a folha leva aos Ajustes e, na volta, o mesmo botão já começa a ouvir. micErro(e, faz) cuida do erro do ditado e diz se era permissão.
   Usada na voz do Cifrão (basVozLigar, app.js) e no ditado do campo da IA (digitacao.js). A mesma folha (permFolha) serve aos avisos recusados. */
'use strict';

const MIC_K = 'fp:mic', micSabe = () => { try { return localStorage.getItem(MIC_K) === '1'; } catch (e) { return false; } };
const micMarca = (on) => { try { if (on) localStorage.setItem(MIC_K, '1'); else localStorage.removeItem(MIC_K); } catch (e) { /* ok */ } };
function micAntes(faz) {
  if (micSabe()) return faz(); // no mesmo toque: o iPhone só abre o microfone dentro dele
  const abre = (st, falta) => { if (st === 'granted') { micMarca(true); faz(); } else micFolha(st === 'denied' ? (falta === 'fala' ? 'ditado' : 'negado') : 'pede', faz); };
  const P = nativoPl(); if (P && P.permissao) return void P.permissao({ qual: 'microfone' }).then((r) => abre(r.estado, r.falta), () => abre(''));
  if (!navigator.permissions || !navigator.permissions.query) return abre('');
  let foi = false; const uma = (st) => { if (!foi) { foi = true; abre(st); } }; setTimeout(() => uma(''), 250); navigator.permissions.query({ name: 'microphone' }).then((p) => uma(p.state), () => uma(''));
}
function micErro(erro, faz) { if (erro !== 'not-allowed' && erro !== 'service-not-allowed') return false; micMarca(false); micFolha(erro === 'service-not-allowed' ? 'ditado' : 'negado', faz); return true; }
const falaErroTx = (e) => ({ 'no-speech': 'Não ouvi nada. Toque e fale de novo.', network: 'Sem internet para te ouvir. Confira a conexão.', 'language-not-supported': 'Este celular ainda não entende fala aqui. Use o teclado.' })[e] || '';

/* Fala para texto. No app da loja quem ouve é o próprio celular (métodos ouvir/pararOuvir do plugin Nativo: Fala.java e Fala, em SceneDelegate.swift),
   porque o WebView do Android não tem SpeechRecognition e o do iPhone o recusa. FalaNativa tem a mesma cara dele; no site segue o do navegador. */
const FALA = { vivo: null, n: 0, ligado: false };
class FalaNativa {
  constructor() { this.lang = 'pt-BR'; this.id = 0; }
  start() {
    const P = nativoPl(); if (FALA.vivo) FALA.vivo.abort();
    if (!FALA.ligado) { FALA.ligado = true; P.addListener('voz', (e) => { const r = FALA.vivo; if (r && e.id === r.id) r._chega(e); }); }
    FALA.vivo = this; this.id = ++FALA.n; P.ouvir({ id: this.id, lang: this.lang || 'pt-BR' }).catch((e) => this._acaba((e && e.code) || 'audio-capture'));
  }
  stop() { this._para(false); }
  abort() { this._para(true); this._acaba('aborted'); }
  _para(cancela) { if (FALA.vivo === this) nativoPl().pararOuvir({ id: this.id, cancela }).catch(() => { /* já parou */ }); }
  _chega(e) {
    if (e.tipo === 'inicio') { if (this.onstart) this.onstart({}); }
    else if (e.tipo === 'som') { if (this.onsoundstart) this.onsoundstart({}); }
    else if (e.tipo === 'texto') { const r = [{ transcript: e.texto || '', confidence: 1 }]; r.isFinal = !!e.final; if (this.onresult) this.onresult({ resultIndex: 0, results: [r] }); }
    else this._acaba(e.erro);
  }
  _acaba(erro) { if (FALA.vivo !== this) return; FALA.vivo = null; if (erro && this.onerror) this.onerror({ error: erro }); if (this.onend) this.onend({}); }
}
const falaSR = () => { const P = nativoPl(); return P && P.ouvir ? FalaNativa : window.SpeechRecognition || window.webkitSpeechRecognition || null; };

// o app é o da loja: a recusa se resolve nos Ajustes do celular, que o próprio botão abre (método nativo `ajustes`); no computador, no navegador
function micComo(k) {
  if (!basCelular()) return 'Libere o microfone nas permissões do navegador.';
  if (/iPhone|iPad|iPod/.test(navigator.userAgent)) return k === 'ditado' ? 'Ligue o Reconhecimento de Fala nos Ajustes do Cifrão.' : 'Ligue o Microfone e o Reconhecimento de Fala nos Ajustes.';
  return 'Nos Ajustes, toque em Permissões e ligue o Microfone.';
}
function micFolha(k, faz) {
  const pede = k === 'pede'; permFolha({ pede, t: pede ? 'Fala que eu escuto' : 'Não estou te ouvindo', p: pede ? 'O celular vai perguntar em seguida. O Cifrão não guarda o seu áudio.' : micComo(k), sim: 'Permitir microfone', ja: 'Já liguei, vamos falar', nao: 'Prefiro escrever', faz });
}

/* Avisos do celular: o WebView não tem Notification, então no app da loja quem sabe e quem pergunta é o plugin (permissao, 'avisos') */
let avisosSt = '';
const avisosNega = () => (nativoPl() ? avisosSt === 'denied' : typeof Notification !== 'undefined' && Notification.permission === 'denied');
async function avisosVe() { const P = nativoPl(); if (P && P.permissao) await P.permissao({ qual: 'avisos' }).then((r) => { const antes = avisosNega(); avisosSt = r.estado; if (antes !== avisosNega() && S.screen === 'app' && modoBasico()) render(); }).catch(() => { /* segue como estava */ }); }
async function avisosPede() {
  const P = nativoPl(); if (P && P.permissao) { try { avisosSt = (await P.permissao({ qual: 'avisos', pede: true })).estado; } catch (e) { return false; } return avisosSt === 'granted'; }
  if (typeof Notification === 'undefined' || Notification.permission === 'granted') return true;
  try { return await Notification.requestPermission() === 'granted'; } catch (e) { return false; }
}
// recusados: a mesma folha; na volta dos Ajustes, já ligados, ela se resolve sozinha
function avisosFolha(liga) {
  permFolha({ t: 'Não consigo te avisar', p: basCelular() ? 'Ligue as Notificações do Cifrão nos Ajustes do celular.' : 'Libere as notificações nas permissões do navegador.', ja: 'Já liguei as notificações', nao: 'Agora não', confere: () => avisosVe().then(() => avisosSt === 'granted'),
    faz: () => avisosPede().then((ok) => { if (ok) liga(); else avisosFolha(liga); }) });
}
if (nativoPl()) { avisosVe(); document.addEventListener('visibilitychange', () => { if (!document.hidden) avisosVe(); }); }

/* A folha: o = { pede, t, p, sim, ja, nao, faz, confere }. Pedindo, o botão segue para a pergunta do celular; recusada, abre os Ajustes e na volta
   vira `ja` (ou, com `confere`, a folha se resolve sozinha quando a permissão chegou). */
function permFolha(o) {
  document.querySelector('.mic-f')?.remove(); const N = nativoPl(), P = N && N.ajustes ? N : null, pede = !!o.pede, ant = document.activeElement, w = document.createElement('div'); w.className = `bas-gp mic-f ${pede ? 'pede' : 'nao'}`; w.dataset.glassSkip = ''; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'mic-t');
  w.innerHTML = `<button class="bas-gp-fundo" data-mic="x" aria-label="Fechar" tabindex="-1"></button><div class="bas-gp-f" tabindex="-1"><i class="bas-gp-alca" aria-hidden="true"></i><button type="button" class="mic-x" data-mic="x" aria-label="Fechar">${I.x}</button>
    <div class="mic-c" aria-hidden="true"><i></i><i></i><i></i><span class="cifrao" data-forma="balao" data-frente data-sem-aviso></span></div>
    <h2 id="mic-t">${o.t}</h2><p>${o.p}</p>
    <div class="mic-b"><i class="onb-pd-an" aria-hidden="true"></i><button type="button" data-mic="${pede || !P ? 'sim' : 'ajustes'}">${pede ? o.sim : P ? 'Abrir os Ajustes' : 'Tentar de novo'}</button></div><button type="button" class="mic-n" data-mic="x">${o.nao}</button></div>`;
  document.body.append(w); basGpArrastar(w); const f = w.querySelector('.bas-gp-f'), cif = w.querySelector('.cifrao'); requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add('on'))); basSom('abre'); f.focus({ preventScroll: true });
  const gesto = () => { if (!w.isConnected || w.classList.contains('sai')) return; if (cif.cifrao) cif.cifrao.tocar(pede ? 'escuta' : 'duvida'); setTimeout(gesto, 2600); }; setTimeout(gesto, 700);
  const volta = () => { if (document.hidden || !w.isConnected || w.classList.contains('sai')) return; o.confere().then((ok) => { if (ok && w.isConnected && !w.classList.contains('sai')) { basGastoFechar(); o.faz(); } }); };
  w._fecha = () => { document.removeEventListener('visibilitychange', volta); if (ant && ant.isConnected) ant.focus({ preventScroll: true }); };
  w.addEventListener('click', (e) => { const b = e.target.closest('[data-mic]'); if (!b) return; e.stopPropagation(); basVibra(8); if (b.dataset.mic === 'ajustes') { P.ajustes().catch(() => { /* não abriu: a frase já diz onde ligar */ }); b.dataset.mic = 'sim'; b.textContent = o.ja; if (o.confere) document.addEventListener('visibilitychange', volta); return; } basGastoFechar(); if (b.dataset.mic === 'sim') o.faz(); }); // no próprio toque
  w._esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); return basGastoFechar(); } if (e.key !== 'Tab') return; const L = [...f.querySelectorAll('button')]; e.preventDefault(); L[(L.indexOf(document.activeElement) + (e.shiftKey ? L.length - 1 : 1) + L.length) % L.length].focus(); }; addEventListener('keydown', w._esc);
}
