/* Avaliar na loja sem sair do app: num momento bom (E.horaDeAvaliar, testado), o Cifrão convida e a janela oficial da Apple ou do Google abre por cima.
   Regras das duas lojas: sem prêmio, sem perguntar antes se a pessoa gosta e sem estrelas de mentira. A loja decide se mostra a janela (a Apple, no máximo
   3 vezes por ano) e não conta para o app o que a pessoa fez: por isso o cartão sempre tem a saída "Abrir na loja". Só existe no app das lojas. */
const avalPl = () => { const P = nativoPl(); return P && P.avaliar ? P : null; };
const avalLoja = () => { const id = (CFG.loja || {}).idApple; return nativoIos() ? (id ? `itms-apps://apps.apple.com/app/id${id}?action=write-review` : '') : 'market://details?id=br.com.cifrao.app'; };
const avalIr = () => { const u = avalLoja(); if (u) window.open(u, '_system'); };
const avalHora = () => { const p = S.profile, G = S.plan.lancamentos.length; return E.horaDeAvaliar({ dias: E.diasDeConta(p.criadoEm), usos: G + S.plan.ativos.length * 3, sobra: (S.C.investAlocado || [])[S.mes] || 0, aviso: notifLista().some((n) => !n.lida && ['critico', 'alerta'].includes(n.nivel)), ultima: (p.avaliou || {}).em, vezes: (p.avaliou || {}).n }); };
function avalTalvez() { // chamado por chegaVez (chega.js), com a tela livre e no Início
  if (!avalPl() || semPlano() || basAba() !== 'inicio' || S.avalFoi || !avalHora()) return false; S.avalFoi = true; avalAbre(); return true;
}
function avalAbre() {
  const p = S.profile, nome = (p.apelido || p.nome || '').trim().split(' ')[0], dias = E.diasDeConta(p.criadoEm), d = document.createElement('div'); p.avaliou = { em: new Date().toISOString(), n: ((p.avaliou || {}).n || 0) + 1 }; touch('profile');
  d.className = 'avl'; d.dataset.glassSkip = ''; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'avl-t');
  d.innerHTML = `<button type="button" class="veu" data-avl="x" aria-label="Fechar"></button><div class="avl-c"><div class="es" aria-hidden="true">${[0, 1, 2, 3, 4].map((i) => (i === 2 ? `<span class="eu">${bvCif('estrela', '#FFFFFF')}</span>` : `<i style="--i:${Math.abs(i - 2)};--l:${i < 2 ? -1 : 1}">${icn('estrela')}</i>`)).join('')}</div>
    <h2 id="avl-t">${dias < 9999 && dias >= 7 ? `${dias} dias juntos${nome ? `, ${esc(nome)}` : ''}.` : `${nome ? `${esc(nome)}, a` : 'A'} gente está indo bem.`}</h2><p>Tem alguém agora procurando um jeito de cuidar do dinheiro. A sua nota ajuda essa pessoa a me achar.</p><button type="button" class="so" data-avl="loja" hidden>Escrever na loja</button><button type="button" class="so" data-avl="x">Agora não</button></div>`;
  document.body.append(d); basSom('conquista'); onbVibra([10, 30, 14]); const cif = d.querySelector('.cifrao'); setTimeout(() => window.Cifrao && Cifrao.expressao(cif, 'feliz'), 500);
  const fecha = () => { removeEventListener('keydown', tecla); if (onbCalmo()) return d.remove(); d.classList.add('sai'); setTimeout(() => d.remove(), 320); }, tecla = (e) => { if (e.key === 'Escape') fecha(); }; addEventListener('keydown', tecla);
  d.addEventListener('click', (e) => { const b = e.target.closest('[data-avl]'); if (!b) return; if (b.dataset.avl === 'loja') avalIr(); fecha(); });
  const P = avalPl(); setTimeout(() => { if (d.isConnected && P) P.avaliar().catch(() => {}); }, 1700); setTimeout(() => { if (avalLoja()) d.querySelector('[data-avl="loja"]').hidden = false; }, 4200); // a janela da loja por cima; se ela não vier, a saída aparece
}
