/* Interface comum: formatação, ícones, edição de células, tabelas, modais e contato. */
'use strict';
const nf = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const bf = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const bf0 = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
/* Olho oculto: com S.privado ligado, valores em reais viram "R$ ••••" em todo o app; percentuais continuam visíveis.
   Vale só dentro do painel (a página inicial não muda) e fica salvo neste aparelho. */
const MASCARA = '••••';
const oculto = () => typeof S !== 'undefined' && !!S.privado && S.screen === 'app';
// campos de valor em reais digitados pelo cliente: "300.000" é trezentos mil (ponto de milhar), não trezentos
const parseReais = (txt) => { const t = String(txt == null ? '' : txt).replace(/R\$|\s/g, ''); return /^\d{1,3}(\.\d{3})+$/.test(t) ? +t.replace(/\./g, '') : E.parseValor(t); };
const fmt = (v) => (Math.abs(v) < 0.005 ? '–' : oculto() ? MASCARA : nf.format(v));
const brl = (v) => (oculto() ? 'R$ ' + MASCARA : bf.format(Math.abs(v) < 0.005 ? 0 : v));
const brl0 = (v) => (oculto() ? 'R$ ' + MASCARA : bf0.format(Math.abs(v) < 0.5 ? 0 : v));
const pct = (v, d = 0) => (v == null || !isFinite(v) ? '–' : (v * 100).toLocaleString('pt-BR', { maximumFractionDigits: d }) + '%');
const fmtPct = (v) => (Math.abs(v) < 0.005 ? '–' : v.toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + '%');
const fmtPp = (v) => (Math.abs(v) < 0.05 ? '–' : (v > 0 ? '+' : '−') + Math.abs(v).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' p.p.');

