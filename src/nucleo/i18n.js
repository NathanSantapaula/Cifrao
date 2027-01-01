/* Idiomas do app. O app é escrito em português; em outro idioma, cada texto que aparece na tela é trocado pela tradução
   (assets/i18n/<código>.json, na mesma ordem de assets/i18n/pt.json). Antes da busca, valores, números e meses viram {0}, {1}…
   e voltam no lugar (o mês já no idioma escolhido). O que não está no dicionário fica em português.
   shortcut: a lista de textos foi colhida das telas do modo demonstração; textos novos entram rodando a coleta de novo e traduzindo. */
'use strict';
const IDIOMAS = [['pt', 'Português (Brasil)'], ['en', 'English'], ['es', 'Español'], ['fr', 'Français'], ['de', 'Deutsch'], ['it', 'Italiano'], ['nl', 'Nederlands'],
  ['ru', 'Русский'], ['zh', '中文 (简体)'], ['ja', '日本語'], ['ko', '한국어'], ['hi', 'हिन्दी'], ['ar', 'العربية']]
  .filter((x) => ['pt', 'en', 'es', 'fr'].includes(x[0])); // shortcut: alemão e italiano prontos, escondidos até o ok do Nathan; incluir o código quando o assets/i18n/<código>.json ficar pronto
