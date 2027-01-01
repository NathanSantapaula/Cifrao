/* Conectar outros apps sem sair da conversa (01/01/2027, referência do Nathan: o cartão "Connect your Google Calendar" do Monogram).
   Quem pede ("quero ver as minhas contas na agenda", "me manda o resumo por e-mail", "me avisa no celular") recebe um cartão com a logo, o que aquilo faz
   e um botão que faz na hora; a placa gira e vira o visto. cnxEntende(q) é puro (tests/acoes.test.js) e devolve 'agenda', 'gmail', 'avisos', 'varios' ou null.
   Só promete o que acontece: a agenda recebe um arquivo com as contas do ano (cxIcs), o resumo abre escrito no Gmail (pedido do Nathan), e os avisos pedem
   a permissão do celular. Nada sai sem o toque dela. O desenho é calmo como a referência: logo solta, sem placa, e botão neutro; a grade de placas
   brancas com botão azul foi recusada ("muito feio"). */
'use strict';
function cnxEntende(q) {
  const t = String(q || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/e-mail|g-?mail/g, 'email'), liga = /\b(conect\w+|integr\w+|sincroniz\w+|lig(a|ar|ue)|coloc\w+|bot(a|ar)|adicion\w+|pass(a|ar|e)|lev(a|ar|e)|p(oe|or)|joga\w*|mand(a|ar|e)|envi(a|ar|e)|export\w+)\b/.test(t), quer = liga || /\b(quero|queria|ver|mostr\w+|receb\w+|da (para|pra)|pode|consegue)\b/.test(t);
  // inglês, espanhol e francês, como a pessoa escreve (linguas.js não traduz estes pedidos)
  if (/^((please|can you|could you|i want to|quiero|je veux) )?(connect|link|sync|conecta|conectar|conecte|connecte|connecter|send|envia|enviame|mandame|envoie|envoie[ -]moi|turn on|activa|activar|active|activer)\b/.test(t)) { if (/\b(calendar|calendario|calendrier|agenda)\b/.test(t)) return 'agenda'; if (/\b(email|correo|courriel)\b/.test(t)) return 'gmail'; if (/\b(notifications?|notificaciones|avisos)\b/.test(t)) return 'avisos'; if (/\b(other|otras|otros|autres|outr[ao]s) (apps?|aplicaciones|applications|accounts|cuentas|comptes)\b/.test(t)) return 'varios'; }
  if (/\b(banco|cartao|nubank|itau|trocar|mudar|alterar|senha|login)\b/.test(t)) return null;
  if ((quer && /\b(agenda|google calend\w+|calendario (do|no) (celular|google|iphone|telefone))\b/.test(t)) || (liga && /\bcalend(ario|ar)\b/.test(t))) return 'agenda';
  if (quer && /\b(por|pelo|no|pro|para o|ao|meu|o|um) (meu )?email\b/.test(t) && !/\bqual\b/.test(t)) return 'gmail';
  if (/\b(conect\w+|lig(a|ar)|ativ(a|ar)|quero|receb\w+|mand(a|ar|e))\b.*\b(notificac\w+|avisos?)\b/.test(t) && !/\b(sobre|quais|ver|leia|ler)\b/.test(t)) return 'avisos';
  if (/\b(conect\w+|integr\w+)\b.*\b(apps?|aplicativos?|outr[ao]s contas)\b/.test(t) || /\bquais? (apps?|aplicativos?|conexoes)\b/.test(t)) return 'varios';
  return null;
}
if (typeof module !== 'undefined' && module.exports) module.exports = { cnxEntende };
else {
  const AP = {
    agenda: { n: 'Agenda', li: 'Contas e vencimentos', fala: 'As suas contas podem aparecer na agenda do celular, com um aviso um dia antes.', t: 'Conecte a sua agenda', d: () => { const n = cnxContas(); return n ? `${n === 1 ? 'A sua conta' : `As suas ${n} contas`} de todo mês, com aviso na véspera. Funciona no Google Agenda e no iPhone.` : 'Assim que você anotar uma conta de todo mês, ela vai para lá, com aviso na véspera.'; }, b: () => (cnxContas() ? 'Conectar' : 'Anotar uma conta'), ok: 'Agenda conectada', okd: 'As contas do ano foram para lá. Mudou alguma? É só mandar de novo.', de: 'Mandar de novo' },
    gmail: { n: 'Gmail', li: 'O resumo do mês', fala: 'Eu escrevo e você só confere: o resumo do mês e as contas que faltam, no seu Gmail.', t: 'Receba pelo Gmail', d: () => `O resumo de ${MES_LONGO[S.mes]} e o que falta pagar${S.profile.email ? `, para <b translate="no">${esc(S.profile.email)}</b>` : ''}.`, b: () => 'Abrir no Gmail', ok: 'Está no Gmail', okd: 'O e-mail abriu escrito. Falta só tocar em enviar.', de: 'Abrir de novo' },
    avisos: { ic: 'sino', n: 'Avisos do celular', li: 'Contas e limites', fala: 'Posso avisar antes de a conta vencer, mesmo com o app fechado.', t: 'Ligue os avisos', d: () => 'Contas a vencer, limite chegando no fim e o fechamento da semana.', b: () => 'Ligar avisos', ok: 'Avisos ligados', okd: 'Você escolhe quais em Avisos e sons.', de: 'Escolher avisos' },
  };
  const cnxContas = () => new Set(basContas(NOW_M).itens.map((c) => c.id)).size;
  const logo = (k) => (AP[k].ic ? icn(AP[k].ic) : cxLogo(k));
  const corpo = (s) => { const A = AP[s.app], ok = s.feito; return `<span class="cnx-p"><span class="f">${logo(s.app)}</span><span class="v">${icn('check')}</span></span><h4>${ok ? A.ok : A.t}</h4><p>${ok ? A.okd : A.d()}</p><button type="button" class="cnx-b" data-cnx="${s.app}">${ok ? A.de : A.b()}</button>${s.app === 'gmail' ? '<button type="button" class="cnx-o" data-cnx-outro>Usar outro app de e-mail</button>' : ''}`; };
  VV.conecta = { nome: 'Conectar um app', rot: 'Conexão', html(m, i) { const s = m.viva;
    return s.app === 'varios' ? `<section class="vv cnx varios" data-vv="${i}" aria-label="Apps para conectar">${Object.keys(AP).filter((k) => k !== 'avisos' || avisosPode()).map((k) => `<button type="button" class="cnx-li" data-cnx-ir="${k}"><i>${logo(k)}</i><span><b>${AP[k].n}</b><small>${AP[k].li}</small></span><em>${k === 'avisos' ? 'Ligar' : 'Conectar'}</em></button>`).join('')}<button type="button" class="cnx-li t" data-cnx-ir="mais"><span><b>Ver todos os apps</b></span>${icn('chev')}</button></section>` : `<section class="vv cnx${s.feito ? ' ok' : ''}" data-vv="${i}" aria-label="${AP[s.app].t}">${corpo(s)}</section>`; } };
  // chamado por iaEnviar antes das contas: devolve a mensagem ou null
  window.cnxResp = (q) => { const k = modoBasico() && S.plan ? cnxEntende(q) : null; if (!k) return null; if (k === 'avisos' && !avisosPode()) return null; return { ai: k === 'varios' ? 'Escolha com quem eu vou trabalhar.' : AP[k].fala, viva: { k: 'conecta', app: k } }; };
  const avisosPode = () => !!nativoPl() || typeof Notification !== 'undefined';
  const emailTexto = () => { const d = cxMes(S.mes), f = d.contas.itens.filter((c) => !c.pago); return `Resumo de ${d.nome} de ${d.ano}\n\nEntrou: ${cxR(d.ent)}\nSaiu: ${cxR(d.sai)}\nSobrou: ${cxR(d.sob)}\nInvestido: ${cxR(d.apl)}\n\nPara onde foi:\n${d.areas.slice(0, 6).map(([a, v]) => `- ${a}: ${cxR(v)}`).join('\n') || '- nenhum gasto anotado'}\n\nFalta pagar: ${cxR(d.contas.falta)}\n${f.slice(0, 15).map((c) => `- ${c.nome}: ${cxR(c.valor)}`).join('\n')}\n\nFeito no ${CFG.marca || 'Cifrão'}.`; };
  async function faz(app, b) {
    if (app === 'agenda') return cxFazer('agenda', b);
    if (app === 'gmail') { cxUsos().gmail = cxHoje(); touch('profile'); return cnxGmail(); }
    return avisosPede();
  }
  // o Gmail já escrito: no iPhone, o app pelo endereço dele; no Android, o app (ou o Gmail do navegador, se não houver); no computador, a janela de escrever
  const clica = (u) => { const a = document.createElement('a'); a.href = u; a.click(); return true; };
  const partes = () => [S.profile.email || '', `Meu resumo de ${MES_LONGO[S.mes]}`, emailTexto()].map(encodeURIComponent);
  window.cnxGmail = () => { const [para, tit, txt] = partes(), pl = anPlat(), web = `https://mail.google.com/mail/?view=cm&fs=1&to=${para}&su=${tit}&body=${txt}`;
    if (/^ios/.test(pl)) return clica(`googlegmail:///co?to=${para}&subject=${tit}&body=${txt}`);
    if (pl === 'android') return cnxEmail(); // no app das lojas o sistema abre o e-mail padrão, que no Android é o Gmail
    if (/^android/.test(pl)) return clica(`intent:${para}?subject=${tit}&body=${txt}#Intent;scheme=mailto;package=com.google.android.gm;S.browser_fallback_url=${encodeURIComponent(web)};end`);
    window.open(web, '_blank', 'noopener'); return true; };
  window.cnxEmail = () => { const [para, tit, txt] = partes(); return clica(`mailto:${para.replace('%40', '@')}?subject=${tit}&body=${txt}`); };
  document.addEventListener('click', async (e) => {
    if (e.target.closest('[data-cnx-outro]')) { basSom('toque'); return cnxEmail(); }
    const ir = e.target.closest('[data-cnx-ir]'), b = e.target.closest('[data-cnx]'); if (!ir && !b) return;
    if (ir) { const k = ir.dataset.cnxIr; basSom('toque'); if (k === 'mais') { S.cxSel = ''; return basAbrir('conexoes'); } return iaEnviar({ agenda: 'Conectar a minha agenda', gmail: 'Quero receber pelo Gmail', avisos: 'Ligar os avisos do celular' }[k]); }
    const sec = b.closest('.cnx'), m = iaEstado().msgs[+sec.dataset.vv], app = b.dataset.cnx; if (!m || !m.viva || b.disabled) return; if (app === 'agenda' && !cnxContas()) return basAbrir('conta'); if (app === 'avisos' && m.viva.feito) return basAbrir('config-not');
    basSom('toque'); basVibraSeguro(8); b.disabled = true; sec.classList.add('vai'); let ok = false; try { ok = await faz(app, b); } catch (er) { ok = false; } if (!sec.isConnected) { if (ok) m.viva.feito = true; return; } sec.classList.remove('vai'); b.disabled = false; if (!ok) return;
    m.viva.feito = true; iaHistGuardar(); sec.classList.add('ok'); basSom('conquista'); basVibraSeguro([10, 30, 14]); if (typeof basCifFaz === 'function') basCifFaz('feliz');
    const calmo = iaRapido(), tr = [sec.querySelector('h4'), sec.querySelector('p'), b], T = AP[app], novo = [T.ok, T.okd, T.de]; tr.forEach((el, i) => { const poe = () => { el.textContent = novo[i]; }; if (calmo) return poe(); const a = el.animate([{ opacity: 1, filter: 'blur(0)' }, { opacity: 0, filter: 'blur(5px)' }], { duration: 170, delay: i * 40, fill: 'forwards' }); a.onfinish = () => { poe(); a.cancel(); el.animate([{ opacity: 0, filter: 'blur(5px)', transform: 'translateY(7px)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2, .8, .2, 1)' }); }; }); });
}