const ic = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  geral: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M3.6 8.6l-.4 .4-.3 .6-.1 .6 0 .3 1.3 8.7 .1 .3 .3 .6 .4 .4 .6 .3 .6 .1 11.8 0 .6-.1 .3-.1 .3-.2 .4-.4 .3-.6 .1-.3 1.3-8.7 0-.6-.2-.6-.2-.3-.4-.4-7.2-5.2-.6-.3-.6-.1-.6 .1-.6 .3zM9.8 18l-.8-.1-.6-.4-.5-.5-.3-.7-.1-.7 .1-.6 .1-.3 .4-.6 .6-.5 .5-.2 .6-.1 4.6 0 .6 .1 .5 .3 .4 .4 .3 .4 .2 .3 .1 .6 0 .3-.1 .6-.1 .3-.3 .5-.4 .4-.3 .2-.5 .2-.6 .1z"/><path fill-opacity=".42" d="M14.1 16.9l.4-.1 .4-.1 .3-.3 .2-.6-.1-.5-.1-.4-.3-.3-.4-.1-.4-.1-4.4 0-.4 .1-.3 .3-.3 .5-.1 .3 .1 .6 .4 .5 .4 .1 .3 .1z"/></g>'),
  rendas: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M13.5 3l-.1-.5-.2-.4-.3-.3-.4-.2-.5-.1-.5 .1-.4 .2-.3 .3-.2 .4-.1 .5 0 5.7-1.1 0-.5 .1-.4 .4-.2 .4 0 .4 .2 .4 2.6 3.6 .4 .3 .3 .1 .5 0 .5-.3 2.7-3.7 .2-.4 0-.4-.1-.3-.2-.3-.3-.2-.5-.1-1.1 0z"/><path fill-opacity=".42" d="M18.3 21l.5-.1 .5-.2 .4-.4 .1-.2 .2-.5 0-.6-.2-.5-.1-.2-.4-.4-.2-.1-.5-.2-13.2 0-.5 .2-.4 .3-.3 .4-.2 .5 0 .3 .1 .5 .2 .5 .4 .4 .2 .1 .5 .2z"/></g>'),
  despesas: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M5.6 4.9l-.5 0-.6 .2-.5 .2-.5 .3-.4 .3-.3 .4-.3 .5-.2 .5-.2 .6 0 .5 0 6.9 .2 .6 .2 .5 .3 .5 .3 .4 .4 .3 .5 .3 .5 .2 .6 .2 .5 0 7.5 0-.1-.4-.1-.9 .1-.9 .2-.8 .3-.8 .5-.7 .5-.7 .7-.5 .7-.5 .8-.3 .8-.2 .9-.1 .9 .1 .6 .1 0-3.3 0-.5-.2-.6-.2-.5-.3-.5-.3-.4-.4-.3-.5-.3-.5-.2-.6-.2-.5 0zM9.5 9.2l.2 0 .4 .3 .2 .2 .1 .3 0 .3-.2 .4-.2 .2-.3 .2-.2 0-2.5 0-.3-.1-.2-.2-.3-.4 0-.4 .1-.3 .2-.2 .4-.3 .3 0z"/><path fill-opacity=".42" d="M22.3 17l0-.6-.2-.6-.2-.6-.3-.5-.4-.5-.5-.4-.5-.3-.6-.2-.6-.2-.6 0-.6 0-.6 .2-.6 .2-.5 .3-.5 .4-.4 .5-.3 .5-.2 .6-.2 .6 0 .6 0 .6 .2 .6 .2 .6 .3 .5 .4 .5 .5 .4 .5 .3 .6 .2 .6 .2 .6 0 .6 0 .6-.2 .6-.2 .5-.3 .5-.4 .4-.5 .3-.5 .2-.6 .2-.6z"/></g>'),
  inv: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M11.6 8.6l-.7 .3-.6 .4-.4 .6-.3 .7 0 8 .1 .7 .2 .4 .4 .6 .6 .4 .7 .3 .4 0 .7-.1 .7-.4 .5-.5 .4-.7 .1-.3 0-8 0-.4-.3-.7-.4-.6-.3-.2-.7-.4-.3-.1zM8 15l-.3-.7-.4-.6-.6-.4-.7-.3-.4 0-.7 .1-.7 .4-.5 .5-.4 .7-.1 .3 0 4 .3 .7 .4 .6 .3 .2 .3 .2 .7 .3 .8 0 .7-.3 .3-.2 .5-.5 .4-.7 .1-.3z"/><path fill-opacity=".42" d="M18.4 3.6l-.7 .1-.7 .4-.3 .2-.4 .6-.3 .7 0 .4 0 13 .1 .3 .4 .7 .5 .5 .7 .4 .7 .1 .7-.1 .7-.4 .3-.2 .2-.3 .4-.7 .1-.7 0-13-.3-.7-.4-.6-.3-.2-.7-.4z"/></g>'),
  pro: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M5.2 9.4l-.6 .2-.4 .4-.4 .4-.2 .6 0 .6 .2 .6 .4 .4 .3 .3 7.1 0-.6-.7-.5-.9-.4-.9-.3-1zM14.7 17.1l.5-.5 .3-.5 .1-.6-.1-.7-1.3-.3-.9-.4-.9-.5-8.2 0-.6 .2-.4 .4-.4 .4-.2 .6 0 .6 .2 .6 .4 .4 .3 .3zM3.6 18l-.4 .4-.4 .4-.2 .6 0 .6 .2 .6 .4 .4 .4 .4 .6 .2 9.8 0 .6-.2 .4-.4 .4-.4 .2-.6 0-.6-.1-.3-.3-.5-.4-.4-.5-.3-.3-.1-9.5 0-.6 .1z"/><path fill-opacity=".42" d="M22 8.2l-.1-.9-.2-.8-.3-.8-.5-.8-.5-.7-.7-.5-.8-.5-.8-.3-.8-.2-.9-.1-.9 .1-.8 .2-.8 .3-.8 .5-.7 .5-.5 .7-.5 .8-.3 .8-.2 .8-.1 .9 .1 .9 .2 .8 .3 .8 .5 .8 .5 .7 .7 .5 .8 .5 .8 .3 .8 .2 .9 .1 .9-.1 .8-.2 .8-.3 .8-.5 .7-.5 .5-.7 .5-.8 .3-.8 .2-.8z"/></g>'),
  cart: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M11 13l0-7.6-.2-.4-.2-.1-.3-.1-.7 0-1.3 .4-1.3 .5-1.1 .8-1 .9-.9 1.1-.6 1.3-.5 1.3-.2 1.5 .1 1.3 .2 1.3 .5 1.3 .7 1.3 1 1.1 1 .9 1.1 .6 1.3 .6 1.5 .2 1.4 .1 1.4-.2 1.3-.5 1.3-.6 1.1-.9 .9-1 .8-1.1 .5-1.3 .4-1.3 0-.7-.1-.4-.2-.2-.3-.1z"/><path fill-opacity=".42" d="M13.7 2.8l-.4 .1-.1 .1-.2 .2-.1 .3 0 6.9 .1 .3 .1 .2 .2 .1 .3 .1 6.9 0 .2 0 .2-.2 .2-.2 .1-.4-.2-1-.3-.9-.3-.9-.5-.8-.8-1.1-.7-.7-.7-.6-1.2-.7-1.3-.5z"/></g>'),
  clientes: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M12.7 7.4l-.2-.5-.2-.6-.3-.5-.4-.4-.4-.4-.5-.3-.6-.2-.5-.2-.6 0-.6 0-.5 .2-.6 .2-.5 .3-.4 .4-.4 .4-.3 .5-.2 .6-.2 .5 0 .6 0 .6 .2 .5 .2 .6 .3 .5 .4 .4 .4 .4 .5 .3 .6 .2 .5 .2 .6 0 .6 0 .5-.2 .6-.2 .5-.3 .4-.4 .4-.4 .3-.5 .2-.6 .2-.5 0-.6zM6.4 13.4l-.6 0-.6 .2-.6 .2-.6 .4-.4 .4-.4 .4-.4 .6-.2 .6-.2 .6 0 .6 0 .7 .2 .6 .2 .6 .4 .6 .4 .4 .4 .4 .6 .4 .6 .2 .6 .2 .6 0 5.2 0 .6 0 .6-.2 .6-.2 .6-.4 .4-.4 .4-.4 .4-.6 .2-.6 .2-.6 0-.6 0-.7-.2-.6-.2-.6-.4-.6-.4-.4-.4-.4-.6-.4-.6-.2-.6-.2-.6 0z"/><path fill-opacity=".42" d="M19.5 6.6l-.4-.8-.7-.7-.4-.3-.9-.3-1 0-.5 .2-.8 .4-.7 .7-.3 .4-.2 .6 .2 1.1-.1 .9 .4 .6 .3 .4 .8 .6 .9 .3 1 0 .5-.2 .8-.4 .7-.7 .3-.4 .1-.4 .2-1zM15.6 12.8l-.5 .2-.6 .2 .6 .5 .7 .8 .4 .7 .3 .7 .1 .6 .1 .9-.1 1-.2 .8-.2 .5-.4 .7 2.2 0 .6 0 .5-.2 .5-.2 .5-.3 .4-.4 .4-.4 .3-.5 .2-.5 .2-.5 0-1 0-.6-.2-.5-.2-.5-.3-.5-.4-.4-.4-.4-.5-.3-.5-.2-.5-.2-.6 0z"/></g>'),
  relatorio: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M7.4 2.4l-.6 .2-.5 .2-.5 .3-.5 .4-.4 .5-.3 .5-.2 .5-.2 .6 0 .6 0 11.6 0 .6 .2 .6 .2 .5 .3 .5 .4 .5 .5 .4 .5 .3 .5 .2 .6 .2 .6 0 8 0 .6 0 .6-.2 .5-.2 .5-.3 .5-.4 .4-.5 .3-.5 .2-.5 .2-.6 0-.6 0-11.6 0-.6-.2-.6-.2-.5-.3-.5-.4-.5-.5-.4-.5-.3-.5-.2-.6-.2-.6 0-8 0zM8.4 11.9l.6 0 .6 .2 0-1.5 .1-.5 .2-.4 .3-.4 .5-.4 .5-.3 .5-.1 .4 0 .6 .1 .3 .1 .5 .3 .3 .3 .3 .4 .3 .8 .6-.2 .6 0 .5 .1 .5 .3 .3 .2 .4 .5 .3 .5 .1 .5 0 4.6-.1 .6-.3 .6-.4 .5-.4 .3-.5 .2-.6 .1-.4 0-.5-.1-.5-.3-.3-.3-.7 .5-.3 .1-.6 .1-.4 0-.5-.1-.5-.3-.4-.3-.6 .5-.7 .2-.6 0-.4-.1-.6-.3-.3-.2-.4-.5-.3-.5-.1-.3 0-.5 0-2.9 .2-.7 .3-.5 .3-.3 .6-.4zM8.4 7.4l-.5-.1-.2-.2-.2-.2-.1-.5 .1-.5 .2-.2 .2-.2 .3-.1 4.8 0 .3 .1 .2 .2 .2 .2 .1 .3 0 .4-.2 .4-.2 .2-.4 .2z"/><path fill-opacity=".42" d="M11.8 9.6l-.4 .1-.3 .3-.3 .3-.1 .4 0 6.2 .1 .6 .3 .3 .5 .3 .4 .1 .4-.1 .5-.3 .3-.3 .1-.4 0-6.2-.1-.6-.4-.5-.6-.2zM16.5 12.3l-.1-.4-.3-.3-.4-.1-.4-.1-.4 .1-.4 .1-.3 .3-.1 .4-.1 .4 0 4.4 .1 .4 .3 .3 .5 .3 .6 .1 .4-.1 .3-.3 .3-.5 .1-.4 0-4.2zM8.3 13.1l-.5 .3-.3 .3-.1 .4 0 3 .2 .6 .3 .3 .4 .1 .6 .1 .4-.1 .3-.3 .3-.5 .1-.4 0-2.8-.2-.6-.5-.4-.4-.1z"/></g>'),
  mais: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M7.2 11.7l-.2-.7-.2-.3-.5-.5-.3-.2-.7-.2-.6 0-.7 .2-.6 .4-.2 .3-.3 .6-.1 .7 0 .3 .1 .4 .3 .6 .5 .5 .6 .3 .4 .1 .6 0 .7-.2 .6-.4 .2-.3 .2-.3 .2-.7zM14.1 11.3l-.1-.3-.4-.6-.6-.4-.7-.2-.6 0-.4 .1-.3 .1-.6 .4-.4 .6-.1 .3-.1 .7 .1 .7 .1 .3 .4 .6 .6 .4 .3 .1 .7 .1 .7-.1 .3-.1 .6-.4 .4-.6 .1-.3 .1-.7zM21.1 11.3l-.1-.3-.4-.6-.6-.4-.7-.2-.6 0-.4 .1-.3 .1-.6 .4-.4 .6-.2 .7 0 .3 .1 .7 .1 .3 .4 .6 .6 .4 .3 .1 .7 .1 .7-.1 .3-.1 .6-.4 .4-.6 .2-.7 0-.3z"/></g>'),
  chev: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M13.4 12l-5.3 5.7-.2 .5-.1 .7 .2 .5 .5 .5 .5 .2 .4 .1 .5-.1 .7-.4 6.2-6.6 .2-.4 .2-.7-.2-.7-.2-.4-6.2-6.6-.4-.3-.8-.2-.4 .1-.5 .2-.5 .5-.2 .5 .1 .7 .2 .5z"/></g>'),
  down: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M10.9 16.7l.4 .3 .5 .2 .4 0 .7-.3 6.8-6.6 .3-.4 .2-.7-.1-.5-.4-.6-.4-.3-.4-.2-.5 0-.7 .3-5.7 5.5-5.7-5.5-.4-.2-.8-.1-.4 .2-.4 .3-.4 .6-.1 .5 .1 .5 .2 .5z"/></g>'),
  plus: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M10.3 19.9l.2 .5 .3 .4 .4 .3 .5 .2 .6 0 .5-.2 .4-.3 .3-.4 .2-.5 0-.3 0-5.9 6.2 0 .5-.2 .4-.3 .3-.4 .2-.5 0-.6-.2-.5-.3-.4-.2-.2-.5-.2-.5-.1-5.9 0 0-6.2-.2-.5-.3-.4-.4-.3-.5-.2-.3 0-.5 .1-.5 .2-.4 .4-.2 .5-.1 .5 0 5.9-6.2 0-.5 .2-.4 .3-.3 .4-.2 .5 0 .3 .1 .5 .2 .5 .4 .4 .5 .2 .5 .1 5.9 0z"/></g>'),
  x: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M17 19.3l.5 .3 .5 0 .5 0 .5-.3 .3-.3 .3-.5 0-.5 0-.5-.1-.2-.3-.5-4.9-4.8 5-5 .3-.5 0-.5 0-.5-.3-.5-.3-.3-.5-.3-.2 0-.3-.1-.5 .1-.5 .3-5 5-5-5-.5-.3-.5-.1-.5 .1-.5 .3-.3 .3-.2 .3-.1 .4-.1 .3 .1 .5 .3 .5 5 5-5 5-.3 .5-.1 .5 .1 .5 .3 .5 .3 .3 .3 .2 .4 .1 .6 0 .4-.1 .3-.2 5-5z"/></g>'),
  chat: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M19.5 11l-.4-1.2-.5-1-.7-1-.8-.8-1.1-.8-1.1-.6-1.2-.4-1.4-.3-1.4-.1-1.2 .1-1.4 .3-1.2 .4-1.1 .6-1.1 .8-.8 .8-.7 1-.6 1.2-.3 1.1-.1 1 .1 1.2 .3 1.1 .6 1.2 .6 .9 .3 .4-.4 2.7-.1 .2 .2 .4 .3 .3 .5 0 3.3-1.3 1.6 .3 1.4 .1 1.3-.1 1.3-.3 1.2-.4 1.1-.6 1-.7 .9-.9 .7-1 .5-1 .4-1.2 .1-1.1zM8.8 12.2l-.2 .6-.2 .4-.4 .2-.6 .1-.4 0-.6-.3-.2-.4-.1-.6 .1-.6 .2-.4 .6-.3 .4-.1 .6 .2 .4 .2 .2 .4zM12.3 12l0 .4-.2 .6-.5 .4-.4 .1-.4 0-.6-.2-.3-.3-.2-.6 0-.4 .2-.6 .3-.3 .6-.2 .4 0 .6 .2 .3 .3zM15.9 12l0 .4-.2 .6-.5 .4-.4 .1-.4 0-.6-.2-.3-.3-.2-.6 0-.4 .2-.6 .5-.4 .4-.1 .4 0 .6 .2 .3 .3z"/><path fill-opacity=".42" d="M22.1 6.7l-.2-.7-.3-.7-.4-.6-.5-.6-.6-.4-.7-.4-.8-.3-.8-.1-.8-.1-.8 .1-.8 .1-.8 .3-.7 .4-.4 .3 .6 .1 1.4 .6 1.2 .6 1.2 .9 .9 1 .8 1.1 .6 1.2 .4 1.2 .6-.6 .4-.6 .3-.7 .2-.7 .1-.7z"/></g>'),
  lock: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M7.8 9.8l-.6 0-.6 .2-.6 .2-.6 .4-.4 .4-.4 .4-.4 .6-.2 .6-.2 .6 0 .6 0 3.8 0 .6 .2 .6 .2 .6 .4 .6 .4 .4 .4 .4 .6 .4 .6 .2 .6 .2 .6 0 8.4 0 .6 0 .6-.2 .6-.2 .6-.4 .4-.4 .4-.4 .4-.6 .2-.6 .2-.6 0-.6 0-3.8 0-.6-.2-.6-.2-.6-.4-.6-.4-.4-.4-.4-.6-.4-.6-.2-.6-.2-.6 0zM13.8 14.4l-.1 .5-.1 .3-.4 .4-.4 .3 0 1.7 0 .4-.2 .2-.3 .2-.3 .1-.4-.1-.3-.3-.1-.4 0-1.8-.6-.5-.3-.5-.1-.5 .1-.5 .1-.3 .4-.4 .4-.4 .3-.1 .5 0 .5 0 .5 .3 .4 .4 .3 .5z"/><path fill-opacity=".42" d="M9.3 7.3l.2-.6 .2-.5 .4-.5 .5-.4 .8-.3 .6-.1 .6 .1 .6 .2 .5 .3 .6 .7 .2 .5 .2 .6 0 1.4 1.6 0 .6 .1 .6 .1 0-1.4-.1-1-.4-1.2-.4-.7-.7-.8-.9-.8-.7-.4-1.2-.4-1.2-.1-.6 0-1 .3-1.2 .5-.5 .4-.5 .5-.8 .9-.5 1.2-.3 1.2 0 1.8 .6-.1 .6-.1 1.6 0z"/></g>'),
  user: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M21.5 10.5l-.4-1.5-.5-1.4-.8-1.2-1-1.2-1.2-1-1.2-.8-1.4-.5-1.5-.4-1.5-.1-1.5 .1-1.5 .4-1.4 .5-1.2 .8-1.2 1-1 1.2-.8 1.2-.5 1.4-.4 1.5-.1 1.5 .1 1.5 .4 1.5 .5 1.4 .8 1.2 1 1.2 1.2 1 1.2 .8 1.4 .5 1.5 .4 1.5 .1 1.5-.1 1.5-.4 1.4-.5 1.2-.8 1.2-1 1-1.2 .8-1.2 .5-1.4 .4-1.5 .1-1.5zM10.2 13.7l-.9-.5-.5-.5-.4-.4-.4-.6-.2-.6-.3-.9 0-.7 .1-.7 .1-.5 .3-.7 .3-.6 .6-.6 .5-.5 .5-.3 .6-.2 .9-.3 .7 0 .7 .1 .5 .1 .7 .3 .6 .3 .5 .5 .6 .6 .3 .6 .3 .7 .2 .7 0 .7-.1 .7-.2 .7-.2 .5-.3 .6-.5 .5-.5 .5-.9 .5 .7 .2 1.1 .5 .9 .5 .9 .8 .8 .9 .4 .7 .1 .5-.2 .5-.2 .3-.9 .7-1.2 .8-1.3 .5-1.4 .4-1.4 .1-1.4-.1-1.6-.4-1.3-.5-1.2-.8-1-.9-.3-.4 0-.4 .1-.3 .4-.7 .7-.8 .9-.8 1.2-.7 .9-.4z"/><path fill-opacity=".42" d="M15.2 8.5l-.2-.4-.2-.5-.4-.4-.4-.4-.5-.2-.4-.2-.6-.2-.5 0-.5 0-.6 .2-.4 .2-.5 .2-.4 .4-.4 .4-.2 .5-.2 .4-.2 .6 0 .5 0 .5 .2 .6 .2 .4 .2 .5 .4 .4 .4 .4 .5 .2 .4 .2 .6 .2 .5 0 .5 0 .6-.2 .4-.2 .5-.2 .4-.4 .4-.4 .2-.5 .2-.4 .2-.6 0-.5 0-.5zM17.3 17.3l-.6-.8-.8-.6-.9-.6-1-.4-1-.2-1-.1-1 .1-1 .2-1 .4-.9 .6-.8 .6-.6 .8-.3 .4 .9 .8 1.1 .6 1.1 .5 1.2 .3 1.3 .1 1.3-.1 1.2-.3 1.1-.5 1.1-.6 .9-.8z"/></g>'),
  up: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M12 10.6l5.7 5.5 .7 .3 .5 0 .4-.2 .6-.5 .2-.4 .1-.8-.2-.4-.3-.4-6.6-6.4-.6-.4-.5-.1-.5 .1-.6 .4-6.6 6.4-.3 .4-.2 .7 .1 .5 .2 .4 .6 .5 .4 .2 .5 0 .7-.3z"/></g>'),
  edit: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M7.1 14l-.3-.1-.3 .1-.3 .1-.2 .3-1 3.9 .1 .4 .3 .3 .4 0 3.8-1 .3-.2 .1-.3 .1-.3-.1-.3zM7.8 11.8l-.2 .2-.1 .3 .1 .5 .1 .3 3.1 3.1 .4 .2 .5 .1 .3-.1 .2-.2 5.4-5.4 .2-.4 .1-.5-.1-.3-.2-.2-3-3-.4-.2-.4-.1-.3 .1-.3 .2z"/><path fill-opacity=".42" d="M20.7 5.3l-2-2-.6-.3-.6-.1-.6 .1-.6 .3-.4 .5-.3 .5-.1 .6 .1 .6 .1 .3 .4 .5 1.8 1.8 .6 .3 .6 .1 .6-.1 .5-.3 .3-.2 .2-.2 .3-.6 .1-.6-.1-.6z"/></g>'),
  check: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M8.5 18.6l.4 .2 .7 .2 .8-.2 .4-.3 9.9-10.6 .2-.5 .1-.4-.2-.8-.3-.4-.7-.3-.4-.1-.5 .1-.5 .2-8.9 9.4-4-3.8-.7-.3-.5 0-.5 .2-.4 .3-.3 .6-.1 .5 .1 .5 .2 .5z"/></g>'),
  mail: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M6.4 4.8l-.6 0-.6 .2-.6 .2-.6 .4-.4 .4-.4 .4-.4 .6-.2 .6-.2 .6 0 .6 0 6.4 0 .6 .2 .6 .2 .6 .4 .6 .4 .4 .4 .4 .6 .4 .6 .2 .6 .2 .6 0 11.2 0 .6 0 .6-.2 .6-.2 .6-.4 .4-.4 .4-.4 .4-.6 .2-.6 .2-.6 0-.6 0-6.4 0-.6-.2-.6-.2-.6-.4-.6-.4-.4-.4-.4-.6-.4-.6-.2-.6-.2-.6 0zM16 5.5l.6 .1 .5 .2 .5 .3 .3 .4 .3 .5 .1 .5 0 .7-.2 .5-.2 .4-.4 .5-4.1 3.2-.3 .3-.5 .2-.5 .1-.5-.1-.5-.1-.5-.3-4.1-3.4-.4-.4-.3-.6-.1-.3 0-.6 .1-.5 .1-.3 .3-.5 .2-.2 .5-.3 .5-.2 .6-.1z"/><path fill-opacity=".42" d="M8 6.6l-.5 .1-.3 .2-.3 .3-.1 .4 0 .3 .2 .6 .2 .2 4 3.3 .4 .2 .3 .1 .5-.1 .4-.2 4-3.3 .3-.4 .1-.4-.1-.5-.1-.3-.5-.4-.3-.1z"/></g>'),
  tel: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M4.2 3.9l-.5 1.7 0 .9 .3 .8 .3 .6 .5 1.7 .4 .9 .7 1.6 1 1.4 1 1.4 1.3 1.2 1.3 1.1 .8 .5 1.4 .7 1.6 .7 1.8 .6 1 .5 .9 .1 .5 0 1.6-.5 .4-.1 .3-.4 .2-.3 .2-.4 0-.4-.1-.5-.5-1.7-.5-.6-.4-.4-.8-.3-.4-.2-.9 0-.9 .3-1 .7-.4 .1-.3-.1-1.3-.6-1.2-.7-1.4-1.2-.9-1.1-1.1-1.6-.6-1.3-.1-.3 .1-.4 .7-1 .2-.4 .1-.9 0-.5-.3-.8-.3-.4-.3-.4-.6-.5-.5-.1-.7-.2-.5-.2-.8-.1-.6 .2-.4 .4z"/><path fill-opacity=".42" d="M16 5.5l.5 .3 1 .7 .7 1 .5 1.1 .1 .6 .1 .8 .2 .4 .2 .2 .4 .1 .3 0 .4-.2 .2-.2 .1-.4 0-.9-.2-1-.3-.8-.4-.7-.4-.7-.6-.7-.7-.5-.7-.5-.8-.4-.6-.2-1-.2-.9 0-.3 0-.3 .3-.2 .4 0 .3 .1 .4 .2 .2 .4 .2 .8 .1zM15.1 8.4l.5 .5 .1 .3 .2 1 .3 .3 .4 .2 .3 0 .3 0 .3-.3 .2-.3 0-.2 0-.9-.3-.6-.2-.5-.6-.7-.4-.3-.6-.3-.6-.3-.9 0-.2 0-.3 .2-.3 .3 0 .3 0 .4 .2 .3 .3 .3 .7 .1z"/></g>'),
};
// Marca: a escrita oficial "cifrão" (kit em E:Cifrao-marca, gerado por gerar.js); no ícone pequeno ainda o "$"
const LOGO = `<svg class="logo-ic" width="28" height="28" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="24" fill="var(--ink)"/><text x="50" y="73" text-anchor="middle" font-family="inherit" font-size="66" font-weight="800" fill="var(--bg)">$</text></svg>`;
const logoMarca = (cls, traco) => `<span class="marca${cls ? ' ' + cls : ''}" role="img" aria-label="${esc(CFG.marca)}${CFG.submarca ? ', ' + esc(CFG.submarca) : ''}"><svg class="marca-w" aria-hidden="true" viewBox="170 190 1740 302">${traco ? '<mask id="marca-traco" maskUnits="userSpaceOnUse" x="0" y="0" width="2100" height="700"><g fill="none" stroke="#fff" stroke-width="84" stroke-linecap="round" stroke-linejoin="round"><path d="M520 240H330A122 105 0 0 0 330 450H530"/><path d="M631 330V445"/><path d="M742 445V300A75 75 0 0 1 817 225H890"/><path d="M742 330H890"/><path d="M976 445V340A60 60 0 0 1 1036 280H1165"/><path d="M1255 320C1300 285 1380 280 1420 280A77 77 0 0 1 1497 357V445"/><path d="M1497 372C1400 360 1250 370 1248 410C1248 450 1330 452 1400 445C1450 440 1490 425 1497 405"/><path d="M1320 235C1340 205 1370 215 1400 225S1460 225 1475 205"/><path d="M1601 365a141 88 0 1 0 282 0a141 88 0 1 0 -282 0"/></g></mask>' : ''}<path fill="currentColor" fill-rule="evenodd"${traco ? ' mask="url(#marca-traco)"' : ''} d="M1354 482C1401 477.7 1439.7 464 1469.2 441L1472 438.8L1472 442.2C1472.1 445.3 1472.3 447.7 1473.5 457.5C1474.7 466.4 1483.4 474.9 1493.8 477.1C1504.8 479.4 1515.2 474.7 1521.5 464.5L1524.5 459.7L1524.8 400.2C1525.1 331.8 1524.8 328.5 1517.9 314.2C1501.4 280 1455.2 263.7 1375 263.6C1323.8 263.6 1291.3 270.2 1264.5 286.1C1243.8 298.3 1227.3 320.4 1230 332.4C1231.5 339.2 1230.8 339 1256.1 339L1278.9 339L1282.5 331.2C1293.1 308.4 1314.8 300.7 1368.5 300.6C1432.7 300.4 1468.1 313.9 1471.6 339.7C1472.1 344.1 1472 344.9 1470.3 345.9C1463.2 349.6 1432.4 352.8 1381 355C1353 356.2 1326 358.3 1311.7 360.5C1263.4 367.8 1232.3 384.1 1221 408.1C1206.9 438.3 1226.7 466.3 1270.2 477.6C1288.8 482.4 1327 484.4 1354 482ZM1772 475.5C1832.9 468.2 1874.2 443.7 1893.5 403.5C1904.4 381 1904.4 352.8 1893.5 329.4C1879.9 299.9 1852.3 279 1814.6 269.5C1772.5 258.9 1703.2 258.4 1662.5 268.4C1614 280.3 1576.8 311.9 1565.8 350.5C1562.6 361.7 1562.7 383.7 1565.9 395.5C1574.7 428.3 1601 453.7 1639.5 466.7C1656.3 472.3 1674.1 475.5 1699.5 477.4C1711.6 478.3 1759.2 477.1 1772 475.5ZM984.7 474.5C991.1 472.6 999.1 465.6 1001.6 459.8C1003.3 455.8 1003.5 451.2 1004.1 403C1004.6 358.9 1004.9 349.6 1006.3 345.1C1011.7 327.1 1022.9 316.1 1043 308.8C1049.5 306.5 1049.6 306.5 1114 306C1171.4 305.6 1178.8 305.3 1181.5 303.9C1196.1 295.8 1197.2 277.9 1183.6 269.5L1178.7 266.5L1109.6 266.5L1040.5 266.5L1029.1 269.2C992.4 278 963.4 302.6 953.1 333.5C948.6 347.2 948 355.2 948 405.5C948 459.5 947.9 459.1 956.4 467.6C964.3 475.4 973.7 477.8 984.7 474.5ZM752.3 473.4C758.3 471.4 765.2 465.2 768.2 459.2L770.5 454.5L770.8 402.3L771.1 350.1L834.3 349.8C903.2 349.5 901.5 349.6 907.8 343.7C917 335.1 915.8 319.2 905.5 312.1C899.7 308.1 897.2 308 833.1 308L770.8 308L771.2 295.2C771.8 280.5 773.4 275.2 780 266.4C784.5 260.4 790.3 256.2 799 252.8C804.4 250.6 805.8 250.5 854 250L903.5 249.5L907.9 247C914.9 243 918.3 238.1 918.8 231.1C919.6 219.8 913 211.4 901.4 209C892.7 207.2 801.6 208.3 792.4 210.3C760.3 217.3 737 234.2 724.6 259.4C714.5 279.7 713.8 288.1 714.2 380.5L714.5 454.5L717.2 459.6C723.9 472.3 738.6 478.1 752.3 473.4ZM643.5 471.6C649.9 468.7 656.2 461.6 658.3 454.9C660.7 447.5 660.9 329.3 658.5 321.2C651.2 296.7 616.5 294.2 605.8 317.5L603.5 322.5L603.2 385.9C602.9 457.9 602.8 456.5 610.3 464.7C618.8 474 632.5 476.8 643.5 471.6ZM535.6 471.5C553.7 466.1 558.7 443 544.3 431.1C536.7 424.8 539.9 425 436.9 425C378.2 425 339.3 424.6 332.9 423.9C283 418.8 246.5 395 239.9 363.1C238 353.7 239.2 337.8 242.5 329.5C254.8 298.9 285.7 277.3 328 269.9C332.4 269.1 365.2 268.5 429 268.1L523.5 267.5L529.2 264.8C542.3 258.7 546.5 244 538.6 232.2C534.8 226.6 529.6 223.5 521.5 222.1C513.3 220.6 361.2 220.6 342.9 222C276.9 227.2 224.1 254.7 195.5 298.8C177.9 326.1 174 360.8 185.1 391.3C199 429.9 237.4 458.6 289 468.9C307.2 472.6 312.1 472.7 422.6 472.9C515.1 473 531.3 472.8 535.6 471.5ZM1323 448.9C1285.4 445.6 1267.6 432.6 1275.9 414.5C1280 405.4 1295.1 396.1 1312.2 392C1329.2 388 1340.1 386.9 1402.5 383C1423.9 381.6 1447.8 378.8 1461.4 376C1466.8 374.9 1471.4 374 1471.6 374C1472.4 374 1472 384.1 1470.9 388.9C1468.6 399.7 1455.5 415.2 1440.2 425.3C1413.1 443.2 1365.9 452.7 1323 448.9ZM1710 435.3C1678 432.2 1663 427.9 1647.4 417.2C1615.6 395.6 1611.4 357.7 1637.8 330.7C1655.3 312.7 1678.4 304.3 1716.1 302C1769.7 298.8 1806.8 308.4 1828.5 331.1C1864.1 368.4 1838.2 419.6 1777.5 431.9C1760.2 435.4 1727.6 437.1 1710 435.3ZM1448.6 249.8C1464.2 245.2 1480.9 233 1485.9 222.7C1488.9 216.5 1488.8 208.7 1485.7 205.6C1480.9 200.8 1470 201.4 1463.7 206.9C1446.4 221.9 1427.3 223.3 1399.7 211.3C1373 199.8 1355.9 197.5 1336.1 203C1313.7 209.2 1295.7 225.1 1294.2 239.9C1293.9 243.5 1294.2 245.1 1295.8 247C1297.7 249.3 1298.4 249.5 1306.8 249.5C1315.7 249.5 1315.7 249.5 1319.8 245.8C1331.4 235.4 1349.9 231.5 1367.1 235.9C1371.2 236.9 1379.8 240.1 1386.3 242.9C1397.3 247.6 1408.7 251.3 1415.5 252.4C1423 253.5 1440.6 252.2 1448.6 249.8Z"/><circle class="marca-p" cx="631" cy="246" r="32"/></svg>${CFG.submarca ? `<span class="marca-s" aria-hidden="true">${esc(CFG.submarca)}</span>` : ''}</span>`;

