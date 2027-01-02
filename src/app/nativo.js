/* App das lojas (Capacitor), iPhone e Android: a barra de abas e os botões do topo continuam os do Cifrão (HTML).
   Aqui só o que o sistema dá de nativo, pelo plugin "Nativo" (SceneDelegate.swift no iPhone, NativoPlugin.java no Android):
   vibração de verdade e o "tic" de seleção nas abas, lembretes de contas, e no Android o widget da tela inicial, os atalhos
   do ícone e do painel rápido (cifrao://abrir/...), o que o cliente compartilha com o app e o convite para usar a digital.
   No site nada muda. */
const nativoPl = () => (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() && window.Capacitor.Plugins && window.Capacitor.Plugins.Nativo) || null;
const nativoIos = () => (nativoPl() && window.Capacitor.getPlatform() === 'ios' ? nativoPl() : null);
const nativoAndroid = () => (nativoPl() && window.Capacitor.getPlatform() === 'android' ? nativoPl() : null);
// trava, widget, convite e compartilhar valem nos dois sistemas (iPhone: SceneDelegate.swift; Android: NativoPlugin.java)
let nativoUlt = '';
let nativoLembUlt = '';
let nativoLembT = 0;
let nativoWidUlt = '';
let nativoSob = null;

// a cada desenho: esconde a barra nativa do iPhone (uma vez), lembretes, widget e o convite da digital
function nativoSync() {
  const P = nativoPl(); if (!P) return;
  setTimeout(() => {
    if (!nativoUlt && nativoIos()) { nativoUlt = '1'; P.estado({ barra: false, abas: [], sel: '', meio: false, botoes: [] }).catch(() => {});
      P.ilha().then((r) => { S.ilha = r.a ? { y: r.y, l: r.l, a: r.a } : null; S.ilhaCompra = !!r.compra; capQuando(nativoCompras); }).catch(() => {}); /* versão antiga do app: sem ilha */ }
    nativoLembretes(); nativoWidget(); nativoBarras(); nativoMarca();
    if (nativoPl() && S.profile && S.screen === 'app' && !S.nativoDigital) { S.nativoDigital = true; if (!travaCfg().perguntou) setTimeout(() => nativoProtecao(true), 4000); } // convite uma vez, depois de entrar, sem atropelar a abertura
  }, 0);
}

// widget do Android: o que cabe no mês e quanto já foi (o "por dia" é refeito no próprio widget a cada dia); sair da conta apaga
function nativoWidget() {
  const P = nativoPl(); if (!P) return; let d = null;
  if (!S.user && (S.screen === 'landing' || S.screen === 'auth')) d = { ok: false };
  else if (S.profile && S.C && S.plan && S.year === NOW_Y) {
    const m = NOW_M; const LV = E.livreHoje({ C: S.C, hoje: { ano: NOW_Y, mes: m, dia: new Date().getDate() } });
    const K = E.contasMes({ despesas: S.plan.despesas, carry: E.carryItems(S.plans, S.year), ano: S.year, mes: m });
    const ab = K.itens.filter((i) => !i.pago).sort((a, b) => (+b.valor || 0) - (+a.valor || 0));
    d = { ok: true, ano: NOW_Y, mes: m, restante: LV.restante, limite: LV.limite, gasto: +S.C.despesas[m] || 0, contas: ab.length };
    d.contas = { abertas: ab.length, pagas: K.itens.length - ab.length, falta: ab.reduce((t, i) => t + (+i.valor || 0), 0), itens: ab.slice(0, 4).map((i) => ({ nome: String(i.nome || 'Conta').slice(0, 40), valor: +i.valor || 0 })) };
    d.contasN = ab.length; const hj = capHoje(); d.dia = +hj.slice(8); // o que já saiu hoje (sem as contas do mês, que já estão reservadas): a compra na Ilha Dinâmica desconta daqui (CifraoIlha.swift)
    d.hoje = (S.plan.lancamentos || []).reduce((t, l) => (l.data === hj && !l.itemId ? t + (+l.valor || 0) : t), 0);
    try { const g = typeof objFoco === 'function' ? objFoco() : null; // sonho em foco
      if (g) d.sonho = Object.assign({ nome: String(g.nome || (typeof objTitulo === 'function' ? objTitulo(g) : 'Meu sonho')).slice(0, 40), tipo: g.tipo || 'outro', pct: g.progresso || 0, falta: g.falta || 0 }, g.previsto ? { prevMes: g.previsto.mes, prevAno: g.previsto.ano } : {});
    } catch (e) { /* sem sonho */ }
    try { const q = typeof basSeqDados === 'function' ? basSeqDados() : null; // sequência: os 12 últimos meses, acesos com aporte
      if (q && q.Q) { const v = (q.vals || []).slice(-12).map((x) => +x > 0); d.seq = { atual: q.Q.atual, maior: q.Q.maior, contaHoje: !!q.Q.contaHoje, meses: Array(12 - v.length).fill(false).concat(v) }; }
    } catch (e) { /* sem sequência */ }
  }
  const j = d && JSON.stringify(d); if (!j || j === nativoWidUlt) return; nativoWidUlt = j;
  P.widget(d).catch(() => {});
}

