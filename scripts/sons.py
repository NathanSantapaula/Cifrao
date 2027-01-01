"""Sons próprios do Cifrão, sintetizados aqui (nenhuma gravação ou banco de terceiros). Uso: python scripts/sons.py [mi-] -> assets/sons/*.mp3 (com um começo de nome, regrava só esses; precisa de numpy, scipy e ffmpeg)
Identidade: vidro (o globo: parciais de taça, com batimento) + massinha (o Cifrão: corpo grave e macio que cede). Tudo em mi bemol pentatônico;
a assinatura são duas notas subindo uma quarta, "ci-FRÃO" (si bemol -> mi bemol). Os tempos de gasto, entrada, invest e sonho seguem as animações do app (src/app/sons.js)."""
import os, subprocess, sys
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; R = np.random.default_rng(11)
SAI = os.path.join(os.path.dirname(__file__), '..', 'assets', 'sons')
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
SI, MI = 70, 75  # si bemol 4 e mi bemol 5: as duas notas da assinatura
PENTA = [75, 77, 79, 82, 84, 87, 89, 91]
tempo = lambda d: np.arange(int(d * SR)) / SR
def filtro(x, tipo, f, o=2): return sosfilt(butter(o, f, tipo, fs=SR, output='sos'), x, axis=0)
def pan(x, p=0.): a = (p + 1) * np.pi / 4; return np.stack([x * np.cos(a), x * np.sin(a)], 1) * 1.414
class Mesa:
    def __init__(s, d): s.b = np.zeros((int(d * SR), 2)); s.r = np.zeros_like(s.b)
    def poe(s, x, t=0., v=1., eco=.25, p=0.):
        x = pan(x, p) if x.ndim == 1 else x; i = int(t * SR); n = min(len(x), len(s.b) - i)
        if n > 0: s.b[i:i + n] += x[:n] * v; s.r[i:i + n] += x[:n] * v * eco
        return s
def vidro(m, d=1.2, duro=.5, corpo=1.):
    """taça tocada de leve: dois modos quase iguais por parcial (o batimento que dá vida), agudos que somem primeiro"""
    t = tempo(d); f = hz(m); x = np.zeros((len(t), 2))
    for k, (rz, a, q) in enumerate([(1, 1, 1), (2.004, .3 * corpo, .62), (2.76, .3 * duro, .42), (4.07, .16 * duro, .3), (5.41, .13 * duro, .2), (8.9, .06 * duro, .1)]):
        if f * rz > 15000: continue
        for lado in (0, 1):
            df = (.35 + .2 * k) * (1 if lado else -1); fase = R.uniform(0, 6.28)
            x[:, lado] += a * (np.sin(2 * np.pi * (f * rz) * t + fase * .1) + .5 * np.sin(2 * np.pi * (f * rz + df) * t + fase)) * np.exp(-t * 6.2 / (d * q))
    at = 1 - np.exp(-t / .0016); toque = filtro(R.normal(size=len(t)) * np.exp(-t / .0035), 'bandpass', [2200, 7000]) * .22 * duro
    return (x * at[:, None] + toque[:, None]) * .42
def massa(f0, f1, d=.22, macio=1.):
    """corpo de massinha: grave que escorrega de f0 a f1, com um pouco de saturação macia"""
    t = tempo(d); f = f1 + (f0 - f1) * np.exp(-t / (d * .16)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (d * .27)) * (1 - np.exp(-t / .002))
    return np.tanh(x * 1.5 * macio) * .7 + filtro(R.normal(size=len(t)) * np.exp(-t / .006), 'lowpass', 1500) * .1
def bolha(f0, f1, d=.09):
    t = tempo(d); f = f0 * (f1 / f0) ** (t / d) ** .8; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * np.minimum(t / d, 1) ** .45) ** 1.3 * np.exp(-t / (d * .55))