/* ---------- contato com o consultor ---------- */
const waDigits = () => String(CFG.whatsapp || '').replace(/\D/g, '');
const waLink = (msg) => (waDigits() ? 'https://wa.me/' + waDigits() + (msg ? '?text=' + encodeURIComponent(msg) : '') : '');
const mailLink = (subj, body) => (CFG.email ? 'mailto:' + CFG.email + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body || '') : '');
const baseMsg = (extra) => `Olá, ${primeiroNome()}! ${S.profile && S.profile.nome ? 'Aqui é ' + S.profile.nome + '. ' : ''}${extra || `Gostaria de conversar sobre o meu planejamento no ${CFG.marca}.`}`;
const ext = 'target="_blank" rel="noopener noreferrer"';
function contactButtons(msg, subj, o) {
  o = o || {}; const b = [];
  if (CFG.agendaUrl) b.push(`<a class="btn primary" href="${esc(CFG.agendaUrl)}" ${ext}>Agendar conversa</a>`);
  const w = waLink(msg || baseMsg()); if (w) b.push(`<a class="btn ${CFG.agendaUrl ? '' : 'primary'}" href="${esc(w)}" ${ext}>WhatsApp</a>`);
  const m = mailLink(subj || CFG.marca, msg || baseMsg()); if (m) b.push(`<a class="btn" href="${esc(m)}" ${ext}>E-mail</a>`);
  if (CFG.linkedinUrl) b.push(`<a class="btn" href="${esc(CFG.linkedinUrl)}" ${ext}>LinkedIn</a>`);
  if (!b.length) return `<p class="cap">Os canais de contato do ${esc(primeiroNome())} estão sendo configurados.</p>`;
  return `<div class="btn-row">${b.join('')}</div>`;
}
function openContact() { infoBox(`Falar com o ${primeiroNome()}`, `<p class="mmsg">${esc(CFG.consultor)} atende diretamente os clientes do ${esc(CFG.marca)}. Escolha o canal de sua preferência.</p>${contactButtons()}`); }
function openTerms() { infoBox('Privacidade e termos de uso', politicaHtml(CFG, Store.mode === 'cloud')); } // texto em politica.js (também em privacidade.html)

