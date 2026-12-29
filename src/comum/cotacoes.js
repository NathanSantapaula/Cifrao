/* Valor a mercado (item E): cotações da B3 e CDI/IPCA do Banco Central pela Edge Function "cotacoes" (Store.cotacoes, cache no servidor).
   - Ações, FIIs e ETFs: cotação × quantidade de cotas (cartEntry(k).qtd). Renda fixa: a taxa lida do nome ("110% CDI", "IPCA + 6%").
   - Saldo informado (por você ou pelo banco) sempre vence; sem nada disso, fica a custo. A origem aparece sempre: Ao vivo, Do banco, Inserido por você, A custo.
   - Cálculo em E.valorMercado (testado). Nada de previsão nem recomendação: cotação com atraso, só para acompanhar. */
'use strict';

const COT_CHAVE = 'fp:cot';
let cotBuscando = false;
const cotTicker = (a) => { const m = String((a && a.nome) || '').toUpperCase().match(/\b([A-Z]{4}\d{1,2}[A-Z]?)\b/); return m ? m[1] : null; };
function cotDados() {
  if (!S.cot) { try { S.cot = JSON.parse(localStorage.getItem(COT_CHAVE) || 'null'); } catch (e) { S.cot = null; } }
  return S.cot || { precos: {} };
}
// índices do dia; o que não veio desta vez fica como estava, com a hora antiga à vista
const cotIndices = (c, d) => ({ cdi: d.cdi || c.cdi, ipca: d.ipca || c.ipca, ipcaMes: d.ipcaMes || c.ipcaMes, mercado: { dolar: d.mercado?.dolar || c.mercado?.dolar || null, ibov: d.mercado?.ibov || c.mercado?.ibov || null }, mEm: d.mercado ? Date.now() : c.mEm || 0 });
// só os índices, para a tela do Cifrão Invest: no máximo a cada 5 minutos, o mesmo prazo do servidor. Devolve true se algo mudou
let cotMBusca = 0;
async function cotMercado() {
  const c = cotDados(); if (!Store.cotacoes || Date.now() - (c.mEm || 0) < 3e5 || Date.now() - cotMBusca < 6e4) return false; cotMBusca = Date.now();
  try { const d = await Store.cotacoes([]); if (!d) return false; const n = cotDados(); S.cot = { ...n, precos: n.precos || {}, ...cotIndices(n, d) }; try { localStorage.setItem(COT_CHAVE, JSON.stringify(S.cot)); } catch (e) { /* sem armazenamento */ } return true; } catch (e) { return false; }
}
// uma vez por sessão (e no máximo a cada hora), no fim do render(): busca as cotações dos ativos de todos os anos
async function cotAtualizar() {
  if (cotBuscando || S.cotSessao || S.screen !== 'app' || !S.plans || !Store.cotacoes) return; S.cotSessao = true;
  const c = cotDados(); if (c.em && Date.now() - Date.parse(c.em) < 3600e3 && c.cdi) return;
  const ts = [...new Set(Object.values(S.plans).flatMap((p) => (p.ativos || []).map(cotTicker)).filter(Boolean))].slice(0, 60);
  cotBuscando = true;
  try { const d = await Store.cotacoes(ts); if (d) { S.cot = { precos: { ...(c.precos || {}), ...(d.precos || {}) }, ...cotIndices(c, d), em: d.em, moedas: { ...(c.moedas || {}), ...(d.moedas || {}) } }; try { localStorage.setItem(COT_CHAVE, JSON.stringify(S.cot)); } catch (e) { /* sem armazenamento */ } render(); } }
  catch (e) { /* sem conexão: fica o que já havia */ } finally { cotBuscando = false; }
}
// aplicações e resgates do ativo em todos os anos, no formato do engine
function ativoAportes(a) {
  const k = E.ativoKey(a); const out = [];
  Object.keys(S.plans || {}).sort().forEach((y) => { const x = (S.plans[y].ativos || []).find((z) => z.id === a.id || E.ativoKey(z) === k);
    if (x) (x.ap || []).forEach((v, m) => { if (+v) out.push({ ym: `${y}-${String(m + 1).padStart(2, '0')}`, v: +v }); }); });
  return out;
}
// valor a mercado de um ativo, com a origem, o preço médio e a comparação com o CDI
function ativoMercado(a) {
  const k = E.ativoKey(a); const e = ((S.profile && S.profile.carteira) || []).find((x) => x.k === k) || {}; const c = cotDados();
  const aps = ativoAportes(a); const t = cotTicker(a); const q = t && c.precos ? c.precos[t] : null; const of = a.of || {};
  const r = E.valorMercado({ cdi: c.cdi, ipca: c.ipca, itens: [{ k, nome: a.nome, tipo: a.tipo, classe: a.classe, custo: aps.reduce((s, x) => s + x.v, 0),
    hoje: e.valor != null ? +e.valor : null, hojeFonte: e.fonte === 'pluggy' ? 'banco' : 'voce', qtd: +e.qtd || null, cotacao: q ? q.preco * moK() : null, taxaOf: of.taxa, aportes: aps }] });
  return Object.assign(r.itens[0], { ticker: t, cotEm: q ? q.em : null, taxa: E.taxaDoAtivo(a.nome, of.taxa, a.tipo), pctDoCdi: r.pctDoCdi, cdi: c.cdi || null, ipca: c.ipca || null, banco: e.fonte === 'pluggy' });
}
const cotHa = (iso) => { const m = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 6e4)); return !isFinite(m) ? '' : m < 2 ? 'agora' : m < 60 ? `há ${m} min` : m < 1440 ? `há ${Math.round(m / 60)} h` : `há ${Math.round(m / 1440)} d`; };
const cotTaxaTxt = (t) => (!t ? '' : t.tipo === 'cdi' ? (t.p === 1 ? '100% do CDI' : `${fmt1(t.p * 100)}% do CDI`) : t.tipo === 'cdi+' ? `CDI + ${fmt1(t.x * 100)}%` : t.tipo === 'ipca' ? `IPCA + ${fmt1(t.x * 100)}%` : `${fmt1(t.x * 100)}% ao ano`);
// selo da origem do valor: a diferença entre o que você inseriu e o que está ao vivo
function cotOrigem(m) {
  const O = { vivo: ['vivo', 'Ao vivo', m.fonte === 'cotacao' ? `Cotação B3${m.cotEm ? ` · ${cotHa(m.cotEm)}` : ''}` : m.fonte === 'taxa' ? `Pela taxa · CDI ${m.cdi ? fmt1(m.cdi * 100) + '%' : ''}` : 'Saldo do banco'],
    inserido: ['ins', 'Inserido por você', 'O saldo que você anotou'], custo: ['custo', 'A custo', 'Aplicado menos resgatado'] };
  const [cl, t, s] = O[m.origem] || O.custo;
  return `<span class="cot-or ${cl}"><i aria-hidden="true"></i><b>${t}</b><small>${esc(s)}</small></span>`;
}
// cartão "Preço e origem": preço médio contra a cotação numa régua, cotas, rentabilidade e a comparação com o CDI
// acao: atributos do botão que abre a edição (quantidade de cotas)
function cotCardHtml(a, m, acao) {
  if (!m || !(m.custo > 0 || m.mercado > 0)) return '';
  // no jeito das corretoras: a cotação em destaque e "Minha posição" em linhas (rótulo à esquerda, valor à direita)
  const pm = m.precoMedio, ct = m.cotacao, g = m.ganho, gp = m.custo > 0 ? g / m.custo : 0, up = g >= 0, sg = (v) => (v >= 0 ? '+' : '−');
  const ln = (t, v, cl) => `<li${cl ? ` class="${cl}"` : ''}><span>${t}</span><b>${v}</b></li>`;
  const topo = ct ? `<div class="cot-q"><span><small>${esc(m.ticker)} · cotação</small><b>${brl(ct)}</b></span>${pm ? `<em class="${m.varPreco >= 0 ? 'up' : 'dn'}">${sg(m.varPreco)}${pct(Math.abs(m.varPreco), 2)}<small>sobre o seu preço médio</small></em>` : ''}</div>` : '';
  const cta = ct && !m.qtd ? `<div class="cot-cta"><p>Informe quantas cotas você tem para ver o preço médio e o saldo ao vivo.</p><button type="button" class="cot-bt" ${acao || ''}>Informar cotas</button></div>` : '';
  const linhas = [m.qtd ? ln('Quantidade', `${fmt1(m.qtd)} ${m.qtd === 1 ? 'cota' : 'cotas'}`) : '', pm ? ln('Preço médio', brl(pm)) : '', ct && m.qtd ? ln('Cotação atual', brl(ct)) : '',
    m.taxa && !ct ? ln('Rentabilidade contratada', cotTaxaTxt(m.taxa)) : '', m.taxa && !ct && m.cdi ? ln('CDI hoje', `${fmt1(m.cdi * 100)}% ao ano`) : '',
    ln('Valor aplicado', brl(m.custo)), ln(m.origem === 'custo' ? 'Saldo (a custo)' : 'Saldo bruto', brl(m.mercado), 'forte'),
    m.origem !== 'custo' && m.custo > 0 ? ln('Rentabilidade', `${sg(g)}${brl(Math.abs(g))} <small>${sg(g)}${pct(Math.abs(gp), 2)}</small>`, up ? 'up' : 'dn') : '',
    m.pctDoCdi != null ? ln('Contra o CDI', `${pct(m.pctDoCdi, 0)} do CDI`) : ''].join('');
  return `<section class="card cot" aria-label="Minha posição">
    <header class="cot-h"><small>Minha posição</small>${cotOrigem(m)}</header>${topo}${cta}
    <ul class="cot-ls">${linhas}</ul>
    <p class="cot-disc">${m.origem === 'vivo' && m.fonte !== 'hoje' ? 'Cotação com atraso, só para acompanhar. Não é recomendação.' : m.origem === 'inserido' ? 'Saldo anotado por você: ele vale mais que a cotação. Apague o saldo para ver o valor ao vivo.' : 'Sem cotação nem taxa: o saldo é o que você aplicou.'}</p></section>`;
}
// computador: janela do ativo com o cartão e a quantidade de cotas (Carteira › Cada investimento)
function cotAbrir(nome) {
  const ci = cartModel().items.find((i) => i.a.nome === nome); if (!ci) return; const e = cartEntry(ci.k) || {}; const rf = ci.a.tipo === 'RENDA FIXA';
  openModal({ title: ci.a.nome, ok: rf ? 'Fechar' : 'Salvar', noCancel: rf, body: cotCardHtml(ci.a, ci.mk, 'data-act="cot-foco"') + (rf ? '' : `<label class="field cot-qtd"><span>Quantas cotas você tem</span><input name="qtd" inputmode="decimal" value="${esc(e.qtd || '')}" placeholder="Ex.: 100"><small>Com a quantidade, o app calcula o preço médio e o valor ao vivo pela cotação da B3.</small></label>`),
    onOk: (d) => { if (rf) return; const q = +String(d.qtd || '').replace(/\./g, '').replace(',', '.'); const en = cartEntry(ci.k, true); if (q > 0) en.qtd = q; else delete en.qtd; touch('profile'); render(); } });
}
// selo curto da origem para listas (cartões da Carteira no computador)
function cotMini(m) {
  if (!m) return ''; const cl = m.origem === 'vivo' ? 'vivo' : m.origem === 'inserido' ? 'ins' : 'custo'; const t = { vivo: 'Ao vivo', ins: 'Inserido por você', custo: 'A custo' }[cl];
  const pm = m.precoMedio && m.cotacao ? `<span class="cot-mini-pm">PM ${brl(m.precoMedio)} · hoje ${brl(m.cotacao)} <b class="${m.varPreco >= 0 ? 'up' : 'dn'}">${m.varPreco >= 0 ? '↑' : '↓'}${pct(Math.abs(m.varPreco), 1)}</b></span>` : '';
  return `<span class="cot-mini"><span class="cot-or ${cl} sm"><i aria-hidden="true"></i><b>${t}</b></span>${pm}</span>`;
}
// selo curto ao lado de "Sua posição": de onde vem o valor
function cotSelo(m) { const cl = m.origem === 'vivo' ? 'vivo' : m.origem === 'inserido' ? 'ins' : 'custo'; return `<span class="cot-or ${cl} sm" title="${esc(cotOrigemTxt(m))}"><i aria-hidden="true"></i><b>${{ vivo: 'Ao vivo', ins: 'Inserido por você', custo: 'A custo' }[cl]}</b></span>`; }
const cotOrigemTxt = (m) => (m.origem === 'vivo' ? (m.fonte === 'cotacao' ? `Cotação da B3${m.cotEm ? ', ' + cotHa(m.cotEm) : ''}, com atraso` : m.fonte === 'taxa' ? 'Estimado pela taxa do título' : 'Saldo enviado pelo banco') : m.origem === 'inserido' ? 'Saldo que você anotou' : 'Aplicado menos resgatado');