def ar(d, f0, f1, pico=.5, larg=.34):
    """ar que passa: ruído por uma banda que anda de f0 a f1"""
    n = int(d * SR); t = np.linspace(0, 1, n); w = R.normal(size=(n, 2)); B = 14; fs = np.geomspace(min(f0, f1) * .8, max(f0, f1) * 1.2, B); c = np.log(f0) + (np.log(f1) - np.log(f0)) * t; x = np.zeros((n, 2))
    for f in fs: x += filtro(w, 'bandpass', [f / 1.18, min(f * 1.18, 20000)], 2) * np.exp(-((np.log(f) - c) / larg) ** 2)[:, None]
    env = np.where(t < pico, np.sin(np.pi / 2 * t / pico) ** 2, np.cos(np.pi / 2 * np.clip((t - pico) / (1 - pico), 0, 1)).clip(0) ** 1.6); return x * env[:, None] * .62
def canta(m0, m1, d, sobe=.6):
    """dedo na borda da taça: entra devagar, vibra pouco e desliza de uma nota a outra"""
    t = tempo(d); k = t / d; m = m0 + (m1 - m0) * (k * k * (3 - 2 * k)); f = 440 * 2 ** ((m - 69) / 12); env = np.where(k < sobe, np.sin(np.pi / 2 * k / sobe) ** 2, np.cos(np.pi / 2 * (k - sobe) / (1 - sobe)) ** 2); x = np.zeros((len(t), 2))
    for lado in (0, 1):
        ph = 2 * np.pi * np.cumsum(f * (1 + .0016 * np.sin(2 * np.pi * 5.1 * t + lado) + (lado - .5) * .0016)) / SR
        for rz, a in ((1, 1), (2, .22), (3.01, .07), (4.2, .03)): x[:, lado] += a * np.sin(ph * rz + lado)
    return x * env[:, None] * .4
def sala(d=1.3, brilho=6500):
    t = tempo(d); ir = R.normal(size=(len(t), 2)) * np.exp(-t * 6.9 / d)[:, None]; ir = filtro(filtro(ir, 'lowpass', brilho, 1), 'highpass', 320, 1); ir[:int(.011 * SR)] = 0; return ir / np.sqrt((ir ** 2).sum(0))
SALA = sala()
def grava(nome, m, nivel=-20., cauda=.35):
    if sys.argv[1:] and not nome.startswith(tuple(sys.argv[1:])): return
    x = m.b + np.stack([fftconvolve(m.r[:, c], SALA[:, c])[:len(m.b)] for c in (0, 1)], 1); x = filtro(x, 'highpass', 55); x = filtro(x, 'lowpass', 14500, 1)
    n = int(cauda * SR); x[-n:] *= np.cos(np.linspace(0, np.pi / 2, n))[:, None] ** 2
    jan = int(.05 * SR); e = np.sqrt(fftconvolve((x ** 2).mean(1), np.ones(jan) / jan, 'same').max()); x *= 10 ** (nivel / 20) / e; pk = np.abs(x).max()  # nivel = o trecho mais forte de 50 ms
    if pk > .8: x = np.tanh(x / pk * 1.1) / np.tanh(1.1) * .8
    os.makedirs(SAI, exist_ok=True); p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '96k', os.path.join(SAI, nome + '.mp3')], input=x.astype('<f4').tobytes()); p.check_returncode()
    print(f'{nome:12s} {len(x)/SR:4.2f}s pico {np.abs(x).max():.2f}')
def assinatura(m, t, v=1., oit=0):  # ci-FRÃO, com a quinta por baixo e a nona brilhando depois
    m.poe(vidro(SI + oit, 1.1, .5), t, .8 * v, .35, -.15); m.poe(vidro(MI + oit, 2.1, .45), t + .17, v, .45, .12); m.poe(massa(hz(MI - 24), hz(MI - 24) * .98, .5), t + .17, .5 * v, .1)