// compras que a automação Transação registrou com o app fechado (ação "Registrar compra", CifraoIlha.swift): vão para A confirmar; as confirmadas na Ilha Dinâmica entram direto
async function nativoCompras(perg) { // perg: a pessoa tocou na resposta da ilha, e a pergunta falada fora do app segue para a conversa
  const P = nativoIos(); if (!P || !S.ilhaCompra || !S.profile || !S.plan) return;
  try { const fila = await P.compras({ pergunta: !!perg }); (fila.itens || []).forEach((it) => { const c = capRegistrar({ valor: (+it.valor || 0).toFixed(2).replace('.', ','), loja: it.loja, cartao: it.cartao, data: it.em ? capData(it.em) : '', origem: 'atalho', confirmar: it.confirmar }); if (c && it.confirmar) capConfirmar(c.id); });
    if (fila.pergunta) { S.basIaAba = 'conversa'; S.iaComecou = true; if (!document.querySelector('.bas-iax-log')) basAbrir('ia'); setTimeout(iaEnviar, 500, fila.pergunta); }
  } catch (e) { /* plugin ausente numa versão antiga do app */ }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) nativoCompras(); });

// cor de fundo que está no ponto (x, y) da tela: sobe pelos elementos até achar fundo sólido (ou a primeira cor de um degradê)
function nativoCorEm(x, y, fim) { // fim: a cor do fim do degradê (a barra de baixo)
  const hex = (r, g, b) => '#' + [r, g, b].map((n) => Math.round(+n).toString(16).padStart(2, '0')).join('');
  let el = document.elementFromPoint(x, y);
  for (; el && el.nodeType === 1; el = el.parentElement) { const cs = getComputedStyle(el);
    for (const fonte of [cs.backgroundImage, cs.backgroundColor]) { const ms = [...(fonte || '').matchAll(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/g)]; const m = ms[fim ? ms.length - 1 : 0]; if (m && (m[4] == null || +m[4] >= 0.6)) return hex(m[1], m[2], m[3]); } }
  const b = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/.exec(getComputedStyle(document.body).backgroundColor); return b ? hex(b[1], b[2], b[3]) : '#02040f';
}
let nativoBarrasUlt = '';
function nativoBarras() {
  const P = nativoAndroid(); if (!P) return;
  const topo = nativoCorEm(innerWidth / 2, 1); const baixo = nativoCorEm(6, innerHeight - 2, true); const j = topo + baixo;
  if (j !== nativoBarrasUlt) { nativoBarrasUlt = j; P.barras({ topo, baixo }).catch(() => {}); }
}

// a marca que só aparece nos prints (atrás da câmera) acompanha a cor do alto da tela; no azul oficial, nada muda
let nativoMarcaUlt = '';
function nativoMarcaCores(el) {
  const s = getComputedStyle(el || document.body), tema = document.documentElement.dataset.topo === 'tema', [a, b] = (tema ? ['--bas-azul-1', '--bas-azul-3'] : ['--bas-tom-1', '--bas-tom-2']).map((k) => Cif3D.lida(s.getPropertyValue(k).trim()));
  if (!a || !b || a.toLowerCase() === '#3b6cff') return {};
  const N = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), L = (c) => c.reduce((t, x, i) => t + [0.2126, 0.7152, 0.0722][i] * (x / 255) ** 2.2, 0), H = (c) => '#' + c.map((x) => Math.round(x).toString(16).padStart(2, '0')).join('');
  const escurece = (h, max) => { let c = N(h); while (L(c) > max) c = c.map((x) => x * 0.94); return H(c); }; // o nome é branco: cor clara desce até dar para ler
  return { a: escurece(a, 0.42), b: escurece(b, 0.2) };
}
function nativoMarca() {
  const P = nativoPl(); if (!P) return; const c = nativoMarcaCores(document.elementFromPoint(innerWidth / 2, 1)), j = JSON.stringify(c);
  if (j !== nativoMarcaUlt) { nativoMarcaUlt = j; P.marca(c).catch(() => {}); }
}

// nota fiscal (QR da NFC-e): o leitor do Google abre por cima; com o valor, o gasto entra já categorizado; sem ele, abre o formulário
async function nativoNota() {
  const P = nativoAndroid(); if (!P) return;
  let r; try { r = await P.lerNota(); } catch (e) { toast('Não foi possível abrir o leitor agora.'); return; }
  if (!r || r.cancelado) return;
  if (r.erro) { toast(r.erro === 'nao-nota' ? 'Esse QR não é de uma nota fiscal.' : 'Não consegui ler o QR. Tente de novo com mais luz.'); return; }
  capQuando(() => {
    const lidas = Array.isArray(S.profile.notas) ? S.profile.notas : [];
    if (r.chave && lidas.includes(r.chave)) { toast('Essa nota já foi anotada.'); return; }
    const hj = new Date(); const ano = r.ano || hj.getFullYear(); const mes = r.mes || hj.getMonth() + 1;
    const dia = r.dia || (ano === hj.getFullYear() && mes === hj.getMonth() + 1 ? hj.getDate() : 1);
    if (!(r.valor > 0)) { toast('Li a nota, mas o site da Sefaz não mostrou o valor. Anote o gasto.'); nativoAbrir('gasto'); return; }
    const c = capRegistrar({ valor: r.valor, loja: r.loja || 'Compra com nota fiscal', data: `${ano}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`, origem: 'nota' });
    if (!c) { toast('Esse gasto já estava no app.'); return; }
    if (r.chave) { S.profile.notas = lidas.concat(r.chave).slice(-300); touch('profile'); }
    capConfirmar(c.id); // entra já na categoria certa; dá para trocar tocando no gasto
  });
}

