/* Pedir o microfone (25/12/2026, pedido do Nathan: folha com a cara do Cifrão e o cartão aceso do cadastro).
   micAntes(faz): na primeira vez explica antes de o celular perguntar; já liberado, segue direto. Depois da recusa o celular não pergunta de novo:
   a folha leva aos Ajustes e, na volta, o mesmo botão já começa a ouvir. micErro(e, faz) cuida do erro do ditado e diz se era permissão.
   Usada na voz do Cifrão (basVozLigar, app.js) e no ditado do campo da IA (digitacao.js). */
'use strict';

const MIC_K = 'fp:mic', micSabe = () => { try { return localStorage.getItem(MIC_K) === '1'; } catch (e) { return false; } };
const micMarca = (on) => { try { if (on) localStorage.setItem(MIC_K, '1'); else localStorage.removeItem(MIC_K); } catch (e) { /* ok */ } };
function micAntes(faz) {
  if (micSabe()) return faz(); // no mesmo toque: o iPhone só abre o microfone dentro dele
  const abre = (st) => { if (st === 'granted') { micMarca(true); faz(); } else micFolha(st === 'denied' ? 'negado' : 'pede', faz); };
  if (!navigator.permissions || !navigator.permissions.query) return abre('');
  let foi = false; const uma = (st) => { if (!foi) { foi = true; abre(st); } }; setTimeout(() => uma(''), 250); navigator.permissions.query({ name: 'microphone' }).then((p) => uma(p.state), () => uma(''));
}
function micErro(erro, faz) { if (erro !== 'not-allowed' && erro !== 'service-not-allowed') return false; micMarca(false); micFolha(erro === 'service-not-allowed' ? 'ditado' : 'negado', faz); return true; }
// o app é o da loja: a recusa se resolve nos Ajustes do celular, que o próprio botão abre (método nativo `ajustes`); no computador, no navegador
function micComo(k) {
  if (!basCelular()) return 'Libere o microfone nas permissões do navegador.';
  if (/iPhone|iPad|iPod/.test(navigator.userAgent)) return k === 'ditado' ? 'Ligue o Reconhecimento de Fala nos Ajustes do Cifrão.' : 'Ligue o Microfone e o Reconhecimento de Fala nos Ajustes.';
  return 'Nos Ajustes, toque em Permissões e ligue o Microfone.';
}
function micFolha(k, faz) {
  document.querySelector('.mic-f')?.remove(); const P = nativoPl(), pede = k === 'pede', ant = document.activeElement, w = document.createElement('div'); w.className = `bas-gp mic-f ${pede ? 'pede' : 'nao'}`; w.dataset.glassSkip = ''; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'mic-t');
  w.innerHTML = `<button class="bas-gp-fundo" data-mic="x" aria-label="Fechar" tabindex="-1"></button><div class="bas-gp-f" tabindex="-1"><i class="bas-gp-alca" aria-hidden="true"></i><button type="button" class="mic-x" data-mic="x" aria-label="Fechar">${I.x}</button>
    <div class="mic-c" aria-hidden="true"><i></i><i></i><i></i><span class="cifrao" data-forma="balao" data-frente data-sem-aviso></span></div>
    <h2 id="mic-t">${pede ? 'Fala que eu escuto' : 'Não estou te ouvindo'}</h2><p>${pede ? 'O celular vai perguntar em seguida. O Cifrão não guarda o seu áudio.' : micComo(k)}</p>
    <div class="mic-b"><i class="onb-pd-an" aria-hidden="true"></i><button type="button" data-mic="${pede || !P ? 'sim' : 'ajustes'}">${pede ? 'Permitir microfone' : P ? 'Abrir os Ajustes' : 'Tentar de novo'}</button></div><button type="button" class="mic-n" data-mic="x">Prefiro escrever</button></div>`;
  document.body.append(w); basGpArrastar(w); const f = w.querySelector('.bas-gp-f'), cif = w.querySelector('.cifrao'); requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add('on'))); basSom('abre'); f.focus({ preventScroll: true });
  const gesto = () => { if (!w.isConnected || w.classList.contains('sai')) return; if (cif.cifrao) cif.cifrao.tocar(pede ? 'escuta' : 'duvida'); setTimeout(gesto, 2600); }; setTimeout(gesto, 700);
  w._fecha = () => { if (ant && ant.isConnected) ant.focus({ preventScroll: true }); };
  w.addEventListener('click', (e) => { const b = e.target.closest('[data-mic]'); if (!b) return; e.stopPropagation(); basVibra(8); if (b.dataset.mic === 'ajustes') { P.ajustes().catch(() => { /* versão antiga do app: a frase já diz onde ligar */ }); b.dataset.mic = 'sim'; b.textContent = 'Já liguei, vamos falar'; return; } basGastoFechar(); if (b.dataset.mic === 'sim') faz(); }); // no próprio toque
  w._esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); return basGastoFechar(); } if (e.key !== 'Tab') return; const L = [...f.querySelectorAll('button')]; e.preventDefault(); L[(L.indexOf(document.activeElement) + (e.shiftKey ? L.length - 1 : 1) + L.length) % L.length].focus(); }; addEventListener('keydown', w._esc);
}
