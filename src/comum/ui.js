/* Interface comum: formatação, ícones, edição de células, tabelas, modais e contato. */
'use strict';
const nf = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
let bf, bf0, mSim = 'R$'; // a moeda da pessoa (moedas.js): moedaUsa troca o símbolo no app inteiro
function moedaUsa(c) {
  if (moedaUsa.c === c) return; moedaUsa.c = c; mSim = moSim(c);
  bf = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: c }); bf0 = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: c, minimumFractionDigits: 0, maximumFractionDigits: 0 });
}
moedaUsa('BRL');
const bfP = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }), brlP = (v) => bfP.format(+v || 0); // preço do Cifrão: sempre em reais
/* Olho oculto: com S.privado ligado, valores em reais viram "R$ ••••" em todo o app; percentuais continuam visíveis.
   Vale só dentro do painel (a página inicial não muda) e fica salvo neste aparelho. */
const MASCARA = '••••';
const oculto = () => typeof S !== 'undefined' && !!S.privado && S.screen === 'app';
// campos de valor em reais digitados pelo cliente: "300.000" é trezentos mil (ponto de milhar), não trezentos
const parseReais = (txt) => { const t = String(txt == null ? '' : txt).split(mSim).join('').replace(/R\$|\s/g, ''); return /^\d{1,3}(\.\d{3})+$/.test(t) ? +t.replace(/\./g, '') : E.parseValor(t); };
const fmt = (v) => (Math.abs(v) < 0.005 ? '–' : oculto() ? MASCARA : nf.format(v));
const brl = (v) => (oculto() ? mSim + ' ' + MASCARA : bf.format(Math.abs(v) < 0.005 ? 0 : v));
const brl0 = (v) => (oculto() ? mSim + ' ' + MASCARA : bf0.format(Math.abs(v) < 0.5 ? 0 : v));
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
const logoMarca = (cls) => `<span class="marca${cls ? ' ' + cls : ''}" role="img" aria-label="${esc(CFG.marca)}${CFG.submarca ? ', ' + esc(CFG.submarca) : ''}"><svg class="marca-w" aria-hidden="true" viewBox="546 293 901 302"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M735.5 447.5A89.5 89.5 0 1 0 735.5 531.5" stroke-width="22"/><path d="M795 416V574" stroke-width="22"/><path d="M874 574V380A66 66 0 0 1 940 314H944" stroke-width="22"/><path d="M840 421.5H928" stroke-width="22"/><path d="M959 574V416" stroke-width="22"/><path d="M959 478A62 62 0 0 1 1021 416H1028" stroke-width="22"/><path d="M1055 490.5a83 83 0 1 0 166 0a83 83 0 1 0 -166 0" stroke-width="22"/><path d="M1221 416V574" stroke-width="22"/><path class="marca-til" d="M1101 381C1112 362 1140 360 1155 373S1195 392 1208 370" stroke-width="20"/><path d="M1260 490.5a83 83 0 1 0 166 0a83 83 0 1 0 -166 0" stroke-width="22"/></g><circle cx="795" cy="362" r="20" fill="currentColor"/></svg>${CFG.submarca ? `<span class="marca-s" aria-hidden="true">${esc(CFG.submarca)}</span>` : ''}</span>`;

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
// Termos e privacidade em tela cheia, por cima de tudo (texto em politica.js, o mesmo de privacidade.html). Com conta, no fim ficam as escolhas da pessoa
function openTerms(doc) {
  const ant = document.getElementById('pol'); if (ant) ant.remove(); const d = document.createElement('dialog'); d.id = 'pol'; d.setAttribute('aria-label', 'Termos e privacidade');
  d.innerHTML = `<div class="pol-bar" translate="no">${esc(CFG.marca)}<button type="button" class="pol-x" aria-label="Fechar">${icn('x')}</button></div>${politicaHtml(CFG, doc || 'termos', politicaAcoes())}`; document.body.appendChild(d);
  d.addEventListener('close', () => d.remove()); d.addEventListener('click', (e) => { if (e.target.closest('.pol-x') || e.target.closest('[data-act="backup"], [data-act="conta-excluir"], [data-act="bas-excluir-conta"]')) d.close(); });
  d.tabIndex = -1; d.showModal(); d.focus();
}
function politicaAcoes() {
  if (!S.user || !S.profile || S.screen !== 'app') return ''; const l = (act, i, t, s, x) => `<button type="button" data-act="${act}"${x || ''}><span class="pol-ic">${icn(i)}</span><span class="tx"><b>${t}</b><small>${s}</small></span>${/switch/.test(x || '') ? '<span class="sw"></span>' : ''}</button>`;
  return `<section class="pol-ac"><h2>Suas escolhas</h2><div>${typeof iaPermLigada === 'function' && iaTemNuvem() ? l('ia-perm', 'balao', 'IA do Google no assistente', 'Desligada, o assistente responde só com o que está no app', ` role="switch" aria-checked="${iaPermLigada()}"`) : ''}${l('backup', 'doc_baixa', 'Baixar meus dados', 'Uma cópia de tudo, em arquivo')}${l(modoBasico() ? 'bas-excluir-conta' : 'conta-excluir', 'lixo', 'Excluir minha conta', 'Você tem 30 dias para mudar de ideia', ' class="risco"')}</div></section>`;
}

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
  if (ds.k === 'rv') { const r = p.rendas.find((x) => x.id === ds.id); if (r) { r.valores[m] = val; if (r.org) r.org[m] = 'manual'; } }
  else if (ds.k === 'dv') { const d = p.despesas.find((x) => x.id === ds.id); if (d && !d.parcel) d.valores[m] = val; }
  else if (ds.k === 'orc') p.orcamento[m] = empty ? null : val;
  else if (ds.k === 'ma') p.settings.metaAporte = Math.max(0, empty ? 0 : val);
  else if (ds.k === 'mam') { p.metasAporte = p.metasAporte || new Array(12).fill(null); p.metasAporte[m] = empty ? null : Math.max(0, val); }
  else if (ds.k === 'ap' || ds.k === 'pr') { const a = p.ativos.find((x) => x.id === ds.id); if (a) { a[ds.k][m] = val; const o = a[ds.k === 'ap' ? 'orgAp' : 'orgPr']; if (o) o[m] = 'manual'; } }
  else if (CART_FIELD[ds.k]) { const e = cartEntry(ds.id, true); e[CART_FIELD[ds.k]] = empty && ds.k !== 'al' ? null : val; if (CART_FIELD[ds.k] === 'valor') delete e.fonte; }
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
let olhoT = 0;
function alternarPrivado() {
  S.privado = !S.privado; try { localStorage.setItem('fp:privado', S.privado ? '1' : '0'); } catch (e) { /* ignora */ }
  document.documentElement.dataset.privado = S.privado ? '1' : '0';
  const refaz = () => { const y = window.scrollY; render(); window.scrollTo(window.scrollX, y); const b = document.querySelector('.olho'); if (b) b.focus(); };
  if (typeof ilhaCadeado === 'function' && ilhaTem()) { // na Ilha Dinâmica, o cadeado no lugar da mensagem (ilha.js): ele e o botão respondem na hora, e a tela é refeita logo em seguida (uma vez só, se a pessoa tocar várias)
    document.querySelectorAll('.olho').forEach((b) => { b.outerHTML = olhoHtml(); }); ilhaCadeado(S.privado); clearTimeout(olhoT); olhoT = setTimeout(() => { refaz(); if (!S.privado && !chegaCalmo()) ilhaVoa(ilhaNumeros(), false); }, 50); return;
  }
  refaz();
  toast(S.privado ? 'Valores ocultos' : 'Valores visíveis', S.privado ? I_OLHO_OFF : I_OLHO);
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
  d.showModal(); const vl = f.querySelector('input[name="valor"]'); const first = vl && vl.offsetParent ? vl : f.querySelector('input:not([type=radio]):not([type=checkbox]),select'); if (first && !o.noFocus) first.focus();
  return f;
}
const closeModal = () => { const d = $('#modal'); if (d.open) d.close(); };
function confirmBox(title, msg, okLabel, onYes) { openModal({ title, body: `<p class="mmsg">${esc(msg)}</p>`, ok: okLabel, onOk: () => { onYes(); } }); }
// apagar: a caixinha de segurar por cima da janela aberta; cancelou, a janela continua como estava
const apagaBox = (t, sub, fn) => segurar({ t, sub, fn: () => { closeModal(); fn(); } });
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