// avisos de hora marcada (avAgenda, lembretes.js): o aparelho guarda os próximos e mostra mesmo com o app fechado
function nativoLembretes() {
  const P = nativoPl(); if (!P || !S.plans || !S.profile || typeof avAgenda !== 'function') return;
  if (S.profile.bvPronto) return; // no iPhone, esta chamada abre a permissão do sistema: quem pede é o cartão (bvPedidos)
  const parado = S.profile.prefs.avisosNao && !basCf().push; if (parado && !nativoLembUlt) return; // nunca aceitou: não há o que tirar
  const itens = parado ? [] : avAgenda(new Date()); const j = JSON.stringify(itens); if (j === nativoLembUlt) return; nativoLembUlt = j;
  P.lembretes({ itens: itens.map((i) => ({ id: i.id, quando: i.quando, titulo: trd(i.titulo), corpo: trd(i.corpo) })) }).catch(() => {});
  // o iPhone não mostra o lembrete com o app aberto: nessa hora ele chega no alto do App
  clearTimeout(nativoLembT); const p = itens[0]; if (!p || !nativoIos() || p.quando - Date.now() > 864e5) return;
  nativoLembT = setTimeout(() => { if (Date.now() - p.quando < 60e3 && !document.hidden && modoBasico() && S.screen === 'app') chegaAviso({ id: p.id, peso: 3, titulo: p.titulo, texto: p.corpo, grupo: 'lembrete', cena: 'agenda', ir: () => (p.ir === 'contas' ? nativoAbrir('contas') : basLimpar()) }); }, p.quando - Date.now());
}

