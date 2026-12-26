# Gera assets/3d/pecas/<forma>-<peça>.bin: as peças das outras formas do Cifrão (Seu Cifrão), esculpidas como as dele (scripts/pecas3d.py), mas já no lugar, no referencial da forma.
# Uso: python scripts/pecas-formas.py [forma ou peça ...]. Precisa de numpy e scipy.
# As peças que abraçam o corpo (touca, meia, cachecol...) nascem da distância até a malha dele: por construção, nunca o atravessam.
# Mesmo formato, com a posição dividida por 2 (elas passam de 1), e no fim um byte por ponto do corpo: quanto a peça o tapa (a sombra de contato). Mudou a malha de uma forma? Rode de novo.
import os, struct, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pecas3d import *
from pecas3d import salva as grava
from scipy.spatial import cKDTree

# ---- os corpos, ponto a ponto na mesma ordem do app: os .bin e, para a moeda e o cadeado (modelados em cifrao-3d.js), a mesma conta de lá
def do_arquivo(n): b = open(f'assets/3d/{n}.bin', 'rb').read(); nv, ni = struct.unpack('<II', b[:8]); return np.frombuffer(b, '<i2', nv * 3, 8).reshape(-1, 3) / 32767, np.frombuffer(b, 'i1', nv * 3, 8 + nv * 6).reshape(-1, 3) / 127.
def moeda_():
    Q = np.array([(0, -.1), (.46, -.1), (.48, -.105), (.5, -.125), (.56, -.125), (.6, -.1), (.615, -.06), (.615, .06), (.6, .1), (.56, .125), (.5, .125), (.48, .105), (.46, .1), (0, .1)]); n = len(Q) - 1; o = []
    for t in np.linspace(0, 1, 65): p = n * t; i = int(p); w = p - i; a, b, c, d = Q[i if i == 0 else i - 1], Q[i], Q[min(i + 1, n)], Q[min(i + 2, n)]; v0, v1 = (c - a) * .5, (d - b) * .5; o.append((2 * b - 2 * c + v0 + v1) * w ** 3 + (-3 * b + 3 * c - 2 * v0 - v1) * w ** 2 + v0 * w + b)
    P = np.array(o); f = np.linspace(0, 2 * pi, 289); x, y, z = np.outer(sin(f), P[:, 0]).ravel(), np.tile(P[:, 1], 289), np.outer(cos(f), P[:, 0]).ravel(); rr = hypot(x, z); k = np.where(rr > .59, 1 + .011 * cos(np.arctan2(z, x) * 72) * minimum(1, (rr - .59) / .02), 1); x, z = x * k, z * k
    V = np.c_[x * .96 - .07, -z * 1.07, y * 1.75]; T = np.gradient(P, axis=0); N = np.c_[np.outer(sin(f), T[:, 1]).ravel() / .96, np.outer(cos(f), T[:, 1]).ravel() * -1 / 1.07, np.tile(-T[:, 0], 289) / 1.75]; return V, N / (np.linalg.norm(N, axis=1)[:, None] + 1e-9)
def cadeado_():
    D = np.array([.658, .514, .32]); q = 3.6; u, v = np.meshgrid(np.linspace(0, 1, 73), np.linspace(0, 1, 55)); u, v = u.ravel(), v.ravel(); P = np.c_[-cos(u * 2 * pi) * sin(v * pi), cos(v * pi), sin(u * 2 * pi) * sin(v * pi)]
    w = P * ((abs(P) ** q).sum(1) ** (-1 / q))[:, None]; N = np.sign(w) * abs(w) ** (q - 1) / D; return w * D + [0, -.248, 0], N / (np.linalg.norm(N, axis=1)[:, None] + 1e-9)
def nuvem(n): return moeda_() if n == 'moeda' else cadeado_() if n == 'cadeado' else do_arquivo(n)
class Corpo:
    def __init__(s, *L): s.P = np.concatenate([l[0] for l in L]); s.N = np.concatenate([l[1] for l in L]); s.N = s.N / (np.linalg.norm(s.N, axis=1)[:, None] + 1e-9); s.k = cKDTree(s.P)
    def __call__(s, p):
        d, i = s.k.query(p, k=10, workers=-1); w = exp(-(d - d[:, :1]) * (d + d[:, :1]) / .0030) + 1e-12; q = ((p[:, None] - s.P[i]) * s.N[i]).sum(2); v = (w * q).sum(1) / w.sum(1); longe = passo(.12, .3, d[:, 0]); return mix(v, np.sign(v) * maximum(abs(v), d[:, 0]), longe)
C = {}
def corpo(n):
    if n not in C: C[n] = Corpo(nuvem(n))
    return C[n]