/* ---------- edição de células (qualquer elemento com a classe "ed") ---------- */
const findCell = (ri, m) => document.querySelector(`.ed[data-ri="${ri}"][data-m="${m}"]`);
const findAny = (ri) => document.querySelector(`.ed[data-ri="${ri}"]`);
const isEditing = () => !!document.querySelector('.cell-input') || !!($('#modal') && $('#modal').open) || !!(typeof S !== 'undefined' && S.wgArrastando);
const isTyping = () => {
  const a = document.activeElement;
  return !!(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && !['checkbox', 'radio', 'file', 'button', 'submit'].includes(a.type) && (a.closest('#view') || a.closest('#admin')));
};
function neighbor(ri, m, dir) {
  if (dir === 'left' || dir === 'right') { const dm = dir === 'right' ? 1 : -1; for (let mm = m + dm; mm >= 0 && mm < 12; mm += dm) if (findCell(ri, mm)) return { ri, m: mm }; return null; }
  const dr = dir === 'down' ? 1 : -1;
  for (let rr = ri + dr; rr >= 0 && rr < RI; rr += dr) { const c = findCell(rr, m) || findAny(rr); if (c) return { ri: rr, m: +c.dataset.m }; }
  return null;
}
const CART_FIELD = { al: 'alvo', va: 'valor', pc: 'preco' };
const kindOf = (k) => (CART_FIELD[k] ? 'profile' : 'plan');
function cartEntry(key, create) {
  const c = S.profile.carteira; let e = c.find((x) => x.k === key);
  if (!e && create) { e = { k: key, alvo: 0, valor: null, preco: null }; c.push(e); }
  return e;
}
function applyCell(ds, val, empty) {
  const p = S.plan; const m = +ds.m;
  if (ds.k === 'rv') { const r = p.rendas.find((x) => x.id === ds.id); if (r) r.valores[m] = val; }
  else if (ds.k === 'dv') { const d = p.despesas.find((x) => x.id === ds.id); if (d && !d.parcel) d.valores[m] = val; }
  else if (ds.k === 'orc') p.orcamento[m] = empty ? null : val;
  else if (ds.k === 'ma') p.settings.metaAporte = Math.max(0, empty ? 0 : val);
  else if (ds.k === 'mam') { p.metasAporte = p.metasAporte || new Array(12).fill(null); p.metasAporte[m] = empty ? null : Math.max(0, val); }
  else if (ds.k === 'ap' || ds.k === 'pr') { const a = p.ativos.find((x) => x.id === ds.id); if (a) a[ds.k][m] = val; }
  else if (CART_FIELD[ds.k]) { const e = cartEntry(ds.id, true); e[CART_FIELD[ds.k]] = empty && ds.k !== 'al' ? null : val; }
  return kindOf(ds.k);
}
function paintCell(el, val) {
  el.classList.remove('editing', 'z', 'neg', 'auto');
  if (Math.abs(val) < 0.005) el.classList.add('z');
  if (val < -0.004) el.classList.add('neg');
  el.dataset.v = String(val);
  el.textContent = el.dataset.fmt === 'pct' ? fmtPct(val) : el.dataset.fmt === 'brl' ? brl0(val) : fmt(val);
}
function startEdit(el, seed) {
  if (el.classList.contains('editing')) return;
  const cur = +el.dataset.v || 0; const isPct = el.dataset.fmt === 'pct';
  const inp = document.createElement('input');
  inp.className = 'cell-input'; inp.setAttribute('inputmode', 'decimal'); inp.setAttribute('autocomplete', 'off'); inp.setAttribute('aria-label', isPct ? 'Percentual' : 'Valor em reais');
  inp.value = seed != null ? seed : (Math.abs(cur) < 0.005 || el.classList.contains('auto') ? '' : String(cur).replace('.', ','));
  el.classList.add('editing'); el.textContent = ''; el.appendChild(inp); inp.focus();
  if (seed == null) inp.select(); else inp.setSelectionRange(inp.value.length, inp.value.length);
  let done = false;
  const finish = (mode, dir) => {
    if (done) return;
    const ri = +el.dataset.ri; const m = +el.dataset.m;
    if (mode === 'cancel') { done = true; paintCell(el, cur); el.focus(); return; }
    const raw = inp.value.replace('%', ''); const empty = raw.trim() === ''; const val = el.dataset.k === 'ma' || el.dataset.k === 'mam' ? (empty ? 0 : parseReais(raw)) : E.parseValor(raw); // meta: "2.200" = dois mil e duzentos
    if (Number.isNaN(val)) {
      if (dir) { inp.classList.add('bad'); inp.select(); toast('Valor inválido. Use números como 1.234,56'); return; }
      done = true; paintCell(el, cur); toast('Valor inválido. A edição foi descartada.'); return;
    }
    done = true;
    const vazioVolta = el.dataset.k === 'orc' || el.dataset.k === 'mam'; // apagar volta ao valor padrão (orçamento, meta do mês)
    const optional = vazioVolta || (CART_FIELD[el.dataset.k] && el.dataset.k !== 'al');
    const changed = Math.abs(val - cur) >= 0.005 || (empty && optional && !el.classList.contains('auto') && !vazioVolta);
    const orcChanged = vazioVolta && (empty ? el.dataset.custom === '1' : Math.abs(val - cur) >= 0.005);
    if (changed || orcChanged) { const kind = applyCell(el.dataset, val, empty); touch(kind); }
    if (dir) { const nxt = neighbor(ri, m, dir); S.pendingFocus = nxt || { ri, m }; S.stale = false; paintCell(el, val); render(); }
    else { paintCell(el, val); if (changed || orcChanged) S.stale = true; }
  };
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); finish('commit', e.shiftKey ? 'up' : 'down'); }
    else if (e.key === 'Tab') { e.preventDefault(); finish('commit', e.shiftKey ? 'left' : 'right'); }
    else if (e.key === 'Escape') { e.preventDefault(); finish('cancel'); }
  });
  inp.addEventListener('blur', () => finish('commit', null));
}