// atalho do ícone, do painel rápido ou do widget: cifrao://abrir/<gasto|entrada|investir|assistente|inicio>
function nativoAbrir(acao, valor) {
  capQuando(() => {
    if (S.screen !== 'app') return;
    if (!modoBasico()) { // SaaS no celular de quem paga
      if (acao === 'gasto') openLanc(); else if (acao === 'investir') openAporte(); else if (acao === 'nota') nativoNota(); else if (acao === 'confirmar') ofAbrir();
      else if (acao === 'assistente') { const b = document.querySelector('[data-act="notif-toggle"]'); if (b) b.click(); }
      return;
    }
    const vai = () => {
      if (acao === 'gasto' || acao === 'entrada') basAbrir(acao, valor > 0 ? { valor } : undefined);
      else if (acao === 'nota') nativoNota();
      else if (acao === 'confirmar') basAbrir('anotar'); // toque no aviso "Gasto para anotar"
      else if (acao === 'perguntar') nativoCompras(true);
      else if (acao === 'sonho') basAbrir('sonhos');
      else if (acao === 'sequencia') basAbrir('sequencia');
      else if (acao === 'contas') { const b = document.querySelector('#tabbar [data-act="bas-aba"][data-v="gastos"]'); if (b) b.click(); }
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

/* Proteção ao abrir (Android): o cliente escolhe a digital (ou a senha do celular), uma senha de 4 números ou nada.
   A escolha fica só neste aparelho e é de cada conta (localStorage 'fp:trava:<id>'; 'fp:travaDe' = quem está dentro): sair e entrar em outra conta não pode pedir a senha da anterior; a senha é guardada como hash com sal, nunca em texto.
   O Android só sabe se está ligada (travaConfig) e cobre a tela ao voltar; quem desenha a trava é nativoTrava, com o Cifrão. */
const TRAVA_DIGITAL_IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.81 4.47c-.08 0-.16-.02-.23-.06C15.66 3.42 14 3 12.01 3c-1.98 0-3.86.47-5.57 1.41-.24.13-.54.04-.68-.2-.13-.24-.04-.55.2-.68C7.82 2.52 9.86 2 12.01 2c2.13 0 3.99.47 6.03 1.52.25.13.34.43.21.67-.09.18-.26.28-.44.28zM3.5 9.72c-.1 0-.2-.03-.29-.09-.23-.16-.28-.47-.12-.7.99-1.4 2.25-2.5 3.75-3.27C9.98 4.04 14 4.03 17.15 5.65c1.5.77 2.76 1.86 3.75 3.25.16.22.11.54-.12.7-.23.16-.54.11-.7-.12-.9-1.26-2.04-2.25-3.39-2.94-2.87-1.47-6.54-1.47-9.4.01-1.36.7-2.5 1.7-3.4 2.96-.08.14-.23.21-.39.21zm6.25 12.07c-.13 0-.26-.05-.35-.15-.87-.87-1.34-1.43-2.01-2.64-.69-1.23-1.05-2.73-1.05-4.34 0-2.97 2.54-5.39 5.66-5.39s5.66 2.42 5.66 5.39c0 .28-.22.5-.5.5s-.5-.22-.5-.5c0-2.42-2.09-4.39-4.66-4.39-2.57 0-4.66 1.97-4.66 4.39 0 1.44.32 2.77.93 3.85.64 1.15 1.08 1.64 1.85 2.42.19.2.19.51 0 .71-.11.1-.24.15-.37.15zm7.17-1.85c-1.19 0-2.24-.3-3.1-.89-1.49-1.01-2.38-2.65-2.38-4.39 0-.28.22-.5.5-.5s.5.22.5.5c0 1.41.72 2.74 1.94 3.56.71.48 1.54.71 2.54.71.24 0 .64-.03 1.04-.1.27-.05.53.13.58.41.05.27-.13.53-.41.58-.57.11-1.07.12-1.21.12zM14.91 22c-.04 0-.09-.01-.13-.02-1.59-.44-2.63-1.03-3.72-2.1-1.4-1.39-2.17-3.24-2.17-5.22 0-1.62 1.38-2.94 3.08-2.94 1.7 0 3.08 1.32 3.08 2.94 0 1.07.93 1.94 2.08 1.94s2.08-.87 2.08-1.94c0-3.77-3.25-6.83-7.25-6.83-2.84 0-5.44 1.58-6.61 4.03-.39.81-.59 1.76-.59 2.8 0 .78.07 2.01.67 3.61.1.26-.03.55-.29.64-.26.1-.55-.04-.64-.29-.49-1.31-.73-2.61-.73-3.96 0-1.2.23-2.29.68-3.24 1.33-2.79 4.28-4.6 7.51-4.6 4.55 0 8.25 3.51 8.25 7.83 0 1.62-1.38 2.94-3.08 2.94s-3.08-1.32-3.08-2.94c0-1.07-.93-1.94-2.08-1.94s-2.08.87-2.08 1.94c0 1.71.66 3.31 1.87 4.51.95.94 1.86 1.46 3.27 1.85.27.07.42.35.35.61-.05.23-.26.38-.47.38z"/></svg>';
const TRAVA_ROSTO_IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path class="rosto" d="M9 9.5v1M15 9.5v1M12 9.5v3.5h-1M9.5 15.5a4 4 0 0 0 5 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'; // Face ID
const TRAVA_PIN_IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><circle cx="6" cy="5" r="1.9"/><circle cx="12" cy="5" r="1.9"/><circle cx="18" cy="5" r="1.9"/><circle cx="6" cy="11" r="1.9"/><circle cx="12" cy="11" r="1.9"/><circle cx="18" cy="11" r="1.9"/><circle cx="6" cy="17" r="1.9"/><circle cx="12" cy="17" r="1.9"/><circle cx="18" cy="17" r="1.9"/><circle cx="12" cy="22" r="1.6"/></g></svg>';
const TRAVA_OFF_IC = icn('aberto');
const basVibraSeguro = (ms) => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* sem vibração (iPhone) */ } }; // no iPhone navigator.vibrate não existe: chamar direto travava o teclado da senha
// a abertura do app toca também antes da senha, só quando o app acabou de abrir (voltar do segundo plano vai direto à senha); depois dela o globo abre sem repetir a cena
const travaT0 = performance.now(); let travaPrimeira = true; let travaIntro = false; let travaEspera = !!nativoPl(); // travaEspera: o sistema ainda não disse se está travado
const travaNoCaminho = () => travaEspera || !!document.querySelector('.cif-trava') || (!nativoPl() && !S.pfTravaOk && travaCfg().modo !== 'off');
const TRAVA_ERROS = 5; // erros de senha seguidos antes de esperar
const travaChave = () => { let u = S.user && S.user.id; if (!u) try { u = localStorage.getItem('fp:travaDe') || (contaLida() || {}).id; } catch (e) { /* sem armazenamento */ } return `fp:trava:${u || ''}`; }; // sem sessão carregada ainda (o app abrindo), vale a de quem estava dentro
const travaCfg = () => { try { const c = JSON.parse(localStorage.getItem(travaChave()) || '{}'); return { modo: c.modo || 'off', pin: c.pin || null, senha: c.senha || null, apos: +c.apos || 0, perguntou: !!c.perguntou, rosto: !!c.rosto }; } catch (e) { return { modo: 'off', pin: null, senha: null, apos: 0, perguntou: false, rosto: false }; } };
const travaSalvar = (c) => { try { localStorage.setItem(travaChave(), JSON.stringify(c)); } catch (e) { /* sem armazenamento: segue sem proteção */ } const P = nativoPl(); if (P) P.travaConfig({ ligada: c.modo !== 'off' }).catch(() => {}); };
// entrou numa conta: a trava dela passa a valer. A trava antiga não tinha dono: só passa para conta criada antes desta mudança (24/12/2026)
function travaEntrou() {
  try { localStorage.setItem('fp:travaDe', S.user.id); const v = localStorage.getItem('fp:trava'), antiga = !!S.profile.onboarded && String(S.profile.criadoEm || '') < '2026-12-24'; if (v && antiga) { if (!localStorage.getItem(travaChave())) localStorage.setItem(travaChave(), v); localStorage.removeItem('fp:trava'); } } catch (e) { /* sem armazenamento: sem trava */ }
  const P = nativoPl(); if (P) P.travaConfig({ ligada: travaCfg().modo !== 'off' }).catch(() => {});
}
function travaSaiu() { S.pfTravaOk = false; try { localStorage.removeItem('fp:travaDe'); localStorage.removeItem('fp:travaErros'); } catch (e) { /* ok */ } document.querySelector('.cif-trava')?.remove(); const P = nativoPl(); if (P) { P.travaConfig({ ligada: false }).catch(() => {}); P.travaLiberada().catch(() => {}); } }
const travaNome = () => { const c = travaCfg(); return ({ digital: c.rosto ? 'Face ID' : 'Digital', pin: 'Código de 4 números', senha: 'Senha escrita', off: 'Desligada' })[c.modo] || 'Desligada'; };
const travaCom = () => ({ digital: travaCfg().rosto ? 'Face ID' : 'a digital', pin: 'o código', senha: 'a senha do app' })[travaCfg().modo] || 'a senha';
// shortcut: SHA-256 com sal de 16 bytes protege a senha guardada no aparelho; 4 dígitos não aguentam ataque com o aparelho na mão, só barram a curiosidade
async function travaHash(pin, sal) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(sal + ':' + pin)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); }
async function travaConfere(pares) { // pares = os 4 botões tocados (cada um com 2 números): testa as 16 combinações
  const c = travaCfg(); if (!c.pin) return false; let cands = [''];
  for (const p of pares) cands = cands.flatMap((x) => p.map((d) => x + d));
  for (const pin of cands) if (await travaHash(pin, c.pin.sal) === c.pin.hash) return true;
  return false;
}
function travaPares() { const d = [...'0123456789']; for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return [0, 2, 4, 6, 8].map((i) => [d[i], d[i + 1]].sort()); }