def tira3(p, P, W, larg, esp, k=.01, q=3.):  # fita chata por pontos: W = para que lado fica a largura; larg e esp podem mudar ao longo dela
    d = np.full(len(p), 9.); n = len(P); L = larg if hasattr(larg, '__len__') else [larg] * n; E = esp if hasattr(esp, '__len__') else [esp] * n
    for i in range(n - 1):
        a, b = P[i], P[i + 1]; e = b - a; w = W[i] if np.ndim(W) == 2 else np.array(W, float); w = w - e * (w @ e) / (e @ e); w /= np.linalg.norm(w); u = np.cross(e, w); u /= np.linalg.norm(u); v = p - a; t = clip(v @ e / (e @ e), 0, 1); r = v - t[:, None] * e; l = mix(L[i], L[i + 1], t); s = mix(E[i], E[i + 1], t); al = r @ e / np.linalg.norm(e)
        d = une(d, almofada(np.sqrt((r @ w / l) ** 2 + (al / l) ** 2 * 1.), r @ u / s, 0, q) * s, k)
    return d
def giro3(p, c, rz=0, rx=0, ry=0):  # leva o ponto ao referencial de uma peça posta em c
    x, y, z = (p - np.array(c)).T; x, y = gira(x, y, rz); y, z = gira(y, z, rx); z, x = gira(z, x, ry); return x, y, z
L3 = lambda *v: np.array(v, float)

# ---- moeda
def porquinho():
    def loc(p, s): x, y, z = giro3(p, (-.07 + s * .37, .60, .02), -s * .40, -.2); return x, y, z - 1.5 * maximum(y - .10, 0) ** 2
    def orelha(p, s): x, y, z = loc(p, s); t = clip((y + .1) / .42, 0, 1); w = .185 * sqrt(clip(1 - t ** 2.4, .0, 1)) + .02; return almofada(x / w, (y - .08) / .215, z / .075, 2.3) * .075
    ab = lambda p: minimum(orelha(p, 1), orelha(p, -1))
    def dentro(p):
        d = 9.
        for s in (1, -1): x, y, z = loc(p, s); d = minimum(d, almofada(x / (.105 * sqrt(clip(1 - (clip(y / .24, 0, 1)) ** 2.2, .05, 1))), (y - .075) / .135, (z - .058) / .028, 2.2) * .028)
        return d
    t = np.linspace(0, 1, 60); a = t * 2 * pi * 1.45; rabo = np.c_[.45 + .36 * t, -.30 + .085 * sin(a) + .10 * t, .0 + .085 * cos(a) - .085]
    r = lambda p: fio(p, rabo, list(.046 - .012 * t))
    salva('moeda-porquinho', [(ab, 0, 0, .0165), (dentro, 0, 0, .0125), (r, 0, 0, .0145)])
def louros():
    def ramo(p):
        d = 9.; x, y, z = p.T
        for s in (1, -1):
            A = np.linspace(-1.42, .42, 22); P = np.c_[-.07 + s * .70 * cos(A), .765 * sin(A), .10 + 0 * A]; d = minimum(d, fio(p, P, list(np.linspace(.036, .024, 22))))
            for i, a in enumerate(np.linspace(-1.10, .46, 5)):
                for l in ((1, -1) if i < 4 else (0,)):
                    c = L3(-.07 + s * .70 * cos(a), .765 * sin(a), .10); tg = np.arctan2(.765 * cos(a), -s * .70 * sin(a)); an = tg - s * l * .62; k = 1.08 - .045 * i; o = c + L3(cos(an), sin(an), 0) * .10 * k + L3(0, 0, .035 * (l < 0)); X, Y = gira(x - o[0], y - o[1], an); Zc = z - o[2] - .25 * X * X / .1 * .5
                    w = .046 * k * (1 - .55 * (X / (.105 * k)) * 1.0) ; f = elip(X, Y / clip(1.05 - .42 * X / .13, .5, 1.5), Zc, .150 * k, .080 * k, .060) + .006 * exp(-(Y / .011) ** 2); d = une(d, f, .012)
        return d
    no = lambda p: une(elip(*giro3(p, (-.07, -.80, .11)), .062, .05, .05), minimum(*[elip(*giro3(p, (-.07 + s * .085, -.815, .10), s * .35), .085, .048, .034) for s in (1, -1)]), .01)
    salva('moeda-louros', [(ramo, 0, 0, .019), (no, 0, 0, .0125)])