const OLA = { pt: 'Olá', en: 'Hello', es: 'Hola', fr: 'Bonjour', de: 'Hallo', it: 'Ciao', nl: 'Hallo', ru: 'Привет', zh: '你好', ja: 'こんにちは', ko: '안녕하세요', hi: 'नमस्ते', ar: 'مرحبًا' };
const idiomaAtual = () => { try { const v = localStorage.getItem('fp:idioma'); return IDIOMAS.some((x) => x[0] === v) ? v : 'pt'; } catch (e) { return 'pt'; } };
// O nome da marca em cada idioma. Fora do português ninguém digita nem procura "ã": vai sem o til, no texto e no logo (classe .marca-til).
// Para dar outro nome a um país, ponha aqui o código dele (ex.: es: 'Cifra'); o logo desenhado só conhece a palavra com e sem til.
const MARCA_LOCAL = { pt: 'Cifrão' }; const marcaLocal = (cod) => MARCA_LOCAL[cod || idiomaAtual()] || 'Cifrao';
const idiomaNome = (cod, em) => { try { return new Intl.DisplayNames([em || idiomaAtual()], { type: 'language' }).of(cod === 'zh' ? 'zh-Hans' : cod === 'pt' ? 'pt-BR' : cod); } catch (e) { return cod; } };
function trocarIdioma(cod) {
  if (!IDIOMAS.some((x) => x[0] === cod) || cod === idiomaAtual()) return;
  try { localStorage.setItem('fp:idioma', cod); } catch (e) { /* ignora */ }
  location.reload(); // o app inteiro volta já no idioma novo
}
(function () {
  const cod = idiomaAtual(); const h = document.documentElement;
  h.lang = cod === 'pt' ? 'pt-BR' : cod; if (cod === 'ar') h.dir = 'rtl';
  window.trd = (t) => t; // em português, ou enquanto o dicionário não chega
  if (cod === 'pt') return;
  const V = '20270219a';
  const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const re = new RegExp('\u2063[^\u2063]*\u2063|(?:' + ['R$', ...new Set(MOEDAS.map((x) => moSim(x[0])))].sort((a, b) => b.length - a.length).map((x) => x.replace(/[$.]/g, '\\$&')).join('|') + ')\\s?[\\d.,]+(?:\\s?(?:mil|mi))?|[+−-]?\\d[\\d.,]*%?|(?<![\\p{L}])(' + MES.join('|') + ')(?![\\p{L}])', 'giu');
  const reData = new RegExp('^(em )?(' + MES.join('|') + ') de (\\d{4})$', 'i');
  const fmtMes = new Intl.DateTimeFormat(cod, { month: 'long' });
  const marca = marcaLocal(cod); let D = null; let W = new Map(); let WF = new Map(); let WX = []; const lido = new Map(); // lido: textos já procurados (a tela é redesenhada inteira a cada toque)
  const mesTr = (v) => { const mi = MES.indexOf(v.toLowerCase()); if (mi < 0) return null; const m = fmtMes.format(new Date(2024, mi, 1)); return v[0] === v[0].toLowerCase() ? m : m[0].toUpperCase() + m.slice(1); };
  // valor que entra no lugar de {n}: mês vai para o idioma; texto tenta a própria tradução; número fica como está
  const MIL = { en: ['K', 'M'], es: ['mil', 'M'], fr: ['k', 'M'], de: ['Tsd.', 'Mio.'], it: ['mila', 'mln'] }[cod];
  // nome, período ou prazo no meio da frase (o analista marca com \u2063): traduzido sozinho; lista de nomes, um a um
  const E_ = { en: ' and ', es: ' y ', fr: ' et ', de: ' und ', it: ' e ' }[cod], parte = (x) => busca(x, 1) || (/, | e /.test(x) ? x.split(/(, | e )/).map((y) => (y === ' e ' ? E_ : y === ', ' ? y : busca(y, 1) || y)).join('') : x);
  const valor = (v, prof) => { if (v[0] === '\u2063') return parte(v.slice(1, -1)); if (MIL && /^[^\d]+[\d.,]+ (mil|mi)$/.test(v)) return v.replace(/ mil$/, cod === 'en' ? MIL[0] : ' ' + MIL[0]).replace(/ mi$/, cod === 'en' ? MIL[1] : ' ' + MIL[1]); const m = mesTr(v); if (m) return m; if (prof < 2 && /[A-Za-zÀ-ú]{2}/.test(v)) { const t = busca(v, prof + 1); if (t) return t; } return v; };
  // datas escritas pelo app: "21 de dezembro de 2026", "21 de dez. de 2026", "25 de dezembro", "Sex. 25 de dez" (o jeito de cada idioma vem do Intl)
  const DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'], reDia = /^(?:(dom|seg|ter|qua|qui|sex|sáb)[\p{L}-]*[.,]*\s+)?(\d{1,2}) de (\p{L}{3,9})\.?(?: de (\d{4}))?$/iu;
  const dataTr = (s) => { const c = s.match(/^(\p{L}{3})\.? (?:de )?(\d{4})$/u), ci = c ? MES.findIndex((n) => n.startsWith(c[1].toLowerCase())) : -1; // "Mai 2029"
    if (ci >= 0) { const t = new Intl.DateTimeFormat(cod, { month: 'short', year: 'numeric' }).format(new Date(+c[2], ci, 1)); return c[1][0] === c[1][0].toUpperCase() ? t[0].toUpperCase() + t.slice(1) : t; }
    if (/^\p{L}{3}\/\d{2,4}(?: (?:a|[—–-]) \p{L}{3}\/\d{2,4})?$/u.test(s)) return s.replace(' a ', { en: ' to ', fr: ' à ' }[cod] || ' a ').replace(/\p{L}{3}(?=\/)/gu, (m) => { const i = MES.findIndex((n) => n.startsWith(m.toLowerCase())); if (i < 0) return m; const c3 = new Intl.DateTimeFormat(cod, { month: 'short' }).format(new Date(2024, i, 1)).replace('.', ''); return m === m.toUpperCase() ? c3.toUpperCase() : c3[0].toUpperCase() + c3.slice(1); }); // "Out/26", "AGO/26 — OUT/26"
    const x = s.match(reDia); if (!x) return null; const nm = x[3].toLowerCase(), mi = MES.findIndex((n) => n === nm || (nm.length === 3 && n.startsWith(nm))); if (mi < 0) return null;
    const w = x[1] ? DIAS.indexOf(x[1].toLowerCase()) : -1; let a = +x[4] || 2024; if (w >= 0) while (new Date(a, mi, +x[2]).getDay() !== w && a < 2060) a++; // sem o ano, acha um em que o dia da semana bate
    const t = new Intl.DateTimeFormat(cod, { day: 'numeric', month: nm.length === 3 ? 'short' : 'long', ...(x[4] ? { year: 'numeric' } : {}), ...(w >= 0 ? { weekday: 'short' } : {}) }).format(new Date(a, mi, +x[2])); return w >= 0 ? t[0].toUpperCase() + t.slice(1) : t; };
  const so1 = (w) => w.toLowerCase().replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '');
  const busca = (s, prof) => { const so = mesTr(s) || dataTr(s); if (so) return so;
    const vals = []; const k = s.replace(re, (m) => { vals.push(m); return '{' + (vals.length - 1) + '}'; });
    const dt = s.match(reData); if (dt) return `${dt[1] ? { es: 'en ', en: 'in ', fr: 'en ', de: 'im ', it: 'a ' }[cod] || '' : ''}${mesTr(dt[2])}${cod === 'es' ? ' de ' : ' '}${dt[3]}`; // "junho de 2027", "em junho de 2027"
    // o ponto ou a vírgula depois do número é da frase ("Passou R$ 90. Dá para…"); só se assim não achar vale a chave antiga, que os levava junto
    const v2 = []; const t2 = D.get(s.replace(re, (m) => { const f = m.match(/[.,]+$/); v2.push(f ? m.slice(0, -f[0].length) : m); return '{' + (v2.length - 1) + '}' + (f ? f[0] : ''); })); if (t2 != null && v2.length) { const o = t2.replace(/\{(\d+)\}/g, (_, i) => valor(v2[+i] || '', 9)); if (o !== s) return o; }
    const tr = D.get(k) || (vals.length && !/\p{L}/u.test(k) ? k : null); if (tr != null) { const o = tr.replace(/\{(\d+)\}/g, (_, i) => valor(vals[+i] || '', 9)); return o === s && tr === k ? null : o; } // "janeiro: R$ 10" não tem palavra: só o mês muda
    if (prof === 8) return null; // só o texto exato
    // duas frases prontas juntas ("Cansou de digitar? Seus bancos entram sozinhos"): cada uma tem a sua tradução
    const fr = prof < 2 ? s.split(/(?<=[.!?]) (?=[\p{Lu}\u2063])/u) : []; const so8 = (x) => busca(x, 8) || ((y) => y && y + x.slice(-1))(/[.!?]$/.test(x) && busca(x.slice(0, -1), 8));
    const partes = (L) => { for (let i = L.length - 1; i > 0; i--) { const a = so8(L.slice(0, i).join(' ')), r = a && L.slice(i), b = r && (so8(r.join(' ')) || partes(r)); if (b) return a + ' ' + b; } return null; }; const jt = partes(fr); if (jt) return jt;
    // moldes com partes variáveis (nomes, frases montadas): achados pela primeira ou pela última palavra
    const pal = s.split(' '); const cs = (W.get(so1(pal[0])) || []).concat(WF.get(so1(pal[pal.length - 1])) || [], WX).sort((a, b) => b[3] - a[3]); // o molde com mais texto fixo ganha
    for (const [rx, t, lit] of cs) { const m = s.includes(lit) && s.match(rx); if (m) return t.replace(/\{(\d+)\}/g, (_, i) => valor(m[+i + 1] || '', prof)); }
    const p = s.match(/^([\s·,:.!?—–-]*)(.*?)([\s·,:.!?—–-]*)$/); if (p && (p[1] || p[3]) && p[2].length > 1 && prof < 3) { const t = busca(p[2], prof + 1); if (t) return p[1] + t + p[3]; }
    return /cifrão/i.test(s) ? s.replace(/Cifrão/g, marca).replace(/CIFRÃO/g, marca.toUpperCase()) : null; // nome próprio dentro de um texto que não está no dicionário
  };
  // o mês entra no lugar de {0} e a palavra antes dele muda com o nome: "im Dezember", "d’avril"
  const NM = MES.map((_, i) => fmtMes.format(new Date(2024, i, 1))).join('|');
  const JUNTA = { de: [[new RegExp('(^|\\s)([Ii])n (?=(?:' + NM + ')(?![\\p{L}]))', 'gu'), '$1$2m ']],
    fr: [[/(^|\s)([Dd])e (?=(?:avril|août|octobre)(?![\p{L}]))/gu, '$1$2’'], [new RegExp('(^|\\s)dans (?=(?:' + NM + '|20\\d\\d)(?![\\p{L}\\d]))', 'gu'), '$1en ']],
    it: [[/(^|\s)a (?=(?:aprile|agosto)(?![\p{L}]))/gu, '$1ad ']] }[cod];
  const traduz = (t) => {
    const s = t.replace(/\s+/g, ' ').trim(); if (s.length < 2 || !D) return null;
    let out = lido.get(s); if (out === undefined) { out = busca(s, 0); if (out && JUNTA) JUNTA.forEach(([a, b]) => { out = out.replace(a, b); }); if (lido.size > 4000) lido.clear(); lido.set(s, out); } if (out == null || out === s) return null;
    return t.match(/^\s*/)[0] + out + t.match(/\s*$/)[0];
  };
  // uma frase já traduzida entra na página em pedaços (o valor em negrito a corta): o pedaço não pode ser traduzido de novo ("de plus" virava "sur plus")
  const feitas = []; const jaFoi = (t) => { const s = String(t).trim(); return s.length > 3 && feitas.some((x) => x.length > s.length && x.includes(s)); };
  window.trd = (t) => { if (jaFoi(t)) return t; const o = traduz(t); if (!o) return t; if (o.length > 12) { const i = feitas.indexOf(o); if (i >= 0) feitas.splice(i, 1); feitas.push(o); if (feitas.length > 150) feitas.shift(); } return o; }; // texto digitado letra a letra: já sai no idioma escolhido
  // o que aparece fora da página também sai no idioma: imagens desenhadas (canvas), a folha de compartilhar, o que é copiado e o "tem certeza?".
  // As mensagens de WhatsApp para o consultor seguem em português de propósito: é ele quem lê.
  const embrulha = (o, k, f) => { const a = o && o[k]; if (typeof a === 'function') try { o[k] = function (...v) { return a.apply(this, f(v)); }; } catch (e) { /* o navegador não deixa trocar */ } };
  const C2 = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype; ['fillText', 'strokeText', 'measureText'].forEach((k) => embrulha(C2, k, ([t, ...v]) => [traduz(String(t)) || t, ...v]));
  embrulha(navigator, 'share', ([d, ...v]) => [d ? { ...d, ...(d.title ? { title: trd(d.title) } : {}), ...(d.text ? { text: trd(d.text) } : {}) } : d, ...v]);
  embrulha(navigator.clipboard, 'writeText', ([t]) => [trd(String(t))]); embrulha(window, 'confirm', ([t]) => [trd(String(t))]);
  const pula = (el) => !el || el.closest('script, style, [translate="no"], textarea, input');
  // o que a tradução escreveu não se traduz de novo: "Nov." casaria outra vez com "Nov" e cresceria sem parar
  const posto = new WeakMap();
  // letras soltas dos dias (D S T Q Q S S) e dos meses (J F M…): uma letra só não diz o que é, então vale a fileira inteira
  const letra = (o, n, de) => Array.from({ length: n }, (_, i) => new Intl.DateTimeFormat(cod, o).format(new Date(2024, ...de(i))).toUpperCase());
  const FILAS = [['DSTQQSS', letra({ weekday: 'narrow' }, 7, (i) => [8, 1 + i])], ['JFMAMJJASOND', letra({ month: 'narrow' }, 12, (i) => [i, 1])]]; // 1/9/2024 foi domingo
  const fileira = (n) => { let r = n.parentElement; for (let k = 0; r && k < 3; k++) { r = r.parentElement; if (!r) return; const L = [], w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT); let x; while ((x = w.nextNode()) && L.length < 25) if (/^\s*\p{L}\s*$/u.test(x.nodeValue)) L.push(x);
    const s = L.map((y) => y.nodeValue.trim()).join(''); if (s.length < 5) continue; for (const [pt, tr] of FILAS) { const i = (pt + pt).indexOf(s); if (i >= 0 && s.length <= pt.length) { L.forEach((y, j) => { const v = tr[(i + j) % pt.length]; posto.set(y, v); y.nodeValue = v; }); return; } } } };
  const texto = (n) => { if (posto.get(n) === n.nodeValue || pula(n.parentElement)) return; if (/^\s*[DSTQJFMAON]\s*$/.test(n.nodeValue)) return fileira(n); const t = traduz(n.nodeValue); if (t != null && t !== n.nodeValue && jaFoi(n.nodeValue)) { posto.set(n, n.nodeValue); return; } if (t != null && t !== n.nodeValue) { posto.set(n, t); n.nodeValue = t; } };
  const ATR = ['aria-label', 'placeholder', 'title'];
  // a dica do campo (placeholder) e o nome lido em voz alta também são traduzidos; só o que a pessoa digitou fica como está
  const atributos = (el) => { if (el.closest('script, style, [translate="no"]')) return; const ja = posto.get(el) || {}; for (const a of ATR) { const v = el.getAttribute(a); if (v && ja[a] !== v) { const t = traduz(v); if (t != null && t !== v) { ja[a] = t; posto.set(el, ja); el.setAttribute(a, t); } } } };
  const anda = (raiz) => {
    if (raiz.nodeType === 3) { texto(raiz); return; } if (raiz.nodeType !== 1) return;
    atributos(raiz); raiz.querySelectorAll('[aria-label], [placeholder], [title]').forEach(atributos);
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) texto(n);
  };
  const liga = () => {
    anda(document.body); if (document.title) { const t = traduz(document.title); if (t) document.title = t; }
    new MutationObserver((ms) => { for (const m of ms) {
      if (m.type === 'childList') m.addedNodes.forEach(anda); else if (m.type === 'characterData') texto(m.target); else atributos(m.target);
    } }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATR });
  };
  // dicionário guardado no aparelho: a tela já abre traduzida; a cópia nova chega da rede e fica para a próxima vez
  const chave = `fp:i18n:${cod}:${V}`;
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&');
  const monta = (pt, tr) => {
    D = new Map(); W = new Map(); WF = new Map(); WX = []; lido.clear(); const fixo = pt.map((p) => p.replace(/\{\d+\}/g, '').length);
    pt.map((_, i) => i).sort((a, b) => fixo[b] - fixo[a]).forEach((i) => { const p = pt[i], t = (tr[i] || '').replace(/Cifrão/g, marca); // o molde com mais texto fixo vem antes
      const molde = /\{\d+\}/.test(p); if (!t || (t === p && !molde)) return; D.set(p, t); if (!molde) return; // molde igual nos dois idiomas ainda serve: o mês ou o nome dentro dele muda
      const partes = p.split(/\{\d+\}/); if (partes.length > 2 && partes.join('').replace(/[^\p{L}]/gu, '').length < 4) return; // "{0} por {1}" só serve exato: como molde, casava com qualquer frase que tivesse "por"
      const rx = new RegExp('^' + partes.reduce((a, b, j) => a + (j && ((/[\p{L}\d]$/u.test(partes[j - 1]) && /^([.,:;!?)]|$)/.test(b)) || (j === 1 && !partes[0] && /^\p{L}/u.test(b))) ? '(.*?)' : j ? '(.+?)' : '') + esc(b), '') + '$', 'u'); // pedaço colado na palavra pode vir vazio ("quiser{0}.", "{0}você está…")
      const lit = partes.reduce((a, b) => (b.length > a.length ? b : a)); // o maior pedaço fixo: descarta na hora quem não combina
      const ini = so1(partes[0].trim().split(' ')[0]); const fim = so1(partes[partes.length - 1].trim().split(' ').pop());
      if (ini) (W.get(ini) || W.set(ini, []).get(ini)).push([rx, t, lit, fixo[i]]); else if (fim) (WF.get(fim) || WF.set(fim, []).get(fim)).push([rx, t, lit, fixo[i]]); else if (/\p{L}{3}/u.test(partes.join(' '))) WX.push([rx, t, lit, fixo[i]]); });
  };
  try { const c = JSON.parse(localStorage.getItem(chave) || 'null'); if (c) monta(c[0], c[1]); } catch (e) { /* ignora */ }
  const pronto = () => (document.body ? liga() : document.addEventListener('DOMContentLoaded', liga));
  if (D) pronto();
  Promise.all(['pt', cod].map((c) => fetch(`assets/i18n/${c}.json?v=${V}`).then((r) => r.json()))).then(([pt, tr]) => {
    const tinha = !!D; monta(pt, tr); try { Object.keys(localStorage).forEach((k) => { if (k.startsWith('fp:i18n:') && k !== chave) localStorage.removeItem(k); }); localStorage.setItem(chave, JSON.stringify([pt, tr])); } catch (e) { /* ignora */ }
    if (!tinha) { pronto(); try { if (S.screen === 'app') render(); } catch (e) { /* o app ainda não abriu */ } } // o que se traduz inteiro ao desenhar (o título do Início) precisa do dicionário
  }).catch(() => { /* sem dicionário, fica em português */ });
})();