// teclado de senha: 'pares' (como no banco: 5 botões com 2 números, que mudam de lugar a cada vez) ou 'cheio' (para criar a senha)
function travaTecladoHtml(tipo) {
  const bts = tipo === 'pares' ? travaPares().map((p) => `<button type="button" class="cif-tc-k par" data-par="${p.join('')}" aria-label="${p[0]} ou ${p[1]}">${p[0]}<i>ou</i>${p[1]}</button>`)
    : [...'123456789'].map((d) => `<button type="button" class="cif-tc-k" data-par="${d}">${d}</button>`).concat('<span></span>', '<button type="button" class="cif-tc-k" data-par="0">0</button>');
  return `<div class="cif-tc-pts" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="cif-tc ${tipo}">${bts.join('')}<button type="button" class="cif-tc-k apaga" data-apaga aria-label="Apagar"><svg viewBox="0 0 28 24" aria-hidden="true"><path style="fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round" d="M10 4h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H10a3 3 0 0 1-2.2-1L3 13.300a2 2 0 0 1 0-2.600L7.800 5A3 3 0 0 1 10 4zM13 9l6 6M19 9l-6 6"/></svg></button></div>`;
}
// liga o teclado: chama fim(lista de pares) com 4 toques; o Cifrão olha para o botão tocado
function travaTecladoLigar(w, fim, olhar) {
  let pares = []; const pts = () => w.querySelectorAll('.cif-tc-pts i').forEach((p, i) => p.classList.toggle('on', i < pares.length));
  w._tcLimpa = () => { pares = []; pts(); };
  w.querySelector('.cif-tc').addEventListener('click', (e) => { const k = e.target.closest('.cif-tc-k'); if (!k || w.classList.contains('espera')) return; basVibraSeguro(8);
    if (k.hasAttribute('data-apaga')) { pares.pop(); pts(); return; }
    if (pares.length >= 4) return; pares.push([...k.dataset.par]); pts(); if (olhar) olhar(k);
    if (pares.length === 4) { const p = pares; setTimeout(() => fim(p), 140); } });
}