/* ---------- tabelas de 12 meses ---------- */
const curCls = (m) => (S.year === NOW_Y && m === NOW_M ? 'cur' : '');
const cellCls = (v, m, extra) => ['num', curCls(m), Math.abs(v) < 0.005 ? 'z' : '', v < -0.004 ? 'neg' : '', extra || ''].filter(Boolean).join(' ');
function cell(v, m, o) {
  o = o || {};
  if (o.k) {
    const ti = FIRST_ED ? 0 : -1; FIRST_ED = false; const txt = o.fmt === 'pct' ? fmtPct(v) : fmt(v);
    return `<td class="${cellCls(v, o.col != null ? -1 : m, 'ed' + (o.auto ? ' auto' : ''))}" data-k="${o.k}" data-id="${esc(o.id || '')}" data-m="${m}" data-ri="${o.ri}" data-v="${v}"${o.fmt ? ` data-fmt="${o.fmt}"` : ''} tabindex="${ti}">${txt}</td>`;
  }
  return `<td class="${cellCls(v, m)}">${fmt(v)}</td>`;
}
function cells(v, o) { o = o || {}; let h = ''; for (let m = 0; m < 12; m++) h += cell(v[m], m, o); const t = E.sum(v); return h + `<td class="${cellCls(t, -1, 'tot')}">${fmt(t)}</td>`; }
const headRow = (first) => `<thead><tr><th class="lab">${esc(first)}</th>${MES.map((m, i) => `<th class="${curCls(i)}">${m}</th>`).join('')}<th class="tot">Total</th></tr></thead>`;
const labRow = (label, v, o) => `<tr class="${(o && o.cls) || ''}"><td class="lab"><div class="in" style="--d:${(o && o.d) || 0}"><span>${esc(label)}</span></div></td>${cells(v, o)}</tr>`;
const chevBtn = (kind, key, open, label) => `<button class="chev" data-act="toggle" data-kind="${kind}" data-key="${esc(key)}" aria-expanded="${open}" aria-label="${open ? 'Recolher' : 'Expandir'} ${esc(label)}">${I.chev}</button>`;
function groupRow(o) {
  const chev = o.kind ? chevBtn(o.kind, o.key, o.open, o.label) : '';
  const name = o.act ? `<button class="lnk" data-act="${o.act}" data-id="${esc(o.id)}">${esc(o.label)}</button>` : `<span>${esc(o.label)}</span>`;
  return `<tr class="r-g d${Math.min(o.depth, 2)}"><td class="lab"><div class="in" style="--d:${o.depth}">${chev}${name}</div></td>${cells(o.v)}</tr>`;
}
const addBtn = (act, label, extra) => `<button class="btn primary" data-act="${act}" ${extra || ''}>${I.plus}${esc(label)}</button>`;