def roseta():
    def saia(p, r0=.60, r1=.90, n=26, z0=-.13, am=.032):
        x, y, z = p.T; x = (x + .07) / .97; y = y / 1.04; r = hypot(x, y); a = np.arctan2(y, x); f = passo(r0 - .02, r1 - .04, r); w = am * f * sin(a * n); bor = r1 + .018 * cos(a * n * 1.) ; return arred(maximum(r - bor, r0 - .12 - r), abs(z - z0 - w) - .034, .03) * .7
    s1 = lambda p: saia(p); s2 = lambda p: saia(p, .58, .76, 22, -.055, .024)
    def cauda(p):
        d = 9.; x, y, z = p.T
        for s in (1, -1):
            X, Y = gira(x + .07 - s * .20, y + .55, s * .20); cova = .16 * maximum(0, 1 - abs(X) / .135); d = minimum(d, arred(abs(X) - .135, maximum(abs(z + .21 + .03 * sin(Y * 9 + s)) - .024, maximum(Y - .1, -(Y + .72 - cova))), .022) * .8)
        return d
    salva('moeda-roseta', [(s1, 0, 0, .031), (s2, 0, 0, .029), (cauda, 0, 0, .0165)])
# ---- coração
def asinhas():
    def asa(p, s):
        d = 9.; x, y, z = p.T
        if 1:
            for i, (an, l, w, oy) in enumerate([(.92, .64, .125, .13), (.52, .66, .130, .05), (.12, .54, .122, -.05), (-.28, .38, .105, -.13)]):
                o = L3(s * .62, .16 + oy, -.13 - .02 * i); X, Y = gira(s * (x - o[0]), y - o[1], an); Y = Y + .55 * (X - .1) ** 2 - .02; f = elip(X - l / 2, Y / clip(.62 + 1.1 * X / l, .5, 1.25), z - o[2] + .35 * X * X, l / 2 + .05, w, .088); d = une(d, f, .02)
            d = une(d, elip(s * (x) - .66, y - .16, z + .12, .14, .22, .10), .05)
        return d
    salva('coracao-asinhas', [(lambda p: asa(p, 1), 0, 0, .021), (lambda p: asa(p, -1), 0, 0, .021)])
def curativo():
    F = corpo('coracao'); c, an = L3(.47, .42), -.62
    def loc(p): x, y, z = p.T; X, Y = gira(x - c[0], y - c[1], an); return X, Y, z
    def tira_(p): X, Y, z = loc(p); u = F(p); return maximum(arred(arred(abs(X) - .245, abs(Y) - .088, .085), abs(u - .012) - .022, .018), -z) 
    def pad(p): X, Y, z = loc(p); u = F(p); return maximum(arred(arred(abs(X) - .085, abs(Y) - .074, .03), abs(u - .03) - .019, .014), -z)
    def furos(p): X, Y, z = loc(p); u = F(p); d = 9.; 
    def furinhos(p):
        X, Y, z = loc(p); u = F(p); d = np.full(len(p), 9.)
        for sx in (-1, 1):
            for i in range(2):
                for j in range(3): d = minimum(d, sqrt((X - sx * (.128 + .045 * i)) ** 2 + (Y - .042 * (j - 1)) ** 2 + ((u - .033) * 1.3) ** 2) - .0125)
        return maximum(d, -z)
    salva('coracao-curativo', [(tira_, 0, 0, .0135), (pad, 0, 0, .011), (furinhos, 0, 0, .0085)])
def presente():
    F = corpo('coracao'); an = -.04
    def eixo(p): x, y, z = p.T; X, Y = gira(x, y + .455, an); return X, Y, z
    def faixa(p): X, Y, z = eixo(p); return arred(maximum(abs(Y) - .05, abs(X) - .36), abs(F(p) - .012) - .024, .02)
    o = L3(.02, -.455, .24)
    def laco_(p):
        x, y, z = giro3(p, o, an); s = np.where(x < 0, -1., 1.); X, W = gira(abs(x), y - .012, .34); h = .034 + .105 * passo(.0, .14, X) - .02 * passo(.16, .28, X); t = (.036 + .042 * passo(0, .13, X)) * (1 - .4 * exp(-(W / h / .26) ** 2) * passo(.22, .05, X)); d = almofada((X - .135) / .148, W / h, (z - .05 + .5 * X * X) / t, 2.3) * .056
        Q, V = gira(abs(x) - .01, y + .02, -1.02 - .08 * s); w = .03 + .036 * passo(.02, .2, Q); return une(d, almofada((Q - .13) / .145, V / w, (z - .035 + .6 * Q * Q) / .032, 3.) * .032, .016)
    no = lambda p: (lambda x, y, z: almofada(x / .054, y / .064, (z - .06) / .056, 2.6) * .054)(*giro3(p, o, an))
    salva('coracao-presente', [(faixa, 0, 0, .0165), (laco_, 0, 0, .0145), (no, 0, 0, .0145)])