// a tela da trava, com o Cifrão: digital (o Android pede) ou senha de 4 números no teclado de pares
function nativoTrava(volta) { // volta(ok): quem saiu com a conta guardada e está entrando de novo (o plugin também chama aqui, passando um evento)
  const ao = typeof volta === 'function' ? volta : null;
  const P = nativoPl() || (typeof pfTravaPl === 'function' ? pfTravaPl() : null); if (!P) return;
  if (document.querySelector('.cif-trava')) { P.travaPronta().catch(() => {}); return; }
  const cfg = travaCfg(); const pin = cfg.modo === 'pin' && cfg.pin; const senha = cfg.modo === 'senha' && cfg.senha; const rosto = cfg.rosto;
  const nome = String((S.profile || (ao && contaLida()) || {}).nome || '').split(' ')[0];
  const w = document.createElement('div'); w.className = `cif-trava${pin ? ' pin' : ''}`; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'cif-tv-t');
  const subIni = pin ? 'Digite o seu código de 4 números.' : senha ? 'Digite a sua senha para ver os seus números.' : 'Confirme que é você para ver os seus números.';
  w.innerHTML = `<span class="cif-tv-luz" aria-hidden="true"><i></i><i></i></span>
    <span class="cif-tv-cif" aria-hidden="true"><span class="cifrao" data-sem-giro></span></span><span class="cif-tv-chao" aria-hidden="true"></span>
    <b id="cif-tv-t">${nome ? `Oi de novo, ${esc(nome)}` : 'Cifrão protegido'}</b><p id="cif-tv-d">${subIni}</p>
    ${pin ? `${travaTecladoHtml('pares')}<button type="button" class="cif-tv-lnk" data-esqueci>Esqueci o código</button>` : senha ? `<form class="cif-tv-sf" novalidate><input type="password" autocomplete="current-password" maxlength="64" aria-label="Senha" placeholder="Senha"><button type="submit" aria-label="Entrar">${icn('seta_d')}</button></form><button type="button" class="cif-tv-lnk" data-esqueci>Esqueci a senha</button>` : `<button type="button" class="cif-tv-bt">${rosto ? TRAVA_ROSTO_IC : TRAVA_DIGITAL_IC}Desbloquear</button>`}`;
  document.body.appendChild(w);
  const h = () => w.querySelector('.cifrao'); const C = window.Cifrao || {}; let fimIntro = null; const ex = (n) => { if (fimIntro) fimIntro(); try { C.expressao(h(), n); } catch (e) { /* sem mascote */ } };
  const tit = w.querySelector('#cif-tv-t'); const sub = w.querySelector('#cif-tv-d'); const bt = w.querySelector('.cif-tv-bt');
  const nervoso = (msg) => { w.classList.remove('erro'); void w.offsetWidth; w.classList.add('erro'); try { C.bravo(h(), true); } catch (e) { /* sem mascote */ } ex('nervoso'); basVibraSeguro(40); basSom('erro');
    tit.textContent = pin ? 'Código errado' : senha ? 'Senha errada' : 'Hmm, não reconheci'; sub.textContent = msg || (pin ? 'Confira os números e tente de novo.' : senha ? 'Confira e tente de novo.' : rosto ? 'Tente de novo com o Face ID ou o código do iPhone.' : 'Tente de novo com a digital ou a senha do celular.'); };
  const feliz = () => { w.classList.remove('erro'); w.classList.add('ok'); try { C.bravo(h(), false); } catch (e) { /* sem mascote */ } ex('feliz'); tit.textContent = nome ? `Tudo certo, ${nome}!` : 'Tudo certo!'; sub.textContent = 'Seus números estão aqui.'; basSom('cadeado');
    try { localStorage.removeItem('fp:travaErros'); } catch (e) { /* ok */ } S.pfTravaOk = true; P.travaLiberada().catch(() => {}); if (ao) ao(true); else { aberturaTalvez(true); if (abCifDaTrava(w)) return; } setTimeout(() => w.classList.add('sai'), 750); setTimeout(() => { w.remove(); if (!ao) aberturaTalvez(); }, 1400); };
  const pedir = () => { if (bt) bt.disabled = true; P.desbloquear().then((r) => { if (bt) bt.disabled = false; if (r && r.ok) feliz(); else if (!pin) nervoso(); }).catch(() => { if (bt) bt.disabled = false; }); };
  w._nervoso = () => nervoso();
  const esqueceu = () => { if (nativoPl()) return pedir(); if (ao) { w.remove(); return ao(false); } segurar({ ic: PF_IC.sair, t: 'Sair da conta?', sub: 'Para entrar sem a senha, você sai da conta e entra de novo com o seu e-mail.', seg: 'Segure para sair', fim: 'Até logo', tom: 'prata', fn: () => { travaSalvar(Object.assign(travaCfg(), { modo: 'off', pin: null, senha: null })); w.remove(); if (typeof sair === 'function') sair(true); } }); };
  if (ao) { const b = document.createElement('button'); b.type = 'button'; b.className = 'cif-tv-lnk'; b.textContent = 'Voltar'; b.onclick = () => { w.classList.add('sai'); setTimeout(() => w.remove(), 500); }; w.append(b); }
  if (senha) {
    const f = w.querySelector('.cif-tv-sf'); const inp = f.querySelector('input');
    f.addEventListener('submit', async (e) => { e.preventDefault(); if (await pfSenhaConfere(inp.value)) { feliz(); return; }
      let x = {}; try { x = JSON.parse(localStorage.getItem('fp:travaErros') || '{}'); } catch (er) { /* ok */ } x.n = (x.n || 0) + 1; if (x.n >= TRAVA_ERROS) { x.n = 0; x.ate = Date.now() + 30000; }
      try { localStorage.setItem('fp:travaErros', JSON.stringify(x)); } catch (er) { /* ok */ } inp.value = ''; nervoso(x.ate > Date.now() ? 'Muitas tentativas. Espere 30 segundos.' : ''); if (x.ate > Date.now()) { inp.disabled = true; setTimeout(() => { inp.disabled = false; }, x.ate - Date.now()); } });
    w.querySelector('[data-esqueci]').addEventListener('click', esqueceu);
  }
  if (bt) bt.addEventListener('click', pedir);
  if (pin) {
    // muitos erros seguidos: espera 30 s (contados mesmo se o app fechar), com o Cifrão emburrado
    const espera = () => { let n = 0; try { n = JSON.parse(localStorage.getItem('fp:travaErros') || '{}'); } catch (e) { /* ok */ } const fim = (n.ate || 0) - Date.now(); if (fim <= 0) { w.classList.remove('espera'); return false; }
      w.classList.add('espera'); sub.textContent = `Muitas tentativas. Tente de novo em ${Math.ceil(fim / 1000)} s.`; setTimeout(() => { if (!espera()) { sub.textContent = subIni; tit.textContent = 'Pode tentar de novo'; } }, 1000); return true; };
    travaTecladoLigar(w, async (pares) => {
      if (await travaConfere(pares)) { feliz(); return; }
      let e = {}; try { e = JSON.parse(localStorage.getItem('fp:travaErros') || '{}'); } catch (x) { /* ok */ } e.n = (e.n || 0) + 1; if (e.n >= TRAVA_ERROS) { e.n = 0; e.ate = Date.now() + 30000; }
      try { localStorage.setItem('fp:travaErros', JSON.stringify(e)); } catch (x) { /* ok */ }
      nervoso(e.ate > Date.now() ? '' : `Confira os números e tente de novo.${TRAVA_ERROS - e.n <= 2 ? ` Restam ${TRAVA_ERROS - e.n} tentativas.` : ''}`); w._tcLimpa(); espera();
    }, () => { ex('nao-olha'); }); // o Cifrão tapa os olhos para não ver a senha
    w.querySelector('[data-esqueci]').addEventListener('click', esqueceu); // esqueceu: no celular, a digital ou a senha do celular; no site, sair e entrar de novo
    espera();
  }
  const chegou = () => { const i = w.querySelector('.cif-tv-sf input'); if (i) i.focus(); if (!pin && !senha) pedir(); };
  const intro = !ao && travaPrimeira && performance.now() - travaT0 < 15e3 && !abCalmo(); travaPrimeira = false;
  if (intro) { travaIntro = true; fimIntro = abCifTrava(w, () => setTimeout(chegou, 350)); setTimeout(() => P.travaPronta().catch(() => {}), 120); return; }
  requestAnimationFrame(() => { w.classList.add('on'); setTimeout(() => P.travaPronta().catch(() => {}), 120); setTimeout(() => { ex('curioso'); chegou(); }, 650); });
}