# ---- abertura (boas-vindas-globo.js): cada som num momento da cena ----
m = Mesa(1.5); m.poe(canta(SI - 12, SI, 1.1, .7), 0, .7, .5).poe(canta(MI - 12, MI, 1.1, .75), .05, .4, .5).poe(ar(1., 350, 3200, .7), 0, .5, .2); grava('ab-sobe', m, -23)
m = Mesa(.7); m.poe(bolha(260, 620, .13), 0, .8, .2).poe(massa(300, 170, .2), .01, .6, .1).poe(vidro(MI + 12, .5, .3), .05, .28, .4); grava('ab-surge', m, -22)
m = Mesa(.8); m.poe(massa(150, 260, .16), 0, .5, .1).poe(bolha(300, 1250, .19), .02, .75, .3).poe(ar(.34, 700, 3600, .35), .02, .5, .2).poe(vidro(SI + 12, .6, .6), .07, .3, .5); grava('ab-salta', m, -21)
m = Mesa(1.5); m.poe(massa(210, 78, .34, 1.3), 0, 1.15, .12).poe(vidro(MI - 12, 1.4, .9, 1.4), .004, .75, .4).poe(vidro(SI - 12, 1.2, .5), .012, .35, .4); grava('ab-pousa', m, -17)
TIMBRE = [lambda n: vidro(n + 12, .55, 1.) + 0, lambda n: vidro(n, .7, .25, .6), lambda n: vidro(n, .4, 1.3), lambda n: vidro(n, .6, .5), lambda n: vidro(n, .6, .35), lambda n: vidro(n, .8, .6)]
for i, n in enumerate([MI, 77, 79, 82, 84, 87]):  # moeda, coração, cadeado, mais, balão, seta: a escala sobe a cada forma que sai
    m = Mesa(.95); L = [-.45, .5, -.55, .3, -.4, .5][i]; m.poe(bolha(330 + i * 40, 900 + i * 70, .08), 0, .5, .15, L * .3).poe(TIMBRE[i](n), .02, .8, .4, 0)
    if i == 0: m.poe(vidro(n + 19, .45, 1.2), .075, .5, .4)          # moeda: o segundo tinido
    if i == 1: m.poe(massa(130, 95, .14), .02, .5, .05).poe(massa(120, 88, .16), .16, .4, .05)  # coração: duas batidas
    if i == 2: m.poe(filtro(R.normal(size=1400) * np.exp(-np.arange(1400) / 130), 'highpass', 2600), .055, .35, .1)  # cadeado: o clique
    if i == 4: m.poe(bolha(520, 1500, .07), .09, .4, .2)              # balão: a bolha que responde
    if i == 5: m.poe(ar(.35, 900, 5200, .6), 0, .35, .2)              # seta: o ar subindo
    grava(f'ab-f{i}', m, -22.5)
m = Mesa(3.2); assinatura(m, 0, 1.); [m.poe(vidro(n, 1.7, .35), .5 + k * .09, .3 - k * .04, .6, [-.4, .4, -.2, .3][k]) for k, n in enumerate([82, 87, 89, 94])]; m.poe(canta(MI - 12, MI - 12, 2.6, .35), .17, .3, .4).poe(canta(SI - 12, SI - 12, 2.6, .4), .2, .2, .4); grava('ab-marca', m, -18.5, .9)