# ---- balão
def fone():
    def arco(p):
        A = np.linspace(-.12, pi + .12, 40); P = np.c_[.0 + .825 * cos(A), .06 + .665 * sin(A), -.02 + 0 * A]; return tira3(p, P, L3(0, 0, 1), .075, .034, .008, 3.)
    def conchas(p):
        x, y, z = p.T; d = 9.
        for s in (1, -1): X, Y = gira(s * x - .82, y - .03, .06); d = minimum(d, une(almofada(hypot(Y / .215, z / .205), (X - .055) / .075, 0, 3.2) * .075, elip(X - .13, Y, z, .035, .12, .115), .02))
        mic = curva([(-.86, -.12, .04), (-.80, -.33, .17), (-.60, -.46, .32), (-.38, -.475, .40)], 24); return une(d, fio(p, mic, .021), .015)
    def espuma(p):
        x, y, z = p.T; d = 9.
        for s in (1, -1): X, Y = gira(s * x - .775, y - .03, .06); q = hypot(Y / .19, z / .18); d = minimum(d, arred(hypot(Y, z * 1.05) - .185, abs(X) - .055, .05))
        return minimum(d, elip(*giro3(p, (-.33, -.475, .41), .05), .088, .064, .064))
    salva('balao-fone', [(arco, 0, 0, .02), (conchas, 0, 0, .019), (espuma, 0, 0, .02)])
def lapis():
    c, an = L3(.60, .58, -.16), .86; loc = lambda p: giro3(p, c, an)
    hexa = lambda y, z: (abs(y) ** 6 + abs(.5 * y + .866 * z) ** 6 + abs(.5 * y - .866 * z) ** 6) ** (1 / 6)
    def pau(p): x, y, z = loc(p); return arred(hexa(y, z) - .078, abs(x - .0) - .33, .012)
    def cinta(p): x, y, z = loc(p); r = hypot(y, z); return arred(r - .086 + .005 * cos(x * 210), abs(x + .375) - .05, .012)
    def borracha(p): x, y, z = loc(p); return arred(hypot(y, z) - .08, abs(x + .46) - .055, .045)
    def ponta(p, a=.315, b=.50): x, y, z = loc(p); r = hypot(y, z); R = .080 * (1 - (x - .33) / .225); return arred(r - R, maximum(.32 - x, x - .505), .008) * .9
    def grafite(p): x, y, z = loc(p); r = hypot(y, z); R = .080 * (1 - (x - .33) / .225) + .004; return arred(r - R, maximum(.468 - x, x - .555), .008) * .9
    salva('balao-lapis', [(pau, 0, 0, .0135), (cinta, 0, 0, .011), (borracha, 0, 0, .0125), (ponta, 0, 0, .0105), (grafite, 0, 0, .0075)])
def sino():
    c, an = L3(.52, .60, .06), -.42; loc = lambda p: giro3(p, c, an, .06)
    def corpo_(p):
        x, y, z = loc(p); r = hypot(x, z); R = .115 + .055 * passo(.12, -.06, y) + .06 * passo(-.03, -.13, y) ** 2; topo = maximum(y - .17, 0); d = arred(r - R, maximum(y - .20, -.125 - y), .10 * passo(0, .2, y) + .02) * .8; oco = arred(r - R + .045, maximum(y - .13, -.4 - y), .05) * .8; d = tira(d, oco, .02); return une(d, sqrt((hypot(x, y - .225) - .035) ** 2 + z * z) - .019, .012)
    bad = lambda p: (lambda x, y, z: minimum(sqrt(x * x + (y + .135) ** 2 + z * z) - .056, fio(np.c_[x, y, z], [(0, .05, 0), (0, -.13, 0)], .016)))(*loc(p))
    def cinta(p): x, y, z = loc(p); r = hypot(x, z); return arred(abs(r - .185) - .012, abs(y + .055) - .012, .01)
    salva('balao-sino', [(corpo_, 0, 0, .0145), (bad, 0, 0, .0125)])
