/* Moeda do app: código e país da bandeira. Nome e símbolo vêm do próprio aparelho (Intl). Os valores da pessoa ficam guardados na moeda dela
   (S.profile.moeda, E.trocaMoeda); a assinatura do Cifrão é sempre em reais e usa brlP. Carrega antes de ui.js. */
'use strict';
const MOEDAS = 'BRL:br USD:us EUR:eu GBP:gb JPY:jp CAD:ca AUD:au CHF:ch ARS:ar CLP:cl COP:co MXN:mx PEN:pe UYU:uy PYG:py BOB:bo CNY:cn HKD:hk SGD:sg INR:in KRW:kr THB:th IDR:id MYR:my PHP:ph VND:vn NZD:nz SEK:se NOK:no DKK:dk ISK:is PLN:pl CZK:cz HUF:hu RON:ro TRY:tr ILS:il AED:ae SAR:sa QAR:qa ZAR:za EGP:eg MAD:ma AOA:ao MZN:mz CVE:cv'
  .split(' ').map((x) => x.split(':')); // as oito primeiras aparecem no alto da lista
const moOk = (c) => MOEDAS.some((x) => x[0] === c);
const moSim = (c) => { try { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: c }).formatToParts(1).find((p) => p.type === 'currency').value; } catch (e) { return c; } };
const moNome = (c, frase) => { try { const n = new Intl.DisplayNames([idiomaAtual() === 'pt' ? 'pt-BR' : idiomaAtual()], { type: 'currency' }).of(c); return frase ? (/^(pt|es|fr|it)$/.test(idiomaAtual()) ? n[0].toLowerCase() + n.slice(1) : n) : n[0].toUpperCase() + n.slice(1); } catch (e) { return c; } };
const moBand = (c) => `assets/img/bandeiras/${MOEDAS.find((x) => x[0] === c)[1]}.svg`;
const moAtual = () => (S.profile && S.profile.moeda && moOk(S.profile.moeda.c) ? S.profile.moeda : null); // null = real
const moK = () => { const m = moAtual(); return m ? 1 / m.taxa : 1; }; // quanto vale 1 real na moeda da pessoa: para o que chega em reais (banco, B3, avisos do celular)
// antes de desenhar: o símbolo certo na tela e todos os anos na mesma unidade do perfil (um ano que ficou para trás, por falta de rede, se acerta aqui)
function moAplica() {
  const dentro = S.screen === 'app' && S.profile && S.user, m = dentro ? moAtual() : null; moedaUsa(m ? m.c : 'BRL'); if (!dentro || !S.plans) return;
  Object.keys(S.plans).forEach((y) => { if (!E.alinhaMoeda(S.plans[y], m)) return; if (S.plans[y] === S.plan) touch('plan'); else savePlanNow(+y).catch(() => {}); });
  (S.famLig || []).forEach((l) => Object.values(l.plans || {}).forEach((p) => { const t0 = (p.moeda && p.moeda.taxa) || 1, t1 = m ? m.taxa : 1; if (t0 !== t1) { E.converteMoeda(p, t0 / t1); p.moeda = { c: m ? m.c : 'BRL', f: 1, taxa: t1 }; } })); // conta junta: só leitura, na moeda de quem está vendo
}
// o cliente na tela do consultor: sempre em reais
const moEmReais = (x) => { if (x && x.moeda && x.moeda.taxa > 0) { E.converteMoeda(x, x.moeda.taxa); delete x.moeda; } return x; };