// escolher a proteção (Perfil › Proteção ao abrir e o convite depois de entrar): digital, senha de 4 números ou nenhuma
async function nativoProtecao(convite) {
  const P = nativoPl(); if (!P || document.querySelector('.cif-pr')) return;
  let bio = { ok: false, dedo: false }; try { bio = await P.biometriaDisponivel(); } catch (e) { /* sem leitor */ }
  const c = travaCfg(); c.perguntou = true; travaSalvar(c);
  const rosto = bio.tipo === 'face'; const op = (m, ic, t, d, off) => `<button type="button" class="cif-pr-op${c.modo === m ? ' sel' : ''}" data-pr="${m}"${off ? ' disabled' : ''}><span class="cif-pr-ic">${ic}</span><span><b>${t}</b><small>${d}</small></span><i class="cif-pr-ck" aria-hidden="true"></i></button>`;
  const w = document.createElement('div'); w.className = 'cif-pr'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'cif-pr-t');
  w.innerHTML = `<div class="cif-pr-f"><span class="cif-pr-cif" aria-hidden="true"><span class="cifrao" data-sem-giro></span></span>
    <b id="cif-pr-t">${convite ? 'Proteger o Cifrão?' : 'Proteção ao abrir'}</b><p>Escolha como confirmar que é você ao abrir o app. Vale só para este celular.</p>
    <div class="cif-pr-ops">${op('digital', rosto ? TRAVA_ROSTO_IC : TRAVA_DIGITAL_IC, bio.dedo ? (rosto ? 'Face ID' : 'Digital') : 'Senha do celular', bio.ok ? (bio.dedo ? (rosto ? 'Rápido: é só olhar para o celular' : 'Rápido: é só encostar o dedo') : 'A mesma senha que desbloqueia o celular') : 'Este celular não tem bloqueio de tela', !bio.ok)}
      ${op('pin', TRAVA_PIN_IC, 'Senha de 4 números', 'Como no app do banco, com os números trocando de lugar')}
      ${op('off', TRAVA_OFF_IC, 'Sem proteção', 'O app abre direto')}</div>
    <button type="button" class="cif-pr-x" data-pr="fechar">${convite ? 'Agora não' : 'Fechar'}</button></div>`;
  document.body.appendChild(w); requestAnimationFrame(() => w.classList.add('on'));
  const fecha = () => { w.classList.remove('on'); setTimeout(() => w.remove(), 300); if (typeof render === 'function' && S.screen === 'app') render(); };
  const ok = (msg) => { fecha(); toast(msg); };
  // trocar ou tirar a proteção pede primeiro a confirmação de quem é (a atual)
  const confirma = async () => { const a = travaCfg(); if (a.modo === 'off') return true; if (a.modo === 'digital') { const r = await P.desbloquear().catch(() => null); return !!(r && r.ok); } return travaPinPedir('Digite a senha atual'); };
  w.addEventListener('click', async (e) => { const b = e.target.closest('[data-pr]'); if (e.target === w) return fecha(); if (!b || b.disabled) return; const m = b.dataset.pr;
    if (m === 'fechar') return fecha(); if (m === travaCfg().modo) return fecha();
    if (!(await confirma())) { toast('Não foi possível confirmar que é você.'); return; }
    if (m === 'off') { travaSalvar(Object.assign(travaCfg(), { modo: 'off', pin: null })); return ok('Proteção desligada.'); }
    if (m === 'digital') { const r = await P.desbloquear().catch(() => null); if (!(r && r.ok)) return; travaSalvar(Object.assign(travaCfg(), { modo: 'digital', pin: null, rosto })); return ok(bio.dedo ? `Pronto: o app vai pedir ${rosto ? 'o seu rosto' : 'a sua digital'}.` : 'Pronto: o app vai pedir a senha do celular.'); }
    const novo = await travaPinCriar(); if (!novo) return; travaSalvar(Object.assign(travaCfg(), { modo: 'pin', pin: novo })); ok('Pronto: o app vai pedir a sua senha de 4 números.'); });
}
// pede a senha de 4 números (teclado de pares) numa folha por cima; devolve true se acertou
function travaPinPedir(titulo) {
  return new Promise((res) => { const w = travaFolha(titulo, 'pares'); let erros = 0;
    travaTecladoLigar(w, async (pares) => { if (await travaConfere(pares)) { w._fecha(); res(true); return; } erros++; w._erro(erros >= 3 ? 'Senha errada. Se esqueceu, use a digital ou a senha do celular.' : 'Senha errada. Tente de novo.'); w._tcLimpa();
      if (erros >= 3) { w._fecha(); res(false); } });
    w._cancela = () => res(false); });
}
// cria a senha: digita e repete; devolve { sal, hash } ou null
function travaPinCriar() {
  return new Promise((res) => { const w = travaFolha('Crie uma senha de 4 números', 'cheio'); let primeira = null;
    travaTecladoLigar(w, async (pares) => { const pin = pares.map((p) => p[0]).join('');
      if (/^(\d)\1{3}$/.test(pin) || '0123456789'.includes(pin) || '9876543210'.includes(pin)) { w._erro('Muito fácil de adivinhar. Escolha outra.'); w._tcLimpa(); return; }
      if (!primeira) { primeira = pin; w._tit('Repita a senha'); w._tcLimpa(); return; }
      if (pin !== primeira) { primeira = null; w._erro('As senhas não bateram. Comece de novo.'); w._tit('Crie uma senha de 4 números'); w._tcLimpa(); return; }
      const sal = [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, '0')).join(''); w._fecha(); res({ sal, hash: await travaHash(pin, sal) }); });
    w._cancela = () => res(null); });
}
function travaFolha(titulo, tipo) {
  const w = document.createElement('div'); w.className = 'cif-pr cif-pf'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true');
  w.innerHTML = `<div class="cif-pr-f"><b class="cif-pf-t">${esc(titulo)}</b><p class="cif-pf-d">${tipo === 'pares' ? 'Toque no botão que tem cada número da sua senha.' : 'Evite datas e números em sequência.'}</p>${travaTecladoHtml(tipo)}<button type="button" class="cif-pr-x" data-pf-x>Cancelar</button></div>`;
  document.body.appendChild(w); requestAnimationFrame(() => w.classList.add('on'));
  w._fecha = () => { w.classList.remove('on'); setTimeout(() => w.remove(), 300); };
  w._tit = (t) => { w.querySelector('.cif-pf-t').textContent = t; };
  w._erro = (t) => { const d = w.querySelector('.cif-pf-d'); d.textContent = t; d.classList.add('erro'); const f = w.querySelector('.cif-pr-f'); f.classList.remove('treme'); void f.offsetWidth; f.classList.add('treme'); basVibraSeguro(40); };
  w.querySelector('[data-pf-x]').addEventListener('click', () => { w._fecha(); if (w._cancela) w._cancela(); });
  return w;
}