/* ---------- cabeçalho de página e seletor de ano (em todas as telas) ---------- */
// Botão do olho: alterna a exibição dos valores (aria-pressed = valores ocultos)
const I_OLHO = ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M2.2 11.7l-.1 .2 .1 .4 .9 1.5 1.1 1.3 1.3 1.1 1.5 .9 1.5 .6 1.7 .4 1.7 .2 1.8-.1 1.7-.4 1.6-.7 1.5-.9 1.3-1.1 1.1-1.3 .8-1.3 .2-.4 0-.3-.2-.3-.8-1.3-1.1-1.3-1.3-1.1-1.4-.9-1.6-.6-1.7-.4-1.7-.2-1.9 .2-1.7 .4-1.6 .6-1.4 .9-1.3 1.1-1.1 1.3zM16.5 12.7l-.1 .7-.3 .7-.4 .6-.4 .6-.6 .4-.6 .4-.7 .3-.7 .1-.7 .1-.7-.1-.7-.1-.7-.3-.6-.4-.6-.4-.4-.6-.4-.6-.3-.7-.1-.7-.1-.7 .1-.7 .1-.7 .3-.7 .4-.6 .4-.6 .6-.4 .6-.4 .7-.3 .7-.1 .7-.1 .7 .1 .7 .1 .7 .3 .6 .4 .6 .4 .4 .6 .4 .6 .3 .7 .1 .7 .1 .7z"/><path fill-opacity=".42" d="M15.4 12l0-.5-.2-.6-.2-.4-.2-.5-.4-.4-.4-.4-.5-.2-.4-.2-.6-.2-.5 0-.5 0-.6 .2-.4 .2-.5 .2-.4 .4-.4 .4-.2 .5-.2 .4-.2 .6 0 .5 0 .5 .2 .6 .2 .4 .2 .5 .4 .4 .4 .4 .5 .2 .4 .2 .6 .2 .5 0 .5 0 .6-.2 .4-.2 .5-.2 .4-.4 .4-.4 .2-.5 .2-.4 .2-.6z"/></g>');
const I_OLHO_OFF = ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M2.7 11.9l1.1 1.3 .7 .6 1.3 1 1.4 .8 1.5 .6 1.6 .4 1.6 .1 1 0 1.5-.3 1.6-.4 1.5-.7 .8-.5 1.3-1.1 1.2-1.2 1-1.4 .1-.7-.2-.6-.4-.5-.7-.2-.6 .1-.6 .4-.5 .7-.7 1-1 .8-.5 .4-1.1 .6-.5 .2-1.2 .4-1.3 .2-1.2 0-1.3-.2-1.2-.4-1.1-.5-.5-.3-1-.8-.9-.9-.8-1.2-.4-.3-.4-.2-.4 0-.5 .1-.3 .3-.4 .5-.1 .4 .1 .5 .1 .4z"/><path fill-opacity=".42" d="M4.5 17.5l0 .6 .2 .4 .3 .3 .3 .1 .6 0 .3-.1 .3-.3 1.1-1.7-.9-.4-1.2-.7-.9 1.5zM17.8 18.8l.5 .1 .5 0 .5-.4 .2-.4 0-.4 0-.3-1-1.7-1.2 .7-.9 .4 1 1.6zM11 20.1l.3 .4 .5 .2 .4 0 .3-.1 .4-.3 .2-.5 .1-2.3-1.1 .1-1.3-.1 0 2.1z"/></g>');
function olhoHtml() {
  const on = !!S.privado; const r = on ? 'Mostrar valores' : 'Ocultar valores';
  return `<button class="olho" data-act="privado" aria-pressed="${on}" aria-label="${r}" title="${r}">${on ? I_OLHO_OFF : I_OLHO}</button>`;
}
function alternarPrivado() {
  S.privado = !S.privado; try { localStorage.setItem('fp:privado', S.privado ? '1' : '0'); } catch (e) { /* ignora */ }
  document.documentElement.dataset.privado = S.privado ? '1' : '0';
  const y = window.scrollY; render(); window.scrollTo(window.scrollX, y);
  const b = document.querySelector('.olho'); if (b) b.focus();
  toast(S.privado ? 'Valores ocultos. Os percentuais continuam visíveis.' : 'Valores visíveis.');
}
const PER_TELAS = ['geral', 'inv', 'pro', 'rendas', 'despesas'];
function yearControl(extra) {
  const ys = Object.keys(S.plans).map(Number).sort();
  const list = ys.map((y) => `<button class="yr-opt${y === S.year ? ' on' : ''}" data-act="year-pick" data-year="${y}">${y}${y === S.year ? I.check : ''}</button>`).join('');
  const globo = typeof aberturaBtnHtml === 'function' ? aberturaBtnHtml() : ''; // o botão do globo em todas as abas; busca e assistente moram no topo da página
  // nas abas com período, ano e período viram um botão só (periodoHtml com o ano dentro)
  if (PER_TELAS.includes(S.view) && typeof periodoHtml === 'function') return `<div class="htools">${olhoHtml()}${globo}${extra || ''}${periodoHtml(ys)}</div>`;
  return `<div class="htools">${olhoHtml()}${globo}${extra || ''}<div class="year"><button class="year-pill" data-act="year-toggle" aria-haspopup="true" aria-expanded="${S.yearOpen}"><span>${S.year}</span>${I.down}</button>
    ${S.yearOpen ? `<div class="popover" role="dialog" aria-label="Escolher ano"><div class="pop-t">Planejamento de</div><div class="yr-list">${list}</div>
      <form class="yr-new" data-form="year"><label class="pop-t" for="yr-in">Outro ano</label><div class="act-row"><input id="yr-in" name="ano" class="in-s left" inputmode="numeric" maxlength="4" placeholder="Ex.: ${NOW_Y + 1}" autocomplete="off"><button class="btn primary" type="submit">Abrir</button></div><div class="merr" role="alert"></div></form></div>` : ''}</div></div>`;
}
// o balão abre alinhado à direita do botão; se não couber (no celular o botão fica à esquerda), desliza para dentro da tela
function yearPopAjusta() {
  const p = document.querySelector('.year .popover'); if (!p) return;
  p.style.left = ''; p.style.right = ''; p.style.transformOrigin = '';
  const m = 12; const W = document.documentElement.clientWidth; const base = p.parentElement.getBoundingClientRect(); const r = p.getBoundingClientRect();
  if (r.left < m) { p.style.right = 'auto'; p.style.left = Math.min(0, m - base.left) + 'px'; p.style.transformOrigin = 'top left'; }
  else if (r.right > W - m) { p.style.right = (r.right - (W - m)) + 'px'; }
}
const pageHead = (title, sub, acts) => `<div class="page-h"><div><h2 class="title">${esc(title)}</h2>${sub ? `<p class="sub">${esc(sub)}</p>` : ''}</div><div class="acts">${acts || ''}${yearControl()}</div></div>`;