# ---- momentos do app ----
m = Mesa(3.); m.poe(ar(.55, 300, 2200, .6), 0, .7, .15).poe(vidro(87, .5, 1.1), 1.07, .8, .35, -.1).poe(vidro(82, .8, .9), 1.15, .8, .4, .1).poe(massa(190, 120, .18), 1.15, .4, .1).poe(ar(.6, 2000, 320, .3), 2.3, .45, .15); grava('gasto', m, -20)
m = Mesa(2.4); m.poe(ar(.8, 2300, 300, .7), 0, .5, .15).poe(massa(230, 95, .26), .92, .9, .1); [m.poe(vidro(n, .7, .6), .98 + k * .062, .42 + .03 * k, .4, -.4 + .13 * k) for k, n in enumerate([75, 77, 79, 82, 84, 87, 91])]; grava('entrada', m, -19.5)
m = Mesa(4.); m.poe(ar(.5, 300, 2600, .6), 0, .6, .15); [m.poe(vidro(n, .8, .5), .57 + k * .05, .5, .4, .3 - .15 * k) for k, n in enumerate([63, 70, 75, 79, 82])]; m.poe(canta(SI - 12, SI, .75, .8), 1.85, .5, .4).poe(ar(.7, 400, 4200, .8), 1.9, .5, .2); assinatura(m, 2.62 - .17, .95); grava('invest', m, -19, .7)
m = Mesa(1.9); m.poe(canta(MI - 12, SI, 1.6, .75), 0, .6, .5).poe(canta(SI - 12, MI, 1.6, .8), .08, .35, .5).poe(ar(1.4, 300, 3600, .8), 0, .45, .2); grava('sonho', m, -22.5)
m = Mesa(2.8); assinatura(m, 0, 1.); [m.poe(vidro(n, 1.3, .4), .42 + k * .075, .34 - .03 * k, .55, [-.4, .35, -.2, .4, 0][k]) for k, n in enumerate([82, 84, 87, 91, 94])]; grava('sonho-ok', m, -18.5, .7)
m = Mesa(3.6); [m.poe(vidro(n, .6, .7), k * .11, .6, .35, -.3 + .2 * k).poe(massa(hz(n - 24), hz(n - 24), .14), k * .11, .3, .05) for k, n in enumerate([63, 70, 75])]; assinatura(m, .36, 1.1); [m.poe(vidro(n, 1.9, .45), .53, .32, .55, p) for n, p in ((79, -.4), (82, .4), (87, 0))]; [m.poe(vidro(n, 1., .5), .95 + k * .07, .22, .6, [-.5, .5, -.2, .2, 0][k]) for k, n in enumerate([87, 89, 91, 94, 99])]; m.poe(canta(MI - 12, MI - 12, 2.8, .3), .5, .35, .4); grava('conquista', m, -17.5, .9)
m = Mesa(.7); m.poe(bolha(380, 900, .08), 0, .7, .15).poe(vidro(82, .5, .5), .045, .55, .4); grava('widget', m, -22)
m = Mesa(.8); m.poe(vidro(SI, .5, .5), 0, .7, .3, -.1).poe(vidro(MI, .7, .45), .085, .85, .35, .1); grava('ok', m, -21.5)
m = Mesa(1.1); m.poe(massa(200, 110, .16), 0, .5, .08).poe(vidro(SI, .5, .8), 0, .7, .3, -.15).poe(vidro(MI, .6, .8), .075, .75, .35).poe(vidro(82, .9, .7), .15, .8, .4, .15); grava('pago', m, -20.5)
m = Mesa(.6); m.poe(massa(260, 120, .16), 0, .8, .1).poe(bolha(700, 260, .13), .02, .5, .15).poe(ar(.3, 1800, 350, .2), .02, .4, .15); grava('apaga', m, -22)
m = Mesa(1.); m.poe(vidro(82, .6, .5), 0, .7, .4, -.1).poe(vidro(79, .9, .4), .13, .75, .45, .1).poe(massa(170, 150, .12), 0, .25, .05); grava('aviso', m, -21.5)
m = Mesa(.7); c = filtro(R.normal(size=1600) * np.exp(-np.arange(1600) / 110), 'highpass', 2400); m.poe(c, 0, .6, .1).poe(massa(210, 120, .1), 0, .6, .05).poe(c[:1100], .085, .45, .1).poe(vidro(MI, .5, .8), .09, .5, .35); grava('cadeado', m, -20.5)
m = Mesa(1.); m.poe(vidro(87, .5, 1.1), 0, .7, .3, -.1).poe(vidro(94, .8, 1.), .075, .7, .4, .1); grava('moeda', m, -22)