if (nativoPl()) {
  const P = nativoPl();
  if (nativoIos()) document.documentElement.classList.add('nativo-ios');
  // shortcut: a força vem só da duração pedida (até 10 ms leve, mais que isso média); afinar por ação se pedirem
  navigator.vibrate = (ms) => { const v = Array.isArray(ms) ? ms[0] : ms; if (v) P.vibrar({ forca: v > 10 ? 'media' : 'leve' }).catch(() => {}); return true; };
  // toque de seleção do sistema (o "tic"): ao tocar numa aba ou no Cifrão e a cada aba que a lente cruza no arraste
  const tic = () => P.vibrar({ forca: 'selecao' }).catch(() => {});
  document.addEventListener('click', (e) => { if (e.isTrusted && e.target.closest('#tabbar .bas-tabs button, .bas-ia-fab')) tic(); }, true);
  document.addEventListener('pointermove', (e) => { if (!e.target.closest || !e.target.closest('#tabbar')) return; const b = document.querySelector('#tabbar .bas-tabs button:is(.sob, [data-sob])'); if (b && b !== nativoSob) tic(); nativoSob = b; }, { passive: true });
  // atalhos (ícone, painel rápido, widget): iPhone manda o evento 'atalho'; Android e iPhone também abrem cifrao://abrir/<acao>
  const abre = (u) => { const m = /^cifrao:\/\/abrir\/(\w+)(?:\?(.*))?/.exec(u || ''); if (m) nativoAbrir(m[1], +(new URLSearchParams(m[2] || '').get('valor') || '').replace(',', '.') || 0); };
  const A = window.Capacitor.Plugins.App; if (A) { A.addListener('appUrlOpen', (e) => abre(e && e.url)); A.getLaunchUrl().then((r) => abre(r && r.url)).catch(() => {}); }
  P.addListener('atalho', (e) => nativoAbrir(e && e.acao)); if (P.atalhoPendente) P.atalhoPendente().then((r) => { if (r && r.acao) nativoAbrir(r.acao); }).catch(() => {});
  if (nativoIos()) P.addListener('print', () => setTimeout(ilmPrint, 900)); /* depois que a miniatura do sistema encolhe (ilha-mais.js) */ P.addListener('compartilhou', nativoRecebeu); P.compartilhado().then(nativoRecebeu).catch(() => {});
  let rolou = 0; let rolou2 = 0; const barras = () => { clearTimeout(rolou); clearTimeout(rolou2); rolou = setTimeout(nativoBarras, 120); rolou2 = setTimeout(nativoBarras, 900); }; // de novo depois das animações de entrada
  addEventListener('scroll', barras, { passive: true }); // o topo muda ao rolar
  new MutationObserver(barras).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-theme', 'data-screen', 'class'] }); // boas-vindas e login não passam pelo renderSide
  P.addListener('travar', nativoTrava); P.travaEstado().then((r) => { travaEspera = false; if (r && r.travado) nativoTrava(); else aberturaTalvez(); }).catch(() => { travaEspera = false; aberturaTalvez(); });
  P.addListener('travaFalhou', () => { const w = document.querySelector('.cif-trava'); if (w && w._nervoso) w._nervoso(); }); // cada dedo errado, na hora
}