# ---- seta
def cachecol():
    F = corpo('seta')
    def volta(p): x, y, z = p.T; Y = y + .335 + .07 * x + .02 * sin(3 * np.arctan2(z, x)); u = F(p); pr = .010 * cos(Y * 70) ; return arred(maximum(abs(Y) - .098, abs(x) - .42), abs(u - .022) - .046, .044) - .5 * pr * passo(.0, .03, u)
    P = curva([(.22, -.36, .30), (.42, -.39, .30), (.60, -.31, .22), (.80, -.41, .14), (1.02, -.31, .06)], 24); L = list(np.linspace(.085, .125, len(P)))
    cauda = lambda p: tira3(p, P, L3(-.12, 1, .15), L, .036, .012, 2.6)
    def no(p): return elip(*giro3(p, (.23, -.365, .33), -.2), .095, .115, .08)
    def franja(p):
        d = 9.; o = P[-1]; e = P[-1] - P[-3]; e /= np.linalg.norm(e)
        for i in range(5): b = o + L3(-.012, 1, .1) * (.044 * (i - 2)); d = minimum(d, fio(p, [b - e * .02, b + e * (.095 + .01 * (i % 2)) + L3(0, -.012 * (i - 2) * -1, 0)], [.020, .024]))
        return d
    def list_(p): 
        d = tira3(p, P, L3(-.12, 1, .15), [l + .004 for l in L], .040, .012, 2.6); t = (p - P[-1]) @ L3(.96, .28, -.2); return maximum(d, minimum(abs(t + .10), abs(t + .19)) - .018)
    salva('seta-cachecol', [(lambda p: une(une(volta(p), no(p), .02), cauda(p), .015), 0, 0, .022), (lambda p: minimum(franja(p), list_(p)), 0, 0, .0135)])
def fogo():
    def lingua(p, c, h, r, tw):
        x, y, z = (p - np.array(c)).T; t = clip(-y / h, -.4, 1); R = r * sqrt(clip(1 - (abs(t - .22) / (.62 if 0 else 1)) ** 1.6, 0, 1)); x = x - tw * t * t * sin(t * 4 + 1); q = hypot(x, z / .8); perfil = r * (np.where(t < .25, sqrt(clip(1 - ((.25 - t) / .5) ** 2, 0, 1)), clip(1 - ((t - .25) / .75) ** 1.35, 0, 1))); return maximum((q - perfil) * .62, y - .2)
    fora = lambda p: une(une(lingua(p, (.005, -.78, -.0), .55, .22, .07), lingua(p, (-.15, -.75, -.02), .40, .125, -.07), .03), lingua(p, (.165, -.75, -.02), .43, .125, .08), .03)
    dentro = lambda p: lingua(p, (.005, -.78, .125), .38, .13, .05)
    salva('seta-fogo', [(fora, 0, 0, .0165), (dentro, 0, 0, .0135)])
def bandeira():
    a, b = L3(.0, .66, -.02), L3(.05, 1.15, -.02)
    haste = lambda p: minimum(fio(p, [a, b], .023), np.linalg.norm(p - b - L3(0, .02, 0), axis=1) - .042)
    def pano(p):
        x, y, z = giro3(p, b + L3(.0, -.03, 0), -.10); on = .045 * sin(x * 11 - .4) * passo(0, .12, x); yy = y + .115 + .03 * sin(x * 7); cova = .09 * maximum(0, 1 - abs(yy) / .112); return arred(maximum(-x - .012, x - .42 + cova), maximum(abs(yy) - .112, abs(z - on) - .021), .02) * .85
    salva('seta-bandeira', [(haste, 0, 0, .0125), (pano, 0, 0, .0145)])
# ---- cadeado
def cordel(s, fim):  # a cordinha dá a volta na alça e desce até a peça
    A = .5 if s > 0 else pi - .5; to = L3(.34 * cos(A), .316 + .34 * sin(A), 0)
    P = curva([to + L3(-s * .02, .12, .0), to + L3(s * .10, .06, .10), to + L3(s * .17, -.08, .18), fim], 20); Q = curva([to + L3(-s * .02, .12, .0), to + L3(-s * .10, .0, .13), to + L3(s * .05, -.12, .19), fim], 20)
    return lambda p: une(minimum(fio(p, P, .019), fio(p, Q, .019)), np.linalg.norm(p - fim, axis=1) - .042, .012)
def chave():
    f = L3(.68, .215, .30)
    def ch(p):
        x, y, z = giro3(p, f + L3(.015, -.10, 0), .10, 0, .2); r = hypot(x, y * 1.05); cab = arred(r - .145, abs(z) - .042, .038); cab = tira(cab, arred(hypot(x, y - .005) - .062, abs(z) - .2, .01), .02); has = arred(abs(x) - .042, maximum(abs(z) - .038, maximum(y + .08, -.60 - y)), .034); den = minimum(*[arred(maximum(-x, x - w), maximum(abs(z) - .034, abs(y - h) - .042), .026) for h, w in ((-.54, .155), (-.41, .125))]); return une(une(cab, has, .035), den, .02)
    P = curva([(.30, .44, -.13), (.47, .43, -.05), (.60, .35, .14), f], 20); Q = curva([(.30, .44, -.13), (.20, .41, .02), (.33, .36, .15), (.52, .29, .25), f], 24); cordao = lambda p: une(minimum(fio(p, P, .019), fio(p, Q, .019)), np.linalg.norm(p - f, axis=1) - .042, .012)  # na perna presa da alça: ela sobe e gira, e a chave não sai do lugar nem passa na frente do rosto
    salva('cadeado-chave', [(cordao, 0, 0, .0125), (ch, 0, 0, .0145)])
