/* Lembrete pedido na conversa: "me lembra de pagar a luz dia 10 às 9h", "todo mês dia 5 me avisa do aluguel". Puro, sem DOM: testado em tests/acoes.test.js.
   Devolve { tipo, texto, dia, hora, rep, semDia } ou null; o cartão de confirmar é o de acoes.js, e a tela, a lista e a hora de tocar moram em lembretes.js.
   A frase é lida sem acento (`t`), com as mesmas posições da original (`o`): o que é data ou hora some das duas, e o que resta é o texto do lembrete. */
'use strict';
const LBR_MES = ['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], LBR_DIA = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'];
function lbrEntender(q, hoje) {
  const sem = (s) => [...s].map((c) => c.normalize('NFD')[0].toLowerCase()).join('');
  let o = [...String(q || '').normalize('NFC')].filter((c) => c.length === 1 && c !== '\u200d').join('').replace(/\s+/g, ' ').replace(/[?!.]+$/, ''), t = sem(o); o = ` ${o} `; t = ` ${t} `;
  const tira = (re) => { const m = re.exec(t); if (!m) return null; const vao = ' '.repeat(m[0].length); t = t.slice(0, m.index) + vao + t.slice(m.index + m[0].length); m.orig = o.slice(m.index, m.index + m[0].length); o = o.slice(0, m.index) + vao + o.slice(m.index + m[0].length); return m; };
  if (/\b(gastei|paguei|recebi|comprei|ganhei|ontem|como (eu )?(crio|criar|faco|coloco|ponho))\b/.test(t) || /\b(quais|qual|meus|ver|tenho|apag\w+|exclu\w+|cancel\w+|tira\w*)\b.*\blembretes?\b/.test(t)) return null; // contar, perguntar ou apagar não é pedir um novo
  const me = tira(/\b(?:(?:voce )?(?:pode|podia|poderia|consegue|da para|da pra) )?(?:por favor )?(?:me (?:lembr(?:a|e|ar)|avis(?:a|e|ar))|(?:lembr(?:a|e|ar)|avis(?:a|e|ar))-me|nao me deix[ae] esquecer)\b/) || tira(/\b(?:(?:cri|coloc|bot|adicion|marc|anot|program)(?:a|e|ar|ue)|faz|faca|poe|por|quero|preciso de) (?:um |o |ai )?(?:lembrete|alarme|aviso)\b/) || tira(/^\s*(?:novo )?lembrete\b/);
  if (!me && !tira(/^\s*lembr(?:a|e|ar)(?= de (?:\w+ ){0,1}\w+(?:ar|er|ir|or)\b)/)) return null;
  if (/^\s*[:,]?\s*(quanto|quanta|qual|quais|quando|onde|quem|como|se|o que|do que|por que|dos? meus? gastos?)\b/.test(t)) return null;
  const H = new Date(hoje + 'T12:00:00'), soma = (n) => new Date(H.getFullYear(), H.getMonth(), H.getDate() + n, 12), ultimo = (a, m) => new Date(a, m + 1, 0).getDate(), no = (a, m, d) => new Date(a, m, Math.min(d, ultimo(a, m)), 12);
  const N = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, dez: 10, quinze: 15 }, ND = `(\\d{1,3}|${Object.keys(N).join('|')})`, nu = (x) => N[x] || +x, SEM = LBR_DIA.join('|');
  // hora: "às 9h", "9h30", "14:30", "ao meio-dia", "às 8 da noite"; "as 10 contas" não é hora
  let hora = '', m = tira(/\b(?:ao |no )?meio[- ]dia\b/); if (m) hora = '12:00';
  if (!hora) { m = tira(/\s(?:as|a partir das|pelas|la pelas|umas) (\d{1,2})(?::(\d{2})|h(\d{2})?| horas?)?(?: e (meia))?(?: da (manha|tarde|noite))?(?=[ ,])(?! \w+s\b)/) || tira(/\s(\d{1,2})(?::(\d{2})|h(\d{2})?| horas)()(?: da (manha|tarde|noite))?(?=[ ,])/);
    if (m && +m[1] < 24) { let h = +m[1]; const mi = m[2] || m[3] || (m[4] ? '30' : '00'); if (/tarde|noite/.test(m[5] || '') && h < 12) h += 12; if (+mi < 60) hora = `${String(h).padStart(2, '0')}:${mi}`; } }
  { const p = tira(/\b(?:de|pela|da|a|na|hoje a|amanha de) ?(manha|tarde|noite)\b/.test(t) && !/\bamanha\s*$/.test(t) ? /\b(?:de|pela|da|a|na) (manha|tarde|noite)\b/ : /$^/); if (p && !hora) hora = { manha: '09:00', tarde: '15:00', noite: '20:00' }[p[1]]; }
  // de quanto em quanto tempo e quando
  let rep = '', d = null;
  if ((m = tira(/\btodo (?:santo )?dia (\d{1,2})\b(?: d[eo] (?:cada )?mes)?/))) { rep = 'mes'; d = +m[1]; }
  else if (tira(/\b(?:tod[oa]s? (?:os? )?m[ei]s(?:es)?|mensalmente|por mes)\b/)) rep = 'mes';
  else if ((m = tira(new RegExp(`\\b(?:tod[oa]s?|cada) (?:a |as |o |os )?(${SEM})s?(?:[- ]feiras?)?\\b`)))) { rep = 'sem'; d = soma((LBR_DIA.indexOf(m[1]) - H.getDay() + 7) % 7); }
  else if (tira(/\b(?:tod[oa]s? (?:as )?semanas?|semanalmente|por semana)\b/)) rep = 'sem';
  else if (tira(/\b(?:todos? (?:os )?dias?|diariamente|por dia)\b/)) { rep = 'dia'; d = H; }
  const mesDia = (dia, mes, ano) => { if (!(dia >= 1 && dia <= 31)) return null; if (mes != null) { const a = ano || H.getFullYear(), x = no(a, mes, dia); return !ano && x < soma(0) ? no(a + 1, mes, dia) : x; } const x = no(H.getFullYear(), H.getMonth(), dia); return x < soma(0) ? no(H.getFullYear(), H.getMonth() + 1, dia) : x; };
  if (typeof d === 'number') d = mesDia(d);
  if (!d) {
    const semana = new RegExp(`\\b(?:(?:n[ao]|nest[ae]|ness[ae]|ate|para|pra|proxim[ao]|n[ao] proxim[ao]|a|o) (?:a |o )?)?(${SEM})[- ]feira\\b|\\b(?:n[ao]|nest[ae]|ness[ae]|ate|proxim[ao]|n[ao] proxim[ao]) (?:a |o )?(${SEM})(?! via)\\b|\\b(${SEM})\\s*$`);
    if (tira(/\bdepois de amanha\b/)) d = soma(2); else if (tira(/\b(?:(?:para|pra|ate) )?amanha\b/)) d = soma(1); else if (tira(/\b(?:(?:para|pra|ainda|ate) )?hoje\b/)) d = H;
    else if ((m = tira(new RegExp(`\\b(?:daqui a|em|dentro de|daqui) ${ND} (dias?|semanas?|mes(?:es)?)\\b`)))) d = m[2][0] === 'm' ? no(H.getFullYear(), H.getMonth() + nu(m[1]), H.getDate()) : soma(nu(m[1]) * (m[2][0] === 's' ? 7 : 1));
    else if ((m = tira(/\b(?:n?o ?|ate |em |para |pra )?(?:dia )?(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/)) && +m[2] >= 1 && +m[2] <= 12) d = mesDia(+m[1], +m[2] - 1, m[3] ? (+m[3] < 100 ? 2000 : 0) + +m[3] : null);
    else if ((m = tira(new RegExp(`\\b(?:no |ate |em |para |pra )?(?:o )?(?:dia )?(\\d{1,2})o? de (${LBR_MES.join('|')})(?: de (\\d{4}))?\\b`)))) d = mesDia(+m[1], LBR_MES.indexOf(m[2]), m[3] ? +m[3] : null);
    else if ((m = tira(/\b(?:no |ate |para |pra )?(?:o )?dia (\d{1,2})o?\b(?: d[oe] (mes que vem|proximo mes|mes|cada mes))?/))) d = /que vem|proximo/.test(m[2] || '') || tira(/\b(?:n?o )?(?:mes que vem|proximo mes)\b/) ? no(H.getFullYear(), H.getMonth() + 1, +m[1]) : mesDia(+m[1]);
    else if ((m = tira(semana))) { const k = LBR_DIA.indexOf(m[1] || m[2] || m[3]); d = soma((k - H.getDay() + 7) % 7 || 7); }
    else if (tira(/\b(?:na )?(?:semana que vem|proxima semana)\b/)) d = soma(7); else if (tira(/\b(?:no )?(?:mes que vem|proximo mes)\b/)) d = no(H.getFullYear(), H.getMonth() + 1, H.getDate());
    else if (tira(/\b(?:no |ate o |ate )?(?:fim|final) do mes\b/)) d = no(H.getFullYear(), H.getMonth(), 31);
  }
  const txt = o.replace(/\s+/g, ' ').trim().replace(/^[\s,:;–-]+/, '').replace(/^d['’]/i, '').replace(/^(?:(?:to|of|pour|de|que|para|pra|pro|do|da|dos|das|sobre|eu|preciso|tenho que|tenho de|por favor)(?=\s|$)\s*)+/i, '').replace(/(?:[\s,:;–-]+(?:de|que|para|pra|no|na|em|às?|as|ao|o|até|e|por favor))*[\s,:;–-]*$/i, '').replace(/[<>]/g, '').slice(0, 60).trim();
  const iso = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  return { tipo: 'criar_lembrete', texto: txt ? txt[0].toUpperCase() + txt.slice(1) : 'Lembrete', dia: iso(d || soma(1)), hora, rep, semDia: !d };
}