# ---- movimentos pequenos (mi-*): curtos, baixos e com variações (_1, _2, _3) para não cansar; a altura muda na hora, em sons.js ----
def clique(d=.012, grave=1800, agudo=7000): t = tempo(d * 5); return filtro(R.normal(size=len(t)) * np.exp(-t / d), 'bandpass', [grave, agudo])
m = Mesa(.5); m.poe(vidro(MI - 12, .42, .35, .7), 0, .9, .22).poe(massa(hz(MI - 24), hz(MI - 24), .09), 0, .22, .03); grava('mi-vidrinho', m, -26, .15)  # gráficos: uma taça pequena, afinada pelo valor
for i, (g, n) in enumerate([(300, 63), (270, 65), (335, 63)], 1):  # roleta dos proventos: o dente da engrenagem
    m = Mesa(.14); m.poe(clique(.0022, 1500, 5200), 0, .9, .05).poe(massa(g, g * .6, .035), 0, .7, .03).poe(vidro(n + 12, .08, .3), 0, .16, .05); grava(f'mi-dente_{i}', m, -29, .04)
for i, (a, b, p) in enumerate([(900, 3400, -.15), (1100, 3900, .15), (800, 3000, 0)], 1):  # cartões: o plástico roça e assenta
    m = Mesa(.3); m.poe(ar(.09, a, b, .7, .5), 0, .8, .08, p).poe(clique(.004, 900, 4200), .07, .75, .1, p).poe(massa(210 - 12 * i, 120, .07), .07, .75, .05); grava(f'mi-carta_{i}', m, -26.5, .08)
m = Mesa(.75); m.poe(ar(.36, 500, 2600, .45, .5), 0, .8, .15).poe(massa(180, 105, .12), .31, .7, .08).poe(clique(.004, 900, 4000), .31, .4, .1).poe(vidro(MI, .4, .4), .32, .22, .5); grava('mi-vira', m, -25)
m = Mesa(1.3); m.poe(ar(.6, 350, 2400, .4), 0, .45, .3); [m.poe(vidro(n, 1., .3, .8), .03 + k * .045, .6 - .1 * k, .45, q) for k, (n, q) in enumerate([(63, -.35), (70, .3), (75, 0)])]; grava('mi-cor', m, -25, .5)  # a cor se espalha: acorde aberto
m = Mesa(1.7); m.poe(canta(SI - 12, MI - 12, 1.2, .45), 0, .5, .4).poe(ar(1., 500, 3600, .55), 0, .4, .2); [m.poe(vidro(n, .9, .4), .5 + k * .08, .5, .45, q) for k, (n, q) in enumerate([(75, -.2), (79, .2), (82, 0)])]; grava('mi-dia', m, -24.5, .5)
m = Mesa(1.9); m.poe(canta(MI - 12, SI - 24, 1.3, .35), 0, .6, .4).poe(ar(1.1, 2400, 300, .4), 0, .4, .2); [m.poe(vidro(n, 1.1, .2, .6), .5 + k * .11, .5, .55, q) for k, (n, q) in enumerate([(70, .2), (67, -.2), (63, 0)])]; grava('mi-noite', m, -24.5, .6)
m = Mesa(1.3); m.poe(bolha(240, 560, .12), 0, .7, .15).poe(vidro(SI - 12, .6, .3), .06, .5, .4, -.2).poe(vidro(MI - 12, .7, .3), .15, .6, .4, .1).poe(vidro(79, .9, .3), .25, .5, .5, .2).poe(ar(.5, 400, 2600, .5), 0, .35, .2); grava('mi-ia-abre', m, -24.5, .4)
m = Mesa(.4); m.poe(bolha(300, 520, .1), 0, .7, .2, -.1).poe(bolha(400, 700, .08), .12, .45, .25, .12); grava('mi-ia-pensa', m, -30, .15)
for i, (a, b) in enumerate([(70, 77), (67, 75), (72, 79)], 1):  # a resposta chega: duas sílabas do Cifrão
    m = Mesa(.8); m.poe(massa(hz(a - 12), hz(a - 11), .13, .8), 0, .5, .08).poe(vidro(a, .4, .3), 0, .5, .35, -.1).poe(vidro(b, .65, .3), .11, .75, .4, .1); grava(f'mi-ia-fala_{i}', m, -25, .25)