/* ---------- modais ---------- */
function openModal(o) {
  const d = $('#modal'); if (d.open) d.close();
  const tst = $('#toast'); // o aviso pode estar dentro deste painel (ver toastHost): não deixa ele sumir no redesenho
  d.innerHTML = `<form class="mform" id="mform" novalidate><header><h3>${esc(o.title)}</h3></header><div class="mbody">${o.body || ''}<div class="merr" id="merr" role="alert"></div></div><footer>${o.danger ? `<button type="button" class="btn danger" id="m-danger">${esc(o.danger)}</button>` : ''}<span class="sp"></span>${o.noCancel ? '' : '<button type="button" class="btn" id="m-cancel">Cancelar</button>'}<button type="submit" class="btn primary">${esc(o.ok || 'Salvar')}</button></footer></form>`;
  if (tst && !tst.isConnected) d.appendChild(tst);
  const f = $('#mform'); const err = (msg) => { $('#merr').textContent = msg; };
  f.addEventListener('submit', (ev) => { ev.preventDefault(); const data = Object.fromEntries(new FormData(f).entries()); if (o.onOk(data, err, f) !== false) closeModal(); });
  if (!o.noCancel) $('#m-cancel').onclick = closeModal;
  if (o.danger) $('#m-danger').onclick = () => { if (o.onDanger() !== false) closeModal(); };
  d.classList.toggle('dialog-wide', !!o.wide);
  d.showModal(); const first = f.querySelector('input:not([type=radio]):not([type=checkbox]),select'); if (first && !o.noFocus) first.focus();
  return f;
}
const closeModal = () => { const d = $('#modal'); if (d.open) d.close(); };
function confirmBox(title, msg, okLabel, onYes) { openModal({ title, body: `<p class="mmsg">${esc(msg)}</p>`, ok: okLabel, onOk: () => { onYes(); } }); }
function infoBox(title, body) { openModal({ title, body, ok: 'Fechar', noCancel: true, onOk: () => true }); }
const commit = () => { touch('plan'); render(); };
const sel = (name, opts, cur) => `<select name="${name}">${opts.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(cur) ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
const dlist = (id, arr) => `<datalist id="${id}">${[...new Set(arr)].filter(Boolean).map((x) => `<option value="${esc(x)}"></option>`).join('')}</datalist>`;

/* ---------- arquivos ---------- */
function saveFile(filename, data, mime) {
  const blob = new Blob([data], { type: mime || 'application/octet-stream' }); const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}

/* Números grandes contam de 0 até o valor ao entrar na tela (uma vez por tela e ano). */
function contarNumeros(root) {
  if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.classList.add('entrando'); clearTimeout(root._entT); root._entT = setTimeout(() => root.classList.remove('entrando'), 1200);
  root.querySelectorAll('.c-big, .macc-sum .big, .kpi-v .num, .lib-v').forEach((el) => {
    const m = /^([^\d]*?)(\d{1,3}(?:\.\d{3})*|\d+)(,\d+)?(.*)$/.exec(el.textContent.trim()); if (!m) return;
    const alvo = +m[2].replace(/\./g, ''); if (!(alvo > 0)) return;
    const fmt = (v) => m[1] + Math.round(v).toLocaleString('pt-BR') + (m[3] || '') + m[4];
    const final = el.textContent; const t0 = performance.now(); const dur = Math.min(900, 380 + Math.log10(alvo + 1) * 90);
    el.classList.add('counting');
    const passo = (t) => { const k = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - k, 3); el.textContent = k < 1 ? fmt(alvo * e) : final; if (k < 1) requestAnimationFrame(passo); else el.classList.remove('counting'); };
    requestAnimationFrame(passo);
  });
}
