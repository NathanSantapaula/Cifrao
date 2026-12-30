/* Cada aviso é uma cena: um mundo próprio, de massinha e vidro, com o Cifrão fazendo dentro dele o que o aviso diz (CENAS: uma cena por chave de aviso,
   e as de fora do engine pelo campo `cena`). Os números do desenho são os da pessoa: quantos blocos caíram, quantos dias faltam, até onde vai a ponte.
   avCartao(n) devolve o cartão inteiro, sempre do tamanho de um bloco de notificação (96 px, pedido do Nathan), com o texto curto (n.curto); vale no aviso do alto (chega.js), na Central do App (app.js) e no painel do computador (avisos.js).
   Cena: cor [escura (lado do texto), média, luz]; lay: d/e (desenho à direita/esquerda), 170×170 ou, com larga, 150×120; cif [x, y, tamanho] do Cifrão;
   forma e gestos dele (src/mascote); tras/frente: o SVG atrás e na frente dele (v = valores crus, x = já escritos). Nada passa na frente dos olhos.
   Aviso novo: uma cena nova aqui. Movimentos em aviso-cenas.css (classes a-*, com --d de espera e --t de duração). */
'use strict';
const avCartao = (() => {
  const f = (n) => +(+n).toFixed(1); const N = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const r = (x, y, w, h, q, c = 'm', e = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${q}" class="${c}" ${e}/>`;
  const c = (x, y, q, k = 'm', e = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(q)}" class="${k}" ${e}/>`;
  const p = (d, k = 'm', e = '') => `<path d="${d}" class="${k}" ${e}/>`;
  const g = (k, s, e = '') => `<g class="${k}" ${e}>${s}</g>`;
  const D = (d, t) => `style="--d:${f(d)}s${t ? `;--t:${t}s` : ''}"`; // espera e duração
  const tx = (t, x, y, tam, cabe, k = 'tx') => `<text x="${x}" y="${y}" class="${k}" font-size="${f(Math.min(tam, cabe / Math.max(1, String(t).length * .56)))}">${esc(t)}</text>`;
  const moeda = (x, y, q, k = '', e = '') => g(`${k}`, c(x, y, q, 'o') + c(x, y, q * .68, 'o2') + r(x - q * .1, y - q * .34, q * .2, q * .68, q * .1, 'o3'), e);
  const cat = (v, x, y, s) => { const h = v.area && typeof basCatIc === 'function' ? basCatIc(v.area) : icn('carteira'); return h.replace(/<svg\b/, `<svg x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}"`); };
  const arco = (x, y, q, a, b) => { const P = (z) => `${f(x + q * Math.sin(z * 6.2832))} ${f(y - q * Math.cos(z * 6.2832))}`; return `M${P(a)}A${q} ${q} 0 ${b - a > .5 ? 1 : 0} 1 ${P(Math.min(b, a + .9999))}`; };
  const lim = (n, a, b) => Math.max(a, Math.min(b, +n || 0));
  const onda = (y, h, w, fim, k, e) => p(`M${-w} ${y}${N(Math.ceil(fim / w) * 2 + 4, (i) => `q${w / 4} ${i % 2 ? h : -h} ${w / 2} 0`)}V240H${-w}Z`, k + ' a-onda', `style="--w:${w}px;${e || ''}"`);
  const chao = (y, k = 's') => `<ellipse cx="85" cy="${y}" rx="62" ry="8" class="${k}"/>`;

  const CENAS = {
    /* orçamento */
    n_orc_estouro: { cor: ['#4A0318', '#A80D35', '#FF5C74'], lay: 'd', cif: [85, 44, 78], gestos: ['opa', 'equilibra', 'cifrao:onda'], anda: 'boia', // o tanque transbordou e ele boia por cima
      tras: () => r(24, 40, 122, 114, 24, 'v'),
      frente: () => `<clipPath id="avTanque"><rect x="27" y="40" width="116" height="111" rx="21"/></clipPath><g clip-path="url(#avTanque)">${onda(66, 6, 70, 360, 'l1', '--t:3.6s')}</g>${p('M30 92H140', 'lim')}${p('M24 62q-9 2-9 12v20q0 6 5 6t5-6Z', 'l1')}${N(3, (i) => p(`M${[19, 19, 151][i]} 100q-5 8 0 12q5-4 0-12Z`, 'l1 a-cai', D(i * .7, 2.1)))}${p('M146 62q9 2 9 12v12q0 6-5 6t-5-6Z', 'l1')}` },
    n_orc_90: { cor: ['#5A2400', '#B45309', '#FFB340'], lay: 'd', larga: 1, cif: [113, 47, 66], gestos: ['equilibra', 'cifrao-ginasta', 'opa'], // o chão foi caindo e sobrou o último pedaço
      tras: () => N(4, (i) => (i < 3 ? r(i * 33 - 4, 84, 29, 50, 8, 'fant') + r(i * 33 - 4, 84, 29, 50, 8, 'm a-desaba', D(.3 + i * .16)) : r(97, 84, 33, 60, 8, 'm a-treme', D(1.4, 2.6)))) },
    n_orc_75: { cor: ['#071B52', '#1746C8', '#7FB2FF'], lay: 'd', cif: [80, 48, 78], gestos: ['senta', 'cifrao:balanco', 'cantarola'], // sentado na bateria do mês
      tras: (v) => { const n = Math.max(1, Math.round((1 - lim(v.pct, 0, 1)) * 5)); return chao(156) + r(144, 100, 14, 26, 6, 'm') + r(14, 82, 132, 64, 20, 'm') + r(21, 89, 118, 50, 14, 'esc') + N(5, (i) => r(27 + i * 22.4, 95, 17, 38, 6, i < n ? 'vd a-enche' : 'fant', D(.3 + i * .12))); } },
    n_orc_ritmo: { cor: ['#4B1200', '#D9480F', '#FFA94D'], lay: 'd', larga: 1, forma: 'moeda', cif: [84, 46, 66], gestos: ['moeda-rampa', 'moeda-quica', 'moeda-patina'], anda: 'ladeira', // desceu a ladeira depressa demais
      tras: () => p('M-24 50C50 58 90 92 170 112V130H-24Z', 'm') + p('M-24 66C50 74 90 106 170 122V130H-24Z', 'm2') + N(3, (i) => p(`M${4 + i * 7} ${12 + i * 13}h${36 - i * 8}`, 'vel a-vento', D(i * .22, 1.1))) },
    n_orc_definir: { cor: ['#1B1464', '#3B32C9', '#A5B4FC'], lay: 'e', cif: [85, 85, 74], gestos: ['cifrao:espreita', 'cifrao:pulso', 'curioso'], anda: 'regua', // ele é o botão da régua que escolhe o limite
      tras: () => N(7, (i) => p(`M${i * 28} 0V170M0 ${i * 28}H170`, 'grade')) + r(74, 12, 22, 146, 11, 'v') + N(9, (i) => p(`M${i % 2 ? 108 : 102} ${22 + i * 16}h${i % 2 ? 12 : 24}`, 'traco')) + g('a-regua', r(78, 85, 14, 90, 7, 'm') + p('M8 85H162', 'lim')) },
    n_area_alta: { cor: ['#4A044E', '#A21CAF', '#F0ABFC'], lay: 'd', cif: [122, 14, 74], gestos: ['opa', 'notice', 'equilibra'], anda: 'topo', // uma coluna cresceu até sair do cartão, com ele em cima
      tras: (v) => r(18, 118, 34, 60, 10, 'm a-cresce', D(.1)) + r(60, 110, 34, 70, 10, 'm a-cresce', D(.2)) + g('a-cresce', r(102, 44, 40, 140, 12, 'm') + cat(v, 122, 72, 28), D(.35)) + p('M8 108H100', 'lim') },
    n_lim_passou: { cor: ['#500724', '#BE185D', '#FDA4AF'], lay: 'e', cif: [134, 122, 68], gestos: ['cifrao:tremelica', 'opa', 'estufa'], anda: 'empurra', // a bolha passou do aro e ele tenta segurar
      tras: (v) => g('a-incha', c(74, 78, 60, 'v') + p('M36 52q12-22 34-25', 'luz') + cat(v, 74, 78, 46)) + c(74, 78, 45, 'aro') },
    n_lim_perto: { cor: ['#4A2A00', '#B7791F', '#FFE08A'], lay: 'd', cif: [85, 25, 52], gestos: ['cifrao:desfila', 'espreita', 'opa'], orb: (v) => lim(v.pct, 0, .99) * 360, // vai em pé na ponta do anel que está fechando
      tras: (v) => c(85, 85, 46, 'trilho') + p(arco(85, 85, 46, 0, lim(v.pct, .02, .999)), 'anel a-traca', 'pathLength="100"') + c(85, 85, 30, 'v') + cat(v, 85, 85, 34) },
    n_lim_ritmo: { cor: ['#2E1065', '#7E22CE', '#FF8FA3'], lay: 'd', larga: 1, cif: [24, 44, 58], gestos: ['cifrao:quica', 'hop'], anda: 'dias', // pula de dia em dia até o dia em que o limite passa
      tras: (v) => { const d = Math.max(3, lim(v.dia, 1, 31)); return N(3, (i) => { const n = d - 2 + i, h = n === d; return g(h ? 'a-treme' : 'a-pop', r(2 + i * 49, 72, 44, 60, 12, h ? 'vm' : 'm') + tx(n, 24 + i * 49, 104, 25, 40, h ? 'tx' : 'tx te'), D(h ? 2 : i * .08, h ? 2.4 : 0)); }); } },
    n_prev_negativo: { cor: ['#0B1626', '#2B4A6F', '#9CC3E6'], lay: 'd', cif: [85, 112, 78], gestos: ['cifrao:espreita', 'cifrao:balanco', 'glance-left'], // a previsão é de chuva: guarda-chuva aberto
      tras: () => chao(158) + N(7, (i) => p(`M${12 + i * 25} ${-10}l-4 16`, 'gota a-chove', D((i * .37) % 1.3, 1.3))) + p('M85 26V84', 'haste'),
      frente: () => g('a-abre', p('M17 72C20 36 48 16 85 16S150 36 153 72q-11-11-22.700 0q-11-11-22.700 0q-11-11-22.700 0q-11-11-22.700 0q-11-11-22.700 0q-11-11-22.500 0Z', 'az') + p('M62 68C62 40 72 22 85 16M108 68C108 40 98 22 85 16', 'costura') + p('M34 46q12-18 32-22', 'luz')) + c(85, 14, 4, 'm') },
    n_assinatura: { cor: ['#5B1A12', '#C2412D', '#FFB4A2'], lay: 'd', forma: 'mais', cif: [128, 134, 62], gestos: ['mais-quica', 'mais-elastico', 'mais-ioio'], // a etiqueta trocou de preço
      tras: (v, x) => g('a-pend', p('M78 -10V30', 'fio') + p('M22 60L66 24q12-8 24 0l44 36q8 7 8 17v46q0 14-14 14H28q-14 0-14-14V77q0-10 8-17Z', 'm') + c(78, 42, 7, 'esc') + tx(x.antes || '', 78, 80, 17, 100, 'tx te risca') + g('a-vira', tx(x.valor || '', 78, 112, 28, 112, 'tx tv'), D(.7))) },
    n_repetida: { cor: ['#3B0A2A', '#A21C5B', '#FFB3D1'], lay: 'd', cif: [130, 136, 60], gestos: ['opa', 'espreita', 'glance-left'], // o mesmo recibo caiu duas vezes
      tras: (v, x) => chao(160) + r(20, 22, 84, 112, 12, 'claro') + g('a-vira', r(44, 38, 88, 108, 12, 'm') + r(56, 54, 44, 7, 3, 'esc') + r(56, 68, 60, 7, 3, 'esc') + tx(x.valor || '', 88, 112, 22, 76, 'tx tv') + p('M56 126H120', 'costura'), D(.6)) },
    n_sincero: { cor: ['#0B1A4F', '#2F50FF', '#BFD0FF'], lay: 'd', cif: [62, 118, 92], gestos: ['cifrao:brinda', 'wink', 'aceno'], // ele fala sem rodeios: o balão traz a fatia
      tras: (v, x) => chao(162) + g('a-pend', p('M74 14h74q14 0 14 14v36q0 14-14 14H108l-18 18 4-18H74q-14 0-14-14V28q0-14 14-14Z', 'm') + tx(x.pct || '%', 111, 57, 30, 84, 'tx tv')) },
    /* lembretes */
    n_comecar: { cor: ['#050A36', '#1428F5', '#A9C4FF'], lay: 'd', cif: [92, 108, 88], gestos: ['cumprimenta', 'cifrao:desfila', 'toca-aqui'], anda: 'chega', // abre a porta e chega acenando
      tras: () => p('M44 150V34q0-20 20-20h48q20 0 20 20V150Z', 'm') + p('M52 150V38q0-16 16-16h40q16 0 16 16V150Z', 'claro') + p('M52 150L6 172H176L124 150Z', 'facho') + g('a-porta', p('M52 150V38q0-16 16-16h40q16 0 16 16V150Z', 'az2') + c(114, 92, 4, 'o')) },
    n_entradas_falta: { cor: ['#2A1A12', '#7A4A2B', '#E8B98A'], lay: 'd', cif: [85, 74, 82], gestos: ['cifrao:espreita', 'espreita', 'olha-baixo'], // a carteira está vazia: sai só uma mariposa
      tras: () => chao(160) + p('M24 76q0-16 16-16h90q16 0 16 16v30H24Z', 'couro2') + g('a-mariposa', p('M0 0q-13-15-18-3t18 7q13-15 18-3t-18 7', 'asa') + r(-1.6, -3, 3.200, 11, 1.600, 'm')),
      frente: () => p('M18 98q34 10 67 10t67-10v44q0 16-16 16H34q-16 0-16-16Z', 'couro') + p('M26 112q30 7 59 7t59-7', 'costura') + r(126, 118, 34, 22, 10, 'couro2') + c(139, 129, 4.500, 'o') },
    n_entradas_conferir: { cor: ['#022C22', '#047857', '#6EE7B7'], lay: 'e', cif: [92, 82, 66], gestos: ['espreita', 'cifrao:espreita', 'curioso'], anda: 'lupa', // olha tudo por dentro da lupa
      tras: () => r(22, 8, 112, 164, 14, 'm') + N(5, (i) => r(36, 26 + i * 27, 46 + (i * 17) % 28, 8, 4, 'tinta') + r(104, 26 + i * 27, 18, 8, 4, 'tinta')) + g('a-lupa', p('M118 110L148 144', 'cabo') + c(92, 82, 42, 'lente') + c(92, 82, 42, 'aroL')),
      frente: () => g('a-lupa', p('M62 66q7-17 24-20', 'luz')) },
    n_extrato: { cor: ['#042F4B', '#0369A1', '#7DD3FC'], lay: 'd', cif: [85, 34, 78], gestos: ['cifrao:pulso', 'senta', 'cifrao:tremelica'], // sentado na fenda de onde sai o extrato já separado por cor
      tras: () => `<clipPath id="avPapel"><rect x="0" y="78" width="170" height="110"/></clipPath><g clip-path="url(#avPapel)">${g('a-imprime', p('M36 70H134V160l-8 7-8-7-8 7-8-7-8 7-9-7-8 7-8-7-8 7-8-7-8 7-9-7Z', 'm') + N(4, (i) => c(52, 92 + i * 18, 6, ['cat1', 'cat2', 'cat3', 'cat4'][i] + ' a-pop', D(1.300 + i * .16)) + r(66, 88.500 + i * 18, 30 + (i * 13) % 18, 7, 3.500, 'tinta')))}</g>` + r(18, 64, 134, 22, 11, 'm') + r(30, 72, 110, 7, 3.500, 'esc') },
    n_fechamento: { cor: ['#101C5B', '#3949C6', '#B7C3FF'], lay: 'e', cif: [128, 30, 62], gestos: ['senta', 'cifrao:tic-tac', 'pendulo'], // sentado no calendário que perde as folhas
      tras: (v) => r(24, 48, 122, 112, 20, 'm2') + r(20, 42, 122, 112, 20, 'm') + p('M20 74V62q0-20 20-20h82q20 0 20 20V74Z', 'vm') + tx(Math.max(0, v.dias || 0), 81, 126, 50, 100, 'tx te') + tx(v.dias === 1 ? 'dia' : 'dias', 81, 145, 15, 60, 'tx te') + g('a-folha', r(20, 74, 122, 80, 14, 'm') + tx((v.dias || 0) + 1, 81, 132, 50, 100, 'tx te')) + N(2, (i) => r(44 + i * 66, 34, 8, 18, 4, 'esc')) },
    n_fechamento_livre: { cor: ['#3B1D06', '#A8620F', '#FFD79A'], lay: 'd', cif: [136, 122, 62], gestos: ['cifrao:tic-tac', 'cifrao:balanco', 'cantarola'], // a areia do mês está acabando
      tras: () => chao(160) + g('a-ampulheta', p('M32 30H104q0 34-26 52q26 18 26 60H32q0-42 26-60q-26-18-26-52Z', 'v') + p('M41 44H95q-4 22-27 36q-23-14-27-36Z', 'areia a-esvazia') + p('M36 142q4-22 32-26q28 4 32 26Z', 'areia a-monte') + p('M68 82V120', 'fioA') + r(24, 18, 88, 16, 8, 'm') + r(24, 140, 88, 16, 8, 'm')) },
    n_resumo_sobra: { cor: ['#03256C', '#0A6CFF', '#8BE0FF'], lay: 'e', larga: 1, cif: [70, 52, 66], gestos: ['cifrao:ginga', 'equilibra', 'cifrao:oito'], anda: 'surfa', // fechou no azul: ele surfa a onda
      tras: () => c(124, 28, 17, 'sol a-pulsa', D(0, 5)) + onda(84, 10, 150, 300, 'l3', '--t:8s') + g('a-surfa', `<ellipse cx="70" cy="86" rx="42" ry="7" class="m"/>`),
      frente: () => onda(97, 8, 110, 330, 'l4', '--t:5s') + onda(110, 5, 80, 240, 'l5', '--t:3.6s') },
    n_resumo_deficit: { cor: ['#2B0A0F', '#8E1F33', '#FFB199'], lay: 'd', cif: [85, 96, 74], gestos: ['cifrao:pulso', 'cifrao:balanco', 'estufa'], anda: 'escala', // já está subindo a escada para sair do vermelho
      tras: () => p('M0 40H36V170H0ZM134 40H170V170H134Z', 'terra') + p('M36 40H134L120 0H50Z', 'facho') + p('M0 40H36M134 40H170', 'zero') + r(58, 14, 7, 160, 3.500, 'm') + r(105, 14, 7, 160, 3.500, 'm') + N(8, (i) => r(60, 24 + i * 19, 50, 6, 3, 'm')) },
    n_sem_anotar: { cor: ['#161B2E', '#3E4A74', '#AEBBE8'], lay: 'e', cif: [98, 58, 80], gestos: ['dormindo', 'dormindo', 'sonolento'], // dormiu no caderno em branco; um risco por dia parado
      tras: (v) => r(20, 84, 132, 80, 16, 'm2') + r(16, 78, 132, 80, 16, 'm') + N(3, (i) => p(`M34 ${120 + i * 14}H132`, 'linha')) + N(6, (i) => r(28 + i * 20, 72, 5, 14, 2.500, 'esc')) + N(Math.min(10, v.parado || 0), (i) => p(i % 5 === 4 ? `M${37 + Math.floor(i / 5) * 46} 113l32-18` : `M${40 + i * 7.600 + Math.floor(i / 5) * 8} 96v16`, 'risco a-traca', `pathLength="100" ${D(.4 + i * .16)}`)) },
    n_idade: { cor: ['#2A0B3D', '#8E3BC9', '#FFD6A8'], lay: 'd', cif: [85, 58, 78], gestos: ['cifrao:brinda', 'wink', 'aceno'], // atrás do bolo, com a vela de interrogação
      tras: () => chao(162) + r(30, 106, 110, 50, 12, 'm') + p('M30 118q9 12 18.300 0t18.300 0 18.300 0 18.300 0 18.300 0 18.300 0V106H30Z', 'vm') + r(80, 74, 10, 32, 4, 'o') + g('a-pisca', p('M85 54q9 10 0 18q-9-8 0-18Z', 'o')) },
    n_cadastro: { cor: ['#0B1F4A', '#2F6BFF', '#D8E6FF'], lay: 'd', cif: [122, 112, 66], gestos: ['espreita', 'wink', 'aceno'], // a ficha com uma linha em branco
      tras: () => r(16, 24, 96, 132, 16, 'm') + c(40, 52, 13, 'az') + r(60, 44, 40, 8, 4, 'm2') + r(60, 58, 28, 7, 3.500, 'm2') + N(3, (i) => r(28, 84 + i * 22, i === 1 ? 30 : 70, 9, 4.500, i === 1 ? 'vm a-pisca' : 'm2')) },
    n_contas: { cor: ['#042F2E', '#0F766E', '#99F6E4'], lay: 'd', larga: 1, cif: [126, 28, 50], gestos: ['cifrao:balanco', 'cifrao:tic-tac', 'senta'], // as contas penduradas no varal
      tras: (v) => p('M-10 30Q70 60 170 40', 'corda') + N(Math.min(3, Math.max(1, v.qtd || 1)), (i) => { const x = 20 + i * 38, y = 41 + i * 4; return g('a-varal', r(x - 16, y, 32, 48, 7, 'm') + N(5, (k) => r(x - 11 + k * 4.6, y + 27, [2, 1, 3, 1, 2][k], 14, .4, 'tinta')) + r(x - 11, y + 11, 18, 5, 2.5, 'tinta') + r(x - 11, y + 19, 11, 5, 2.5, 'tinta') + r(x - 3, y - 7, 6, 15, 3, 'o'), D(-i * .7, 3.2)); }) },
    n_aporte: { cor: ['#0B2A14', '#2F7D3B', '#C5F59B'], lay: 'd', cif: [85, 70, 84], gestos: ['cifrao:cresce', 'cifrao:balanco', 'espreguica'], anda: 'brota', // plantado no vaso, brotando
      tras: () => chao(162) + g('a-folhaE', p('M82 112C60 112 30 100 26 70C54 68 78 86 82 112Z', 'folha')) + g('a-folhaD', p('M88 112C110 112 140 100 144 70C116 68 92 86 88 112Z', 'folha')),
      frente: () => p('M38 118H132L122 154q-2 10-12 10H60q-10 0-12-10Z', 'barro') + r(30, 104, 110, 20, 10, 'barro2') },
    n_aporte_meta: { cor: ['#071A4A', '#1C4ED8', '#7DD3FC'], lay: 'e', forma: 'seta', cif: [92, 74, 82], gestos: ['seta-dardo', 'seta-grafico', 'seta-siga'], anda: 'dardo', // a seta voa e crava no alvo
      tras: () => p('M50 130L34 168M120 130L136 168', 'haste') + g('a-pulsa', c(85, 84, 68, 'm') + c(85, 84, 52, 'vm') + c(85, 84, 36, 'm') + c(85, 84, 20, 'vm') + c(85, 84, 7, 'm'), D(0, 4)) },
    n_aporte_sobra: { cor: ['#022C22', '#059669', '#A7F3D0'], lay: 'e', larga: 1, forma: 'seta', cif: [102, 34, 66], gestos: ['seta-escada', 'seta-grafico', 'seta-danca'], anda: 'sobe', // o dinheiro parado entra na esteira e sai crescendo
      tras: () => `<clipPath id="avEst"><rect x="-20" y="40" width="84" height="60"/></clipPath><g clip-path="url(#avEst)">${N(3, (i) => moeda(-22, 78, 13, 'a-esteira', D(-i * 1.4, 4.2)))}</g>` + r(-20, 92, 200, 16, 8, 'm') + N(5, (i) => g('a-gira', c(14 + i * 32, 100, 5.5, 'esc') + r(13 + i * 32, 96, 2, 8, 1, 'm'), D(0, 1.6))) + p('M58 95V80q0-18 18-18h54q18 0 18 18V95Z', 'v2') + N(3, (i) => c(83 + i * 20, 80, 4.5, ['cat1', 'cat3', 'cat4'][i] + ' a-pisca', D(i * .35, 1.4))) },
    n_aporte_falta: { cor: ['#1A1240', '#5546C4', '#FFB38A'], lay: 'd', larga: 1, cif: (v) => [16 + Math.round(lim(v.meta ? v.valor / v.meta : v.f, .1, .9) * 5) * 19, 50, 60], gestos: ['cifrao:espreita', 'equilibra', 'cifrao:pulso'], // a ponte está quase pronta até a bandeira
      tras: (v) => { const k = Math.round(lim(v.meta ? v.valor / v.meta : v.f, .1, .9) * 5); return p('M-6 84H20q8 0 6 10L18 130H-6ZM156 84H130q-8 0-6 10L132 130H156Z', 'terra2') + p('M22 88Q75 104 128 88', 'corda') + N(5, (i) => r(27 + i * 19.6, 86 + Math.sin((i + .5) / 5 * 3.1416) * 6, 17, 10, 4, i < k ? 'madeira a-pop' : 'fant', D(.2 + i * .1))) + p('M140 86V26', 'haste') + p('M140 28q-14-6-26 2v21q12-7 26-2Z', 'o a-tremula'); } },
    n_meta_batida: { cor: ['#4A2A00', '#D08700', '#FFF0A8'], lay: 'd', forma: 'estrela', cif: [85, 58, 92], gestos: ['estrela-fama', 'estrela-polichinelo', 'estrela-danca'], anda: 'podio', // no pódio, sob os holofotes
      tras: () => p('M20 -10L64 120H106L50 -10Z', 'facho a-farol', D(0, 4)) + p('M150 -10L106 120H64L120 -10Z', 'facho a-farol', D(-2, 4)) + chao(164) + r(12, 124, 50, 50, 10, 'm2') + r(108, 134, 50, 40, 10, 'm2') + r(48, 104, 74, 70, 12, 'm') + tx('1', 85, 146, 34, 60, 'tx te'),
      frente: () => N(12, (i) => r(8 + (i * 53) % 154, -12, 6, 10, 2, ['cat1', 'cat2', 'cat3', 'm'][i % 4] + ' a-confete', D(-(i * .47) % 3.600, 3.600))) },
    n_proventos: { cor: ['#052E16', '#15803D', '#D9F99D'], lay: 'e', cif: [124, 122, 70], gestos: ['achou', 'cifrao:brinda', 'pipoca'], // a árvore deu fruto
      tras: () => chao(158) + p('M58 156q6-34 2-66h16q-2 36 8 66Z', 'tronco') + g('a-copa', c(40, 66, 32, 'folha') + c(98, 60, 34, 'folha') + c(68, 40, 38, 'folha') + c(70, 74, 30, 'folha') + N(6, (i) => moeda([34, 62, 92, 50, 112, 78][i], [62, 32, 40, 86, 68, 66][i], 9, 'a-pop', D(.3 + i * .12)))) + moeda(124, 66, 9, 'a-fruto', D(1.200, 3)) },
    n_sonho_marco: { cor: ['#2A0F5E', '#7C3AED', '#FBC2EB'], lay: 'd', cif: [80, 112, 60], gestos: ['cifrao:espreita', 'ola', 'cifrao:balanco'], anda: 'flutua', // no balão, na altura que já alcançou
      tras: (v) => { const y = 154 - lim(v.pct, 0, 1) * 138; return p('M156 14V156', 'traco') + N(5, (i) => p(`M148 ${16 + i * 34.500}h8`, 'traco')) + p(`M156 156V${f(y)}`, 'prog a-traca', 'pathLength="100"') + c(156, y, 7, 'o a-pulsa', D(0, 2.400)) + g('a-flutua', p('M54 82L62 126M106 82L98 126', 'corda') + p('M80 -4C116 -4 132 22 128 46C124 66 108 74 104 86H56C52 74 36 66 32 46C28 22 44 -4 80 -4Z', 'm') + p('M80 -4C94 -4 104 22 102 46C100 66 92 76 90 86H70C68 76 60 66 58 46C56 22 66 -4 80 -4Z', 'rx') + p('M44 24q6-14 18-20', 'luz')); },
      frente: () => g('a-flutua', p('M54 124H106L101 150q-1 8-9 8H68q-8 0-9-8Z', 'vime') + r(50, 119, 60, 10, 5, 'vime2')) },
    n_sonho_ok: { cor: ['#5B0F3A', '#DB2777', '#FFE08A'], lay: 'e', forma: 'estrela', cif: [85, 56, 92], gestos: ['estrela-fama', 'estrela-carrossel', 'estrela-brilha'], anda: 'presente', // pula de dentro do presente
      tras: () => g('a-gira', N(10, (i) => p('M85 60L77 -60H93Z', 'raio', `transform="rotate(${i * 36} 85 60)"`)), D(0, 26)) + p('M34 106H136V112H34Z', 'esc'),
      frente: () => r(30, 104, 110, 62, 14, 'm') + r(75, 104, 20, 62, 0, 'o') + g('a-tampa', r(22, 90, 126, 24, 10, 'm') + r(75, 90, 20, 24, 0, 'o')) },
    n_patr_marco: { cor: ['#1A1446', '#5B3FBF', '#FFB07C'], lay: 'e', larga: 1, cif: [56, 34, 54], gestos: ['orgulho', 'cifrao:pavoneia', 'cumprimenta'], anda: 'cume', // chegou ao cume e fincou a bandeira
      tras: (v, x) => p('M60 130L118 66 170 110V130Z', 'monte2') + p('M-30 130L38 64q18-10 36 0L150 130Z', 'm') + p('M14 86l24-22q18-10 36 0l24 21-14 7-12-8-16 11-16-10-13 8Z', 'neve') + p('M88 78V10', 'haste') + g('a-tremula', p('M88 12H148q-7 12 0 25H88Z', 'o') + tx(x.valor || '', 117, 29, 13, 54, 'tx te')),
      frente: () => g('a-nuvem', c(12, 118, 14, 'nv') + c(32, 112, 17, 'nv') + c(54, 120, 13, 'nv')) + g('a-nuvem', c(112, 120, 12, 'nv') + c(130, 114, 15, 'nv') + c(148, 120, 12, 'nv'), D(-7)) },
    n_economia: { cor: ['#04332B', '#0D9669', '#B6FFDA'], lay: 'e', forma: 'moeda', cif: [85, 30, 66], gestos: ['moeda-sorte', 'moeda-quica', 'moeda-tilinta'], anda: 'cofre', // o pote vai enchendo
      tras: (v, x) => chao(162) + r(30, 66, 110, 98, 26, 'v') + N(9, (i) => `<g class="a-pilha" ${D(.2 + i * .1)}><ellipse cx="${[56, 85, 114, 58, 87, 113, 62, 90, 110][i]}" cy="${150 - Math.floor(i / 3) * 13}" rx="17" ry="8" class="o"/><ellipse cx="${[56, 85, 114, 58, 87, 113, 62, 90, 110][i]}" cy="${148 - Math.floor(i / 3) * 13}" rx="12" ry="5" class="o2"/></g>`) + r(40, 56, 90, 14, 7, 'm') + p('M42 86v44', 'luz') + g('a-pop', r(38, 84, 94, 26, 13, 'esc2') + tx(x.valor || '', 85, 103, 18, 84), D(.9)) },
    /* carteira */
    n_cart_sem_alvo: { cor: ['#062B3A', '#0E7490', '#A5F3FC'], lay: 'd', forma: 'mais', cif: [85, 85, 74], gestos: ['mais-bussola', 'mais-cata-vento', 'mais-piao'], // a bússola procura o norte
      tras: () => c(85, 85, 74, 'm') + c(85, 85, 62, 'esc') + N(24, (i) => r(84, 27, 2, i % 6 ? 6 : 11, 1, i % 6 ? 'fraco' : 'm', `transform="rotate(${i * 15} 85 85)"`)) + g('a-agulha', p('M85 30L96 85H74Z', 'vm') + p('M85 140L96 85H74Z', 'm')) },
    n_cart_alvo: { cor: ['#451A03', '#C2570C', '#FED7AA'], lay: 'e', cif: (v) => { const a = v.soma > 100 ? .5 : (1 + lim(v.soma / 100, .3, .97)) / 2; return [85 + 56 * Math.sin(a * 6.2832), 85 - 56 * Math.cos(a * 6.2832), 56]; }, gestos: ['cifrao:pulso', 'estufa', 'cifrao:tremelica'], // a rosca não fecha: ele ocupa a falta (ou espreme o que sobra)
      tras: (v, x) => { const s = lim(v.soma / 100, .3, 1); return c(85, 85, 56, 'trilho g') + N(4, (i) => p(arco(85, 85, 56, s * i / 4 + .012, s * (i + 1) / 4 - .012), 'fatia a-traca', `pathLength="100" stroke="${['#FFFFFF', '#FFD08A', '#FFFFFF', '#FF9F5A'][i]}" ${D(.15 + i * .14)}`)) + tx(x.soma || '', 85, 93, 24, 60); } },
    n_cart_abaixo: { cor: ['#042F3E', '#0891B2', '#A7F3D0'], lay: 'd', cif: [42, 62, 62], gestos: ['pipoca', 'cifrao:pulso', 'estufa'], anda: 'gangorra', // sobe no lado leve da gangorra para equilibrar
      tras: () => chao(160) + p('M85 104L108 156H62Z', 'm2') + g('a-gangorra', r(8, 98, 154, 12, 6, 'm') + r(112, 58, 42, 40, 10, 'v2') + r(118, 26, 30, 32, 9, 'o')) },
    n_cart_abaixo_sug: { cor: ['#052E2B', '#0B8F6C', '#D1FAE5'], lay: 'd', larga: 1, forma: 'moeda', cif: [75, 44, 50], gestos: ['moeda-quica', 'moeda-equilibra', 'moeda-tilinta'], anda: 'cofre', // completa a coluna que ficou baixa
      tras: () => r(8, 34, 40, 100, 11, 'm a-cresce', D(.05)) + r(102, 34, 40, 100, 11, 'm a-cresce', D(.15)) + r(55, 34, 40, 100, 11, 'aro') + r(55, 72, 40, 70, 11, 'vd a-cresce', D(.4)) + p('M0 34H150', 'lim') },
    n_cart_acima: { cor: ['#1E1B4B', '#6D28D9', '#F9A8D4'], lay: 'e', cif: [100, 22, 62], gestos: ['equilibra', 'opa', 'cifrao:ginga'], anda: 'torre', // no alto da torre que cresceu demais
      tras: () => chao(162) + r(20, 126, 34, 34, 9, 'm2') + r(134, 140, 26, 20, 7, 'm2') + g('a-torre', N(5, (i) => r(66 + (i % 2) * 4, 138 - i * 23, 62, 21, 7, i % 2 ? 'rx' : 'm'))) },
    /* de fora do engine (campo `cena`) */
    teste_comeco: { cor: ['#050A36', '#1C3CF0', '#B9D0FF'], lay: 'd', forma: 'cadeado', cif: [92, 92, 96], gestos: ['cad-surpresa', 'cad-castanhola', 'cad-danca'], // a chave girou: tudo aberto
      tras: () => g('a-gira', N(8, (i) => p('M92 92L84 -40H100Z', 'raio', `transform="rotate(${i * 45} 92 92)"`)), D(0, 30)) + g('a-chave', c(26, 40, 17, 'o') + c(26, 40, 8, 'esc') + r(22, 56, 8, 46, 4, 'o') + r(28, 82, 13, 7, 3, 'o') + r(28, 94, 10, 7, 3, 'o')) },
    teste_quase: { cor: ['#2B0B3F', '#C2336B', '#FFC46B'], lay: 'd', larga: 1, cif: [40, 56, 60], gestos: ['cifrao:balanco', 'respira-fundo', 'glance-right'], // olha o último pôr do sol do teste
      tras: () => c(110, 74, 28, 'sol a-poe') + r(-10, 84, 180, 60, 0, 'mar') + N(3, (i) => r(88 + i * 6, 91 + i * 9, 44 - i * 12, 3.5, 1.7, 'reflexo a-pisca', D(i * .3, 2.4))) + p('M-10 130V88Q34 78 72 92Q86 98 84 130Z', 'terra2') },
    teste_fim: { cor: ['#0B1026', '#33417E', '#C7D2FE'], lay: 'e', cif: [128, 126, 62], forma: 'cadeado', gestos: ['cad-guarda', 'cad-castanhola', 'cad-boceja'], // os dados seguem guardados na redoma
      tras: () => chao(162) + N(4, (i) => r(40 + i * 16, [116, 100, 106, 82][i], 11, 146 - [116, 100, 106, 82][i], 4, ['cat1', 'cat3', 'cat4', 'o'][i] + ' a-cresce', D(.2 + i * .12))) + p('M22 148V74a48 48 0 0 1 96 0V148Z', 'v') + p('M36 74q2-28 26-34', 'luz') + c(70, 20, 7, 'm') + r(12, 144, 116, 16, 8, 'm') },
    politica: { cor: ['#0E1B2E', '#31527F', '#CBE0FF'], lay: 'd', forma: 'cadeado', cif: [120, 118, 66], gestos: ['cad-guarda', 'cad-combina', 'cad-danca'], // o pergaminho desenrola e ele é o selo
      tras: () => g('a-desenrola', r(30, 26, 96, 124, 4, 'm') + N(6, (i) => r(44, 44 + i * 15, 38 + (i * 19) % 32, 6, 3, 'tinta'))) + r(18, 14, 120, 20, 10, 'm2') + g('a-rolo', r(18, 142, 120, 20, 10, 'm2')) },
    confirmar: { cor: ['#04291F', '#0E9F6E', '#A7F3D0'], lay: 'e', cif: [90, 64, 78], gestos: ['achou', 'cifrao:cresce', 'toca-aqui'], anda: 'salta', // o gasto salta do celular e ele com o gasto
      tras: () => N(3, (i) => p(`M${132 + i * 10} ${66 - i * 8}q${10 + i * 4} ${22 + i * 8} 0 ${44 + i * 16}`, 'vel a-pisca', D(i * .25, 1.500))) + r(36, 52, 92, 130, 20, 'm') + r(43, 59, 78, 124, 14, 'esc'),
      frente: () => g('a-pop', r(50, 106, 64, 34, 10, 'm') + c(66, 123, 8, 'vd') + p('M62 123l3 3 5-6', 'visto') + r(80, 114, 26, 6, 3, 'tinta') + r(80, 125, 18, 6, 3, 'tinta'), D(.7)) },
    agenda: { cor: ['#27104E', '#8B5CF6', '#FDE68A'], lay: 'd', cif: [85, 96, 66], gestos: ['cifrao:tic-tac', 'cifrao:tremelica', 'opa'], // o despertador é ele
      tras: () => chao(162) + g('a-toca', p('M42 142L30 160M128 142L140 160', 'haste') + p('M24 58a26 26 0 0 1 40-26ZM146 58a26 26 0 0 0-40-26Z', 'o') + p('M85 32V22', 'haste') + c(85, 18, 6, 'm') + c(85, 98, 60, 'm') + c(85, 98, 49, 'esc') + N(12, (i) => r(83.500, 53, 3, i % 3 ? 5 : 9, 1.500, 'm', `transform="rotate(${i * 30} 85 98)"`))) },
    geral: { cor: ['#071A4A', '#2348D8', '#A9C4FF'], lay: 'd', cif: [85, 122, 62], gestos: ['pendulo', 'cifrao:tic-tac', 'ola'], anda: 'badalo', // ele é o badalo do sino
      tras: () => N(2, (i) => p(i ? 'M148 60q12 22 0 44' : 'M22 60q-12 22 0 44', 'vel a-pisca', D(i * .4, 1.600))) + g('a-badala', c(85, 16, 8, 'm') + p('M85 20C122 20 126 52 128 78q2 16 14 26q4 8-6 8H34q-10 0-6-8q12-10 14-26C44 52 48 20 85 20Z', 'm') + p('M56 50q6-14 20-18', 'luzE')) },
  };

  // material comum: um só <svg> de gradientes na página
  const tinta = () => { if (document.getElementById('avDefs')) return; const G = (id, a, b, x = 0, y = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x}" y2="${y}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
    document.body.insertAdjacentHTML('beforeend', `<svg id="avDefs" width="0" height="0" aria-hidden="true" style="position:absolute"><defs>${G('avM', '#FFFFFF', '#CDD3F0', .35)}${G('avM2', '#C9CFEC', '#949CC8', .35)}${G('avO', '#FFE58F', '#F2A20C', .4)}${G('avFo', '#8BE36B', '#1F8A3B', .4)}${G('avCo', '#C98A5B', '#7A431F', .3)}${G('avBa', '#F0986B', '#B9502B', .3)}${G('avTe', '#7A6BD0', '#2E2470', .2)}${G('avAz', '#8EC2FF', '#2F6BE0', .4)}${G('avVm', '#FF8296', '#DB2447', .3)}${G('avRx', '#D9B8FF', '#8B4DF0', .3)}${G('avVd', '#8CF5BD', '#17A868', .3)}${G('avPo', '#FFC2DC', '#E8609B', .3)}</defs></svg>`); };

  // gestos do Cifrão de cada cena, só com o cartão à vista
  let espia = null, T = 0;
  const vive = () => { tinta();
    espia = espia || new IntersectionObserver((L) => L.forEach((e) => { const el = e.target; el.classList.toggle('viva', e.isIntersecting); clearTimeout(el._g); if (!e.isIntersecting || el.classList.contains('dorme')) return;
      const gs = el.dataset.g.split(' '); let i = 0; const vez = () => { if (!el.isConnected) return espia.unobserve(el); try { window.Cifrao.expressao(el.querySelector('.cifrao'), gs[i++ % gs.length]); } catch (er) { /* sem mascote */ } el._g = setTimeout(vez, 4200 + Math.random() * 3200); };
      el._g = setTimeout(vez, 700 + Math.random() * 500); }), { threshold: .2 });
    document.querySelectorAll('.avc:not([data-l])').forEach((el) => { el.dataset.l = '1'; espia.observe(el); }); };

  // cada aviso tem mais de um modelo (chave, chave_2...): muda de um dia para o outro e fica o mesmo durante o dia
  const modelo = (n) => { const k = CENAS[n.cena || n.chave] ? n.cena || n.chave : 'geral', L = [k]; while (CENAS[`${k}_${L.length + 1}`]) L.push(`${k}_${L.length + 1}`);
    const h = [...String(n.id || n.titulo || '')].reduce((a, x) => (a * 31 + x.charCodeAt(0)) >>> 0, Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5)); return L[h % L.length]; };
  function avCartao(n) {
    const nome = modelo(n), s = CENAS[nome], v = n.vars || {}, x = notifVars(v), W = s.larga ? 150 : 170, H = s.larga ? 120 : 170;
    const [cx, cy, t0] = typeof s.cif === 'function' ? s.cif(v) : s.cif, t = t0 * 1.22, S1 = (h, k) => (h ? `<svg class="avc-s ${k}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${h}</svg>` : '');
    const cif = `<span class="avc-cif" style="left:${f((cx - t / 2) / W * 100)}%;top:${f((cy - t / 2) / H * 100)}%;width:${f(t / W * 100)}%"><span class="cifrao" data-sem-mimo data-sem-aviso${s.forma ? ` data-forma="${s.forma}"` : ''}></span></span>`;
    const orb = s.orb ? `<span class="avc-orb" style="--ang:${f(s.orb(v))}deg">${cif}</span>` : `<span class="avc-an${s.anda ? ' an-' + s.anda : ''}">${cif}</span>`;
    clearTimeout(T); T = setTimeout(vive, 0);
    return `<span class="avc lay-${s.lay}${n.lida ? ' dorme' : ''}${s.larga ? ' larga' : ''}${s.suave ? ' suave' : ''}" data-cena="${nome}" data-g="${s.gestos.join(' ')}" style="--a:${s.cor[0]};--b:${s.cor[1]};--c:${s.cor[2]}"><span class="avc-mundo"></span>
      <span class="avc-c" aria-hidden="true">${S1(s.tras && s.tras(v, x), 'atras')}${orb}${S1(s.frente && s.frente(v, x), 'frente')}</span>
      <span class="avc-tx"><b>${esc(n.titulo || '')}</b>${n.texto ? `<span>${notifTexto(n.curto || n.texto)}</span>` : ''}</span></span>`;
  }
  avCartao.CENAS = CENAS; avCartao.kit = { N, r, c, p, g, D, tx, moeda, cat, arco, lim, onda, chao }; return avCartao;
})();