m = Mesa(.55); m.poe(vidro(MI - 12, .3, .3), 0, .6, .3, -.1).poe(vidro(SI, .4, .3), .08, .75, .35, .1); grava('mi-ia-ouve', m, -26, .2)
m = Mesa(1.1); m.poe(massa(150, 128, .2), 0, .7, .08).poe(vidro(70, .6, .5), 0, .75, .35, -.1).poe(massa(140, 118, .2), .19, .6, .08).poe(vidro(68, .8, .5), .19, .75, .4, .1); grava('mi-serio', m, -22, .35)
m = Mesa(1.3); [m.poe(vidro(n, .8, .5), k * .085, .55 + .1 * k, .4, [-.25, .2, 0][k]) for k, n in enumerate([75, 79, 82])]; m.poe(massa(200, 155, .12), .17, .3, .05); grava('mi-bom', m, -22.5, .4)
m = Mesa(1.9); m.poe(ar(.5, 350, 3200, .6), 0, .5, .2); assinatura(m, .3, .7); [m.poe(vidro(n, 1., .35), .62 + k * .08, .3, .55, [-.3, .3, 0][k]) for k, n in enumerate([79, 82, 87])]; grava('mi-nova', m, -22, .6)
m = Mesa(.55); m.poe(vidro(79, .3, .25, .6), 0, .55, .3).poe(bolha(420, 640, .06), 0, .4, .1); grava('mi-recado', m, -27.5, .2)
m = Mesa(.45); m.poe(ar(.28, 420, 1900, .55, .5), 0, .8, .12).poe(massa(150, 185, .09), .15, .3, .05); grava('mi-abre', m, -30, .15)
m = Mesa(.42); m.poe(ar(.25, 1700, 380, .3, .5), 0, .8, .1).poe(massa(170, 105, .09), .14, .5, .05); grava('mi-fecha', m, -30, .12)
m = Mesa(.6); m.poe(ar(.16, 2600, 800, .4, .5), 0, .5, .1).poe(vidro(MI, .25, .3), .02, .5, .25).poe(vidro(SI, .35, .2, .6), .1, .5, .3); grava('mi-esconde', m, -26.5, .2)
m = Mesa(.65); m.poe(ar(.16, 800, 2800, .6, .5), 0, .5, .1).poe(vidro(SI, .25, .3), .02, .5, .25).poe(vidro(MI, .45, .35), .1, .6, .35); grava('mi-mostra', m, -26.5, .2)
m = Mesa(.32); m.poe(clique(.003, 1400, 5200), .02, .55, .06).poe(massa(230, 330, .07), 0, .75, .05).poe(vidro(MI, .2, .3), .03, .22, .2); grava('mi-liga', m, -27, .1)
m = Mesa(.3); m.poe(clique(.003, 1100, 4200), .02, .5, .06).poe(massa(300, 190, .07), 0, .75, .05).poe(vidro(SI - 12, .18, .2), .03, .2, .2); grava('mi-desliga', m, -27.5, .1)
m = Mesa(2.8); m.poe(canta(MI - 24, MI - 24, 2.5, .4), 0, .6, .5).poe(canta(SI - 24, SI - 24, 2.4, .45), .1, .4, .5).poe(ar(1.5, 280, 2200, .5), 0, .4, .35); [m.poe(vidro(n, 1.3, .25), .35 + k * .16, .32, .6, [-.5, .5, -.3, .3][k]) for k, n in enumerate([75, 82, 87, 91])]; grava('mi-globo', m, -23.5, .9)
m = Mesa(1.4); m.poe(bolha(500, 1300, .1), 0, .4, .2); [m.poe(vidro(n, .9, .6), .03 + k * .05, .5 - .06 * k, .55, [-.3, .35, -.1, .2][k]) for k, n in enumerate([82, 87, 91, 94])]; grava('mi-estrela', m, -24.5, .5)
m = Mesa(.3); m.poe(bolha(260, 480, .08), 0, .8, .1).poe(clique(.003, 900, 3500), 0, .3, .05); grava('mi-pega', m, -27, .1)
m = Mesa(.4); m.poe(massa(200, 98, .12), 0, .95, .08).poe(clique(.004, 800, 3400), 0, .45, .08).poe(vidro(MI - 12, .28, .3), .005, .22, .25); grava('mi-encaixa', m, -26, .12)
def feltro(m, d=.4): t = tempo(d); f = hz(m); return sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * q / d) for k, a, q in ((1, 1, 6), (2.01, .16, 11), (3.93, .2, 26))) * (1 - np.exp(-t / .0025)) * .6  # tecla de madeira com feltro: seca e quente, sem vidro nem bolha
for i, (a, b) in enumerate([(SI - 12, MI - 12), (MI - 12, 67), (67, SI)], 1):  # o Cifrão tocado: a massinha cede e ele diz o nome dele em miniatura, 'ci-frão'
    m = Mesa(.62); m.poe(massa(hz(a) * .75, hz(a) * .42, .12, 1.2), 0, .85, .05).poe(feltro(a, .2), .012, .5, .08, -.1).poe(feltro(b, .42), .115, .8, .12, .1).poe(massa(hz(b) * .5, hz(b) * .47, .16), .115, .4, .05); grava(f'mi-cifrao_{i}', m, -24, .15)
