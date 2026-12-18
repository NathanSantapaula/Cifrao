/* App das lojas (Capacitor), iPhone e Android: a barra de abas e os botões do topo continuam os do Cifrão (HTML).
   Aqui só o que o sistema dá de nativo, pelo plugin "Nativo" (SceneDelegate.swift no iPhone, NativoPlugin.java no Android):
   vibração de verdade e o "tic" de seleção nas abas, lembretes de contas, e no Android o widget da tela inicial, os atalhos
   do ícone e do painel rápido (cifrao://abrir/...), o que o cliente compartilha com o app e o convite para usar a digital.
   No site nada muda. */
const nativoPl = () => (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() && window.Capacitor.Plugins && window.Capacitor.Plugins.Nativo) || null;
const nativoIos = () => (nativoPl() && window.Capacitor.getPlatform() === 'ios' ? nativoPl() : null);
const nativoAndroid = () => (nativoPl() && window.Capacitor.getPlatform() === 'android' ? nativoPl() : null);
let nativoUlt = '';
let nativoLembUlt = '';
let nativoWidUlt = '';
let nativoSob = null;

// a cada desenho: esconde a barra nativa do iPhone (uma vez), lembretes, widget e o convite da digital
function nativoSync() {
  const P = nativoPl(); if (!P) return;
  setTimeout(() => {
    if (!nativoUlt && nativoIos()) { nativoUlt = '1'; P.estado({ barra: false, abas: [], sel: '', meio: false, botoes: [] }).catch(() => {}); }
    nativoLembretes(); nativoWidget();
    if (nativoAndroid() && S.profile && S.screen === 'app' && !S.nativoDigital) { S.nativoDigital = true; setTimeout(() => P.biometriaOferta().catch(() => {}), 4000); } // depois de entrar, sem atropelar a abertura
  }, 0);
}

// widget do Android: o que cabe no mês e quanto já foi (o "por dia" é refeito no próprio widget a cada dia); sair da conta apaga
function nativoWidget() {
  const P = nativoAndroid(); if (!P) return; let d = null;
  if (!S.user && (S.screen === 'landing' || S.screen === 'auth')) d = { ok: false };
  else if (S.profile && S.C && S.plan && S.year === NOW_Y) {
    const m = NOW_M; const LV = E.livreHoje({ C: S.C, hoje: { ano: NOW_Y, mes: m, dia: new Date().getDate() } });
    const K = E.contasMes({ despesas: S.plan.despesas, carry: E.carryItems(S.plans, S.year), ano: S.year, mes: m });
    d = { ok: true, ano: NOW_Y, mes: m, restante: LV.restante, limite: LV.limite, gasto: +S.C.despesas[m] || 0, contas: K.itens.filter((i) => !i.pago).length };
  }
  const j = d && JSON.stringify(d); if (!j || j === nativoWidUlt) return; nativoWidUlt = j;
  P.widget(d).catch(() => {});
}

// lembrete de contas: dia 5 às 10h do mês atual (se ainda não passou) e dos 2 seguintes, sem valores (aparece na tela bloqueada)
function nativoLembretes() {
  const P = nativoPl(); if (!P || !S.plans || !S.profile) return;
  const hoje = new Date(); const itens = [];
  for (let k = 0; k < 3; k++) {
    const d = new Date(hoje.getFullYear(), hoje.getMonth() + k, 5, 10, 0); if (d <= hoje) continue;
    const ano = d.getFullYear(); const plan = S.plans[ano]; if (!plan) continue;
    const ctx = E.ctxAno(S.plans, ano, S.profile.patrimonioInicial || 0, S.profile.patrimonioAno);
    const n = E.contasMes({ ano, mes: d.getMonth(), despesas: plan.despesas, carry: ctx.carry }).itens.filter((x) => !x.pago).length;
    if (n) itens.push({ id: `contas-${ano}-${d.getMonth()}`, quando: d.getTime(), titulo: 'Contas do mês', corpo: n === 1 ? 'Você tem 1 conta para pagar este mês.' : `Você tem ${n} contas para pagar este mês.` });
  }
  const j = JSON.stringify(itens); if (j === nativoLembUlt) return; nativoLembUlt = j;
  P.lembretes({ itens }).catch(() => {});
}