def corrente():
    q = 3.6; N = 22; T = np.linspace(0, 2 * pi, 900); y0 = -.50; ky = (1 - (abs((y0 - (-.248)) / .514)) ** q) ** (1 / q); ex = .658 * ky + .034; ez = .32 * ky + .034; S = lambda t, e: np.sign(t) * abs(t) ** e; Pc = np.c_[ex * S(cos(T), 2 / q), 0 * T, ez * S(sin(T), 2 / q)]; s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(Pc, axis=0), axis=1))]; u = np.linspace(0, s[-1], N, endpoint=False); I = np.c_[[np.interp(u, s, Pc[:, k]) for k in range(3)]].T; tg = np.c_[[np.interp((u + .01) % s[-1], s, Pc[:, k]) for k in range(3)]].T - I; tg /= np.linalg.norm(tg, axis=1)[:, None]
    def elo(p, par):
        d = np.full(len(p), 9.)
        for i in range(par, N, 2):
            c = I[i] + L3(0, y0 - .02 * cos(2 * pi * i / N * 1.), 0); t = tg[i]; up = L3(0, 1, 0); out = np.cross(up, t); w = up * .92 + out * .38 if par else out * .78 - up * .62; w = w / np.linalg.norm(w); nn = np.cross(t, w); q_ = p - c; m = np.linalg.norm(q_, axis=1) < .2
            if not m.any(): continue
            a, b_, h = q_[m] @ t, q_[m] @ w, q_[m] @ nn; r = hypot(maximum(abs(a) - .054, 0), b_) - .068; d[m] = minimum(d[m], hypot(r, h) - .033)
        return d
    salva('cadeado-corrente', [(lambda p: elo(p, 0), 0, 0, .019), (lambda p: elo(p, 1), 0, 0, .019)])
def pingente():  # pingente de coração
    f = L3(-.70, .19, .30); F = corpo('coracao'); k = .27; o = f + L3(.0, -.185, .0)
    cor = lambda p: (lambda x, y, z: F(np.c_[x, y, z / 1.15] / k) * k)(*giro3(p, o, .28, 0, -.2))
    salva('cadeado-pingente', [(cor, 0, 0, .0135), (cordel(-1, f), 0, 0, .0125)])
# ---- mais
def broto():
    b = L3(.12, .70, .0); P = curva([b, b + L3(.01, .16, .01), b + L3(-.01, .30, .02)], 16)
    caule = lambda p: une(fio(p, P, list(np.linspace(.040, .028, len(P)))), elip(*(p - b - L3(0, .035, 0)).T, .10, .045, .09), .03)
    def folha(p):
        d = 9.; o = P[-1]
        for s, l, an, w in ((1, .36, .52, .115), (-1, .29, .78, .098)):
            x, y, z = (p - o).T; X, Y = gira(s * x, y + .015, an); Y = Y + .8 * X * X - .24 * X; t = clip(X / l, 0, 1); W = w * sin(pi * t ** .8) ** .8 + .012; d = une(d, (almofada((X - l / 2) / (l / 2 + .01), Y / W, (z - .4 * abs(Y) + .02) / .030, 2.2) * .030 + .006 * exp(-(Y / .010) ** 2) * passo(1, .7, t)), .012)
        return d
    salva('mais-broto', [(caule, 0, 0, .0125), (folha, 0, 0, .0145)])
def meia():  # meia listrada no pé
    F = corpo('mais'); topo = lambda x, y: y + .375 - .03 * x
    def pano(p, m=0.): x, y, z = p.T; return arred(maximum(topo(x, y), abs(x) - .5), abs(F(p) - .022) - .036 - m, .03)
    def listras(p): x, y, z = p.T; q = topo(x, y); return arred(maximum(abs(x) - .5, minimum(abs(q + .125) - .028, abs(q + .215) - .028)), abs(F(p) - .024) - .040, .018)
    def cano(p): x, y, z = p.T; a = np.arctan2(z, x); return arred(maximum(abs(topo(x, y) + .02) - .05, abs(x) - .43), abs(F(p) - .030) - .046, .04) + .0045 * cos(a * 26)
    salva('mais-meia', [(pano, 0, 0, .026), (lambda p: minimum(listras(p), cano(p)), 0, 0, .021)])