for i, (a, b, n) in enumerate([(150, 330, 63), (170, 300, 67), (140, 360, 70)], 1):  # a bolha das boas-vindas tocada: o vidro mole balança e canta baixo
    m = Mesa(1.); m.poe(bolha(a, b, .16), 0, .8, .12).poe(bolha(b, a * 1.15, .2), .13, .5, .15).poe(vidro(n, .8, .25), .015, .6, .45).poe(vidro(n + 12, .5, .3), .05, .22, .5); grava(f'mi-bolha_{i}', m, -23.5, .3)
m = Mesa(1.6); [m.poe(vidro(87 + (k % 2) * 2, .28, 1.), .02 + .62 * (k / 7) ** .8, .22 + .06 * (k % 2), .3, .35 * (-1) ** k) for k in range(8)]; m.poe(ar(.7, 500, 3000, .3), 0, .4, .15).poe(vidro(MI, .7, .7), .84, .6, .4).poe(massa(190, 130, .12), .84, .4, .05); grava('mi-moeda', m, -25, .5)
m = Mesa(.6); m.poe(massa(165, 118, .13), 0, .9, .06).poe(massa(150, 104, .16), .12, .9, .06).poe(vidro(63, .25, .2, .4), 0, .25, .2).poe(vidro(62, .3, .2, .4), .12, .25, .2); grava('mi-erro', m, -23.5, .2)
# nível Completo dos sons (Perfil › Avisos e sons): a aba tocada, a volta e o algarismo que gira. Muito baixos, porque tocam o tempo todo
m = Mesa(.36); m.poe(massa(hz(MI - 24), hz(MI - 25), .08), 0, .55, .04).poe(feltro(MI - 12, .24), .004, .7, .14).poe(vidro(MI, .18, .25), .012, .14, .25); grava('mi-aba', m, -28.5, .12)
m = Mesa(.36); m.poe(feltro(MI - 12, .13), 0, .45, .1, .1).poe(feltro(SI - 12, .24), .055, .65, .14, -.1).poe(massa(hz(SI - 24), hz(SI - 26), .08), .055, .4, .04); grava('mi-volta', m, -29.5, .12)
for i, (g, n) in enumerate([(420, 82), (380, 84), (460, 87)], 1):  # o tambor do contador: um dente por algarismo
    m = Mesa(.11); m.poe(clique(.0016, 2200, 6500), 0, .5, .03).poe(massa(g, g * .72, .028), 0, .6, .02).poe(vidro(n - 12, .07, .3), 0, .2, .05); grava(f'mi-num_{i}', m, -32, .04)
m = Mesa(1.5); m.poe(bolha(900, 2100, .05), 0, .3, .1).poe(vidro(94, 1.1, .9), .03, .8, .5, .1).poe(vidro(99, .9, .8), .1, .55, .55, -.15).poe(vidro(106, .6, .6), .16, .22, .6, .25); grava('mi-plim', m, -23, .4)  # a piscada na abertura do app: um brilho de vidro