// atalho do ícone, do painel rápido ou do widget: cifrao://abrir/<gasto|entrada|investir|assistente|inicio>
function nativoAbrir(acao) {
  capQuando(() => {
    if (S.screen !== 'app') return;
    if (!modoBasico()) { // SaaS no celular de quem paga
      if (acao === 'gasto') openLanc(); else if (acao === 'investir') openAporte();
      else if (acao === 'assistente') { const b = document.querySelector('[data-act="notif-toggle"]'); if (b) b.click(); }
      return;
    }
    const vai = () => {
      if (acao === 'gasto' || acao === 'entrada') basAbrir(acao);
      else if (acao === 'investir') basAbrir('aporte');
      else if (acao === 'assistente') { const b = document.querySelector('.bas-ia-fab'); if (b) b.click(); }
      else if (basAba() !== 'inicio') { const b = document.querySelector('#tabbar [data-act="bas-aba"][data-v="inicio"]'); if (b) b.click(); }
    };
    if (basPilha().length) { basLimpar(); setTimeout(vai, 350); } else vai(); // volta ao começo antes de abrir a tela pedida
  });
}

// "Compartilhar" de outro app para o Cifrão: texto de aviso de compra vai para A confirmar; arquivo abre a importação
function nativoRecebeu(o) {
  if (!o || !o.tipo) return;
  capQuando(() => {
    if (o.tipo === 'texto') { if (!capRegistrar({ texto: o.texto, origem: 'compartilhado' })) toast('Não achei um gasto nesse texto. Ele precisa ter o valor em R$.'); return; }
    if (o.erro) { toast(o.erro === 'grande' ? 'Arquivo acima de 8 MB. Exporte um período menor.' : 'Não consegui abrir esse arquivo.'); return; }
    const bin = atob(o.base64 || ''); const b = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
    const f = new File([b], o.nome || 'arquivo', { type: o.mime || '' });
    if (modoBasico()) { if (basPilha().length) basLimpar(); setTimeout(() => { basIngAbrir(); setTimeout(() => { S.basIngOk = null; ingLer(f); }, 400); }, 350); }
    else { abrirIngestao(); ingLer(f); }
  });
}

/* Trava ao abrir (Android, quando o cliente aceitou a digital): o Cifrão de corpo inteiro espera, curioso.
   Digital ou senha certa: ele comemora e sai voando junto com a tela. Errada ou cancelada: fica nervoso e vermelho. */