def helice():
    F = corpo('mais'); c = L3(.125, .80, 0)
    def gorro_(p, k=0): x, y, z = p.T; u = F(p); return arred(.50 - y - .06 * x, abs(u - .018) - .034, .03)
    def gomos(p): x, y, z = p.T; u = F(p); a = np.arctan2(z, x - c[0]); g = cos(a * 3); d = arred(.50 - y - .06 * x, abs(u - .021) - .036, .03); return maximum(d, -g * .05)
    aba = lambda p: (lambda x, y, z: arred(abs(y - .515 + .06 * x) - .034, abs(F(p) - .036) - .042, .034))(*p.T)
    def pino(p): x, y, z = p.T; r = hypot(x - c[0], z); return minimum(arred(r - .024, abs(y - .885) - .09, .012), sqrt(r * r + (y - .985) ** 2) - .042)
    def pas(p):
        d = 9.
        for s in (1, -1): x, y, z = giro3(p, c + L3(s * .02, .165, 0)); X = s * x; Y, Z = gira(y, z, s * .42); w = .028 + .075 * passo(.02, .24, X); d = minimum(d, almofada((X - .185) / .195, Z / w, Y / .021, 2.6) * .021)
        return d
    salva('mais-helice', [(gorro_, 0, 0, .023), (gomos, 0, 0, .023), (lambda p: minimum(aba(p), pino(p)), 0, 0, .021), (pas, 0, 0, .0135)])
# ---- estrela
def touca():
    F = corpo('estrela'); P = curva([(-.03, .60, 0), (.02, .78, .0), (.18, .87, .02), (.38, .78, .05), (.51, .58, .09)], 34); R = [mix(.17, .045, passo(0, 1, t)) for t in np.linspace(0, 1, len(P))]
    def pano(p): x, y, z = p.T; cap = arred(.37 - y + .05 * x, abs(F(p) - .022) - .036, .03); return une(cap, fio(p, P, R) * .9, .05)
    def barra(p): x, y, z = p.T; a = np.arctan2(z, x); return arred(abs(y - .385 - .05 * x) - .056, abs(F(p) - .036) - .052, .045) + .004 * cos(a * 24)
    n = 44; i = np.arange(n) + .5; f = np.arccos(1 - 2 * i / n); g = pi * (1 + 5 ** .5) * i; D = np.c_[cos(g) * sin(f), sin(g) * sin(f), cos(f)]; kt = cKDTree(D); c = L3(.53, .50, .11)
    def pom(p): v = p - c; r = np.linalg.norm(v, axis=1); d, _ = kt.query(v / (r[:, None] + 1e-9), k=1); return (r - .118 - .006 * cos(clip(d / .29, 0, 1) * pi)) * .85
    salva('estrela-touca', [(pano, 0, 0, .023), (lambda p: minimum(barra(p), pom(p)), 0, 0, .021)])
def cometa():
    def fita(p, P, r0): P = curva(P, 18); n = len(P); t = np.linspace(0, 1, n); return tira3(p, P, L3(-.62, .78, 0), list(r0 * (1 - t ** 1.6) + .012), list(.055 * (1 - .7 * t) + .004), .014, 2.2)
    a = lambda p: fita(p, [(.05, .05, -.38), (.5, .42, -.42), (.92, .66, -.40), (1.32, 1.06, -.42)], .20)
    b = lambda p: fita(p, [(.15, -.1, -.40), (.58, .16, -.46), (.92, .28, -.42), (1.22, .52, -.45)], .15)
    c = lambda p: fita(p, [(-.1, .2, -.40), (.18, .62, -.46), (.52, .88, -.42), (.74, 1.22, -.45)], .15)
    salva('estrela-cometa', [(a, 0, 0, .022), (b, 0, 0, .021), (c, 0, 0, .021)])
def anel():
    def loc(p): return giro3(p, (0, -.06, 0), .20, .36)
    def ar(p, r0, r1, e): x, y, z = loc(p); r = hypot(x, z); m = (r0 + r1) / 2; w = (r1 - r0) / 2; return almofada((r - m) / w, y / e, 0, 2.6) * e
    salva('estrela-anel', [(lambda p: ar(p, .93, 1.13, .034), 0, 0, .028), (lambda p: ar(p, 1.165, 1.235, .026), 0, 0, .021)])
