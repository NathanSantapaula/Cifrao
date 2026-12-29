/* Perfil do App, refeito (dez/2026, referências do Nathan): o topo com a foto fica; embaixo, listas agrupadas no jeito
   Ajustes do iPhone. Lista curta desde 26/12/2026: quatro grupos sem título, só o nome e o valor de agora à direita. Segurança, Backup (cópia, extrato,
   restaurar e recomeçar) e Indicar reúnem o que antes eram linhas soltas; suporte e feedback moram no "?" (ajuda.js).
   Telas próprias: bloqueio do app (código, senha escrita, Face ID/digital), plano, cancelar, feedback, exportar, indicar,
   instituições com busca e a verificação em duas etapas. Classes CSS com o prefixo pp- (perfil.css). */

// ícones em dois tons (a peça .s fica mais clara), pintados na cor da marca dentro do quadrado
const pfI = (d) => `<svg class="pp-i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const PF_IC = {
  user: pfI('<circle cx="12" cy="7.6" r="4.1"/><path class="s" d="M3.8 20.2c0-4.1 3.7-6.7 8.2-6.7s8.2 2.6 8.2 6.7v.6H3.8z"/>'),
  familia: pfI('<circle cx="9" cy="7.8" r="3.3"/><path d="M2.4 19.4c0-3.5 3-5.7 6.6-5.7s6.6 2.2 6.6 5.7v.6H2.4z"/><circle class="s" cx="17.2" cy="9" r="2.7"/><path class="s" d="M15.7 13.7c3.5-.4 6.3 1.5 6.3 4.9v1.4h-4.6c0-2.5-.5-4.6-1.7-6.3z"/>'),
  perfil: pfI('<rect class="s" x="3" y="12.5" width="4.6" height="8.5" rx="1.6"/><rect class="s" x="9.7" y="8" width="4.6" height="13" rx="1.6"/><rect x="16.4" y="3" width="4.6" height="18" rx="1.6"/>'),
  plano: pfI('<circle class="s" cx="12" cy="12" r="9.2"/><circle cx="12" cy="12" r="5.6"/><circle class="s" cx="12" cy="12" r="2"/>'),
  raio: pfI('<path d="M13.6 2 4.8 13.6h6.3L10.2 22l9-12.1h-6.4z"/>'),
  barra: pfI('<rect class="s" x="3" y="3.5" width="18" height="17" rx="4.5"/><rect x="5.5" y="14.2" width="13" height="3.8" rx="1.9"/>'),
  aparencia: pfI('<path class="s" d="M12 2.8a9.2 9.2 0 0 0 0 18.4c1.5 0 2.1-1 1.7-2.3-.5-1.3.4-2.4 1.8-2.4h2.7a3 3 0 0 0 3-3c0-5.6-4-10.7-9.2-10.7z"/><circle cx="7.4" cy="11.2" r="1.7"/><circle cx="9.8" cy="6.9" r="1.7"/><circle cx="14.6" cy="6.9" r="1.7"/>'),
  icone: pfI('<rect x="3" y="3" width="8" height="8" rx="2.6"/><rect class="s" x="13" y="3" width="8" height="8" rx="2.6"/><rect class="s" x="3" y="13" width="8" height="8" rx="2.6"/><rect class="s" x="13" y="13" width="8" height="8" rx="2.6"/>'),
  idioma: pfI('<circle class="s" cx="12" cy="12" r="9.2"/><path d="M12 2.8c2.6 2.7 3.9 5.8 3.9 9.2s-1.3 6.5-3.9 9.2c-2.6-2.7-3.9-5.8-3.9-9.2s1.3-6.5 3.9-9.2zM3.2 10.9h17.6v2.2H3.2z"/>'),
  notif: pfI('<path d="M12 2.8a6.2 6.2 0 0 0-6.2 6.2v3.6L4.2 16.3h15.6l-1.6-3.7V9A6.2 6.2 0 0 0 12 2.8z"/><path class="s" d="M9.3 18h5.4a2.7 2.7 0 0 1-5.4 0z"/>'),
  banco: pfI('<path d="M12 2.4 2.8 7.1v2.2h18.4V7.1z"/><path class="s" d="M5 10.6h2.8v7H5zM10.6 10.6h2.8v7h-2.8zM16.2 10.6H19v7h-2.8z"/><rect x="2.8" y="18.6" width="18.4" height="2.8" rx="1.1"/>'),
  outras: pfI('<path d="M12 2.6c.7 4.8 2.5 6.6 7.3 7.3-4.8.7-6.6 2.5-7.3 7.3-.7-4.8-2.5-6.6-7.3-7.3 4.8-.7 6.6-2.5 7.3-7.3z"/><path class="s" d="M18.6 14.6c.3 2.1 1.1 2.9 3.2 3.2-2.1.3-2.9 1.1-3.2 3.2-.3-2.1-1.1-2.9-3.2-3.2 2.1-.3 2.9-1.1 3.2-3.2z"/>'),
  sons: pfI('<path class="s" d="M4 9.2h3.6L12.6 5v14l-5-4.2H4z"/><path d="M15.4 8.6a4.8 4.8 0 0 1 0 6.8l1.4 1.4a6.8 6.8 0 0 0 0-9.6zM18.2 5.8a8.8 8.8 0 0 1 0 12.4l1.4 1.4a10.8 10.8 0 0 0 0-15.2z"/>'),
  beta: pfI('<path class="s" d="M9.2 3.4h5.6v5.4l5.1 9.2A2.2 2.2 0 0 1 18 21.3H6a2.2 2.2 0 0 1-1.9-3.3l5.1-9.2z"/><path d="M6.7 14.2h10.6l2.6 3.8A2.2 2.2 0 0 1 18 21.3H6a2.2 2.2 0 0 1-1.9-3.3z"/><rect x="7.8" y="2" width="8.4" height="2.4" rx="1.2"/>'),
  cadeado: pfI('<path class="s" d="M7.3 10.4V7.6a4.7 4.7 0 0 1 9.4 0v2.8h-2.4V7.6a2.3 2.3 0 0 0-4.6 0v2.8z"/><rect x="4.4" y="10.2" width="15.2" height="11.2" rx="3.2"/>'),
  escudo: pfI('<path class="s" d="M12 2.4 4.4 5.5v6.1c0 4.7 3.1 8.5 7.6 10 4.5-1.5 7.6-5.3 7.6-10V5.5z"/><path d="m10.8 15.6-3.3-3.3 1.6-1.6 1.7 1.7 4.1-4.1 1.6 1.6z"/>'),
  privacidade: pfI('<path d="M12 2.4 4.4 5.5v6.1c0 4.7 3.1 8.5 7.6 10z"/><path class="s" d="M12 2.4v19.6c4.5-1.5 7.6-5.3 7.6-10V5.5z"/>'),
  coroa: pfI('<path d="M2.8 7.2 7.6 11 12 4.3 16.4 11l4.8-3.8-1.6 10.6H4.4z"/><rect class="s" x="4.4" y="19" width="15.2" height="2.6" rx="1.3"/>'),
  ciclo: pfI('<path d="M12 3.6a8.4 8.4 0 0 1 7.6 4.9h2.2l-3.4 4.3-3.4-4.3h2a5.8 5.8 0 0 0-10.5 1.1l-2.5-.8A8.4 8.4 0 0 1 12 3.6z"/><path class="s" d="M12 20.4a8.4 8.4 0 0 1-7.6-4.9H2.2l3.4-4.3 3.4 4.3H7a5.8 5.8 0 0 0 10.5-1.1l2.5.8a8.4 8.4 0 0 1-8 5.2z"/>'),
  xcirc: pfI('<circle class="s" cx="12" cy="12" r="9.4"/><path d="m8.5 7 3.5 3.5L15.5 7 17 8.5 13.5 12l3.5 3.5-1.5 1.5-3.5-3.5L8.5 17 7 15.5l3.5-3.5L7 8.5z"/>'),
  novidades: pfI('<path d="m11 3.2 2.6 5.4 5.9.8-4.3 4.1 1 5.9L11 16.6l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/><path class="s" d="M19.4 2.4c.3 1.6.9 2.2 2.5 2.5-1.6.3-2.2.9-2.5 2.5-.3-1.6-.9-2.2-2.5-2.5 1.6-.3 2.2-.9 2.5-2.5z"/>'),
  suporte: pfI('<path class="s" d="M12 3.3c-5.1 0-9.2 3.5-9.2 7.9 0 2.3 1.2 4.4 3.1 5.9l-.8 4 4.4-2.3c.8.2 1.6.3 2.5.3 5.1 0 9.2-3.5 9.2-7.9S17.1 3.3 12 3.3z"/><circle cx="8" cy="11.2" r="1.4"/><circle cx="12" cy="11.2" r="1.4"/><circle cx="16" cy="11.2" r="1.4"/>'),
  feedback: pfI('<path class="s" d="M5 3.4h14A2.6 2.6 0 0 1 21.6 6v9a2.6 2.6 0 0 1-2.6 2.6h-7L6.9 21.2v-3.6H5A2.6 2.6 0 0 1 2.4 15V6A2.6 2.6 0 0 1 5 3.4z"/><rect x="6.5" y="7.8" width="11" height="2.1" rx="1.05"/><rect x="6.5" y="11.4" width="7" height="2.1" rx="1.05"/>'),
  termos: pfI('<path class="s" d="M6.6 2.4h7.6l5.2 5.2v11.8a2.6 2.6 0 0 1-2.6 2.6H6.6A2.6 2.6 0 0 1 4 19.4V5a2.6 2.6 0 0 1 2.6-2.6z"/><rect x="7.4" y="7" width="4.8" height="2" rx="1"/><rect x="7.4" y="11" width="9.2" height="2" rx="1"/><rect x="7.4" y="15" width="9.2" height="2" rx="1"/>'),
  baixar: pfI('<path class="s" d="M2.8 14.3h4.8l1.6 2.6h5.6l1.6-2.6h4.8V19a2.6 2.6 0 0 1-2.6 2.6H5.4A2.6 2.6 0 0 1 2.8 19z"/><path d="M10.7 2.4h2.6v7.5l2.7-2.7 1.8 1.8-5.8 5.8-5.8-5.8L8 7.2l2.7 2.7z"/>'),
  presente: pfI('<rect class="s" x="3.6" y="11.2" width="16.8" height="10" rx="2.2"/><rect x="2.4" y="7.4" width="19.2" height="4.6" rx="1.6"/><rect x="10.8" y="7.4" width="2.4" height="13.8"/><path d="M12 7.4C10 3.9 6.4 3.4 6.4 5.7c0 1.7 3.1 1.7 5.6 1.7zm0 0c2-3.5 5.6-4 5.6-1.7 0 1.7-3.1 1.7-5.6 1.7z"/>'),
  megafone: pfI('<path d="M2.6 9.3h4.2L17.2 3.8v16.4L6.8 14.7H2.6z"/><path class="s" d="M5.8 15.2h3.6l1.1 5.6H7.3zM19.2 9a3.2 3.2 0 0 1 0 6z"/>'),
  exportar: pfI('<path class="s" d="M2.8 14.3h4.8l1.6 2.6h5.6l1.6-2.6h4.8V19a2.6 2.6 0 0 1-2.6 2.6H5.4A2.6 2.6 0 0 1 2.8 19z"/><path d="M13.3 14.6h-2.6V7.1L8 9.8 6.2 8 12 2.2 17.8 8 16 9.8l-2.7-2.7z"/>'),
  sair: pfI('<path class="s" d="M10.2 2.8h7.4A2.6 2.6 0 0 1 20.2 5.4v13.2a2.6 2.6 0 0 1-2.6 2.6h-7.4z"/><path d="M9 7.2 3.8 12 9 16.8v-3.3h7.2v-3H9z"/>'),
  recomecar: pfI('<path class="s" d="M12 3.6a8.4 8.4 0 1 1-8 5.8l2.5.8A5.8 5.8 0 1 0 12 6.2z"/><path d="M12 .9v8.3L6.6 5.1z"/>'),
  lixo: pfI('<path class="s" d="M5.8 8h12.4l-1 12.6a1.9 1.9 0 0 1-1.9 1.6H8.7a1.9 1.9 0 0 1-1.9-1.6z"/><path d="M3.8 4.8h16.4v2.4H3.8zM9.4 2.6h5.2v2.2H9.4z"/>'),
  email: pfI('<rect class="s" x="2.4" y="4.8" width="19.2" height="14.4" rx="2.8"/><path d="M2.9 6.9 12 13l9.1-6.1v2.6L12 15.6 2.9 9.5z"/>'),
  tel: pfI('<path class="s" d="M7.2 2.6h3l1.4 4.6-2.1 1.6a11.3 11.3 0 0 0 5.7 5.7l1.6-2.1 4.6 1.4v3a2.6 2.6 0 0 1-2.8 2.6A16.6 16.6 0 0 1 4.6 5.4a2.6 2.6 0 0 1 2.6-2.8z"/><path d="M15 2.6a6.6 6.6 0 0 1 6.4 6.4h-2.4a4.2 4.2 0 0 0-4-4z"/>'),
  tag: pfI('<path class="s" d="M3 3h8.3l9.9 9.9-8.3 8.3L3 11.3z"/><circle cx="7.6" cy="7.6" r="1.9"/>'),
  pasta: pfI('<rect class="s" x="2.4" y="6.8" width="19.2" height="13.4" rx="2.6"/><path d="M8.8 6.8V5.4A1.6 1.6 0 0 1 10.4 3.8h3.2a1.6 1.6 0 0 1 1.6 1.6v1.4h-2V5.8h-2.4v1z"/><rect x="2.4" y="11.6" width="19.2" height="2.2"/>'),
  pino: pfI('<path class="s" d="M12 2.4a7.2 7.2 0 0 0-7.2 7.2c0 5.2 7.2 12 7.2 12s7.2-6.8 7.2-12A7.2 7.2 0 0 0 12 2.4z"/><circle cx="12" cy="9.6" r="2.9"/>'),
  calendario: pfI('<rect class="s" x="3" y="4.4" width="18" height="16.8" rx="3"/><rect x="3" y="4.4" width="18" height="5.2" rx="2.4"/><rect x="6.8" y="2.4" width="2.2" height="4.2" rx="1.1"/><rect x="15" y="2.4" width="2.2" height="4.2" rx="1.1"/>'),
  moedas: pfI('<ellipse cx="12" cy="6.6" rx="7.6" ry="3.6"/><path class="s" d="M4.4 6.6v4.6c0 2 3.4 3.6 7.6 3.6s7.6-1.6 7.6-3.6V6.6c0 2-3.4 3.6-7.6 3.6S4.4 8.6 4.4 6.6z"/><path d="M4.4 13v4.4c0 2 3.4 3.6 7.6 3.6s7.6-1.6 7.6-3.6V13c0 2-3.4 3.6-7.6 3.6S4.4 15 4.4 13z"/>'),
  pizza: pfI('<path class="s" d="M10.8 3.2A9 9 0 1 0 20.8 13.2h-10z"/><path d="M13.2 1.9v9h9a9 9 0 0 0-9-9z"/>'),
  sobe: pfI('<path class="s" d="M2.8 20.4h18.4v1.8H2.8z"/><path d="m3.4 15.7 5.3-5.3 3.6 3.6 5.2-5.2h-2.7V6.6h6v6h-2.2V9.9l-6.3 6.3-3.6-3.6-3.7 3.7z"/>'),
  copiar: pfI('<rect class="s" x="3" y="3" width="12.4" height="12.4" rx="3"/><rect x="8.6" y="8.6" width="12.4" height="12.4" rx="3"/>'),
  partilhar: pfI('<path class="s" d="M4.4 11.4h3v7.6h9.2v-7.6h3v8.4a2.4 2.4 0 0 1-2.4 2.4H6.8a2.4 2.4 0 0 1-2.4-2.4z"/><path d="M10.7 15.2V6.8L8 9.5 6.2 7.7 12 1.9l5.8 5.8L16 9.5l-2.7-2.7v8.4z"/>'),
  info: pfI('<circle class="s" cx="12" cy="12" r="9.4"/><rect x="10.8" y="10.4" width="2.4" height="7" rx="1.2"/><circle cx="12" cy="7.4" r="1.5"/>'),
  busca: pfI('<circle class="s" cx="10.6" cy="10.6" r="7.4"/><path d="m15.6 17.4 1.8-1.8 4.8 4.8-1.8 1.8z"/>')
};
const PF_CHEV = icn('chev', 'pp-chev');

// peças: grupo (título fora do cartão) e linha (quadrado com o ícone, nome, valor embaixo, seta ou o que vier à direita)
const pfG = (titulo, linhas, cls) => (linhas.filter(Boolean).length ? `<section class="pp-g${cls ? ' ' + cls : ''}">${titulo ? `<h2 class="pp-gh">${titulo}</h2>` : ''}<ul class="card pp-l">${linhas.filter(Boolean).join('')}</ul></section>` : '');
function pfLi(attrs, icone, nome, sub, dir, cls) {
  const tag = attrs ? 'button' : 'div';
  return `<li><${tag} class="pp-li${cls ? ' ' + cls : ''}"${attrs ? ' ' + attrs : ''}${tag === 'button' ? ' type="button"' : ''}><span class="pp-ic" aria-hidden="true">${icone}</span><span class="pp-nm"><b>${nome}</b>${sub ? `<small>${sub}</small>` : ''}</span>${dir == null ? (attrs ? PF_CHEV : '') : dir}</${tag}></li>`;
}
const pfDet = (titulo, corpo, extra) => basDet(titulo, `<div class="pp">${corpo}</div>`, extra, true);
const pfQtd = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

/* ---------- a aba Perfil ---------- */
function basPerfil() {
  const p = S.profile, c = basCf();
  const pi = p.perfilInvestidor && E.PERFIS[p.perfilInvestidor.resultado];
  const fam = typeof famAtiva === 'function' && famAtiva() ? famMembros() : null;
  const of = (p.pluggyItens || []).length;
  // topo (fica igual): fechar, avisos, dúvidas, a foto com a câmera, a bolha do globo e o nome
  const topo = `<div class="bas-gt-bg bas-pf-bg"><header class="bas-pf-h"><button class="bas-circ bas-pf-volta" data-act="bas-aba" data-v="${esc(S.basAbaAntes || 'inicio')}" aria-label="Fechar">${I.x}</button><span class="bas-pf-hr"><button class="bas-circ bas-pf-sino${basAvisosNovos() ? ' toca' : ''}" ${basIr('avisos-tela')} aria-label="Avisos${basAvisosNovos() ? `: ${basAvisosNovos()} novos` : ''}">${I_IA_SINO}${basAvisosNovos() ? '<i class="bas-iax-pt"></i>' : ''}</button><button class="bas-circ bas-pf-duv" ${basIr('duvidas')} aria-label="Dúvidas">?</button></span></header>
    <div class="bas-pf-eu"><div class="bas-pf-av abre"><span class="bas-pf-foto">${avatarHtml(p)}</span><label class="bas-pf-pen" for="av-file" aria-label="Trocar a foto de perfil">${I_CAM}</label><span class="bas-pf-bo">${basPfBolhas()}</span></div><input id="av-file" type="file" accept="image/jpeg,image/png,image/webp" hidden>
      <b>${esc(p.nome || 'Você')}</b>${p.email ? `<small>${esc(p.email)}</small>` : ''}</div></div>`;

  // a lista curta (26/12/2026): só o nome e, à direita, o valor de agora. O que é do mesmo assunto mora na tela de dentro
  const L = (attrs, icone, nome, val) => pfLi(attrs, icone, nome, '', val ? `${/^</.test(val) ? val : `<span class="pp-val">${val}</span>`}${PF_CHEV}` : null);
  const T = travaCfg(), ped = pendente(), nAv = c.push && !avisosNega() ? Object.values(c.avisos).filter(Boolean).length : 0;
  const listas = [
    [L(basIr('perfil'), PF_IC.user, 'Dados pessoais'), L(basIr('perfil-inv'), PF_IC.perfil, 'Perfil de investidor', pi ? esc(pi.nome) : '<span class="pp-val pp-dest">Descobrir</span>'),
      temRecurso('familia') || planoAtual() !== 'completo' ? L(basIr('familia'), PF_IC.familia, 'Família', fam ? `<span class="fam-pf-avs">${fam.slice(0, 3).map((m) => famAv(m, 'mini')).join('')}</span>` : '') : '',
      L(basIr('planejamento'), PF_IC.plano, 'Planejamento')],
    [L(basIr('pf-perso'), PF_IC.aparencia, 'Personalização'), L(basIr('pf-conexoes'), PF_IC.banco, 'Conexões', of ? pfQtd(of, 'banco', 'bancos') : ''),
      L(basIr('config-not'), PF_IC.notif, 'Avisos e sons', nAv ? pfQtd(nAv, 'ligado', 'ligados') : 'Pausados'),
      L(basIr('config-id'), PF_IC.idioma, 'País e idioma', `<span class="pp-val" translate="no">${esc(((IDIOMAS.find((x) => x[0] === idiomaAtual()) || IDIOMAS[0])[1]).replace(/\s*\(.*\)/, ''))}</span>`)],
    [L(basIr('pf-plano'), PF_IC.coroa, 'Plano', ped ? '<span class="pp-val pp-dest">Falta concluir</span>' : esc(tgAtivo() ? `Teste até ${tgAte()}` : nomePlano(planoAtual()))),
      L(basIr('pf-seg'), PF_IC.escudo, 'Segurança', T.modo === 'off' ? '' : esc(travaNome())), L(basIr('pf-backup'), PF_IC.baixar, 'Backup'), L('data-act="pf-doc" data-v="termos"', PF_IC.termos, 'Termos e privacidade')],
    [S.isAdmin && Store.mode === 'cloud' ? L(basIr('clientes'), PF_IC.familia, 'Clientes', (S.rcd || []).length ? `<span class="pp-val pp-dest">${S.rcd.length} esperando</span>` : '') : '',
      L(basIr('novidades'), PF_IC.novidades, 'Novidades'), L(basIr('pf-indicar'), PF_IC.presente, pfParceiroOn() ? 'Indicar e ser parceiro' : 'Indicar'), avalPl() && avalLoja() ? L('data-act="pf-avaliar"', icn('estrela'), 'Avaliar na loja') : '']
  ].map((x, i) => pfG(['Conta', 'Preferências', 'Assinatura e segurança', 'Sobre o app'][i], x)).join('');
  const pe = `<div class="pp-sai"><button type="button" data-act="bas-sair">Sair</button><button type="button" class="x" data-act="bas-excluir-conta">Excluir conta</button></div>
    <div class="pp-beta"><small>Versão ${esc(pfVersao())}</small><span>Recursos beta</span>${basCfSw('pf-beta', !!p.prefs.beta, 'Recursos beta')}</div>`;
  return `<div class="bas-pg bas-pg-p">${topo}<div class="bas-gt-folha bas-pf-folha pp">${ppgPerfilHtml()}${listas}${pe}</div></div>`;
}

// número da versão: o mesmo ?v= dos arquivos (20261229z vira 2026.12.29 z)
const pfVersao = () => { const s = document.querySelector('script[src*="app.js?v="]'); const v = s ? (s.getAttribute('src').split('v=')[1] || '') : ''; const m = v.match(/^(\d{4})(\d{2})(\d{2})([a-z]*)$/); return m ? `${m[1]}.${m[2]}.${m[3]}${m[4] ? ` (${m[4]})` : ''}` : v || '–'; };
const pfOndeAssina = () => (typeof naLoja === 'function' && naLoja() ? (window.Capacitor.getPlatform() === 'ios' ? 'Renovação e cancelamento na App Store' : 'Renovação e cancelamento no Google Play') : (S.assinatura && /^mp/.test(S.assinatura.origem || '') ? 'Renovação e cancelamento no Mercado Pago' : `Renovação com o ${primeiroNome()}`));

/* ---------- 5. indicar ---------- */
// código da pessoa: 6 letras tiradas do id da conta (sempre o mesmo), sem letras que se confundem
const pfCodigo = () => { const base = String((S.user && S.user.id) || S.profile.email || S.profile.nome || 'cifrao'); let h = 2166136261; for (const ch of base) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < 6; i++) { s += A[h % A.length]; h = Math.floor(h / A.length) || (h ^ 0x9e3779b9) >>> 0; } return s; };
const pfIndLink = () => `${CFG.siteUrl || location.origin + location.pathname}?ind=${pfCodigo()}`;
// a recompensa só aparece com CFG.indicacao = { amigos, meses } (decisão do Nathan): sem ela, o cartão convida sem prometer nada
// Personalização (escolha do Nathan, 26/12/2026): o Cifrão grande saindo do cartão, com peças para vestir ali mesmo, e o resto em cartões simples
// com a prévia de agora: tocar abre a tela de cada um. A roda das cores, a barra que mexia ali e o leque de ícones foram recusados
function pzPecas() { // até três peças que ela já tem: a que está em uso ou a primeira liberada de cada lugar
  const o = cifOpcoes(), P = premTodos(), livre = (x) => !P[x[1]] || P[x[1]].ok, de = (k) => PC_ITENS.filter((x) => x[0] === k && x[1] && livre(x));
  const um = ['chapeu', 'gravata', 'orbita'].map((k) => de(k).find((x) => x[1] === o[k]) || de(k)[0]).filter(Boolean);
  return um.concat(de('olhos')).slice(0, 3).map(([k, v, n, g]) => `<button type="button" data-act="pf-pz-veste" data-k="${k}" data-v="${v}" data-g="${g}" aria-pressed="${o[k] === v}" aria-label="${esc(n)}"><img src="${pcImg(v)}" alt="" width="46" height="46"></button>`).join('');
}
function basTelaPerso() {
  const c = basCf(), noite = basEscuro(), ic = BAS_ICONES.find((x) => x.id === (S.basIcone || '')) || BAS_ICONES[0];
  // a prévia fica fora do botão (que cobre o cartão inteiro), porque a barra de verdade tem os botões dela
  const tile = (attrs, prev, nome, sub, cls) => `<div class="card pp-pz${cls ? ' ' + cls : ''}"><span class="pp-pz-pv" aria-hidden="true" inert>${prev}</span><button type="button" class="pp-pz-t" ${attrs}><b>${nome}</b><small>${sub}</small></button></div>`;
  const cores = `<span class="pp-pz-ap"><i class="bas-ap-cor pp-pz-topo" data-c="${esc(c.topo)}"></i><span class="pp-pz-aa">Aa</span><span class="pp-pz-sol">${noite ? I_CF.lua : I_CF.sol}</span></span>`;
  return pfDet('Personalização', `<div class="pz">
    <section class="pz-cif" data-glass-skip><i class="ch" aria-hidden="true"></i><span class="cifrao" data-sem-aviso></span><div class="pz-pcs">${pzPecas()}</div>
      <div class="pz-h"><h2>Seu Cifrão</h2><button type="button" class="pz-ir" ${basIr('config-cif')} aria-label="Seu Cifrão: todas as peças"><span>Peças</span>${PF_CHEV}</button></div></section>
    <div class="pp-pz-g">${tile(basIr('config-barra'), basBarraPrevia(), 'Barra', esc(basBarraResumo()), 'nb')}
      ${tile(basIr('config-ap'), cores, 'Aparência', `${noite ? 'Escuro' : 'Claro'} · ${c.topo === 'azul' && document.documentElement.dataset.mono ? 'Sua cor' : esc(basTopoNome(c.topo, true))}`)}
      ${tile('data-act="bas-icone"', `<img class="pp-pz-icon" src="${esc(ic.img)}" alt="">`, 'Ícone do app', esc(basIconeNome()))}</div></div>`);
}
// Conexões: o que liga o Cifrão ao resto, cada uma num cartão com o estado e quem está ligado
function basTelaConexoesPf() {
  const p = S.profile; const its = p.pluggyItens || []; const cloud = Store.mode === 'cloud'; const pode = temRecurso('open_finance') || !cloud;
  const usos = Object.keys(p.conexoes || {}).length; const cap = typeof anLigado === 'function' && anLigado(); const capN = typeof capLista === 'function' ? capLista().length : 0;
  const ativos = (its.length ? 1 : 0) + (usos ? 1 : 0) + (cap ? 1 : 0);
  const ic = (BAS_ICONES.find((x) => x.id === (S.basIcone || '')) || BAS_ICONES[0]);
  const orb = ['agenda', 'drive', 'planilhas', 'chatgpt', 'claude', 'docs'];
  const hero = `<div class="pp-cx-hero" aria-hidden="true"><span class="pp-cx-aro a1"></span><span class="pp-cx-aro a2"></span>
    <img class="pp-cx-app" src="${esc(ic.img)}" alt="">${orb.map((k, n) => `<i class="pp-cx-o o${n}">${cxLogo(k)}</i>`).join('')}</div>
    <div class="pp-cx-tt"><b>${ativos ? `${ativos} de 3 conexões ativas` : 'Nada conectado ainda'}</b><small>O que o ${esc(CFG.marca || 'Cifrão')} busca sozinho para você</small></div>`;
  const pill = (on, t) => `<span class="pp-cx-st${on ? ' on' : ''}">${t}</span>`;
  const card = (attrs, icone, nome, st, desc, pe) => `<button type="button" class="card pp-cx" ${attrs}><span class="pp-cx-h"><span class="pp-ic" aria-hidden="true">${icone}</span><b>${nome}</b>${st}${PF_CHEV}</span><small>${desc}</small>${pe ? `<span class="pp-cx-pe">${pe}</span>` : ''}</button>`;
  const bancos = its.map((x) => x.inst).filter(Boolean);
  return pfDet('Conexões', `${hero}
    ${card(pode ? basIr('contas') : 'data-act="upgrade" data-plano="investidor"', PF_IC.banco, 'Open Finance', pode ? pill(its.length, its.length ? `${its.length} ${its.length === 1 ? 'banco' : 'bancos'}` : 'Desligado') : pill(false, esc(nomePlano('investidor'))), its.length ? 'Gastos, saldos e investimentos chegam sozinhos dos seus bancos.' : 'Conecte seus bancos e os gastos chegam sozinhos, sem digitar.', bancos.length ? `<span class="pp-insts">${bancos.slice(0, 5).map((k) => instIcone(k)).join('')}</span>` : '')}
    ${card(basIr('conexoes'), PF_IC.outras, 'Outras contas', pill(usos, usos ? `${usos} em uso` : 'Escolher'), 'Agenda, Drive, Planilhas, Docs, ChatGPT e Claude trabalhando junto.', `<span class="pp-cx-apps">${orb.map((k) => `<i>${cxLogo(k)}</i>`).join('')}</span>`)}
    ${card(basIr('anotar'), PF_IC.raio, 'Anotar gastos', pill(cap, capN ? `${capN} a confirmar` : cap ? 'Ligado' : 'Desligado'), 'Comprou, o aviso do banco vira gasto anotado. Você só confirma.')}
    <p class="pp-nota">${I.lock || ''} Nada sai do ${esc(CFG.marca || 'Cifrão')} sem o seu toque.</p>`);
}
const pfIndMsg = () => `Estou usando o ${CFG.marca || 'Cifrão'} para organizar o meu dinheiro. Entra pelo meu link:`;
// a tela do convite: os dois juntos, a mensagem que vai sair e um botão. Prêmio só com CFG.indicacao ligada
function basTelaIndicar() {
  const R = CFG.indicacao && +CFG.indicacao.amigos > 0 ? CFG.indicacao : null, n = (S.profile.indicacoes || []).length, falta = R ? Math.max(0, +R.amigos - n) : 0, meses = R && `${+R.meses} ${+R.meses === 1 ? 'mês grátis' : 'meses grátis'}`;
  const passos = [['Mande o seu link', 'Ele já leva o seu código.'], ['Seu amigo cria a conta', 'No app ou no site.'], R ? ['Ele assina e você ganha', `Com ${+R.amigos} ${+R.amigos === 1 ? 'amigo' : 'amigos'}, ${meses}.`] : ['Ele começa a cuidar do dinheiro', 'E você tem com quem conversar sobre isso.']];
  return pfDet('Convidar', `<section class="ind" data-glass-skip><div class="ind-c" aria-hidden="true"><i class="lz"></i><span class="a">${bvCif('cifrao', '#FFFFFF')}</span><span class="b">${bvCif('coracao', '#FFFFFF')}</span></div><h2>${R ? (falta ? `${meses}<br>por ${+R.amigos} amigos` : 'Você conseguiu!') : 'De quem você<br>lembrou agora?'}</h2>
      ${R ? `<p class="pts" role="img" aria-label="${n} de ${+R.amigos}">${Array.from({ length: +R.amigos }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</p>` : ''}<p class="msg">${esc(pfIndMsg())}<b translate="no">${esc(pfIndLink().replace(/^https?:\/\//, ''))}</b></p>
      <button type="button" class="go" data-act="pf-indicar">${PF_IC.partilhar}Mandar o convite</button><button type="button" class="cod" data-act="pf-copiar" aria-label="Copiar o link com o código ${pfCodigo()}">${PF_IC.copiar}<span translate="no">${pfCodigo()}</span></button></section>
    ${temRecurso('familia') ? pfG('', [pfLi(basIr('familia-juntar'), PF_IC.familia, 'É da família?', `No plano juntos, cada um paga só ${esc(famPrecoTxt('completo'))} por mês`)]) : ''}
    ${pfG('Como funciona', passos.map(([t, s], i) => pfLi('', `<span class="pp-num">${i + 1}</span>`, t, s)))}
    ${pfParceiroOn() ? pfG('Trabalha com clientes?', [pfLi(basIr('pf-parceiro'), PF_IC.megafone, 'Seja parceiro', `${+CFG.afiliadoPct}% da mensalidade, por até ${+CFG.afiliadoMeses} meses`)]) : ''}`);
}
// Seja parceiro (decisão do Nathan, 26/12/2026): CFG.afiliadoPct da mensalidade, enquanto a pessoa pagar, por até CFG.afiliadoMeses meses.
// Não existe contagem nem pagamento automático: ele confere e paga. A tela não pode dizer outra coisa, nem somar ganhos imaginados
const pfParceiroOn = () => +CFG.afiliadoPct > 0 && +CFG.afiliadoMeses > 0;
function basTelaParceiro() {
  const pct = +CFG.afiliadoPct, m = +CFG.afiliadoMeses, eu = esc(primeiroNome()), pr = precoPlano('investidor'), marca = esc(CFG.marca || 'Cifrão');
  const passos = [[`Combine com o ${eu}`, 'Ele registra o seu código como parceiro.'], ['Mande o seu link', 'Quem criar a conta por ele fica ligado ao seu código.'], ['A pessoa assina e paga', 'Em teste grátis ou sem plano, ainda não há comissão.'], [`O ${eu} confere e paga você`, 'A conferência é feita por ele, não pelo app.']];
  return pfDet('Seja parceiro', `<section class="ind par" data-glass-skip><div class="ind-c" aria-hidden="true"><i class="lz"></i><span class="a">${bvCif('cifrao', '#FFFFFF')}</span><span class="b">${bvCif('moeda', '#FFFFFF')}</span></div><h2>${pct}% da mensalidade</h2>
      <p class="par-p">De cada pessoa que assinar o ${marca} pelo seu link, enquanto ela pagar e por até ${m} meses.</p>${pr > 0 ? `<p class="par-ex"><span>${esc(nomePlano('investidor'))} mensal, ${brl(pr)}</span><b>${brl(E.comissaoParceiro(pr, pct))}<small> por mês, por pessoa</small></b></p>` : ''}
      <button type="button" class="go" data-act="pf-afiliado">Quero ser parceiro</button><button type="button" class="cod" data-act="pf-copiar" aria-label="Copiar o link com o código ${pfCodigo()}">${PF_IC.copiar}<span translate="no">${pfCodigo()}</span></button></section>
    ${pfG('Como funciona', passos.map(([t, s], i) => pfLi('', `<span class="pp-num">${i + 1}</span>`, t, s)))}
    <p class="pp-nota">Se a assinatura for cancelada ou devolvida, a comissão para.</p>`);
}
async function pfIndicar() {
  const url = pfIndLink(); const txt = pfIndMsg();
  if (navigator.share) { try { await navigator.share({ title: CFG.marca || 'Cifrão', text: txt, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
  pfCopiar(url, 'Link copiado. É só colar e mandar.');
}
function pfCopiar(t, msg) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { basSom('ok'); toast(msg || 'Copiado.'); }, () => toast(t)); }
// link ?ind=<código>: guarda até a pessoa ter perfil e grava quem indicou (uma vez)
(function pfIndEntrada() { try { const q = new URLSearchParams(location.search); if (!q.has('ind')) return; sessionStorage.setItem('fp:ind', q.get('ind').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8)); q.delete('ind'); history.replaceState(history.state, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); } catch (e) { /* ignora */ } })();

/* ---------- 3. bloqueio do app ---------- */
// sem o app da loja (site), a trava é desenhada aqui mesmo: P de mentira, sem leitor de rosto ou digital
const pfTravaPl = () => nativoPl() || { travaPronta: async () => {}, travaLiberada: async () => {}, desbloquear: async () => ({ ok: false }), biometriaDisponivel: async () => ({ ok: false }), travaConfig: async () => {} };
const PF_TRAVA_APOS = [[0, 'Na hora'], [1, 'Depois de 1 minuto'], [5, 'Depois de 5 minutos'], [15, 'Depois de 15 minutos']];
function basTelaTrava() {
  const c = travaCfg(); const nat = !!nativoPl(); const bio = S.pfBio || { ok: false };
  if (nat && !S.pfBio) pfTravaPl().biometriaDisponivel().then((b) => { S.pfBio = b || { ok: false }; render(); }).catch(() => { S.pfBio = { ok: false }; });
  const rosto = bio.tipo === 'face'; const nomeBio = bio.dedo ? (rosto ? 'Face ID' : 'Digital') : 'Senha do celular';
  const op = (m, ic, t, s, off) => `<li><button type="button" class="pp-li pp-op" data-act="pf-trava" data-v="${m}" role="radio" aria-checked="${c.modo === m}"${off ? ' disabled' : ''}><span class="pp-ic" aria-hidden="true">${ic}</span><span class="pp-nm"><b>${t}</b><small>${s}</small></span><i class="pp-radio" aria-hidden="true"></i></button></li>`;
  const tela = { off: ['Abre direto', 'Sem proteção neste aparelho'], digital: [nomeBio, 'Confirme que é você'], pin: ['Código de 4 números', 'Os números trocam de lugar'], senha: ['Senha', 'Digite a sua senha'] }[c.modo];
  const hero = `<div class="pp-tv-hero" aria-hidden="true"><div class="pp-tv-cel"><span class="pp-tv-ic">${c.modo === 'off' ? PF_IC.cadeado.replace('<path class="s"', '<path class="s" transform="translate(5 -2) rotate(18 12 8)"') : c.modo === 'digital' ? (rosto ? TRAVA_ROSTO_IC : TRAVA_DIGITAL_IC) : c.modo === 'pin' ? TRAVA_PIN_IC : PF_IC.chave || PF_IC.cadeado}</span><b>${tela[0]}</b><small>${tela[1]}</small>
    ${c.modo === 'pin' ? '<span class="pp-tv-pts"><i></i><i></i><i></i><i></i></span>' : c.modo === 'senha' ? '<span class="pp-tv-campo">••••••••</span>' : ''}</div></div>`;
  return pfDet('Bloqueio do app', `${hero}
    <section class="pp-g"><h2 class="pp-gh">Como confirmar que é você</h2><ul class="card pp-l" role="radiogroup" aria-label="Bloqueio do app">
      ${op('digital', rosto ? TRAVA_ROSTO_IC : TRAVA_DIGITAL_IC, nat ? (bio.dedo ? (rosto ? 'Face ID' : 'Digital') : 'Face ID ou digital') : 'Face ID ou digital', nat ? (bio.ok ? (bio.dedo ? (rosto ? 'É só olhar para o celular' : 'É só encostar o dedo') : 'A mesma senha que desbloqueia o celular') : 'Este celular não tem bloqueio de tela') : 'Só no app do celular, baixado da loja', !nat || !bio.ok)}
      ${op('pin', TRAVA_PIN_IC, 'Código de 4 números', 'Como no app do banco, com os números trocando de lugar')}
      ${op('senha', PF_IC.chave, 'Senha escrita', 'Letras e números, com pelo menos 6')}
      ${op('off', TRAVA_OFF_IC, 'Sem bloqueio', 'O app abre direto')}${bio.negado ? pfLi('data-act="pf-ajustes"', TRAVA_ROSTO_IC, 'Ligar o Face ID', 'Desligado para o Cifrão. Toque para abrir os Ajustes') : ''}</ul></section>
    ${c.modo !== 'off' && !nat ? pfG('Pedir de novo', PF_TRAVA_APOS.map(([v, t]) => `<li><button type="button" class="pp-li pp-op" data-act="pf-trava-apos" data-v="${v}" role="radio" aria-checked="${(c.apos || 0) === v}"><span class="pp-nm"><b>${t}</b></span><i class="pp-radio" aria-hidden="true"></i></button></li>`)) : ''}
    <p class="pp-nota">Vale só para este aparelho. Esqueceu? Saia e entre de novo com o seu e-mail.</p>`);
}
PF_IC.chave = pfI('<circle cx="8" cy="15" r="4.6"/><path class="s" d="M11.1 12.1 18.7 4.5l1.9 1.9-1.6 1.6 1.6 1.6-1.6 1.6-1.6-1.6-4.2 4.2z"/>');
// trocar a proteção: primeiro confirma a de agora, depois cria a nova
async function pfTravaEscolher(m) {
  const c = travaCfg(); if (m === c.modo) return; const P = pfTravaPl();
  const atual = c.modo === 'off' ? true : c.modo === 'digital' ? !!((await P.desbloquear().catch(() => null)) || {}).ok : c.modo === 'pin' ? await travaPinPedir('Digite o código atual') : await pfSenhaPedir('Digite a senha atual');
  if (!atual) { toast('Não foi possível confirmar que é você.'); return; }
  const novo = Object.assign(travaCfg(), { perguntou: true });
  if (m === 'off') { Object.assign(novo, { modo: 'off', pin: null, senha: null }); travaSalvar(novo); S.pfTravaOk = true; basSom('ok'); toast('Bloqueio desligado.'); render(); return; }
  if (m === 'digital') { const r = await P.desbloquear().catch(() => null); if (!(r && r.ok)) return; Object.assign(novo, { modo: 'digital', pin: null, senha: null, rosto: (S.pfBio || {}).tipo === 'face' }); }
  if (m === 'pin') { const pin = await travaPinCriar(); if (!pin) return; Object.assign(novo, { modo: 'pin', pin, senha: null }); }
  if (m === 'senha') { const senha = await pfSenhaCriar(); if (!senha) return; Object.assign(novo, { modo: 'senha', senha, pin: null }); }
  travaSalvar(novo); S.pfTravaOk = true; basSom('ok'); toast(`Pronto: o app vai pedir ${m === 'digital' ? 'que você confirme que é você' : m === 'pin' ? 'o seu código de 4 números' : 'a sua senha'}.`); render();
}
// senha escrita: folha com o campo (criar pede duas vezes e mostra a força)
function pfSenhaFolha(titulo, criar) {
  const w = document.createElement('div'); w.className = 'cif-pr cif-pf pp-sf'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true');
  w.innerHTML = `<form class="cif-pr-f" novalidate><b class="cif-pf-t">${esc(titulo)}</b><p class="cif-pf-d">${criar ? 'Use pelo menos 6 caracteres, com letras e números.' : 'A senha que você criou para este aparelho.'}</p>
    <label class="pp-sf-c"><input type="password" autocomplete="${criar ? 'new-password' : 'current-password'}" maxlength="64" aria-label="Senha" data-sf="1"><button type="button" class="pp-sf-olho" data-sf-olho aria-label="Mostrar a senha">${typeof I_OLHO === 'string' ? I_OLHO : '👁'}</button></label>
    ${criar ? '<span class="pp-sf-forca" aria-hidden="true"><i></i><i></i><i></i></span><label class="pp-sf-c"><input type="password" autocomplete="new-password" maxlength="64" aria-label="Repita a senha" placeholder="Repita a senha" data-sf="2"></label>' : ''}
    <button type="submit" class="pp-sf-ok">${criar ? 'Criar senha' : 'Confirmar'}</button><button type="button" class="cif-pr-x" data-pf-x>Cancelar</button></form>`;
  document.body.appendChild(w); requestAnimationFrame(() => { w.classList.add('on'); w.querySelector('input').focus(); });
  w._fecha = () => { w.classList.remove('on'); setTimeout(() => w.remove(), 300); };
  w._erro = (t) => { const d = w.querySelector('.cif-pf-d'); d.textContent = t; d.classList.add('erro'); const f = w.querySelector('.cif-pr-f'); f.classList.remove('treme'); void f.offsetWidth; f.classList.add('treme'); try { navigator.vibrate(40); } catch (e) { /* ok */ } };
  w.querySelector('[data-sf-olho]').addEventListener('click', () => w.querySelectorAll('input').forEach((i) => { i.type = i.type === 'password' ? 'text' : 'password'; }));
  if (criar) w.querySelector('[data-sf="1"]').addEventListener('input', (e) => { const v = e.target.value; const n = (v.length >= 6) + (/[a-z]/i.test(v) && /\d/.test(v)) + (v.length >= 10 || /[^a-z0-9]/i.test(v)); w.querySelector('.pp-sf-forca').dataset.n = v ? n : 0; });
  w.querySelector('[data-pf-x]').addEventListener('click', () => { w._fecha(); if (w._cancela) w._cancela(); });
  return w;
}
function pfSenhaCriar() {
  return new Promise((res) => { const w = pfSenhaFolha('Crie uma senha', true); w._cancela = () => res(null);
    w.querySelector('form').addEventListener('submit', async (e) => { e.preventDefault(); const a = w.querySelector('[data-sf="1"]').value; const b = w.querySelector('[data-sf="2"]').value;
      if (a.length < 6) return w._erro('A senha precisa de pelo menos 6 caracteres.');
      if (!/[a-z]/i.test(a) || !/\d/.test(a)) return w._erro('Use letras e números juntos.');
      if (a !== b) return w._erro('As duas senhas não bateram.');
      const sal = [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, '0')).join(''); w._fecha(); res({ sal, hash: await travaHash(a, sal) }); }); });
}
const pfSenhaConfere = async (v) => { const c = travaCfg(); return !!(c.senha && v && await travaHash(v, c.senha.sal) === c.senha.hash); };
function pfSenhaPedir(titulo) {
  return new Promise((res) => { const w = pfSenhaFolha(titulo, false); let erros = 0; w._cancela = () => res(false);
    w.querySelector('form').addEventListener('submit', async (e) => { e.preventDefault(); if (await pfSenhaConfere(w.querySelector('input').value)) { w._fecha(); res(true); return; }
      erros++; w.querySelector('input').value = ''; if (erros >= 3) { w._fecha(); res(false); return; } w._erro('Senha errada. Tente de novo.'); }); });
}
// no site: pede ao entrar e ao voltar depois do tempo escolhido (no app da loja quem chama a trava é o sistema)
let pfTravaSaiu = 0;
function pfTravaSync() {
  if (nativoPl() || S.pfTravaOk || S.screen !== 'app' || !S.profile || travaCfg().modo === 'off' || document.querySelector('.cif-trava')) return;
  nativoTrava();
}
document.addEventListener('visibilitychange', () => {
  if (nativoPl() || travaCfg().modo === 'off') return;
  if (document.hidden) { pfTravaSaiu = Date.now(); return; }
  if (pfTravaSaiu && Date.now() - pfTravaSaiu >= (travaCfg().apos || 0) * 60000) { S.pfTravaOk = false; pfTravaSync(); }
});
function basTela2fa() { return pfDet('Verificação em duas etapas', `${Store.mode === 'cloud' ? `<div class="card bas-mfa">${mfaPainelHtml()}</div>` : `<div class="pp-vz">${PF_IC.escudo}<b>Um código a mais ao entrar</b><p>Quando você entra com a sua conta, dá para pedir também um código do app autenticador. No modo demonstração não há login.</p></div>`}`); }

/* ---------- 3. assinatura ---------- */
// as telas Plano e Cancelar ficam em juntos.js
const PF_MOTIVOS = ['Está caro para mim', 'Não uso o bastante', 'Faltou algo que eu precisava', 'Achei difícil de usar', 'Vou usar outro app', 'Outro motivo'];
function pfAbrirUrl(url) { const B = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Browser; if (B && B.open) B.open({ url }).catch(() => window.open(url, '_blank')); else window.open(url, '_blank', 'noopener'); }
function pfGerenciar(cancelar) {
  if (typeof naLoja === 'function' && naLoja()) return pfAbrirUrl(window.Capacitor.getPlatform() === 'ios' ? 'https://apps.apple.com/account/subscriptions' : 'https://play.google.com/store/account/subscriptions');
  if (S.assinatura && /^mp/.test(S.assinatura.origem || '')) return pfAbrirUrl('https://www.mercadopago.com.br/subscriptions');
  const url = waLink(baseMsg(cancelar ? `Quero cancelar a minha assinatura do ${nomePlano(planoAtual())}.${S.pfMotivo ? ` Motivo: ${S.pfMotivo}.` : ''}` : `Quero mudar a minha assinatura do ${nomePlano(planoAtual())}.`));
  if (url) pfAbrirUrl(url); else toast(`Fale com o ${primeiroNome()} para mudar a assinatura.`);
}

/* ---------- 4. feedback ---------- */
const PF_FB_TIPOS = [['sugestao', 'Sugestão'], ['problema', 'Problema'], ['elogio', 'Elogio']];
const PF_FB_NOTAS = ['Muito ruim', 'Ruim', 'Ok', 'Bom', 'Ótimo'];
function basTelaFeedback() {
  const f = S.pfFb || (S.pfFb = { tipo: 'sugestao', nota: 0 });
  return pfDet('Enviar feedback', `<section class="pp-g"><h2 class="pp-gh">Como está o app para você?</h2><div class="pp-fb-notas" role="radiogroup" aria-label="Nota">${PF_FB_NOTAS.map((n, i) => `<button type="button" role="radio" aria-checked="${f.nota === i + 1}" aria-label="${n}" data-act="pf-fb" data-k="nota" data-v="${i + 1}"><span class="pp-fb-cara" data-n="${i + 1}" aria-hidden="true"><i></i><i></i><s></s></span><small>${n}</small></button>`).join('')}</div></section>
    <section class="pp-g"><h2 class="pp-gh">É sobre</h2><div class="pp-chips" role="radiogroup" aria-label="Tipo">${PF_FB_TIPOS.map(([v, n]) => `<button type="button" role="radio" aria-checked="${f.tipo === v}" data-act="pf-fb" data-k="tipo" data-v="${v}">${n}</button>`).join('')}</div></section>
    <section class="pp-g"><h2 class="pp-gh">Conte para a gente</h2><textarea class="pp-fb-tx" data-pf-fb maxlength="1000" rows="5" placeholder="${f.tipo === 'problema' ? 'O que aconteceu e em qual tela?' : f.tipo === 'elogio' ? 'O que você mais gosta?' : 'O que faria o app melhor para você?'}">${esc(f.texto || '')}</textarea></section>
    <div class="pp-pe"><button type="button" class="pp-bt" data-act="pf-fb-enviar">Enviar</button></div><p class="pp-nota">Vai para o ${esc(primeiroNome())} pelo WhatsApp, junto com a versão do app (${esc(pfVersao())}).</p>`);
}
function pfFbEnviar() {
  const f = S.pfFb || {}; const tx = (document.querySelector('[data-pf-fb]') || {}).value || f.texto || '';
  if (!tx.trim() && !f.nota) { toast('Escreva algo ou escolha uma nota.'); return; }
  const tipo = (PF_FB_TIPOS.find((x) => x[0] === f.tipo) || PF_FB_TIPOS[0])[1];
  S.profile.feedbacks = (S.profile.feedbacks || []).concat({ em: new Date().toISOString(), tipo: f.tipo, nota: f.nota || null, texto: tx.trim().slice(0, 1000), versao: pfVersao() }).slice(-20); touch('profile');
  const url = waLink(baseMsg(`Feedback do app (${tipo}${f.nota ? `, nota ${f.nota} de 5` : ''}): ${tx.trim()} [versão ${pfVersao()}]`));
  S.pfFb = null; basSom('ok'); toast('Obrigado! Seu feedback ajuda muito.'); basFechar();
  if (url) setTimeout(() => pfAbrirUrl(url), 350);
}

/* ---------- 5. segurança, backup e exportar transações ---------- */
// cartão azul do alto: o Cifrão (ou outra forma dele), uma frase e, se houver, o botão da tela
const pfAzul = (forma, t, s, bt) => `<section class="pp-az" data-glass-skip><span class="cf" aria-hidden="true">${bvCif(forma, '#FFFFFF')}</span><h2>${t}</h2><p>${s}</p>${bt || ''}</section>`;
function basTelaSeg() {
  const T = travaCfg(), on = T.modo !== 'off', m = S.mfa, sw = (act, v, t) => basCfSw(act, v, t);
  const val = (t, ok) => `<span class="pp-val${ok ? ' pp-ok' : ''}">${t}</span>${PF_CHEV}`;
  return pfDet('Segurança', `${pfAzul('cadeado', on ? 'Só você<br>abre aqui' : 'Aberto para quem<br>pegar o celular', on ? `O app pede ${T.modo === 'digital' ? (T.rosto ? 'o seu rosto' : 'a sua digital') : 'a sua senha'} para abrir.` : 'Peça o rosto, a digital ou uma senha antes de mostrar o seu dinheiro.', on ? '' : `<button type="button" class="go" ${basIr('pf-trava')}>Proteger o app</button>`)}
    ${pfG('', [pfLi(basIr('pf-trava'), PF_IC.cadeado, 'Bloqueio do app', '', val(on ? esc(travaNome()) : 'Desligado', on)), pfLi(basIr('pf-2fa'), PF_IC.escudo, 'Verificação em duas etapas', '', m && m.carregado && m.disponivel !== false ? val(m.ligado ? 'Ligada' : 'Desligada', m.ligado) : null)])}
    ${pfG('Privacidade', [iaTemNuvem() ? pfLi('', PF_IC.outras, 'IA do Google no assistente', 'Desligada, ele usa só o que está no app', sw('ia-perm', iaPermLigada(), 'IA do Google no assistente')) : '', pfLi('', PF_IC.perfil, 'Contagem anônima de telas', 'Um total por dia, sem nomes', sw('contagem', contagemOk(), 'Contagem anônima de telas'))])}`);
}
function basTelaBackup() {
  const ex = (v, ic, t) => pfLi(`data-act="pf-ex-abrir" data-v="${v}"`, ic, t);
  return pfDet('Backup', `${pfAzul('cifrao', 'Tudo o que você anotou, num arquivo só seu', 'Gastos, investimentos, sonhos e o seu perfil.', `<button type="button" class="go" data-act="backup">${PF_IC.baixar}Baixar meus dados</button>`)}
    ${pfG('Extrato para ler ou mandar', [ex('pdf', PF_IC.termos, 'PDF'), ex('xlsx', PF_IC.perfil, 'Excel'), ex('csv', PF_IC.exportar, 'CSV')])}
    ${pfG('', [pfLi('data-act="pf-bk-ler"', PF_IC.ciclo, 'Restaurar uma cópia'), pfLi('data-act="pf-recomecar"', PF_IC.recomecar, 'Recomeçar do zero', '', null, 'pp-cancela')])}`);
}
// restaurar: escolhe o arquivo, confere e só troca depois da confirmação (a mesma leitura e gravação do computador)
function pfBkLer() {
  const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.hidden = true; document.body.append(i);
  i.onchange = async () => {
    const f = i.files[0]; i.remove(); if (!f) return; let r;
    try { r = E.parseBackup(JSON.parse(await f.text()), uid); } catch (e) { r = { ok: false, erro: 'Esse arquivo não é uma cópia do app. Escolha o que termina em .json.' }; }
    if (!r.ok) { toast(r.erro); return; } const anos = Object.keys(r.planos).sort();
    basPerigo({ t: 'Restaurar uma cópia', alvo: anos.length > 1 ? `${anos[0]} a ${anos[anos.length - 1]}` : anos[0], sub: 'O que está no arquivo entra no lugar do que está no app.', ok: 'Restaurar', itens: ['Entendo que os planejamentos de hoje são trocados pelos do arquivo.', 'Entendo que não dá para desfazer. Se quiser, antes baixo os meus dados.'],
      onOk: async () => { S.bk = { parsed: r }; await aplicarBackup(); basLimpar(); render(); } });
  };
  i.click();
}
const PF_EX_PER = [['mes', 'Este mês'], ['ano', 'Este ano'], ['tudo', 'Todos os anos']];
const PF_EX_TIPOS = [['gasto', 'Gastos'], ['entrada', 'Entradas'], ['aporte', 'Investimentos'], ['provento', 'Proventos']];
// linhas no formato da planilha: data, tipo, descrição, categoria, instituição, valor (gasto negativo)
function pfExLinhas(o) {
  const anos = o.per === 'tudo' ? Object.keys(S.plans).map(Number).sort() : [S.year]; const out = [];
  const noPer = (y, m) => o.per !== 'mes' || (y === S.year && m === S.mes);
  const dia1 = (y, m) => `${y}-${String(m + 1).padStart(2, '0')}-01`;
  anos.forEach((y) => { const p = S.plans[y]; if (!p) return;
    if (o.tipos.includes('gasto')) (p.lancamentos || []).forEach((l) => { const d = String(l.data || ''); const m = +d.slice(5, 7) - 1; if (!noPer(y, m)) return; const v = +l.valor || 0; if (!v) return;
      out.push([d, 'Gasto', l.nome || l.desc || '', l.area || l.categoria || '', l.inst ? (instDe(l.inst) || [0, l.inst])[1] : '', -Math.abs(v)]); });
    // contas de todo mês e parcelas até hoje também saíram: sem elas o saldo do extrato ficava maior do que é
    if (o.tipos.includes('gasto')) { const carry = E.carryItems(S.plans, y); for (let m = 0; m < 12 && (y < NOW_Y || (y === NOW_Y && m <= NOW_M)); m++) if (noPer(y, m)) E.contasMes({ despesas: p.despesas, carry, ano: y, mes: m }).itens.forEach((c) => { if (!c.pago && +c.valor) out.push([dia1(y, m), 'Gasto', c.nome + (c.parcela ? ` (${c.parcela.i}/${c.parcela.n})` : ''), c.area || 'Contas', c.inst ? (instDe(c.inst) || [0, c.inst])[1] : '', -Math.abs(+c.valor)]); }); }
    if (o.tipos.includes('entrada')) (p.rendas || []).forEach((r) => (r.valores || []).forEach((v, m) => { if (+v && noPer(y, m)) out.push([dia1(y, m), 'Entrada', r.nome || '', ((p.rendaCats || []).find((c) => c.id === r.cat) || { nome: r.cat || '' }).nome, r.inst ? (instDe(r.inst) || [0, r.inst])[1] : '', +v]); }));
    (p.ativos || []).forEach((a) => { for (let m = 0; m < 12; m++) { if (!noPer(y, m)) continue;
      if (o.tipos.includes('aporte') && +(a.ap || [])[m]) out.push([dia1(y, m), +a.ap[m] > 0 ? 'Aporte' : 'Resgate', a.nome || '', a.classe || a.tipo || '', '', -(+a.ap[m])]);
      if (o.tipos.includes('provento') && +(a.pr || [])[m]) out.push([((a.prDia || {})[m]) || dia1(y, m), 'Provento', a.nome || '', a.classe || a.tipo || '', '', +a.pr[m]]); } });
  });
  return out.filter((r) => !o.cat || E.norm(r[3]) === E.norm(o.cat)).sort((a, b) => String(b[0]).localeCompare(String(a[0])));
}
function basTelaExportar() {
  const o = S.pfEx || (S.pfEx = { per: 'ano', tipos: ['gasto', 'entrada'], cat: '', fmt: 'pdf' });
  const cats = [...new Set(pfExLinhas(Object.assign({}, o, { cat: '' })).map((r) => r[3]).filter(Boolean))].sort();
  if (o.cat && !cats.includes(o.cat)) o.cat = '';
  const n = pfExLinhas(o).length;
  const chips = (k, lista, multi) => `<div class="pp-chips" role="${multi ? 'group' : 'radiogroup'}">${lista.map(([v, t]) => `<button type="button" role="${multi ? 'checkbox' : 'radio'}" aria-checked="${multi ? o[k].includes(v) : o[k] === v}" data-act="pf-ex" data-k="${k}" data-v="${v}">${t}</button>`).join('')}</div>`;
  return pfDet('Extrato', `<div class="pp-ex-hero"><span class="pp-ex-n">${n}</span><span>${n === 1 ? 'transação' : 'transações'} no arquivo</span></div>
    <section class="pp-g"><h2 class="pp-gh">Período</h2>${chips('per', PF_EX_PER.map(([v, t]) => [v, v === 'mes' ? `${cap(MES_LONGO[S.mes])} de ${S.year}` : v === 'ano' ? String(S.year) : t]))}</section>
    <section class="pp-g"><h2 class="pp-gh">O que entra</h2>${chips('tipos', PF_EX_TIPOS, true)}</section>
    ${cats.length ? `<section class="pp-g"><h2 class="pp-gh">Categoria</h2><label class="pp-sel"><select data-pf-ex-cat aria-label="Categoria"><option value="">Todas as categorias</option>${cats.map((x) => `<option${x === o.cat ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>${PF_CHEV}</label></section>` : ''}
    <section class="pp-g"><h2 class="pp-gh">Formato</h2>${chips('fmt', [['pdf', 'Extrato (PDF)'], ['xlsx', 'Excel'], ['csv', 'CSV']])}</section>
    <div class="pp-pe"><button type="button" class="pp-bt" data-act="pf-ex-baixar"${n ? '' : ' disabled'}>${PF_IC.baixar}Baixar ${{ csv: 'CSV', xlsx: 'Excel', pdf: 'extrato' }[o.fmt]}</button></div>`);
}
async function pfExBaixar() {
  const o = S.pfEx; const rows = pfExLinhas(o); if (!rows.length) return;
  const cab = ['Data', 'Tipo', 'Descrição', 'Categoria', 'Instituição', 'Valor (R$)'];
  const nome = `${(CFG.marca || 'cifrao').toLowerCase().normalize('NFD').replace(/[^a-z]/g, '')}-transacoes-${o.per === 'mes' ? `${S.year}-${String(S.mes + 1).padStart(2, '0')}` : o.per === 'ano' ? S.year : 'todas'}`;
  if (o.fmt === 'csv') { const q = (x) => `"${String(x).replace(/"/g, '""')}"`; saveFile(`${nome}.csv`, '\ufeff' + [cab].concat(rows.map((r) => r.slice(0, 5).concat(String(r[5].toFixed(2)).replace('.', ',')))).map((r) => r.map(q).join(';')).join('\r\n'), 'text/csv;charset=utf-8'); basSom('ok'); toast('Arquivo CSV pronto.'); return; }
  const per = o.per === 'mes' ? `${cap(MES_LONGO[S.mes])} de ${S.year}` : o.per === 'ano' ? String(S.year) : 'Todo o período', titulo = `Extrato · ${per}`, soma = (f) => rows.reduce((t, r) => t + (f(r) ? r[5] : 0), 0), ent = soma((r) => r[5] > 0), sai = soma((r) => r[5] < 0);
  if (o.fmt === 'pdf') { toast('Montando o seu extrato…'); try { await iarCarregar('iar-pdf'); const cats = {}; rows.forEach((r) => { if (r[1] === 'Gasto') cats[r[3] || 'Outros'] = (cats[r[3] || 'Outros'] || 0) - r[5]; }); const L = Object.entries(cats).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 8), T = L.reduce((t, x) => t + x[1], 0);
      iarSalvar(iarPdfBlob({ titulo, tipo: 'Extrato', secoes: [], kpis: [{ rotulo: 'Saldo do período', valor: ent + sai }, { rotulo: 'Entrou', valor: ent }, { rotulo: 'Saiu', valor: -sai }], ranking: L.map(([rotulo, valor]) => ({ rotulo, valor, pct: valor / T * 100 })), tabT: 'Movimentações', tabela: { colunas: ['Data', 'Descrição', 'Tipo', 'Categoria', 'Banco', 'Valor'], tipos: ['texto', 'texto', 'texto', 'texto', 'texto', 'reais'], linhas: rows.map((r) => [String(r[0]).split('-').reverse().join('/'), r[2], r[1], r[3], r[4], r[5]]) } }), `${nome}.pdf`); basSom('ok'); } catch (e) { toast('Não deu para montar o PDF agora. Tente o CSV.'); } return; }
  try { const b = await papelPlanilha({ titulo, sub: `${rows.length} ${rows.length === 1 ? 'transação' : 'transações'}`, folhas: [{ nome: 'Transações', cols: [['Data', 'data', 14], ['Tipo', 'texto', 13], ['Descrição', 'texto', 36], ['Categoria', 'texto', 20], ['Instituição', 'texto', 20], ['Valor', 'reais', 18]], linhas: rows, soma: [5] }] }); iarSalvar(b, `${nome}.xlsx`); basSom('ok'); toast('Planilha pronta.'); }
  catch (e) { toast('Não deu para gerar o Excel agora. Tente o CSV.'); }
}

/* ---------- 6. recomeçar do zero ---------- */
function pfRecomecar() {
  basPerigo({ t: 'Recomeçar do zero', alvo: 'Todos os seus números', sub: 'A conta, o plano e as suas preferências continuam. O resto volta a ficar em branco.', ok: 'Recomeçar',
    itens: ['Entendo que todos os anos de planejamento, gastos, entradas e investimentos são apagados.', 'Entendo que os meus sonhos e a carteira também são apagados.', 'Entendo que não dá para desfazer. Se quiser, antes baixo os meus dados.'],
    onOk: async () => {
      const anos = Object.keys(S.plans).map(Number);
      for (const y of anos) if (y !== NOW_Y) { delete S.plans[y]; await Store.deletePlan(y, S.user).catch(() => {}); }
      S.plans[NOW_Y] = blankPlan(NOW_Y, null); S.year = NOW_Y; S.plan = S.plans[NOW_Y]; S.mes = defaultMes(NOW_Y);
      ['objetivos', 'carteira', 'capturados', 'seqCelebrado', 'retroVista', 'semanaVista'].forEach((k) => { delete S.profile[k]; });
      if (S.profile.perfil) delete S.profile.perfil.objetivo;
      touch('profile'); touch('plan'); basLimpar(); S.basAba = 'inicio'; render(); basSom('ok'); toast('Tudo em branco. Bom recomeço!'); } });
}

/* ---------- 1. telas de dentro: dados pessoais, perfil de investidor, planejamento e instituições ---------- */
// campo em linha: ícone, rótulo pequeno e o valor editável no lugar
const pfCampo = (nome, rot, v, ic, extra) => `<li><label class="pp-li pp-fr"><span class="pp-ic" aria-hidden="true">${ic}</span><span class="pp-nm"><small>${rot}</small><input name="${nome}" value="${esc(v == null ? '' : v)}" ${extra || ''}></span></label></li>`;
function basTelaDados() {
  const p = S.profile; const cloud = Store.mode === 'cloud';
  const desde = /^\d{4}-\d{2}/.test(String(p.criadoEm || '')) ? `${MES_LONGO[+p.criadoEm.slice(5, 7) - 1].toLowerCase()} de ${p.criadoEm.slice(0, 4)}` : '';
  return basForm('perfil', 'Dados pessoais', `<div class="pp pp-dp">
    <div class="pp-dp-eu"><label class="pp-dp-av" for="av-file" aria-label="Trocar a foto de perfil">${avatarHtml(p, 'lg')}<span class="pp-dp-cam" aria-hidden="true">${I_CAM}</span></label><input id="av-file" type="file" accept="image/jpeg,image/png,image/webp" hidden>
      <b>${esc(p.apelido || p.nome || 'Seu nome')}</b><small>${desde ? `No ${esc(CFG.marca || 'Cifrão')} desde ${desde}` : 'Toque na foto para trocar'}</small></div>
    <section class="pp-g"><h2 class="pp-gh">Como você aparece</h2><ul class="card pp-l">${pfCampo('nome', 'Nome completo', p.nome, PF_IC.user, 'autocomplete="name" maxlength="80" required')}${pfCampo('apelido', 'Como prefere ser chamado', p.apelido, PF_IC.tag, 'maxlength="80" placeholder="Opcional"')}</ul></section>
    <section class="pp-g"><h2 class="pp-gh">Contato</h2><ul class="card pp-l"><li><div class="pp-li pp-fr pp-fixo"><span class="pp-ic" aria-hidden="true">${PF_IC.email}</span><span class="pp-nm"><small>E-mail${cloud ? ' · é o seu login' : ''}</small><b>${esc(p.email || 'Sem e-mail')}</b></span><span class="pp-cad" aria-label="Não muda aqui">${PF_IC.cadeado}</span></div></li>${pfCampo('whatsapp', 'WhatsApp', p.whatsapp, PF_IC.tel, 'type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="(11) 90000-0000"')}</ul></section>
    <section class="pp-g"><h2 class="pp-gh">Sobre você</h2><ul class="card pp-l">${pfCampo('profissao', 'Profissão', p.profissao, PF_IC.pasta, 'maxlength="60" autocomplete="organization-title" placeholder="Opcional"')}${pfCampo('cidade', 'Cidade', p.cidade, PF_IC.pino, 'maxlength="60" autocomplete="address-level2" placeholder="Opcional"')}</ul></section>
    <p class="pp-nota">O seu assessor vê esses dados para falar com você.</p></div>`, { ok: 'Salvar alterações' });
}
// perfil de investidor sem o teste: o que é, quanto leva e o que muda
function basTelaPerfilInvPf() {
  const r = S.profile.perfilInvestidor && S.profile.perfilInvestidor.resultado; if (r && E.PERFIS[r]) return basTelaPerfilInv();
  const nomes = (typeof BAS_PF_ORDEM !== 'undefined' ? BAS_PF_ORDEM : Object.keys(E.PERFIS)).map((k) => E.PERFIS[k].nome);
  return pfDet('Perfil de investidor', `<div class="pp-pi-hero"><div class="pp-pi-arco" aria-hidden="true"><svg viewBox="0 0 200 110"><path class="t" d="M20 100a80 80 0 0 1 160 0"/><path class="a" d="M20 100a80 80 0 0 1 160 0" pathLength="100"/><g class="pt"><line x1="100" y1="100" x2="100" y2="38"/><circle cx="100" cy="100" r="7"/></g></svg>
      <span class="pp-pi-ns">${nomes.map((n) => `<i>${esc(n)}</i>`).join('')}</span></div>
      <b>Qual investidor é você?</b><p>Perguntas rápidas sobre como você lida com risco e com o tempo. Leva uns 2 minutos.</p></div>
    ${pfG('O que muda com o resultado', [pfLi('', PF_IC.pizza, 'Uma carteira do seu jeito', 'O assessor monta a carteira pelo seu perfil'), pfLi('', PF_IC.escudo, 'Alerta quando fugir dele', 'O app compara a sua carteira com o perfil'), pfLi('', PF_IC.calendario, 'Refaça quando a vida mudar', 'Casamento, filhos, aposentadoria')])}
    <div class="pp-pe"><button type="button" class="pp-bt" data-act="refazer-perfil">Começar o teste</button></div>`);
}
function basTelaPlanejamentoPf() {
  const st = S.plan.settings; const C = S.C; const m = basJan().ate; const MS = esc(MES_LONGO[m].toLowerCase());
  const meta = +C.metaAporteMes[m] || 0; const orc = +C.orcamento[m] || 0; const metaAno = +st.metaInvAno || meta * 12;
  const ent = +((C.rendas || [])[m]) || 0; const sai = +((C.despesas || [])[m]) || 0; const inv = Math.max(0, +((C.aplicado || [])[m]) || 0); // o que foi de fato aplicado no mês (investAlocado é a sobra e pode ser negativa)
  const sobra = ent - (orc || sai) - meta;
  const bar = (f, cls) => `<span class="pp-bar${cls ? ' ' + cls : ''}"><i style="width:${Math.max(0, Math.min(1, f)) * 100}%"></i></span>`;
  const fL = orc ? sai / orc : 0; const fM = meta ? inv / meta : 0;
  // o cartão azul: quanto sobra, grande, e o que entra num tubo de vidro. O cheio é o que já aconteceu; puxar as alças muda o plano (plnLigar)
  const base = orc || sai, tot = Math.max(ent, base + meta), pc = (v) => (v / tot).toFixed(4), corre = !oculto() && !(S.pessoas || []).length;
  const pega = (k, rot, v) => (corre && (k === 'g' || meta) ? `<button type="button" class="h ${k}" role="slider" data-pl="${k}" aria-label="${rot}" aria-valuemin="0" aria-valuemax="${Math.round(tot)}" aria-valuenow="${Math.round(v)}" aria-valuetext="${esc(brl0(v))}"></button>` : '');
  const vidro = (tela, k, rot, v, st2, ruim) => `<button type="button" ${basIr(tela)}><small>${rot}</small><b data-plv="${k}">${v ? brl0(v) : 'Definir'}</b><em${ruim ? ' class="r"' : ''}>${st2}</em></button>`;
  const resumo = ent ? `<section class="pp-az pp-pl" data-glass-skip data-m="${m}" data-ent="${ent}" data-g="${base}" data-i="${meta}" style="--g:${pc(base)};--i:${pc(meta)};--e:${pc(ent)};--sg:${pc(sai)};--si:${pc(inv)}"><span class="cf" aria-hidden="true">${bvCif('moeda', '#FFFFFF')}</span>
    <h2><b data-plv="l">${brl0(Math.abs(sobra))}</b><span data-pls data-m1="livres em ${MS}" data-m2="a mais do que entra em ${MS}">${sobra >= 0 ? `livres em ${MS}` : `a mais do que entra em ${MS}`}</span></h2>
    <div class="pp-tb"><i class="g"><s></s></i><i class="i"><s></s></i><u${sobra < 0 ? '' : ' hidden'}></u>${pega('g', 'Quanto gastar', base)}${pega('i', 'Quanto investir', meta)}</div>
    <div class="pp-pv">${vidro('limite', 'g', orc ? 'Gastar até' : 'Já saiu', base, orc ? (fL > 1 ? `Passou ${brl0(sai - orc)}` : `Cabem ${brl0(orc - sai)}`) : 'Sem limite', fL > 1)}${vidro('meta', 'i', 'Investir', meta, meta ? (fM >= 1 ? 'Meta batida' : `Faltam ${brl0(meta - inv)}`) : 'Sem meta')}</div>
    <button type="button" class="pp-en" ${basIr('entradas')}>Entram ${brl0(ent)}${I.chev}</button></section>` : pfAzul('moeda', 'Quanto entra<br>por mês?', 'Com a renda anotada, o app mostra quanto dá para gastar e guardar.', `<button type="button" class="go" ${basIr('entradas')}>Anotar a renda</button>`);
  const metas = ent ? '' : pfG(`Como está ${MS}`, [
    pfLi(basIr('meta'), PF_IC.sobe, 'Investir', meta ? `${fM >= 1 ? 'Meta batida' : `Faltam ${brl0(meta - inv)}`}${bar(fM)}` : 'Comece com um valor que caiba no bolso', `<span class="pp-val">${meta ? brl0(inv) : 'Definir'}</span>${PF_CHEV}`),
    pfLi(basIr('limite'), PF_IC.pizza, 'Gastar', orc ? `${fL > 1 ? `<em class="pp-ng">Passou ${brl0(sai - orc)}</em>` : `Cabem ${brl0(orc - sai)}`}${bar(fL, fL > 1 ? 'neg' : fL >= 0.8 ? 'warn' : '')}` : 'O app avisa perto do limite', `<span class="pp-val">${orc ? brl0(sai) : 'Definir'}</span>${PF_CHEV}`)
  ]);
  const lim = st.limites || {}; const g = E.gastosAreaMes(S.plan, E.carryItems(S.plans, S.year), m); const L = E.analiseLimites(lim, g);
  const tem = (a) => L.some((x) => E.norm(x.area) === E.norm(a));
  const livres = Object.keys(g).sort((a, b) => g[b] - g[a]).concat(BAS_AREAS).filter((a, i, arr) => !tem(a) && arr.findIndex((b) => E.norm(b) === E.norm(a)) === i);
  // quem passou vem primeiro e diz isso em palavras; a barra fica só para quem ainda tem espaço. Mais de quatro, o resto abre no toque
  const LO = L.slice().sort((a, b) => (b.sit === 'passou') - (a.sit === 'passou') || b.uso - a.uso);
  const lin = (x) => pfLi(basIr('limite', { area: x.area }), `<span class="pp-cat">${basCatIc(x.area)}</span>`, esc(x.area), x.sit === 'passou' ? `Limite de ${brl0(x.limite)}` : `Cabem ${brl0(x.falta)} de ${brl0(x.limite)}${bar(x.uso, x.sit === 'perto' ? 'warn' : '')}`, `${x.sit === 'passou' ? `<span class="pp-val pp-ng">Passou ${brl0(-x.falta)}</span>` : ''}${PF_CHEV}`);
  const limites = `<section class="pp-g"><h2 class="pp-gh">Limites por categoria</h2><ul class="card pp-l">${LO.slice(0, 4).map(lin).join('')}${LO.length > 4 ? `<li class="pp-mais"><details><summary>Ver os ${LO.length} limites${I.chev}</summary><ul class="pp-l">${LO.slice(4).map(lin).join('')}</ul></details></li>` : ''}
    ${livres.length ? `<li class="pp-add"><small>${L.length ? 'Pôr limite em' : 'Escolha uma categoria para pôr limite'}</small><div class="pp-chips rola">${livres.map((a) => `<button type="button" ${basIr('limite', { area: a })}>${I.plus}${esc(a)}</button>`).join('')}</div></li>` : ''}</ul></section>`;
  const mi = instMinhas();
  const val = (v) => `<span class="pp-val">${v}</span>${PF_CHEV}`;
  const ajustes = pfG('Ajustes do plano', [pfLi(basIr('ponto'), PF_IC.plano, `Meta de ${S.year}`, '', val(metaAno ? brl0(metaAno) : 'Definir')), pfLi(basIr('ponto'), PF_IC.moedas, 'Patrimônio inicial', '', val(+st.patrimonioInicial > 0 ? brl0(+st.patrimonioInicial) : 'Automático')), pfLi(basIr('ano'), PF_IC.calendario, 'Ano', '', val(S.year)),
    pfLi(basIr('pf-inst'), PF_IC.banco, 'Bancos e cartões', '', mi.length ? `<span class="pp-insts">${mi.slice(0, 3).map((k) => instIcone(k)).join('')}</span>${PF_CHEV}` : val('Escolher'))]);
  return basDet('Planejamento', `<div class="pp">${resumo}${metas}${limites}${ajustes}</div>`);
}
// minhas instituições: busca, as marcadas primeiro e a grade (mesmo input data-bas-inst que o app já grava)
function basTelaInst() {
  const mi = instMinhas(); const q = S.pfInstQ || '';
  const it = ([id, nome]) => `<label class="bas-pj-i" data-q="${esc(basSemAcento(nome.toLowerCase()))}"><input type="checkbox" data-bas-inst="${id}" ${mi.includes(id) ? 'checked' : ''}>${instIcone(id)}<span>${esc(nome)}</span><i class="bas-pj-ok" aria-hidden="true">${I.check}</i></label>`;
  const marc = INSTITUICOES.filter(([id]) => mi.includes(id)); const resto = INSTITUICOES.filter(([id]) => !mi.includes(id));
  return pfDet('Minhas instituições', `<p class="pp-intro">Só elas aparecem quando você anota um gasto.</p>
    <label class="pp-busca">${PF_IC.busca}<input type="search" data-pf-inst-q value="${esc(q)}" placeholder="Buscar banco ou carteira" aria-label="Buscar banco ou carteira"></label>
    ${marc.length ? `<section class="pp-g" data-pf-inst-g><h2 class="pp-gh">Marcadas <span class="bas-pj-n">${marc.length}</span></h2><div class="bas-pj-ig">${marc.map(it).join('')}</div></section>` : ''}
    <section class="pp-g" data-pf-inst-g><h2 class="pp-gh">${marc.length ? 'Outras' : 'Todas'}</h2><div class="bas-pj-ig">${resto.map(it).join('')}</div></section><p class="pp-nota" data-pf-inst-nada hidden>Nada com esse nome. Use "Outra" e escreva no gasto.</p>`);
}
document.addEventListener('input', (e) => { const inp = e.target; if (!inp.matches) return;
  if (inp.matches('[data-pf-inst-q]')) { const q = basSemAcento(inp.value.trim().toLowerCase()); S.pfInstQ = inp.value; let vis = 0; document.querySelectorAll('[data-pf-inst-g]').forEach((g) => { let n = 0; g.querySelectorAll('[data-q]').forEach((l) => { const ok = !q || l.dataset.q.includes(q); l.hidden = !ok; n += ok; }); g.hidden = !n; vis += n; }); const nd = document.querySelector('[data-pf-inst-nada]'); if (nd) nd.hidden = !!vis; }
  if (inp.matches('[data-pf-fb]')) { S.pfFb = Object.assign(S.pfFb || {}, { texto: inp.value }); } });
document.addEventListener('change', (e) => { if (e.target.matches && e.target.matches('[data-pf-ex-cat]')) { S.pfEx.cat = e.target.value; render(); } });

/* ---------- ações ---------- */
function pfAcao(a, el) {
  const ds = el.dataset;
  switch (a) {
    case 'pf-beta': S.profile.prefs.beta = !S.profile.prefs.beta; touch('profile'); basSom('toque'); render(); toast(S.profile.prefs.beta ? 'Recursos beta ligados. Eles aparecem com o selo Beta.' : 'Recursos beta desligados.'); return true;
    case 'pf-trava': pfTravaEscolher(ds.v); return true;
    case 'pf-ajustes': nativoPl().ajustes().catch(() => {}); document.addEventListener('visibilitychange', function v() { if (document.hidden) return; document.removeEventListener('visibilitychange', v); S.pfBio = null; render(); }); return true; // na volta, confere o Face ID de novo
    case 'pf-trava-apos': travaSalvar(Object.assign(travaCfg(), { apos: +ds.v })); basSom('toque'); render(); return true;
    case 'pf-avaliar': avalIr(); return true;
    case 'pf-gerenciar': pfGerenciar(false); return true;
    case 'pf-motivo': S.pfMotivo = S.pfMotivo === ds.v ? '' : ds.v; basSom('toque'); render(); return true;
    case 'pf-cancelar-ok': if (S.pfMotivo) { S.profile.cancelamento = { motivo: S.pfMotivo, em: new Date().toISOString() }; touch('profile'); } pfGerenciar(true); return true;
    case 'pf-doc': openTerms(ds.v === 'termos' ? 'termos' : 'privacidade'); return true;
    case 'pf-url': pfAbrirUrl(ds.v); return true;
    case 'pf-fb': { const f = S.pfFb || (S.pfFb = { tipo: 'sugestao', nota: 0 }); const tx = document.querySelector('[data-pf-fb]'); if (tx) f.texto = tx.value; f[ds.k] = ds.k === 'nota' ? +ds.v : ds.v; basSom('toque'); render(); return true; }
    case 'pf-fb-enviar': pfFbEnviar(); return true;
    case 'pf-ex': { const o = S.pfEx; if (ds.k === 'tipos') { o.tipos = o.tipos.includes(ds.v) ? o.tipos.filter((x) => x !== ds.v) : o.tipos.concat(ds.v); } else o[ds.k] = ds.v; basSom('toque'); render(); return true; }
    case 'pf-ex-baixar': pfExBaixar(); return true;
    case 'pf-pz-veste': { const o = S.profile.prefs.cif = cifOpcoes(), tira = o[ds.k] === ds.v; o[ds.k] = tira ? '' : ds.v; premVisto(ds.v); touch('profile'); cifAplicar(); basSom('cor'); el.setAttribute('aria-pressed', String(!tira));
      const h = document.querySelector('.pz-cif > .cifrao'); if (h && h.cifrao) h.cifrao.tocar(tira ? 'sim' : ds.g); return true; }
    case 'pf-ex-abrir': S.pfEx = Object.assign({ per: 'ano', tipos: ['gasto', 'entrada'], cat: '' }, S.pfEx, { fmt: ds.v }); basAbrir('pf-exportar'); return true;
    case 'pf-bk-ler': pfBkLer(); return true;
    case 'pf-indicar': pfIndicar(); return true;
    case 'pf-copiar': pfCopiar(pfIndLink(), 'Link copiado. É só colar e mandar.'); return true;
    case 'pf-afiliado': { const url = waLink(baseMsg(`Quero ser parceiro do ${CFG.marca || 'Cifrão'} e indicar clientes. O meu código é ${pfCodigo()}.`)); if (url) pfAbrirUrl(url); else toast(`Fale com o ${primeiroNome()} sobre a parceria.`); return true; }
    case 'pf-recomecar': pfRecomecar(); return true;
    case 'loja-restaurar': if (typeof lojaRestaurar === 'function') lojaRestaurar(); return true;
    default: return false;
  }
}

// grava quem indicou (uma vez, quando já tem perfil) e liga a trava do site; chamada no fim de cada render
/* ---------- País e idioma (tela config-id) ---------- */
const idpBandeira = (c) => (c ? `assets/img/bandeiras/${c.toLowerCase()}.svg` : ''); // flag-icons, MIT (LICENCA.txt na pasta)
function basTelaPaisIdioma() {
  const pais = S.profile.pais || '', cur = idiomaAtual();
  return `<div class="bas-pg idp"><button type="button" class="idp-x" data-act="bas-voltar" data-glass-skip aria-label="Voltar">${I.chev}</button>
    <div class="idp-d">${discoVidro(null, idpBandeira(pais))}</div>
    <h1 id="idp-t">Onde você mora</h1><button type="button" class="idp-p" data-glass-skip aria-haspopup="listbox" aria-expanded="false" aria-describedby="idp-t"><span${pais ? ' translate="no"' : ''}>${pais ? esc(paisNome(pais)) : 'Escolher o país'}</span>${I.chev}</button>
    <h2 id="idp-l">O app fala com você em</h2><div class="bvm-id" role="radiogroup" aria-labelledby="idp-l" translate="no" style="--n:${IDIOMAS.length};--i:${IDIOMAS.findIndex(([c]) => c === cur)}"><i aria-hidden="true" data-lente-fora></i>${IDIOMAS.map(([c, n]) => `<button type="button" role="radio" data-id="${c}" aria-checked="${c === cur}" aria-label="${esc(n)}">${esc(OLA[c])}</button>`).join('')}</div>
    <p class="idp-n" translate="no">${esc(IDIOMAS.find(([c]) => c === cur)[1])}</p><div class="idp-s" role="status" hidden></div></div>`;
}
function idpLigar() {
  const el = document.querySelector('.idp'); if (!el || el._lig) return; el._lig = true; const q = (s) => el.querySelector(s), bp = q('.idp-p'), seg = q('.bvm-id'), sug = q('.idp-s'); let indo = false;
  const liga = () => bvFaceLigar(q('.dv')); liga(); ofrLente(seg, '#1c2a86');
  // trocar a língua recarrega o app: grava o que estiver pendente antes
  const fala = async (c) => { if (indo || c === idiomaAtual()) return; indo = true; seg.style.setProperty('--i', IDIOMAS.findIndex(([x]) => x === c)); seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-checked', b.dataset.id === c)); if (seg._lente) seg._lente.sync(true); q('.idp-n').textContent = IDIOMAS.find(([x]) => x === c)[1]; sug.hidden = true; basSom('cor'); basVibra(6);
    await Promise.all([Promise.resolve(flush('profile')).catch(() => {}), new Promise((r) => setTimeout(r, 520))]); trocarIdioma(c); };
  seg.addEventListener('click', (e) => { const b = e.target.closest('[data-id]'); if (b) fala(b.dataset.id); });
  bp.addEventListener('click', () => vidroLista(bp, { raiz: '.idp', host: el, centro: true, rotulo: 'Onde você mora', itens: paisItens(paisNome), escolhido: S.profile.pais || '', ao: (c) => {
    if (c === S.profile.pais) return; S.profile.pais = c; touch('profile'); basSom('cor'); basVibra(8); const n = bp.firstElementChild; n.setAttribute('translate', 'no'); n.textContent = paisNome(c);
    const d = q('.idp-d'); d.innerHTML = discoVidro(null, idpBandeira(c)); liga(); q('.dv')._pulso({ ry: 620, y: -190, q: -1.4 }); // a bandeira nova chega girando
    const l = paisIdioma(c); sug.hidden = l === idiomaAtual(); if (!sug.hidden) { sug.innerHTML = `<span>Mudar o app para <b translate="no">${esc(IDIOMAS.find(([x]) => x === l)[1])}</b>?</span><button type="button">Mudar</button>`; sug.lastChild.onclick = () => fala(l); } } }));
}
// Planejamento: puxar uma alça do tubo muda o limite ou a meta na hora; ao soltar, grava (no mês, se ele tiver valor próprio; senão, no padrão) e dá para desfazer
function plnLigar() {
  const el = document.querySelector('.pp-pl'), tb = el && el.querySelector('.pp-tb'); if (!tb || el._lig || !tb.querySelector('.h')) return; el._lig = true;
  const m = +el.dataset.m, ent = +el.dataset.ent, V = { g: +el.dataset.g, i: +el.dataset.i }, tot = Math.max(ent, V.g + V.i), passo = tot >= 20000 ? 100 : tot >= 5000 ? 50 : 10; let P = null;
  const poe = (k, x) => {
    const v = Math.max(0, Math.min(tot - V[k === 'g' ? 'i' : 'g'], Math.round(x / passo) * passo)); if (v === V[k]) return; V[k] = v; const l = ent - V.g - V.i, h = tb.querySelector(`.h.${k}`), sp = el.querySelector('[data-pls]');
    el.style.setProperty('--g', V.g / tot); el.style.setProperty('--i', V.i / tot); el.querySelector(`[data-plv="${k}"]`).textContent = brl0(v); el.querySelector('[data-plv="l"]').textContent = brl0(Math.abs(l)); sp.textContent = l >= 0 ? sp.dataset.m1 : sp.dataset.m2;
    tb.querySelector('u').hidden = l >= 0; h.setAttribute('aria-valuenow', v); h.setAttribute('aria-valuetext', brl0(v)); basSom('dente', 0, v / tot);
  };
  const grava = (k) => {
    const p = S.plan, st = p.settings, L = k === 'g' ? 'orcamento' : 'metasAporte', c = k === 'g' ? 'orcPadrao' : 'metaAporte', mes = (p[L] || [])[m] != null, antes = mes ? p[L][m] : st[c];
    const por = (v) => { if (mes) p[L][m] = v; else st[c] = v; touch(); render(); }; if (V[k] === +el.dataset[k]) return; por(V[k]); basVibra(8);
    toastAcao(`${k === 'g' ? 'Gastar até' : 'Investir'} ${brl0(V[k])}${mes ? ` em ${MES_LONGO[m].toLowerCase()}` : ' por mês'}`, 'Desfazer', () => { if (S.plan === p) por(antes); });
  };
  tb.addEventListener('pointerdown', (e) => {
    if (e.button) return; const r = tb.getBoundingClientRect(), x = (e.clientX - r.left - 6) / (r.width - 12) * tot, dg = Math.abs(x - V.g), di = V.i || tb.querySelector('.h.i') ? Math.abs(x - V.g - V.i) : Infinity, k = di <= dg ? 'i' : 'g';
    if (Math.min(dg, di) / tot * r.width > 34) return; P = { k, id: e.pointerId, x: e.clientX, v: V[k], w: r.width - 12, on: false };
  });
  tb.addEventListener('pointermove', (e) => { if (!P || e.pointerId !== P.id) return; const d = e.clientX - P.x; if (!P.on) { if (Math.abs(d) < 4) return; P.on = true; tb.setPointerCapture(P.id); el.classList.add('puxa'); } poe(P.k, P.v + d / P.w * tot); });
  const fim = () => { if (!P) return; const q = P; P = null; el.classList.remove('puxa'); if (q.on) grava(q.k); }; tb.addEventListener('pointerup', fim); tb.addEventListener('pointercancel', fim);
  tb.querySelectorAll('.h').forEach((h) => { h.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); poe(h.dataset.pl, V[h.dataset.pl] + d * passo); clearTimeout(tb._t); tb._t = setTimeout(() => { if (h.isConnected) grava(h.dataset.pl); }, 900); } }); });
}
function pfSync() {
  try { const cod = sessionStorage.getItem('fp:ind'); if (cod && S.profile && S.user) { sessionStorage.removeItem('fp:ind'); if (!S.profile.indicadoPor && cod !== pfCodigo()) { S.profile.indicadoPor = { codigo: cod, em: new Date().toISOString() }; touch('profile'); } } } catch (e) { /* ignora */ }
  pfTravaSync(); ajuLigar(); idpLigar(); plnLigar();
}

Object.assign(BAS_TELAS, { 'config-id': basTelaPaisIdioma, 'pf-perso': basTelaPerso, 'pf-conexoes': basTelaConexoesPf, perfil: basTelaDados, 'perfil-inv': basTelaPerfilInvPf, planejamento: basTelaPlanejamentoPf, 'pf-inst': basTelaInst, 'pf-trava': basTelaTrava, 'pf-2fa': basTela2fa, 'pf-plano': basTelaPlanoPf, 'pf-planos': basTelaPlanos, 'pf-cancelar': basTelaCancelar, 'pf-seg': basTelaSeg, 'pf-backup': basTelaBackup, 'pf-feedback': basTelaFeedback, 'pf-exportar': basTelaExportar, 'pf-indicar': basTelaIndicar, 'pf-parceiro': basTelaParceiro });
BAS_SEM_OLHO.push('pf-perso', 'pf-conexoes', 'pf-inst', 'pf-trava', 'pf-2fa', 'pf-plano', 'pf-planos', 'pf-cancelar', 'pf-seg', 'pf-backup', 'pf-feedback', 'pf-exportar', 'pf-indicar', 'pf-parceiro');