function nativoTrava() {
  const P = nativoAndroid(); if (!P) return;
  if (document.querySelector('.cif-trava')) { P.travaPronta().catch(() => {}); return; }
  const nome = S.profile && S.profile.nome ? String(S.profile.nome).split(' ')[0] : '';
  const w = document.createElement('div'); w.className = 'cif-trava'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'cif-tv-t');
  w.innerHTML = `<span class="cif-tv-luz" aria-hidden="true"><i></i><i></i></span>
    <span class="cif-tv-cif" aria-hidden="true"><span class="cifrao" data-sem-giro></span></span><span class="cif-tv-chao" aria-hidden="true"></span>
    <b id="cif-tv-t">${nome ? `Oi de novo, ${esc(nome)}` : 'Cifrão protegido'}</b><p id="cif-tv-d">Confirme que é você para ver os seus números.</p>
    <button type="button" class="cif-tv-bt"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a8.5 8.5 0 0 0-8.5 8.5M12 3a8.5 8.5 0 0 1 8.5 8.5M7 19c1-2 1.5-4 1.5-7a3.5 3.5 0 0 1 7 0c0 2-.3 4-1 6M10.5 21c1-2.5 1.5-5.5 1.5-9M17.5 18.5c.6-1.7 1-3.8 1-6.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>Desbloquear</button>`;
  document.body.appendChild(w);
  const h = () => w.querySelector('.cifrao'); const C = window.Cifrao || {}; const ex = (n) => { try { C.expressao(h(), n); } catch (e) { /* sem mascote */ } };
  const tit = w.querySelector('#cif-tv-t'); const sub = w.querySelector('#cif-tv-d'); const bt = w.querySelector('.cif-tv-bt');
  const nervoso = () => { w.classList.remove('erro'); void w.offsetWidth; w.classList.add('erro'); try { C.bravo(h(), true); } catch (e) { /* sem mascote */ } ex('nervoso'); navigator.vibrate(40);
    tit.textContent = 'Hmm, não reconheci'; sub.textContent = 'Tente de novo com a digital ou a senha do celular.'; };
  const pedir = () => { bt.disabled = true; P.desbloquear().then((r) => { bt.disabled = false;
    if (!r || !r.ok) { nervoso(); return; }
    w.classList.remove('erro'); w.classList.add('ok'); try { C.bravo(h(), false); } catch (e) { /* sem mascote */ } ex('feliz'); tit.textContent = nome ? `Tudo certo, ${nome}!` : 'Tudo certo!'; sub.textContent = 'Seus números estão aqui.';
    setTimeout(() => w.classList.add('sai'), 750); setTimeout(() => w.remove(), 1400); }).catch(() => { bt.disabled = false; }); };
  w._nervoso = nervoso; bt.addEventListener('click', pedir);
  requestAnimationFrame(() => { w.classList.add('on'); setTimeout(() => P.travaPronta().catch(() => {}), 120); setTimeout(() => { ex('curioso'); pedir(); }, 650); });
}

if (nativoPl()) {
  const P = nativoPl();
  if (nativoIos()) document.documentElement.classList.add('nativo-ios');
  // shortcut: a força vem só da duração pedida (até 10 ms leve, mais que isso média); afinar por ação se pedirem
  navigator.vibrate = (ms) => { const v = Array.isArray(ms) ? ms[0] : ms; if (v) P.vibrar({ forca: v > 10 ? 'media' : 'leve' }).catch(() => {}); return true; };
  // toque de seleção do sistema (o "tic"): ao tocar numa aba ou no Cifrão e a cada aba que a lente cruza no arraste
  const tic = () => P.vibrar({ forca: 'selecao' }).catch(() => {});
  document.addEventListener('click', (e) => { if (e.isTrusted && e.target.closest('#tabbar .bas-tabs button, .bas-ia-fab')) tic(); }, true);
  document.addEventListener('pointermove', (e) => { if (!e.target.closest || !e.target.closest('#tabbar')) return; const b = document.querySelector('#tabbar .bas-tabs button.sob'); if (b && b !== nativoSob) tic(); nativoSob = b; }, { passive: true });
  if (nativoAndroid()) {
    const A = window.Capacitor.Plugins.App; const abre = (u) => { const m = /^cifrao:\/\/abrir\/(\w+)/.exec(u || ''); if (m) nativoAbrir(m[1]); };
    if (A) { A.addListener('appUrlOpen', (e) => abre(e && e.url)); A.getLaunchUrl().then((r) => abre(r && r.url)).catch(() => {}); }
    P.addListener('compartilhou', nativoRecebeu); P.compartilhado().then(nativoRecebeu).catch(() => {});
    P.addListener('travar', nativoTrava); P.travaEstado().then((r) => { if (r && r.travado) nativoTrava(); }).catch(() => {});
    P.addListener('travaFalhou', () => { const w = document.querySelector('.cif-trava'); if (w && w._nervoso) w._nervoso(); }); // cada dedo errado, na hora
  }
}