# ---- lâmpada
def cupula():
    x0 = .015
    def casca(p, m=0.):
        x, y, z = p.T; r = hypot(x - x0, z); a = np.arctan2(z, x - x0); Y = y + .035 * 0; R = .34 + .44 * passo(1.12, .30, Y) ** .9 * 1.0 + .010 * cos(a * 26) * passo(1.0, .6, Y); fora = arred(r - R, maximum(Y - 1.03, .44 - Y), .05) * .85; oco = (arred(r - R + .074, maximum(Y - .97, -1 - Y), .05)) * .85; return tira(fora, oco, .02)
    def viva(p):
        x, y, z = p.T; r = hypot(x - x0, z); a = np.arctan2(z, x - x0); baixo = sqrt((r - .762) ** 2 + (y - .455) ** 2) - .036; cima = sqrt((r - .352) ** 2 + (y - 1.035) ** 2) - .034; bot = une(sqrt(r * r + (y - 1.09) ** 2) - .055, arred(r - .12, abs(y - 1.045) - .02, .018), .02); return minimum(minimum(baixo, cima), bot)
    salva('lampada-cupula', [(casca, 0, 0, .029), (viva, 0, 0, .025)])
def cordinha():
    P = curva([(.17, -.44, .14), (.36, -.50, .20), (.46, -.66, .20), (.47, -.90, .19)], 60); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; u = np.arange(0, s[-1], .066); Q = np.c_[[np.interp(u, s, P[:, k]) for k in range(3)]].T; kt = cKDTree(Q)
    def contas(p): d, _ = kt.query(p); return une(d - .030, fio(p, P[::3], .011), .006)
    def bola(p): x, y, z = (p - L3(.47, -1.03, .19)).T; r = hypot(x, z); return une(elip(x, y, z, .112, .122, .112), arred(r - .042, abs(y - .125) - .022, .016), .02)
    salva('lampada-cordinha', [(contas, 0, 0, .0105), (bola, 0, 0, .0135)])
def mariposa():
    c = L3(.86, .62, .22)
    def loc(p): return giro3(p, c, .35, .25, -.35)
    def asas(p):
        x, y, z = loc(p); X = abs(x); d = 9.
        for an, l, w in ((.55, .27, .115), (-.50, .20, .092)): U, V = gira(X - .02, y - .01, an); t = clip(U / l, 0, 1); W = w * (.35 + .65 * passo(0, .75, t)); d = une(d, almofada((U - l / 2) / (l / 2 + .012), V / W, (z - .55 * X) / .022, 2.3) * .022, .012)
        return d
    corpo_ = lambda p: (lambda x, y, z: une(une(elip(x, y + .02, z - .01, .038, .105, .040), sqrt(x * x + (y - .10) ** 2 + (z - .02) ** 2) - .048, .015), minimum(*[fio(np.c_[x, y, z], [(s * .015, .13, .03), (s * .05, .19, .05), (s * .095, .215, .05)], [.009, .009, .014]) for s in (1, -1)]), .006))(*loc(p))
    def pinta(p):
        x, y, z = loc(p); X = abs(x); U, V = gira(X - .02, y - .01, .55); return elip(U - .185, V, z - .55 * X - .018, .050, .042, .014)
    salva('lampada-mariposa', [(asas, 0, 0, .0135), (corpo_, 0, 0, .0105), (pinta, 0, 0, .0095)])
T = dict(moeda=[porquinho, louros, roseta], coracao=[asinhas, curativo, presente], balao=[fone, lapis, sino], seta=[cachecol, fogo, bandeira], cadeado=[chave, corrente, pingente], mais=[broto, meia, helice], estrela=[touca, cometa, anel], lampada=[cupula, cordinha, mariposa])

def caixa(f):  # onde a peça está, numa grade larga
    e = np.arange(-1.5, 1.501, .05); X = np.stack(np.meshgrid(e, e, e, indexing='ij'), -1).reshape(-1, 3); m = X[f(X) < .055]; return tuple(m.min(0) - .035), tuple(m.max(0) + .035)
def salva(nome, partes):
    P, N = nuvem(nome.split('-')[0]); Cx = [caixa(f) for f, *_ in partes]; perto = np.any([((P > np.array(a) - .12) & (P < np.array(b) + .12)).all(1) for a, b in Cx], 0) # longe da peça a distância dela não vale
    def sombra(tudo): oc = sum(.72 ** i * maximum(0, i * .024 - tudo(P + N * i * .024)) / (i * .024) for i in range(1, 8)) * perto; d, i = cKDTree(P).query(P, k=14); w = exp(-(d / .05) ** 2); oc = (oc[i] * w).sum(1) / w.sum(1); return (clip(oc / 1.7, 0, 1) * 255).astype('u1')
    grava(nome, [(f, *c, h) for (f, _, _, h), c in zip(partes, Cx)], 2, sombra)

if __name__ == '__main__':
    q = sys.argv[1:]
    for forma, L in T.items():
        for f in L:
            if not q or forma in q or f.__name__ in q: f()
