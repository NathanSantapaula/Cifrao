/* Gestos novos do Cifrão (24/12/2026), carregado antes de cifrao.js. Em vez de poses soltas, cada um é uma função do tempo (saltos com gravidade, pêndulos, molas),
   amostrada a cada 40 ms: o movimento sai contínuo. gesto(dur, f, gira): f(u de 0 a 1, ms) devolve a pose; as pontas voltam sozinhas ao repouso (gira = a volta inteira fica).
   Regra do Nathan: nada de tristeza, choro ou raiva aqui. O corpo é sempre branco: nenhum gesto o tinge. Quem é de qual forma está em FORMAS (cifrao.js); toque e à toa, em CIF_TOQUE e CIF_ATOA. */
const CIF_GESTOS = (() => {
  const { sin, cos, exp, abs, min, max, PI } = Math, UM = new Set(['scaleX', 'scaleY', 'eyeScaleX', 'leftEyeScaleY', 'rightEyeScaleY', 'eyeSpacing']);
  const sv = (v) => { v = max(0, min(1, v)); return v * v * (3 - 2 * v); }, entre = (t, a, b, r = 120) => sv((t - a) / r) * (1 - sv((t - b) / r)), pico = (t, c, l) => exp(-(((t - c) / l) ** 2));
  const gesto = (dur, f, gira) => ({ dur, faz() { const N = Math.ceil(dur / 40), L = []; for (let i = 0; i <= N; i++) { const at = Math.round(dur * i / N), e = sv(at / 160) * sv((dur - at) / 200), p = f(at / dur, at), o = {}; if (gira === true) p.rotation = p.rotation || 0;
    for (const k in p) { const r = UM.has(k) ? 1 : 0; o[k] = gira && k === 'rotation' || k === gira ? p[k] : r + (p[k] - r) * e; } L.push({ at, pose: o }); } return L; } });
  // saltos com gravidade: [quando sai do chão, tempo no ar, altura]. Agacha antes, estica no ar, amassa ao cair
  const salta = (t, L, k = 1) => { let y = 0, q = 0, s = 0; for (const [a, d, h] of L) { const p = (t - a) / d; if (p > 0 && p < 1) { y -= 4 * h * p * (1 - p); s += h * abs(1 - 2 * p); } q += h * (pico(t, a - 60, 60) + pico(t, a + d + 55, 65)); } return { y: y + q * .22, scaleY: 1 - q * 1.15 * k + s * .55, scaleX: 1 + q * .95 * k - s * .4 }; };
  const RI = { leftEyeSmile: 1, rightEyeSmile: 1 }, ri = (v) => ({ leftEyeSmile: v, rightEyeSmile: v }), abre = (v, x = 1) => ({ leftEyeScaleY: v, rightEyeScaleY: v, eyeScaleX: x }), fecha = (v = 1) => ({ leftWink: v, rightWink: v });
  const olha = (x, y) => ({ gazeX: x, gazeY: y });
  const G = {
    /* ---- pulos e brincadeiras ---- */
    // três quiques, cada um menor, até assentar
    mola: gesto(1900, (u, t) => ({ ...salta(t, [[260, 420, .15], [780, 320, .085], [1190, 220, .04]]), ...ri(sv((t - 300) / 200)), rotation: .05 * sin(t / 190) * (1 - u) })),
    pipoca: gesto(2100, (u, t) => ({ ...salta(t, [[180, 190, .07], [430, 230, .1], [720, 170, .05], [950, 260, .12], [1290, 200, .07], [1560, 220, .09]]), x: .035 * sin(t / 148), rotation: .13 * sin(t / 117) * (1 - u * .4), ...abre(1.14, 1.1), ...ri(sv((t - 1500) / 200)) })),
    'cambalhota-dupla': gesto(2200, (u, t) => ({ ...salta(t, [[300, 860, .17], [1290, 240, .04]]), rotation: 4 * PI * sv((t - 280) / 900), ...ri(sv((t - 400) / 200)), brilho: entre(t, 1250, 1800) }), true),
    // quase cai para um lado, quase cai para o outro, e se segura todo orgulhoso
    equilibra: gesto(2700, (u, t) => { const a = t < 1900 ? sin(t / 205) * (.1 + .16 * sv(t / 1500)) * (1 - sv((t - 1500) / 400)) : 0; return { rotation: a, x: -a * .16, skew: a * .35, y: -.01 - abs(a) * .05, ...abre(1.1 + abs(a) * .3, 1.1), ...olha(a * .16, .012), ...(t > 1900 ? { ...RI, scaleY: 1.05, scaleX: .98, brilho: 1, y: -.02 } : {}) }; }),
    // enche como um balão, segura, e esvazia em zigue-zague
    estufa: gesto(2600, (u, t) => { const c = sv((t - 100) / 800) * (1 - sv((t - 1250) / 850)), z = entre(t, 1250, 2050, 90); return { scaleX: 1 + .17 * c, scaleY: 1 + .13 * c, y: -.05 * c + z * .03 * sin(t / 60), x: z * .06 * sin(t / 95), rotation: z * .16 * sin(t / 80), ...abre(1 + .16 * c, 1 + .16 * c), ...ri(sv((t - 2050) / 160)) }; }),
    twist: gesto(2300, (u, t) => { const s = sin(t / 118); return { skew: .17 * s, rotation: -.09 * s, x: .022 * s, y: .012 - .022 * abs(cos(t / 118)), scaleY: .97 + .05 * abs(cos(t / 118)), scaleX: 1.02 - .03 * abs(cos(t / 118)), ...RI, notas: entre(t, 250, 2000) }; }),
    bambole: gesto(2500, (u, t) => { const a = t / 1000 * PI * 3.4; return { x: .042 * cos(a), y: .02 * sin(a), skew: -.13 * cos(a), rotation: .05 * sin(a), scaleX: 1 + .035 * sin(a * 2), ...olha(.024 * cos(a), .012 * sin(a)), ...ri(.95) }; }),
    // anda de costas deslizando e volta com uma piscadinha
    moonwalk: gesto(2700, (u, t) => { const p = sv(t / 1300) - 2 * sv((t - 1400) / 700) + sv((t - 2150) / 400); return { x: -.1 * p, rotation: .1 * entre(t, 60, 1250) - .1 * entre(t, 1420, 2050), skew: .06 * sin(t / 88) * entre(t, 60, 1250), y: -.008 * abs(sin(t / 88)), ...olha(.03 * entre(t, 60, 1250), 0), leftEyeSmile: .9, rightEyeSmile: t > 2100 ? 0 : .9, rightWink: entre(t, 2150, 2500, 80) }; }),
    passinho: gesto(2500, (u, t) => { const b = t / 290, k = Math.floor(b) % 4, s = [1, -1, -1, 1][k], v = sin(PI * (b % 1)); return { x: .05 * s * v, y: -.055 * v + .015 * (1 - v), rotation: .15 * s * v, scaleY: .95 + .1 * v, scaleX: 1.04 - .06 * v, ...RI, notas: entre(t, 300, 2200) }; }),
    sapateado: gesto(2100, (u, t) => { const r = t < 1500, s = sin(t / 38); return r ? { y: -.016 * abs(s), rotation: .045 * s, x: .03 * sin(t / 300), scaleY: 1 - .03 * abs(cos(t / 38)), ...abre(1.05), ...olha(.03 * sin(t / 300), .02), marcas: .7 } : { ...salta(t, [[1570, 280, .09]]), ...RI, rotation: .1 }; }),
    peixinho: gesto(2600, (u, t) => { const a = t / 1000 * PI * 1.55; return { x: .085 * sin(a), y: .032 * sin(a * 2), rotation: .17 * cos(a), skew: .1 * sin(t / 92), scaleX: 1 + .03 * sin(t / 92), ...olha(.032 * cos(a), .014 * cos(a * 2)), ...ri(.7) }; }),
    'onda-corpo': gesto(2100, (u, t) => { const a = t / 1000 * PI * 2.3; return { skew: .15 * sin(a), scaleY: 1 + .07 * sin(a - 1), scaleX: 1 - .05 * sin(a - 1), y: -.02 * sin(a - 1), rotation: .07 * sin(a - 2), ...ri(.9) }; }),
    ola: gesto(1900, (u, t) => ({ y: .05 * entre(t, 60, 420) - .1 * entre(t, 560, 1100), scaleY: 1 - .16 * entre(t, 60, 420) + .13 * entre(t, 560, 1100), scaleX: 1 + .1 * entre(t, 60, 420) - .06 * entre(t, 560, 1100), ...(t > 480 ? RI : fecha(.6)), marcas: entre(t, 600, 1200), rotation: .05 * sin(t / 90) * entre(t, 560, 1200) })),
    pendulo: gesto(2500, (u, t) => { const a = .27 * cos(t / 215) * exp(-t / 1300) * sv(t / 160); return { rotation: a, x: a * .3, y: -abs(a) * .1, skew: -a * .25, ...olha(a * .12, .008), ...ri(sv((t - 400) / 300)) }; }),
    espirala: gesto(2300, (u, t) => { const r = .075 * sin(PI * u), a = u * PI * 6; return { x: r * cos(a), y: r * sin(a) * .8, rotation: .13 * sin(a), scaleX: 1 + .05 * cos(a), scaleY: 1 - .05 * cos(a), ...olha(.034 * cos(a + .6), .026 * sin(a + .6)), ...abre(1.1, 1.08) }; }),
    // joga alguma coisa invisível para cima, segue com os olhos e apara
    malabares: gesto(2800, (u, t) => { const c = (t % 700) / 700, h = 4 * c * (1 - c), s = Math.floor(t / 700) % 2 ? 1 : -1; return { x: .04 * s * (c - .5) * 2, y: .028 * (1 - h) - .012, scaleY: .94 + .1 * h, scaleX: 1.04 - .06 * h, rotation: .07 * s * (c - .5) * 2, ...olha(.036 * s * (c - .5) * 2, -.04 * h + .02), ...abre(1.05 + .13 * h, 1.06) }; }),
    // persegue uma borboleta com os olhos, dá o bote e fica admirando
    borboleta: gesto(3100, (u, t) => { const f = entre(t, 60, 1800, 200), g = t > 1800; return { ...(g ? salta(t, [[1950, 360, .13]]) : { y: -.01 * sin(t / 200) }), ...olha(f * .042 * sin(t / 230) + (g ? .01 : 0), f * -.034 * abs(sin(t / 310)) - (g ? .035 : 0)), rotation: f * .09 * sin(t / 230) + (g ? .04 : 0), ...abre(1.13, 1.1), brilho: entre(t, 2350, 2900) }; }),
    /* ---- mansos ---- */
    'respira-fundo': gesto(3600, (u, t) => { const r = sin(t / 1000 * PI * 1.11 - PI / 2) * .5 + .5; return { scaleY: 1 + .075 * r, scaleX: 1 + .04 * r, y: -.03 * r, ...fecha(), rotation: .02 * sin(t / 700) }; }),
    flutua: gesto(3400, (u, t) => { const a = t / 1000 * PI * 1.2; return { x: .05 * sin(a), y: -.065 + .026 * sin(a * 2), rotation: .08 * cos(a), scaleY: 1.03, brilho: entre(t, 400, 2900, 300), ...olha(.025 * cos(a), -.02), ...abre(1.08, 1.06) }; }),
    sonha: gesto(3000, (u, t) => ({ rotation: .1 + .035 * sin(t / 480), y: -.018 - .012 * sin(t / 480), ...olha(.026 + .008 * sin(t / 600), -.04), ...abre(1.12, 1.1), brilho: entre(t, 500, 2500, 300), ...(t > 2300 ? RI : {}) })),
    'achou': gesto(2300, (u, t) => (t < 1050 ? { ...fecha(), scaleY: .9, scaleX: 1.05, y: .045, rotation: .025 * sin(t / 120) } : { ...salta(t, [[1120, 330, .1]]), marcas: entre(t, 1120, 1750), ...abre(1.24, 1.15), ...(t > 1650 ? RI : {}) })),
    // vem para perto do vidro e bate um "toca aqui"
    'toca-aqui': gesto(1700, (u, t) => { const v = pico(t, 620, 150), r = entre(t, 60, 420); return { scaleX: 1 - .07 * r + .17 * v, scaleY: 1 - .05 * r + .17 * v, rotation: -.16 * r + .1 * v, y: .02 * r - .03 * v, marcas: entre(t, 580, 1000, 60), ...(t > 520 ? RI : abre(1.08)) }; }),
    beijinho: gesto(2200, (u, t) => ({ rotation: -.12 * entre(t, 100, 1200, 260), scaleX: 1 + .1 * pico(t, 700, 170), scaleY: 1 + .1 * pico(t, 700, 170), y: -.02 * entre(t, 300, 1700), ...(t > 430 && t < 920 ? fecha() : RI), coracoes: entre(t, 780, 1950) })),
    risadinha: gesto(2000, (u, t) => { const s = sin(t / 47) * exp(-t / 1500); return { ...RI, y: -.03 * abs(s) + .01, rotation: .035 * sin(t / 47 / 2) - .03, scaleY: 1 - .05 * s, scaleX: 1 + .045 * s }; }),
    cumprimenta: gesto(2100, (u, t) => ({ rotation: .2 * entre(t, 150, 900, 260), y: .03 * entre(t, 150, 900, 260) + (t > 1000 ? salta(t, [[1200, 260, .06]]).y : 0), pitch: .22 * entre(t, 150, 900, 260), ...(t > 260 && t < 960 ? fecha() : RI) })),
    /* ---- carinho (toque longo em cifrao.js) ---- */
    mimado: gesto(2700, (u, t) => { const s = exp(-t / 900) * sin(t / 62); return { ...RI, scaleY: .96 + .05 * s, scaleX: 1.03 - .045 * s, y: .012, rotation: .07 * sin(t / 420), coracoes: entre(t, 120, 2300) }; }),
    // gostou: olha para a pessoa, dá um pulinho e encosta a cabeça pedindo mais
    'quero-mais': gesto(2900, (u, t) => ({ ...salta(t, [[380, 270, .07], [740, 240, .055]]), rotation: .17 * entre(t, 1150, 2600, 260), x: .02 * entre(t, 1150, 2600, 260), ...(t < 1150 ? abre(1.18, 1.12) : ri(.95)), coracoes: entre(t, 1350, 2500) })),
    aconchega: gesto(2800, (u, t) => ({ ...fecha(), rotation: .12 * sin(t / 390), x: .02 * sin(t / 390), scaleY: .95 + .02 * sin(t / 195), scaleX: 1.04, y: .02, coracoes: entre(t, 300, 2300) })),
    /* ---- reações do que passa na tela ---- */
    // no lugar do susto e do pânico: percebe, inclina e fica do lado da pessoa
    opa: gesto(2300, (u, t) => ({ ...salta(t, [[190, 200, .045]]), ...abre(1.15 - .13 * sv((t - 700) / 300), 1.08), rotation: .1 * entre(t, 620, 1950, 220), ...olha(.018, .01), marcas: entre(t, 180, 620, 80), ...(t > 1500 ? ri(.8) : {}) })),
    // "vamos juntos": dois acenos firmes de cabeça e um pulo
    anima: gesto(2400, (u, t) => ({ pitch: .17 * (pico(t, 380, 130) + pico(t, 760, 130)), ...(t > 1000 ? { ...salta(t, [[1200, 360, .11]]), ...RI, brilho: entre(t, 1350, 2100) } : { y: .018 * (pico(t, 380, 130) + pico(t, 760, 130)), lid: .22 }) })),
    'olha-baixo': gesto(2300, (u, t) => ({ ...olha(.02 * sin(t / 330), .046), pitch: .2, rotation: .1 * sin(t / 660), y: .012, ...abre(1.02 + .1 * sv((t - 1200) / 200), 1.06) })),
    senta: gesto(2600, (u, t) => ({ y: .03 - .004 * sin(t / 300), scaleY: .93 + .012 * sin(t / 300), scaleX: 1.045, rotation: .035 * sin(t / 520), ...olha(.02 * sin(t / 700), .012) })),
    /* ---- moeda ---- */
    'moeda-piao': gesto(2500, (u, t) => ({ yaw: 10 * PI * sv(t / 2150), rotation: .16 * sin(t / 85) * entre(t, 1300, 2150, 250), y: -.03 * entre(t, 200, 1300, 200), ...(t > 2100 ? RI : {}) }), 'yaw'),
    'moeda-quica': gesto(2100, (u, t) => ({ ...salta(t, [[200, 420, .16], [720, 330, .1], [1130, 240, .055], [1440, 160, .025]]), rotation: .2 * sin(t / 260) * (1 - u), ...ri(.9) })),
    'moeda-equilibra': gesto(2300, (u, t) => ({ rotation: .22 * sin(t / 175) * (1 - u), x: .05 * sin(t / 175) * (1 - u), ...abre(1.12, 1.08), brilho: entre(t, 1700, 2150) })),
    /* ---- cadeado ---- */
    'cad-danca': gesto(2200, (u, t) => { const s = sin(t / 145); return { rotation: .1 * s, x: .02 * s, y: -.03 * abs(s), alca: .22 * abs(s), ...RI, notas: entre(t, 250, 1900) }; }),
    'cad-cofre': gesto(2300, (u, t) => ({ alca: .5 * entre(t, 250, 1150), ...olha(.03 * sin(t / 210) * entre(t, 300, 1100), -.02), y: -.02 * entre(t, 250, 1150) + .035 * pico(t, 1330, 90), scaleY: 1 - .1 * pico(t, 1330, 90), brilho: entre(t, 1450, 2100), ...(t > 1400 ? RI : {}) })),
    /* ---- mais ---- */
    'mais-helice': gesto(2300, (u, t) => ({ rotation: 6 * PI * sv(t / 1900), y: -.11 * entre(t, 250, 1550, 350), ...ri(.9) }), true),
    'mais-quica': gesto(1900, (u, t) => ({ ...salta(t, [[180, 330, .12], [600, 280, .09], [970, 230, .06]]), rotation: PI / 2 * (sv((t - 200) / 300) + sv((t - 610) / 260) + sv((t - 980) / 220) + sv((t - 1300) / 260)), ...RI }), true),
    /* ---- seta ---- */
    'seta-danca': gesto(2200, (u, t) => { const s = sin(t / 135); return { rotation: .16 * s, y: -.045 * abs(cos(t / 135)), x: .03 * s, ...RI, notas: entre(t, 200, 1900) }; }),
    'seta-surfa': gesto(2500, (u, t) => { const a = t / 1000 * PI * 1.6; return { x: .09 * sin(a), y: -.05 - .035 * cos(a * 2), rotation: .24 * cos(a), skew: .06 * sin(a), ...ri(.8), marcas: .5 * entre(t, 300, 2100) }; }),
    /* ---- coração ---- */
    'coracao-voa': gesto(2700, (u, t) => { const a = t / 1000 * PI * 1.5, b = 1 + .055 * sin(t / 62); return { scaleX: b, scaleY: 2 - b, y: -.06 + .024 * sin(a * 2), x: .045 * sin(a), rotation: .1 * cos(a), ...RI, coracoes: entre(t, 500, 2300) }; }),
    'coracao-danca': gesto(2300, (u, t) => { const s = sin(t / 150), p = abs(cos(t / 150)); return { rotation: .15 * s, scaleX: 1 + .09 * p, scaleY: 1 + .09 * p, y: -.03 * p, ...RI, coracoes: entre(t, 200, 1900) }; }),
    'coracao-brinca': gesto(2100, (u, t) => ({ ...salta(t, [[200, 360, .13], [700, 300, .09]]), rotation: .25 * sin(t / 230) * (1 - u), ...ri(.95), coracoes: entre(t, 700, 1800) })),
    /* ---- balão ---- */
    'balao-flutua': gesto(3000, (u, t) => ({ y: -.07 + .025 * sin(t / 280), x: .045 * sin(t / 430), rotation: .1 * sin(t / 430 + 1), scaleY: 1 + .03 * sin(t / 200), ...ri(.7) })),
    'balao-canta': gesto(2400, (u, t) => { const s = sin(t / 160); return { scaleY: 1 + .09 * abs(s), scaleX: 1 - .04 * abs(s), rotation: .09 * sin(t / 320), y: -.02 * abs(s), ...RI, notas: entre(t, 150, 2100) }; }),
    /* ---- estrela ---- */
    'estrela-brilha': gesto(2300, (u, t) => { const p = .5 + .5 * sin(t / 175); return { scaleX: 1 + .09 * p, scaleY: 1 + .09 * p, rotation: .1 * sin(t / 350), y: -.025, brilho: entre(t, 150, 2000), ...ri(.95) }; }),
    'estrela-roda': gesto(2200, (u, t) => ({ ...salta(t, [[260, 780, .15]]), rotation: PI * 4 * sv((t - 240) / 860), ...RI, brilho: entre(t, 1150, 1950) }), true),
    // a cadente: cruza na diagonal, some um nada e pousa
    'estrela-cadente': gesto(2300, (u, t) => { const p = sv((t - 250) / 600), v = sv((t - 1000) / 600); return { x: .14 * (p - v) - .09 * entre(t, 60, 260, 120), y: .11 * (p - v) - .1 * entre(t, 60, 260, 120), rotation: .5 * (p - v), scaleX: 1 - .1 * entre(t, 300, 800), marcas: entre(t, 300, 900), ...(t > 1500 ? RI : abre(1.12)) }; }),
    'estrela-danca': gesto(2300, (u, t) => { const s = sin(t / 142); return { rotation: .22 * s, x: .025 * s, y: -.045 * abs(cos(t / 142)), ...RI }; }),
    /* ---- lâmpada ---- */
    'lampada-acende': gesto(2400, (u, t) => { const p = t > 420 && t < 520 || t > 620; return { ...(t > 620 ? salta(t, [[700, 330, .11]]) : { y: .01 }), ...olha(t < 620 ? .024 : 0, t < 620 ? -.036 : 0), brilho: p ? entre(t, 420, 2000, 60) : 0, ...abre(p ? 1.2 : .95, p ? 1.12 : 1), ...(t > 1400 ? RI : {}) }; }),
    'lampada-pisca': gesto(2100, (u, t) => { const l = sin(t / 120) > 0 ? 1 : 0; return { brilho: l, scaleX: 1 + .04 * l, scaleY: 1 + .04 * l, rotation: .06 * sin(t / 240), ...ri(.9) }; }),
    // pensa: três faíscas de ideia, cada uma mais perto, e na quarta acende
    'lampada-pensa': gesto(3300, (u, t) => { const q = entre(t, 120, 2150, 320), f = .3 * pico(t, 640, 95) + .5 * pico(t, 1210, 95) + .75 * pico(t, 1780, 95), l = sv((t - 2290) / 80) * (1 - sv((t - 3000) / 260)); return { rotation: -.15 * q + .02 * sin(t / 300) * q, x: -.018 * q, scaleY: 1 - .05 * q + .05 * f, scaleX: 1 + .03 * q, brilho: Math.max(f, l), lid: .22 * q * (1 - f), ...(t < 2230 ? olha(.03 * q, -.036 * q) : { ...salta(t, [[2360, 330, .11]], .6), ...(t > 2700 ? RI : abre(1.2, 1.12)) }) }; }),
    'lampada-danca': gesto(2100, (u, t) => { const s = sin(t / 128); return { skew: .13 * s, rotation: -.08 * s, y: -.03 * abs(s), ...RI }; }),
    /* ==== só desta forma: cada gesto conta o que o objeto faz de verdade (o nome começa pela forma; entram sozinhos no sorteio dela, em cifrao.js) ==== */
    /* ---- Cifrão: o corpo é um S ---- */
    'cifrao-serpente': gesto(2600, (u, t) => { const a = t / 1000 * PI * 2.2; return { x: .06 * sin(a), skew: .2 * cos(a), rotation: .1 * sin(a + .7), y: -.015 * cos(a * 2), scaleY: 1 + .05 * sin(a * 2), ...olha(.032 * cos(a), .008), ...ri(.75) }; }),
    'cifrao-saca-rolha': gesto(2500, (u, t) => ({ yaw: .85 * sin(t / 150) * entre(t, 100, 1650, 300), y: .04 * entre(t, 60, 420, 200) - .13 * entre(t, 700, 1500, 380), scaleY: 1 + .08 * entre(t, 500, 1500, 300), scaleX: 1 - .04 * entre(t, 500, 1500, 300), brilho: entre(t, 1700, 2250), ...ri(sv((t - 1500) / 200)) })),
    // escreve o próprio S no ar
    'cifrao-assina': gesto(2900, (u, t) => { const v = sv(t / 2100), a = v * PI * 2; return { x: .085 * sin(a), y: (-.1 + .2 * v) * entre(t, 60, 2050, 260), rotation: -.16 * cos(a) * entre(t, 60, 2050, 200), ...olha(.034 * cos(a), .024), ...(t > 2250 ? { rightWink: entre(t, 2300, 2650, 80), leftEyeSmile: 1 } : abre(1.06, 1.04)) }; }),
    'cifrao-ioga': gesto(3400, (u, t) => { const q = entre(t, 200, 2700, 600); return { scaleY: 1 + .13 * q, scaleX: 1 - .07 * q, y: -.05 * q, skew: .1 * sin(t / 560) * q, rotation: .09 * sin(t / 560 + .6) * q, ...fecha(q) }; }),
    'cifrao-maestro': gesto(2700, (u, t) => { const b = t / 330, k = Math.floor(b) % 4, c = [[-1, 0], [0, 1], [1, 0], [0, -1]], [x0, y0] = c[(k + 3) % 4], [x1, y1] = c[k], v = sv((b % 1) * 1.7), x = x0 + (x1 - x0) * v, y = y0 + (y1 - y0) * v; return { rotation: .16 * x, x: .035 * x, y: .025 * y - .01, pitch: .1 * y, ...olha(.034 * x, .022 * y), ...ri(.6), notas: entre(t, 300, 2300) }; }),
    'cifrao-ginasta': gesto(2700, (u, t) => ({ ...salta(t, [[220, 330, .08], [700, 820, .19]]), rotation: 2 * PI * sv((t - 720) / 760), skew: .06 * sin(t / 70) * exp(-max(0, t - 1550) / 260) * sv((t - 1500) / 60), ...(t > 1600 ? { ...RI, brilho: entre(t, 1700, 2350) } : abre(1.1, 1.05)) }), true),
    /* ---- moeda: gira, rola, tomba ---- */
    // cai girando na mesa: bamboleia cada vez mais rápido e mais raso, e pula de pé
    'moeda-bamba': gesto(3000, (u, t) => { const a = t < 2150 ? .62 * (1 - t / 2150) * sv(t / 260) : 0, w = t / 150 + t * t / 520000 * 3; return { pitch: a * cos(w), yaw: a * sin(w), y: .05 * sv(t / 260) * (1 - sv((t - 2150) / 200)) + (t > 2150 ? salta(t, [[2280, 300, .1]]).y : 0), ...(t > 2250 ? RI : abre(1.12, 1.08)) }; }),
    'moeda-sorte': gesto(2500, (u, t) => ({ ...salta(t, [[260, 1150, .2]]), pitch: 6 * PI * sv((t - 250) / 1180), ...(t > 1450 ? { ...RI, brilho: entre(t, 1550, 2150) } : {}) }), 'pitch'),
    'moeda-rampa': gesto(3000, (u, t) => { const x = .125 * sin(t / 1000 * PI * 1.35) * (1 - .35 * u); return { x, y: .05 - 5.5 * x * x, rotation: x * 13, ...ri(.85) }; }),
    'moeda-fliperama': gesto(2400, (u, t) => { const c = t / 380, k = Math.floor(c), v = c % 1, d = k % 2 ? 1 : -1, q = pico(v, 0, .13) + pico(v, 1, .13); return { x: .11 * d * (2 * v - 1), y: -.05 * sin(PI * v), scaleX: 1 - .13 * q, scaleY: 1 + .09 * q, rotation: .3 * d * (2 * v - 1), marcas: .8 * q, ...abre(1.12, 1.08) }; }),
    // juros: a cada batida ela fica um pouco maior
    'moeda-juros': gesto(2800, (u, t) => { const n = [300, 760, 1220, 1680].reduce((s, a) => s + sv((t - a) / 130), 0), p = [390, 850, 1310, 1770].reduce((s, a) => s + pico(t, a, 65), 0), v = .74 + .09 * n; return { scaleX: v + .07 * p, scaleY: v - .03 * p, y: .05 - .02 * n - .02 * p, moedas: entre(t, 1500, 2350), ...(t > 1750 ? RI : abre(1.08)) }; }),
    'moeda-vitrine': gesto(3200, (u, t) => ({ yaw: .75 * sin(t / 1000 * PI * .92), y: -.03 - .012 * sin(t / 300), pitch: -.08, brilho: entre(t, 500, 2500, 300), rightWink: entre(t, 2350, 2700, 80), leftEyeSmile: .9, rightEyeSmile: t > 2300 && t < 2780 ? 0 : .9 })),
    'moeda-patina': gesto(2900, (u, t) => { const a = t / 1000 * PI * 1.4; return { x: .1 * sin(a), y: .012 * cos(a * 2), yaw: .5 * cos(a), rotation: .2 * cos(a), ...olha(.03 * cos(a), 0), ...ri(.8), marcas: .5 * entre(t, 300, 2400) }; }),
    'moeda-tilinta': gesto(2000, (u, t) => { const e = exp(-t / 520); return { rotation: .11 * e * sin(t / 24), y: .02 * e - .015 * abs(sin(t / 160)), scaleX: 1 + .05 * e * cos(t / 31), ...ri(sv((t - 500) / 200)), brilho: entre(t, 120, 1300, 80) }; }),
    /* ---- cadeado: a alça é a graça dele ---- */
    'cad-castanhola': gesto(2300, (u, t) => { const c = (t % 300) / 300, k = t < 1900 ? sin(PI * min(1, c / .72)) : 0, b = t < 1950 ? pico(c, .8, .09) : 0; return { alca: .3 * k, scaleY: 1 - .09 * b, scaleX: 1 + .07 * b, y: .015 * b - .02 * k, rotation: .08 * (Math.floor(t / 300) % 2 ? 1 : -1) * k, ...RI, notas: entre(t, 350, 1950) }; }),
    // tira o chapéu para a pessoa
    'cad-chapeu': gesto(2500, (u, t) => { const q = entre(t, 200, 1550, 280); return { alca: .5 * q, rotation: .17 * q, pitch: .2 * entre(t, 560, 1450, 240), y: .02 * q, scaleY: 1 - .09 * pico(t, 1860, 70), ...(t > 520 && t < 1500 ? fecha() : RI) }; }),
    // gira o segredo: direita, esquerda, direita... e abre
    'cad-combina': gesto(3200, (u, t) => { const p = [[200, .24], [720, -.3], [1240, .16]], r = p.reduce((s, [a, v], i) => s + (v - (i ? p[i - 1][1] : 0)) * sv((t - a) / 330), 0) * (1 - sv((t - 1800) / 180)), k = p.reduce((s, [a]) => s + pico(t, a + 340, 45), 0); return { rotation: r + .02 * k * sin(t / 9), scaleX: 1 + .03 * k, scaleY: 1 + .03 * k, alca: sv((t - 1880) / 260) * (1 - sv((t - 2780) / 160)), y: -.04 * entre(t, 1880, 2650), ...olha(r * .12, -.02), brilho: entre(t, 2050, 2800), ...(t > 1950 ? RI : abre(.92, 1.02)) }; }),
    // sentinela: marcha duro, vira, marcha de volta
    'cad-guarda': gesto(3200, (u, t) => { const p = sv(t / 950) - 2 * sv((t - 1150) / 1050) + sv((t - 2300) / 650), m = abs(sin(t / 118)); return { x: .085 * p, y: -.028 * m, rotation: .035 * sin(t / 118), scaleY: 1.03 - .03 * (1 - m), yaw: .35 * (t < 1050 ? 1 : t < 2250 ? -1 : 0) * entre(t, 60, 2350, 200), lid: .2, ...olha(.03 * (t < 1050 ? 1 : t < 2250 ? -1 : 0), 0) }; }),
    // pendurado pela alça, balançando
    'cad-pendura': gesto(3000, (u, t) => { const a = .36 * cos(t / 270) * exp(-t / 2600) * sv(t / 220); return { rotation: a, x: -.3 * sin(a), y: -.05 - .3 * (1 - cos(a)), skew: -.12 * a, ...olha(-a * .1, .012), ...ri(.85) }; }),
    'cad-surpresa': gesto(2500, (u, t) => ({ ...salta(t, [[480, 420, .14]]), alca: sv((t - 440) / 150) * (1 - sv((t - 1750) / 120)), rotation: .06 * sin(t / 70) * entre(t, 900, 1600), ...(t > 1000 ? RI : abre(1.24, 1.15)), brilho: entre(t, 700, 1700, 100) })),
    // pesado: cai como um bloco e a alça ainda chacoalha
    'cad-peso': gesto(2300, (u, t) => { const g = t > 720 ? exp(-(t - 720) / 300) : 0; return { ...salta(t, [[280, 420, .15]], 1.5), alca: .2 * g * abs(sin((t - 720) / 55)), x: .012 * g * sin(t / 17), marcas: entre(t, 700, 1050, 60), ...(t > 1200 ? RI : { lid: .2 }) }; }),
    'cad-boceja': gesto(3000, (u, t) => { const q = entre(t, 350, 1700, 500); return { alca: .5 * q, scaleY: 1 + .09 * q, scaleX: 1 - .04 * q, y: -.02 * q, rotation: -.08 * q, ...(t < 2000 ? fecha(q) : ri(sv((t - 2050) / 200))) }; }),
    /* ---- mais: quatro braços ---- */
    // estrelinha de ginástica: vai rolando pelos braços e volta
    'mais-estrelinha': gesto(2900, (u, t) => { const p = sv((t - 120) / 1050) - sv((t - 1500) / 1050); return { x: -.09 * entre(t, 40, 200, 100) + .19 * p - .04 * p, rotation: 2 * PI * p, y: -.028 * abs(sin(p * PI * 4)), ...ri(.9) }; }, true),
    'mais-bussola': gesto(2600, (u, t) => { const a = .75 * cos(t / 105) * exp(-t / 620) * sv(t / 130); return { rotation: a, ...olha(a * .04, -.01), ...abre(1.08, 1.05), brilho: entre(t, 1750, 2300), ...(t > 1750 ? RI : {}) }; }),
    'mais-ioio': gesto(2700, (u, t) => { const y = .5 - .5 * cos(t / 1000 * PI * 2 * .92); return { y: .09 * y - .05, rotation: 2 * PI * y, scaleY: 1 + .06 * abs(sin(t / 1000 * PI * 1.84)), ...ri(.8) }; }, true),
    // de + para ×: um quarto de volta em estalos
    'mais-xis': gesto(2300, (u, t) => { const q = sv((t - 250) / 170) + sv((t - 1300) / 170), k = pico(t, 430, 70) + pico(t, 1480, 70); return { rotation: PI / 4 * q * 2, scaleX: 1 + .12 * k, scaleY: 1 + .12 * k, marcas: k, ...(t > 1450 ? RI : abre(1.1, 1.05)) }; }, true),
    'mais-elastico': gesto(2300, (u, t) => { const s = sin(t / 135) * exp(-t / 1500); return { scaleX: 1 + .2 * s, scaleY: 1 - .16 * s, y: -.02 * abs(s), ...ri(.85) }; }),
    'mais-corda': gesto(2700, (u, t) => { const c = (t % 430) / 430, h = 4 * c * (1 - c); return { y: .015 - .075 * h, scaleY: .93 + .12 * h, scaleX: 1.06 - .09 * h, rotation: .04 * sin(t / 430 * PI), ...olha(0, .03 - .05 * h), ...ri(.7), marcas: .5 * pico(c, 0, .12) }; }),
    'mais-polvo': gesto(2700, (u, t) => { const a = t / 1000 * PI * 2; return { skew: .15 * sin(a), scaleX: 1 + .08 * sin(a * 2), scaleY: 1 - .08 * sin(a * 2), rotation: .1 * cos(a), y: -.03 * abs(sin(a)), ...RI }; }),
    'mais-piao': gesto(2600, (u, t) => ({ yaw: 8 * PI * sv(t / 1900), rotation: .14 * sin(t / 75) * entre(t, 1250, 2050, 220), y: -.05 * entre(t, 250, 1300, 260), ...(t > 1950 ? RI : {}) }), 'yaw'),
    /* ---- seta: aponta, dispara, sobe ---- */
    // recua como numa besta, dispara e fica vibrando no alvo
    'seta-dardo': gesto(2300, (u, t) => { const a = entre(t, 80, 640, 260), v = sv((t - 760) / 90) * (1 - sv((t - 1500) / 380)), z = t > 830 ? exp(-(t - 830) / 230) * sin(t / 15) : 0; return { x: -.07 * a + .1 * v, y: .07 * a - .1 * v, scaleX: 1 - .05 * a, scaleY: 1 - .08 * a + .07 * v, rotation: .13 * z, lid: .3 * a, marcas: entre(t, 780, 1250, 60), ...(t > 1250 ? RI : {}) }; }),
    // sobe três degraus e escorrega de volta
    'seta-escada': gesto(3100, (u, t) => { const n = [200, 640, 1080].reduce((s, a) => s + sv((t - a) / 260), 0), h = [200, 640, 1080].reduce((s, a) => { const p = (t - a) / 260; return s + (p > 0 && p < 1 ? 4 * p * (1 - p) : 0); }, 0), v = n * (1 - sv((t - 1950) / 650)); return { x: -.07 + .055 * v, y: .06 - .055 * v - .04 * h, scaleY: 1 + .05 * h, rotation: t > 1950 && t < 2600 ? -.18 : .04 * h, ...ri(t > 1350 ? 1 : .4), brilho: entre(t, 1380, 1900) }; }),
    // o gráfico do ano: sobe, respira, sobe mais
    'seta-grafico': gesto(3000, (u, t) => { const P = [0, .05, .02, .1, .065, .16], c = min(4.999, max(0, (t - 120) / 400)), k = Math.floor(c), v = sv(c - k), g = P[k] + (P[k + 1] - P[k]) * v, q = 1 - sv((t - 2450) / 420); return { x: (-.08 + .16 * c / 5) * q, y: (.05 - g) * q, rotation: (k % 2 ? .16 : -.1) * sin(PI * (c - k)) * q, ...olha(.022, -.022), ...(t > 2050 ? { ...RI, brilho: entre(t, 2100, 2600) } : abre(1.05)) }; }),
    'seta-bumerangue': gesto(2500, (u, t) => { const p = sv(t / 2100), a = p * PI * 2; return { x: .12 * sin(a), y: -.07 * (1 - cos(a)), rotation: 4 * PI * p, scaleX: 1 - .08 * sin(PI * p), scaleY: 1 - .08 * sin(PI * p), ...ri(sv((t - 1700) / 200)) }; }, true),
    'seta-parafuso': gesto(2600, (u, t) => ({ yaw: 6 * PI * sv((t - 200) / 1350), y: .035 * entre(t, 60, 260, 150) - .17 * entre(t, 500, 1500, 520), scaleY: 1 + .06 * entre(t, 400, 1400, 300), marcas: entre(t, 450, 1400), ...(t > 1500 ? RI : {}) }), 'yaw'),
    'seta-paraquedas': gesto(3300, (u, t) => { const q = sv(t / 500), d = 1 - sv((t - 500) / 2400), a = .22 * sin(t / 330) * d; return { y: -.16 * q * d, x: .28 * a, rotation: a, skew: -.2 * a, ...olha(a * .12, .026), ...(t > 2800 ? RI : abre(1.08, 1.05)) }; }),
    'seta-siga': gesto(2500, (u, t) => { const c = (t % 560) / 560, v = c < .4 ? sv(c / .4) : 1 - sv((c - .4) / .6); return { x: .05 * v, y: -.05 * v, rotation: .07 * v, scaleX: 1 + .05 * v, scaleY: 1 + .05 * v, ...olha(.026 * v, -.026 * v), ...ri(.7), marcas: .7 * v }; }),
    'seta-slalom': gesto(2700, (u, t) => { const a = t / 1000 * PI * 2.3; return { x: .085 * sin(a), y: .05 - .1 * u, rotation: .3 * cos(a), scaleY: 1 + .05 * abs(cos(a)), ...olha(.028 * cos(a), -.014), ...ri(.75) }; }),
    /* ---- coração: bate, aquece, derrete ---- */
    'coracao-derrete': gesto(3000, (u, t) => { const q = entre(t, 250, 1950, 700); return { scaleY: 1 - .17 * q, scaleX: 1 + .13 * q, y: .05 * q, rotation: .05 * sin(t / 430) * q, skew: .05 * sin(t / 300) * q, ...ri(.6 + .4 * q), coracoes: entre(t, 700, 2400) }; }),
    'coracao-suspira': gesto(3200, (u, t) => { const i = sv((t - 100) / 900) * (1 - sv((t - 1450) / 500)), s = entre(t, 1500, 2600, 450); return { scaleY: 1 + .11 * i - .05 * s, scaleX: 1 + .06 * i + .03 * s, y: -.045 * i + .025 * s, rotation: .07 * s, ...(t < 1500 ? abre(1 + .14 * i, 1 + .1 * i) : fecha(sv((t - 1500) / 200) * (1 - sv((t - 2500) / 200)))), ...olha(0, -.03 * i), coracoes: entre(t, 1550, 2700) }; }),
    'coracao-pirueta': gesto(2500, (u, t) => ({ yaw: 4 * PI * sv((t - 200) / 1300), y: -.09 * sin(PI * sv((t - 180) / 1350)), rotation: .1 * sin(PI * sv((t - 180) / 1350)), ...RI, coracoes: entre(t, 1450, 2150) }), 'yaw'),
    // vira de lado, com vergonha, e espia
    'coracao-timido': gesto(2900, (u, t) => { const q = entre(t, 200, 2000, 320); return { yaw: -.75 * q, rotation: -.12 * q, scaleX: 1 - .05 * q, scaleY: 1 - .05 * q, y: .018 * q, ...olha(.04 * entre(t, 900, 1900, 160), .01), ...(t < 850 ? fecha(.7 * q) : ri(.6)), coracoes: entre(t, 1950, 2600) }; }),
    // tum-tum, tum-tum, e o último explode em corações
    'coracao-festa': gesto(2700, (u, t) => { const b = [250, 460, 850, 1060].reduce((s, a, i) => s + (i % 2 ? .7 : 1) * pico(t, a, 65), 0), f = pico(t, 1560, 130), a = entre(t, 1180, 1440, 100); return { scaleX: 1 + .1 * b - .12 * a + .22 * f, scaleY: 1 + .1 * b - .12 * a + .22 * f, x: .005 * a * sin(t / 13), y: -.02 * b - .04 * f, ...ri(t > 1500 ? 1 : .5), coracoes: entre(t, 1520, 2400, 70) }; }),
    'coracao-balao': gesto(3300, (u, t) => { const q = entre(t, 60, 2650, 500), a = sin(t / 420); return { y: -.12 * q + .018 * sin(t / 240) * q, x: .05 * a * q, rotation: -.13 * cos(t / 420) * q, scaleY: 1 + .05 * q, ...olha(.012 * a, .02), ...ri(.75) }; }),
    'coracao-saltita': gesto(2500, (u, t) => { const c = t / 270, k = Math.floor(c) % 2 ? 1 : -1, v = sin(PI * (c % 1)); return { y: -.05 * v + .01, x: .045 * sin(t / 540 * PI / 2), rotation: .16 * k * v, scaleY: .95 + .1 * v, scaleX: 1.05 - .08 * v, ...RI }; }),
    'coracao-ninar': gesto(3400, (u, t) => { const a = .2 * sin(t / 1000 * PI * 1.18); return { rotation: a, x: a * .3, y: -abs(a) * .08, scaleX: 1 + .02 * sin(t / 200), scaleY: 1 + .02 * sin(t / 200), ...fecha(), coracoes: .8 * entre(t, 700, 2700, 300) }; }),
    /* ---- balão: fala, ouve, canta ---- */
    'balao-blabla': gesto(2500, (u, t) => { const f = t < 2000 ? abs(sin(t / 58)) * (.55 + .45 * sin(t / 260)) : 0; return { scaleY: 1 + .1 * f, scaleX: 1 - .045 * f, y: -.02 * f, rotation: .05 * sin(t / 310), ...olha(.024 * sin(t / 420), -.006), ...(t > 2000 ? RI : ri(.35)) }; }),
    // plim: encolhe até um ponto e chega como uma mensagem nova
    'balao-plim': gesto(2100, (u, t) => { const e = 1 - .62 * sv((t - 60) / 320) + .62 * sv((t - 450) / 200), z = t > 600 ? exp(-(t - 600) / 210) * sin((t - 600) / 46) : 0; return { scaleX: e + .16 * z, scaleY: e + .2 * z, y: -.03 * z, rotation: .06 * z, marcas: entre(t, 590, 1050, 60), ...(t > 650 ? RI : {}) }; }),
    'balao-eco': gesto(2700, (u, t) => { const p = [[250, 1], [780, .66], [1280, .4], [1740, .2]].reduce((s, [a, k]) => s + k * pico(t, a, 95), 0); return { scaleX: 1 + .16 * p, scaleY: 1 + .16 * p, y: -.03 * p, ...olha(t > 500 ? .032 : 0, -.01), ...(t > 1950 ? RI : abre(1.06, 1.03)) }; }),
    'balao-concorda': gesto(2300, (u, t) => { const s = sin(t / 1000 * PI * 2 * 1.35); return { pitch: .2 * s, y: .018 * s, scaleY: 1 - .025 * s, ...ri(.85) }; }),
    'balao-karaoke': gesto(3000, (u, t) => { const a = t / 1000 * PI * 1.4, f = abs(sin(t / 130)); return { rotation: .15 * sin(a), x: .05 * sin(a), scaleY: 1 + .07 * f, scaleX: 1 - .03 * f, y: -.02 * f, ...(t % 1500 > 900 ? fecha() : RI), notas: entre(t, 200, 2600) }; }),
    // "deixa eu pensar... já sei!"
    'balao-ja-sei': gesto(2900, (u, t) => { const p = t < 1500; return { ...(p ? { rotation: .11 * sin(t / 430), y: -.008, ...olha(.03 * sin(t / 380), -.034) } : { ...salta(t, [[1580, 340, .11]]), marcas: entre(t, 1600, 2150), ...RI }) }; }),
    'balao-bolha': gesto(3000, (u, t) => { const s = sin(t / 105) * exp(-t / 1700); return { scaleX: 1 + .1 * s, scaleY: 1 - .1 * s, x: .03 * sin(t / 520), y: -.055 * entre(t, 100, 2400, 500), rotation: .06 * sin(t / 390), ...ri(.65) }; }),
    'balao-conversa': gesto(3000, (u, t) => { const k = Math.floor(t / 730) % 2 ? 1 : -1, v = sv((t % 730) / 170), d = k * (2 * v - 1), f = t % 730 > 200 && t % 730 < 600 ? abs(sin(t / 60)) : 0; return { yaw: .42 * d, x: .035 * d, rotation: .05 * d, scaleY: 1 + .07 * f, ...olha(.03 * d, 0), ...ri(.5) }; }),
    /* ---- estrela: cinco pontas ---- */
    'estrela-polichinelo': gesto(2500, (u, t) => { const c = (t % 460) / 460, h = 4 * c * (1 - c), k = Math.floor(t / 460) % 2; return { y: .01 - .07 * h, scaleX: 1 + (k ? .13 : -.09) * h, scaleY: 1 + (k ? -.06 : .1) * h, ...RI }; }),
    // três poses para a foto, uma para cada clarão
    'estrela-fama': gesto(3000, (u, t) => { const k = min(2, Math.floor(max(0, t - 100) / 760)), v = sv(((t - 100) % 760) / 150), P = [[-.24, .04, -.4], [.24, -.04, .4], [0, 0, 0]], a = P[k], b = k ? P[k - 1] : [0, 0, 0], q = t > 2380 ? 1 - sv((t - 2380) / 300) : 1, m = (i) => (b[i] + (a[i] - b[i]) * (t < 100 ? 0 : v)) * q, f = [420, 1180, 1940].reduce((s, c) => s + pico(t, c, 90), 0); return { rotation: m(0), x: m(1), yaw: m(2), scaleX: 1 + .07 * f, scaleY: 1 + .07 * f, brilho: f, ...RI, ...(k === 1 && t < 1600 ? { rightEyeSmile: 0, rightWink: 1 } : {}) }; }),
    'estrela-cintila': gesto(2700, (u, t) => { const p = [260, 700, 960, 1500, 1980].reduce((s, a, i) => s + (i % 2 ? .6 : 1) * pico(t, a, 60), 0); return { scaleX: .96 + .15 * p, scaleY: .96 + .15 * p, rotation: .12 * sin(t / 380), brilho: min(1, p * 1.3), ...ri(.8) }; }),
    // fecha os olhos, faz um pedido e ele se realiza
    'estrela-pedido': gesto(3300, (u, t) => { const q = entre(t, 200, 1500, 350); return { ...(t < 1700 ? { ...fecha(q), y: .012 * q, scaleX: 1 - .06 * q, scaleY: 1 - .06 * q, rotation: .02 * sin(t / 300) } : { ...salta(t, [[1780, 480, .13]]), ...RI, brilho: entre(t, 1850, 2850) }) }; }),
    'estrela-do-mar': gesto(3000, (u, t) => { const a = t / 1000 * PI * 1.7; return { skew: .13 * sin(a), scaleX: 1 + .055 * sin(a * 2), scaleY: 1 - .055 * sin(a * 2), rotation: .14 * sin(a * .5), y: -.03 + .02 * cos(a), ...ri(.7) }; }),
    'estrela-orbita': gesto(2900, (u, t) => { const a = u * PI * 4, r = entre(t, 60, 2350, 380); return { x: .1 * sin(a) * r, y: -.05 * cos(a) * r, scaleX: 1 + .1 * cos(a) * r, scaleY: 1 + .1 * cos(a) * r, rotation: 2 * PI * sv(t / 2500), ...ri(.9) }; }, true),
    'estrela-carrossel': gesto(2700, (u, t) => ({ yaw: 6 * PI * sv(t / 2150), y: -.05 * abs(sin(t / 350)) * entre(t, 100, 2100, 200), ...RI, brilho: entre(t, 1900, 2400) }), 'yaw'),
    // anda se equilibrando nas duas pontas de baixo
    'estrela-passeia': gesto(3000, (u, t) => { const s = sin(t / 160), p = sin(t / 1000 * PI * .72); return { x: .08 * p, rotation: .2 * s, y: -.03 * abs(s), ...olha(.03 * cos(t / 1000 * PI * .72), .006), ...ri(.75) }; }),
    /* ---- lâmpada: rosca, luz e ideia (brilho = quanto está acesa) ---- */
    // atarraxada em quatro viradas de mão, desce no lugar e acende
    'lampada-rosqueia': gesto(2900, (u, t) => { const c = t / 460, k = min(3, Math.floor(c)), v = c - k, vai = t < 1840 ? sv(v / .62) - sv((v - .62) / .38) : 0; return { yaw: .75 * vai * entre(t, 40, 1840, 100), rotation: .05 * vai, y: -.06 * sv(t / 260) + .02 * (sv(c / .62) + sv((c - 1) / .62) + sv((c - 2) / .62) + sv((c - 3) / .62)) - .02 * sv((t - 1840) / 200), scaleY: 1 - .07 * pico(t, 1800, 90), brilho: sv((t - 1840) / 90) * (1 - sv((t - 2500) / 330)), ...(t > 1880 ? RI : olha(.02 * vai, .012)) }; }),
    'lampada-vela': gesto(3300, (u, t) => { const f = .5 + .2 * sin(t / 83) + .16 * sin(t / 47 + 1) + .12 * sin(t / 211); return { brilho: f, skew: .05 * sin(t / 330), rotation: .05 * sin(t / 470), scaleY: 1 + .02 * f, ...ri(.75) }; }),
    'lampada-morse': gesto(3000, (u, t) => { const l = [[200, 110], [440, 110], [680, 110], [960, 330], [1430, 330], [1920, 110], [2160, 110]].reduce((s, [a, d]) => s + entre(t, a, a + d, 40), 0); return { brilho: l, scaleX: 1 + .035 * l, scaleY: 1 + .035 * l, y: -.012 * l, ...olha(.012, -.008), ...(t > 2300 ? RI : abre(1 + .1 * l, 1 + .05 * l)) }; }),
    // alguém mexe no botão: a luz sobe, desce, e ela acompanha
    'lampada-dimmer': gesto(3300, (u, t) => { const b = .5 - .5 * cos(t / 1000 * PI * 1.2); return { brilho: b, scaleX: .97 + .07 * b, scaleY: .97 + .07 * b, y: .012 - .03 * b, lid: .3 * (1 - b), ...olha(0, .02 - .045 * b), ...abre(1 + .1 * b, 1 + .06 * b) }; }),
    // uma mariposa dá voltas na luz
    'lampada-mariposa': gesto(3300, (u, t) => { const a = t / 1000 * PI * 2 * .85; return { brilho: .7, ...olha(.044 * cos(a), .034 * sin(a)), rotation: .06 * cos(a - .4), x: .012 * cos(a - .4), ...(t > 2650 ? RI : abre(1.1, 1.06)) }; }),
    // pendurada pelo fio: balança e ilumina
    'lampada-pendulo': gesto(3200, (u, t) => { const a = .32 * sin(t / 290) * exp(-t / 3200); return { rotation: a, x: -.26 * sin(a), y: -.04 - .26 * (1 - cos(a)), brilho: entre(t, 200, 2700, 300) * .8, ...olha(-a * .1, .014), ...ri(.8) }; }),
    'lampada-eureca': gesto(2900, (u, t) => { const p = t < 1150; return p ? { scaleX: 1 - .06 * sv(t / 700), scaleY: 1 - .06 * sv(t / 700), rotation: .05 * sin(t / 190), lid: .35, ...olha(.03 * sin(t / 260), .012) } : { ...salta(t, [[1230, 460, .16], [1800, 260, .05]], .55), brilho: sv((t - 1200) / 60) * (1 - sv((t - 2350) / 350)), ...abre(1.24, 1.15), ...(t > 1900 ? RI : {}) }; }),
    'lampada-pisca-pisca': gesto(2700, (u, t) => { const c = t / 270, k = Math.floor(c) % 2, v = sin(PI * (c % 1)); return { brilho: k ? v : .15, rotation: .13 * (k ? 1 : -1) * v, x: .025 * (k ? 1 : -1) * v, y: -.035 * v, ...RI }; }),
  };
  /* ---- lâmpada, o rosto do Cifrão Invest: gestos de quem pensa em dinheiro (25/12/2026) ---- */
  Object.assign(G, {
    // o reator falha duas vezes e, na terceira, pega
    'lampada-tentativas': gesto(2900, (u, t) => { const f = .55 * pico(t, 380, 45) + .8 * pico(t, 800, 55) + .35 * pico(t, 920, 30), on = sv((t - 1350) / 70) * (1 - sv((t - 2500) / 300)); return { brilho: Math.max(f, on), y: .012 * f, rotation: .05 * sin(t / 45) * f, ...olha(0, t < 1300 ? -.034 : 0), ...(t > 1350 ? { ...salta(t, [[1420, 340, .1]]), ...(t > 1800 ? RI : abre(1.22, 1.14)) } : { lid: .2 }) }; }),
    // farol: gira devagar e o clarão varre a tela
    'lampada-farol': gesto(3400, (u, t) => { const a = sin(t / 1000 * PI * .62), c = 1 - abs(a); return { yaw: .6 * a, brilho: .25 + .75 * c * c, y: -.03, scaleX: 1 + .05 * c, scaleY: 1 + .05 * c, ...olha(.03 * a, -.004), ...abre(1.06, 1.05), ...(t > 2900 ? RI : {}) }; }),
    // sobe três degraus, um mais aceso que o outro, e comemora lá em cima
    'lampada-degraus': gesto(3200, (u, t) => { const n = sv((t - 300) / 170) + sv((t - 760) / 170) + sv((t - 1220) / 170), v = 1 - sv((t - 2300) / 520); return { x: (-.05 + .035 * n) * v * sv(t / 200), y: (.03 - .05 * n) * v - .03 * (pico(t, 385, 60) + pico(t, 845, 60) + pico(t, 1305, 60)), brilho: n / 3 * v, scaleX: 1 + .05 * n / 3 * v, scaleY: 1 + .05 * n / 3 * v, rotation: t > 1500 ? .1 * sin(t / 95) * v : .03 * n, ...(t > 1450 ? RI : { ...olha(.02, -.03), ...abre(1.08, 1.05) }) }; }),
    // lê: os olhos correm a linha, voltam e descem; no fim, entendeu
    'lampada-le': gesto(3600, (u, t) => { const k = min(2, Math.floor(t / 800)), v = t / 800 - k, p = sv(min(1, v / .82)) - (k < 2 ? sv((v - .82) / .18) : 0), x = -1 + 2 * p, f = sv((t - 2450) / 130), q = 1 - f; return { ...olha(.05 * x * q, (.012 + .014 * k) * q), yaw: .3 * x * q, pitch: (.1 + .06 * k) * q, rotation: .04 * x * q, lid: .16 * q, brilho: .2 * q + f, ...(f > .5 ? { ...salta(t, [[2560, 330, .1]], .7), ...(t > 2880 ? RI : abre(1.18, 1.1)) } : {}) }; }),
    // alguém puxa a cordinha: clique, acende; clique, apaga; clique, fica acesa
    'lampada-cordinha': gesto(3000, (u, t) => { const q = [420, 1080, 1740], d = q.reduce((s, c) => s + pico(t, c, 75), 0), n = q.filter((c) => t > c + 40).length; return { y: .05 * d, scaleY: 1 + .09 * d, scaleX: 1 - .05 * d, brilho: n % 2 ? 1 : 0, ...abre(1 + .14 * d + (n % 2 ? .1 : -.05), 1.05), ...olha(0, .02 * d), ...(n > 2 && t > 2050 ? RI : {}) }; }),
    // pista de dança: vira de um lado para o outro com a luz no compasso
    'lampada-disco': gesto(3100, (u, t) => { const b = abs(sin(t / 165)), s = sin(t / 330); return { yaw: .8 * s, rotation: .1 * s, x: .03 * s, brilho: .2 + .8 * b, y: -.035 * b, scaleY: 1 - .04 * (1 - b), skew: .07 * sin(t / 165), ...RI, notas: entre(t, 300, 2600) }; }),
    // acorda: se espreguiça apagada e vai clareando
    'lampada-acorda': gesto(3000, (u, t) => { const e = sv((t - 250) / 900), v = sv((t - 1250) / 500); return { brilho: .9 * sv((t - 700) / 1100), scaleY: .92 + .16 * e - .08 * v, scaleX: 1.05 - .08 * e + .03 * v, y: .03 - .06 * e + .03 * v, ...(t < 1100 ? fecha(1 - .5 * sv((t - 700) / 400)) : t < 1900 ? abre(1.12, 1.08) : RI), rotation: .05 * sin(t / 300) * (1 - v) }; }),
    // concorda duas vezes, e cada "sim" dá uma piscada de luz
    'lampada-sim': gesto(2000, (u, t) => { const b = pico(t, 420, 120) + pico(t, 860, 120); return { pitch: .2 * b, y: .018 * b, brilho: b, ...ri(sv((t - 950) / 180)), ...(t < 950 ? abre(1.05) : {}) }; }),
    // ficou na dúvida: inclina, a luz fraqueja e ela olha para a pessoa
    'lampada-duvida': gesto(3100, (u, t) => { const a = entre(t, 140, 900, 220), b = entre(t, 1080, 1880, 220), o = pico(t, 2230, 120), f = max(0, sin(t / 48)) * (pico(t, 560, 170) + pico(t, 1480, 170)); return { rotation: .2 * a - .2 * b, x: .03 * a - .03 * b, y: .012 * (a + b) - .035 * o, scaleY: 1 - .03 * (a + b) + .07 * o, scaleX: 1 + .02 * (a + b) - .04 * o, brilho: .55 * f + .5 * sv((t - 2230) / 200) * (1 - sv((t - 2800) / 250)), ...olha(.034 * a - .034 * b, -.03 * (a + b)), leftEyeScaleY: 1 + .16 * a - .2 * b, rightEyeScaleY: 1 - .2 * a + .16 * b, ...ri(.9 * sv((t - 2150) / 160)) }; }),
    // três pulinhos, um clarão a cada pouso
    'lampada-pulinhos': gesto(2400, (u, t) => { const L = [[220, 330, .1], [730, 330, .12], [1240, 380, .15]], c = L.reduce((s, [a, d]) => s + pico(t, a + d + 40, 85), 0); return { ...salta(t, L, .5), brilho: .1 + .9 * min(1, c), rotation: .09 * sin(t / 160), ...RI }; }),
    // cumprimenta: tomba para o lado, pisca um olho e a luz pisca junto
    'lampada-aceno': gesto(2200, (u, t) => { const q = entre(t, 180, 1500, 240), p = entre(t, 620, 1000, 80); return { rotation: -.18 * q + .03 * sin(t / 90) * q, x: -.02 * q, rightWink: p, brilho: .4 + .6 * (1 - p), ...(t > 1050 ? RI : abre(1.08, 1.05)) }; }),
  });
  /* A coreografia: 24 movimentos que cada forma faz do jeito dela. J = o corpo de cada uma: r (ritmo, menor é mais ligeira), p (peso: quanto amassa e quanto sobe), l (lado por onde começa)
     e fx (o efeito dela). O nome sai `forma:movimento` (ex.: coracao:valsa). f(t, j): t em ms no ritmo dela */
  const J = { cifrao: { r: 1, p: 1, l: 1, fx: 'brilho' }, moeda: { r: .9, p: 1.15, l: -1, fx: 'moedas' }, cadeado: { r: 1.12, p: .72, l: 1, fx: 'brilho' }, mais: { r: .92, p: 1.05, l: -1, fx: 'marcas' }, seta: { r: .84, p: 1.1, l: 1, fx: 'marcas' },
    coracao: { r: 1.08, p: 1.1, l: -1, fx: 'coracoes' }, balao: { r: 1.14, p: .85, l: 1, fx: 'notas' }, estrela: { r: .94, p: 1.05, l: -1, fx: 'brilho' }, lampada: { r: 1.05, p: .8, l: 1, fx: 'brilho' } };
  const pousa = (t, a) => 1 + .16 * pico(t, a, 70), DANCA = {
    quica: [1900, (t, j) => ({ ...salta(t, [[200, 380, .13 * j.p], [660, 300, .08 * j.p], [1040, 210, .04 * j.p]]), rotation: .1 * j.l * sin(t / 190) * (1 - t / 1900), ...ri(sv((t - 300) / 200)) })],
    valsa: [2700, (t, j) => { const a = t / 1000 * PI * 2 * .74 * j.l; return { x: .055 * sin(a), y: -.02 * abs(sin(t / 1000 * PI * 2.22)) + .012 * cos(a), rotation: .12 * sin(a), skew: .05 * cos(a), ...olha(.026 * sin(a + .5), 0), ...ri(.85) }; }],
    samba: [2300, (t, j) => { const s = sin(t / 82); return { x: .028 * s * j.l + .035 * sin(t / 370), skew: .13 * s * j.l, rotation: -.07 * s * j.l, y: -.028 * abs(cos(t / 82)) * j.p, ...RI }; }],
    rodopio: [2100, (t, j) => ({ ...salta(t, [[280, 760, .14 * j.p]]), rotation: 2 * PI * j.l * sv((t - 260) / 820), ...ri(sv((t - 420) / 160)) }), 1],
    onda: [2200, (t, j) => { const a = t / 1000 * PI * 2.1 * j.l; return { skew: .16 * sin(a), x: .02 * sin(a + 1), scaleY: 1 + .06 * sin(a - .9), scaleX: 1 - .045 * sin(a - .9), rotation: .06 * sin(a - 1.8), ...ri(.8) }; }],
    pulso: [2200, (t, j) => { const c = t % 720, b = pico(c, 130, 75) + .62 * pico(c, 340, 80); return { scaleX: 1 + .13 * b * j.p, scaleY: 1 + .13 * b * j.p, y: -.02 * b, ...ri(.6 + .4 * b) }; }],
    dispara: [2300, (t, j) => { const a = entre(t, 80, 560, 160), h = sv((t - 620) / 200) * (1 - sv((t - 1000) / 850)); return { y: .035 * a - .17 * h, scaleY: 1 - .16 * a * j.p + .12 * h, scaleX: 1 + .11 * a * j.p - .07 * h, x: .006 * a * sin(t / 16), rotation: .07 * j.l * h * sin(t / 160), ...(t > 1000 ? RI : { lid: .25 * a, ...abre(1 + .15 * h) }) }; }],
    balanco: [2600, (t, j) => { const a = .24 * j.l * sin(t / 260) * exp(-t / 2400); return { rotation: a, x: a * .28, skew: -.3 * a, y: -abs(a) * .09, ...olha(a * .13, .006), ...ri(.75) }; }],
    oito: [2800, (t, j) => { const a = t / 1000 * PI * 2 * .72 * j.l; return { x: .08 * sin(a), y: -.03 + .04 * sin(2 * a), rotation: .13 * cos(a), ...olha(.032 * cos(a), .02 * cos(2 * a)), ...abre(1.08, 1.05) }; }],
    ginga: [2500, (t, j) => { const s = sin(t / 200) * j.l, b = 1 - abs(s); return { x: .06 * s, y: .025 * b, scaleY: .92 + .09 * abs(s), scaleX: 1.06 - .06 * abs(s), rotation: -.13 * s, ...olha(.028 * s, .008), ...ri(.7) }; }],
    mergulha: [2100, (t, j) => { const b = entre(t, 120, 620, 180); return { ...salta(t, [[820, 400, .15 * j.p]]), ...(t < 780 ? { y: .06 * b, scaleY: 1 - .24 * b, scaleX: 1 + .16 * b, ...fecha(.8 * b) } : {}), ...(t > 900 ? RI : {}) }; }],
    espreita: [2500, (t, j) => { const q = entre(t, 120, 950, 160) - entre(t, 1120, 1980, 160); return { x: .055 * q * j.l, rotation: .15 * q * j.l, ...olha(.042 * q * j.l, -.006), ...abre(1.02 + .16 * abs(q), 1.08), ...(t > 2050 ? RI : {}) }; }],
    brinda: [2100, (t, j) => { const b = pico(t, 520, 130) + pico(t, 1080, 130); return { rotation: .22 * j.l * b, x: .04 * j.l * b, y: -.04 * b, scaleX: 1 + .05 * b, scaleY: 1 + .05 * b, ...RI }; }],
    cresce: [2600, (t, j) => { const n = sv((t - 200) / 160) + sv((t - 640) / 160) + sv((t - 1080) / 160), v = n * (1 - sv((t - 1900) / 350)); return { scaleX: (1 + .045 * v) * (1 + .05 * (pico(t, 360, 60) + pico(t, 800, 60) + pico(t, 1240, 60))), scaleY: 1 + .05 * v, y: -.016 * v, ...(t > 1200 ? RI : abre(1 + .05 * n, 1 + .03 * n)) }; }],
    tremelica: [1700, (t, j) => { const e = exp(-t / 620); return { scaleX: 1 + .13 * e * sin(t / 42), scaleY: 1 - .13 * e * sin(t / 42), skew: .07 * e * cos(t / 55) * j.l, ...ri(sv((t - 200) / 200)) }; }],
    desfila: [3000, (t, j) => { const p = sv(t / 800) - 2 * sv((t - 1000) / 900) + sv((t - 2150) / 650), a = 1 - abs(sin(t / 1e3 * PI)); return { x: .095 * p * j.l, rotation: .06 * sin(t / 105) * sv((t - 60) / 100), y: -.02 * abs(sin(t / 105)), ...olha(.03 * j.l * (t < 950 ? 1 : t < 1980 ? -1 : 0), -.006), ...ri(.8), rightWink: entre(t, 2250, 2600, 80), ...(t > 2200 ? { rightEyeSmile: 0 } : {}) }; }],
    passaro: [3300, (t, j) => { const a = t / 1000 * PI * 1.3 * j.l; return { x: .055 * sin(a), y: -.06 + .02 * sin(2 * a), rotation: .1 * cos(a), ...ri(.95), scaleX: 1 + .04 * sin(a * 2), scaleY: 1 - .03 * sin(a * 2) }; }],
    flerta: [2300, (t, j) => { const q = entre(t, 200, 1650, 260); return { rotation: .16 * q * j.l, x: .014 * q * j.l, y: -.02 * q, ...olha(.022 * j.l, .004), leftWink: j.l < 0 ? entre(t, 650, 1100, 90) : 0, rightWink: j.l > 0 ? entre(t, 650, 1100, 90) : 0, ...(t > 1250 ? RI : abre(1.08, 1.05)) }; }],
    pavoneia: [2300, (t, j) => { const q = entre(t, 200, 1800, 300); return { scaleX: 1 + .1 * q, scaleY: 1 + .06 * q, y: -.03 * q, rotation: -.08 * j.l * q + .02 * sin(t / 90) * q, pitch: -.12 * q, ...ri(q) }; }],
    // de ponta-cabeça: se equilibra, olha em volta e volta com um pulinho
    bananeira: [2900, (t, j) => { const q = sv((t - 250) / 420) + sv((t - 1900) / 420); return { ...salta(t, [[240, 440, .09], [1890, 440, .11]]), rotation: PI * j.l * q + .09 * sin(t / 95) * entre(t, 720, 1850), ...abre(1.14, 1.08), ...(t > 2200 ? RI : {}) }; }, 1],
    'tic-tac': [2300, (t, j) => { const c = t / 380, k = Math.floor(c) % 2 ? 1 : -1, v = sv((c % 1) * 3.2), d = k * (2 * v - 1) * j.l; return { rotation: .15 * d, x: .016 * d, ...olha(.034 * d, 0), scaleY: 1 - .03 * pousa(c % 1 * 380, 130), ...ri(.4) }; }],
    cochicha: [2500, (t, j) => { const q = entre(t, 200, 1950, 280); return { scaleX: 1 - .09 * q, scaleY: 1 - .09 * q, rotation: .17 * j.l * q, x: .045 * j.l * q, y: .02 * q + .006 * sin(t / 60) * q, ...olha(.03 * j.l * q, .008), ...ri(.65 * q) }; }],
    catapulta: [2200, (t, j) => { const a = entre(t, 100, 620, 240), v = t > 780 ? exp(-(t - 780) / 420) * sin((t - 780) / 72) : 0; return { rotation: -.34 * j.l * a + .24 * j.l * v, x: -.06 * j.l * a + .075 * j.l * v, skew: .12 * j.l * a - .1 * j.l * v, ...abre(1 + .1 * a), ...(t > 1050 ? RI : {}) }; }],
    encanta: [3000, (t, j) => { const a = t / 1000 * PI * 1.8; return { y: -.055 + .022 * sin(a), scaleX: 1 + .035 * sin(a * 2), scaleY: 1 + .035 * cos(a * 2), rotation: .06 * sin(a * .5) * j.l, ...abre(1.14, 1.1), ...olha(.014 * sin(a), -.026), ...(t > 2200 ? RI : {}) }; }],
  };
  // o efeito entra no auge, e só em alguns movimentos
  const COM_FX = new Set(['quica', 'samba', 'rodopio', 'pulso', 'dispara', 'brinda', 'cresce', 'pavoneia', 'encanta', 'flerta']), GIRO = { rodopio: 1, bananeira: 1 };
  // o cadeado abre e fecha enquanto dança: a alça sobe (.5), gira (1), e no fim desce num estalo que o amassa
  const ESCANCARA = new Set(['brinda', 'cresce', 'encanta', 'passaro', 'pavoneia', 'quica', 'desfila', 'flerta']), SO_SOBE = new Set(['samba', 'valsa', 'pulso', 'ginga', 'dispara', 'tic-tac', 'espreita']);
  const abreFecha = (n, u, p) => { const v = ESCANCARA.has(n) ? 1 : SO_SOBE.has(n) ? .5 : 0; if (!v) return {}; const al = v * sv((u - .14) / .2) * (1 - sv((u - .72) / .09)), clac = pico(u, .83, .035); return { alca: al, scaleY: (p.scaleY || 1) - .1 * clac, scaleX: (p.scaleX || 1) + .07 * clac, y: (p.y || 0) + .02 * clac }; };
  for (const f in J) { const j = J[f]; let i = 0; for (const n in DANCA) { const [d, m, gi] = DANCA[n], dur = Math.round(d * j.r), at = .3 + .02 * (i++ % 5);
    G[`${f}:${n}`] = gesto(dur, (u, ms) => { const p = m(ms / j.r, j), q = sv((u - at) / .14) * (1 - sv((u - .8) / .14)); return { ...(COM_FX.has(n) ? { [j.fx]: q } : {}), ...p, ...(f === 'cadeado' ? abreFecha(n, u, p) : {}) }; }, !!gi); } }
  // são centenas: cada um só é calculado na primeira vez em que toca (a abertura do app não paga por eles)
  const D = {}; for (const n of Object.keys(G)) { const x = G[n]; let L = null; D[n] = x.dur; Object.defineProperty(G, n, { enumerable: true, get: () => L || (L = x.faz()) }); } window.CIF_DUR = D;
  return G;
})();
// tocar nele: só alegria. À toa: na maior parte só olhos; o corpo entra de vez em quando
const CIF_TOQUE = ['mola', 'pipoca', 'cambalhota-dupla', 'equilibra', 'estufa', 'twist', 'bambole', 'moonwalk', 'passinho', 'sapateado', 'peixinho', 'onda-corpo', 'ola', 'pendulo', 'espirala', 'malabares', 'borboleta', 'flutua', 'achou', 'toca-aqui', 'beijinho', 'risadinha', 'cumprimenta', ...Object.keys(CIF_GESTOS).filter((n) => /^cifrao[:-]/.test(n))];
const CIF_ATOA = { olhos: ['sonha', 'olha-baixo'], corpo: ['respira-fundo', 'flutua', 'onda-corpo', 'pendulo', 'equilibra', 'borboleta', 'peixinho', 'cumprimenta', 'bambole', 'malabares'], festa: ['cambalhota-dupla', 'pipoca', 'mola'] };
Object.assign(window, { CIF_GESTOS, CIF_TOQUE, CIF_ATOA });
