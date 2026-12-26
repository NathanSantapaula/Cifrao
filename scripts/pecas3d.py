# Gera assets/3d/pecas/<peça>.bin: as peças que o Cifrão veste, esculpidas em volumes macios (campos de distância fundidos uns nos outros), como massinha.
# Uso: python scripts/pecas3d.py [peça ...]. Coordenadas: 1 = metade da caixa do mascote, y para cima, z para quem olha; a origem é onde a peça encosta.
# Formato: uint32 quantas partes e, em cada uma, uint32 vértices, uint32 índices, int16[3v] posição (/32767, folga até 4), int8[4v] normal e luz do vão (/127), uint16[i] (folga até 4).
# A luz do vão (quarto valor da normal) escurece onde uma parte encosta na outra: é o que assenta o volume, sem sombra calculada no aparelho. As cores ficam em VESTE (cifrao-3d.js).
import os, struct, sys
import numpy as np
from numpy import abs, clip, cos, exp, hypot, maximum, minimum, pi, sin, sqrt

mix = lambda a, b, t: a + (b - a) * t
def passo(a, b, x): t = clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def une(a, b, k): h = clip(.5 + .5 * (b - a) / k, 0, 1); return mix(b, a, h) - k * h * (1 - h)  # união macia
def tira(a, b, k): return -une(-a, b, k)
def elip(x, y, z, a, b, c): r = sqrt((x/a)**2 + (y/b)**2 + (z/c)**2); s = sqrt((x/a**2)**2 + (y/b**2)**2 + (z/c**2)**2) + 1e-9; return r * (r - 1) / s
def arred(dx, dy, r): return hypot(maximum(dx + r, 0), maximum(dy + r, 0)) + minimum(maximum(dx + r, dy + r), 0) - r  # encontro de duas paredes, de canto redondo
def fio(p, P, r):  # tubo por pontos; r pode mudar ao longo dele
    d = 9.; R = r if hasattr(r, '__len__') else [r] * len(P)
    for (a, ra), (b, rb) in zip(zip(P, R), zip(P[1:], R[1:])):
        a, b = np.array(a), np.array(b); q = p - a; e = b - a; t = clip(q @ e / (e @ e), 0, 1); d = une(d, np.linalg.norm(q - t[:, None] * e, axis=1) - mix(ra, rb, t), .006)
    return d
def gira(x, y, a): c, s = cos(a), sin(a); return c * x + s * y, c * y - s * x
def curva(P, n=22):  # Catmull-Rom
    P = np.array(P, float); Q = np.r_[[2*P[0]-P[1]], P, [2*P[-1]-P[-2]]]; o = []
    for i in range(1, len(Q) - 2):
        for t in np.linspace(0, 1, n // (len(P) - 1), endpoint=False): a, b, c, d = Q[i-1:i+3]; o.append(.5 * (2*b + (c-a)*t + (2*a-5*b+4*c-d)*t*t + (3*b-a-3*c+d)*t**3))
    return np.array(o + [P[-1]])

def malha(f, a, b, h):  # surface nets, com os pontos levados à superfície exata
    N = [int(np.ceil((q - p) / h)) + 1 for p, q in zip(a, b)]; e = [p + h * np.arange(n) for p, n in zip(a, N)]; G = np.stack(np.meshgrid(*e, indexing='ij'), -1); v = f(G.reshape(-1, 3)).reshape(N); s = v < 0
    for ax in range(3): assert not np.take(s, [0, -1], ax).any(), ('a caixa corta a peça', ax)
    c = np.zeros([n - 1 for n in N], int); S = lambda A, i, j, k: A[i:i + N[0] - 1, j:j + N[1] - 1, k:k + N[2] - 1]
    for i in (0, 1):
        for j in (0, 1):
            for k in (0, 1): c += S(s, i, j, k)
    m = (c > 0) & (c < 8); I = np.argwhere(m); idx = -np.ones(m.shape, int); idx[m] = np.arange(len(I)); so = np.zeros((len(I), 3)); q = np.zeros(len(I))
    C = [(i, j, k) for i in (0, 1) for j in (0, 1) for k in (0, 1)]
    for A in C:
        for ax in range(3):
            if A[ax]: continue
            B = list(A); B[ax] = 1; ia, ib = I + A, I + B; va, vb = v[tuple(ia.T)], v[tuple(ib.T)]; o = (va < 0) != (vb < 0); t = np.where(o, va / np.where(o, va - vb, 1), 0)[:, None]; so += np.where(o[:, None], ia + t * (ib - ia), 0); q += o
    P = np.array(a) + h * so / q[:, None]; grad = lambda P: np.stack([(f(P + d) - f(P - d)) / .003 for d in np.eye(3) * .0015], -1)
    def cola(P, n):  # leva cada ponto à superfície de verdade
        for _ in range(n): g = grad(P); w = f(P) / maximum((g * g).sum(1), .15); P = P - clip(w, -.5 * h, .5 * h)[:, None] * g
        return P
    P = cola(P, 3)
    F = []
    for ax in range(3):
        u, w = [k for k in range(3) if k != ax]; sl = [slice(None)] * 3; sl[ax] = slice(0, -1); sm = [slice(None)] * 3; sm[ax] = slice(1, None); E = np.argwhere(s[tuple(sl)] != s[tuple(sm)]); r = []
        for du, dw in ((0, 0), (1, 0), (1, 1), (0, 1)): t = E.copy(); t[:, u] -= du; t[:, w] -= dw; r.append(idx[tuple(t.T)])
        F.append(np.stack(r, 1))
    Q = np.concatenate(F); E = np.unique(np.sort(np.r_[Q[:, [0, 1]], Q[:, [1, 2]], Q[:, [2, 3]], Q[:, [3, 0]]], 1), axis=0); gr = np.bincount(E.ravel(), minlength=len(P))[:, None]
    for _ in range(14):  # espalha os pontos por igual sem sair da superfície: a silhueta fica lisa mesmo com malha leve
        so = np.zeros_like(P); np.add.at(so, E[:, 0], P[E[:, 1]]); np.add.at(so, E[:, 1], P[E[:, 0]]); d = so / gr - P; g = grad(P); g /= np.linalg.norm(g, axis=1)[:, None] + 1e-9; P = cola(P + .55 * (d - (d * g).sum(1)[:, None] * g), 1)
    P = cola(P, 3); n = grad(P); n /= np.linalg.norm(n, axis=1)[:, None] + 1e-9
    dg = lambda a, b: (1.05 - (n[Q[:, a]] * n[Q[:, b]]).sum(1)) * np.linalg.norm(P[Q[:, a]] - P[Q[:, b]], axis=1); o = (dg(0, 2) <= dg(1, 3))[:, None]; F = np.concatenate([np.where(o, Q[:, [0, 1, 2]], Q[:, [0, 1, 3]]), np.where(o, Q[:, [0, 2, 3]], Q[:, [1, 2, 3]])])  # corta cada quadrado pela diagonal que segue a curva
    e = abs(f(P)) / maximum(np.linalg.norm(grad(P), axis=1), .3); print('  fora da superfície: até %.4f' % e.max()) if e.max() > .002 else None; A, B, D = P[F[:, 0]], P[F[:, 1]], P[F[:, 2]]; vira = (np.cross(B - A, D - A) * n[F].mean(1)).sum(1) < 0; F[vira] = F[vira][:, ::-1]
    return P, n, F
def salva(nome, partes, esc=1, sombra=None):  # partes: [campo, canto de baixo, canto de cima, passo]; esc = a posição guardada é dividida por ela; sombra = quanto a peça tapa cada ponto do corpo (scripts/pecas-formas.py)
    M = [malha(*p) for p in partes]; reta = lambda f, P: f(P) / maximum(np.linalg.norm(np.stack([(f(P + d) - f(P - d)) / .004 for d in np.eye(3) * .002], -1), axis=1), .25); tudo = lambda P: np.min([reta(p[0], P) for p in partes], 0); b = struct.pack('<I', len(M)); folga = lambda b: b + b'\0' * (-len(b) % 4)
    for P, n, F in M:
        oc = np.zeros(len(P))
        for i in range(1, 6): oc += .62 ** i * maximum(0, i * .02 - tudo(P + n * i * .02)) / (i * .02)
        luz = clip(1 - .7 * oc, 0, 1); assert len(P) < 65536
        b += struct.pack('<II', len(P), F.size) + folga(np.round(P / esc * 32767).astype('<i2').tobytes()) + np.round(np.c_[n, luz] * 127).astype('<i1').tobytes() + folga(F.astype('<u2').tobytes())
    if sombra is not None: b += sombra(tudo).tobytes()
    os.makedirs('assets/3d/pecas', exist_ok=True); open(f'assets/3d/pecas/{nome}.bin', 'wb').write(b); print(nome, [len(m[0]) for m in M], len(b) // 1024, 'KB')

FUNDO = .84  # as da cabeça são ovais: menos fundas do que largas
def eixos(p): x, y, z = p.T; return x, y, z, hypot(x, z / FUNDO), np.arctan2(z / FUNDO, x)

def coroa():  # uma peça só de ouro: aro gordo, cinco pontas cheias que abrem para fora; dentro, a almofada de veludo que cobre a ponta da cabeça
    def ouro(p):
        x, y, z, r, a = eixos(p); v = abs((5 * (a - pi / 2) / pi + 1) % 2 - 1); v = 1 - sqrt(v * v + .03); alto = .058 + .228 * v; eixo = .272 + .1 * y + .26 * maximum(y, 0) ** 2
        d = arred(abs(r - eixo) - .041, maximum((y - alto) * .66, -y - .01), .035) * .85; d = une(d, hypot(r - .277, (y - .008) * .9) - .05, .022)
        for i in range(5): t = i / 5 * 2 * pi + pi / 2; R = .31; d = une(d, sqrt((x - cos(t) * R)**2 + (y - .232)**2 + (z - sin(t) * R * FUNDO)**2) - .045, .06)
        return d
    def veludo(p): x, y, z, r, a = eixos(p); return -une(-elip(x, y - .03, z, .262, .185, .262 * FUNDO), y + .012, .02)
    pedra = lambda p: elip(p[:, 0], p[:, 1] - .098, p[:, 2] - .262, .046, .052, .03)
    salva('coroa', [(ouro, (-.44, -.08, -.4), (.44, .36, .4), .0215), (veludo, (-.3, -.2, -.26), (.3, .28, .26), .034), (pedra, (-.08, .02, .2), (.08, .18, .32), .014)])

def cartola():  # copa alta que abre e tomba um nada, aba grossa enrolada dos lados
    torto = lambda x, y: x + .16 * maximum(y, 0) ** 2
    def copa(p):
        x, y, z = p.T; x = torto(x, y); r = hypot(x, z / FUNDO); a = arred(r - (.232 + .06 * passo(.02, .42, y) + .012 * cos(y * 9)), maximum(y - .4 + .035 * exp(-(r / .15) ** 2), -y - .02), .055) * .9
        ab = arred(r - .4, abs(y - .62 * x * x * passo(.2, .4, r) - .01) - .031, .03) * .85; return une(a, ab, .035)
    def faixa(p): x, y, z = p.T; x = torto(x, y); r = hypot(x, z / FUNDO); return arred(abs(r - (.232 + .06 * passo(.02, .42, y) + .012 * cos(y * 9))) - .02, abs(y - .085) - .047, .018) * .9
    salva('cartola', [(copa, (-.48, -.09, -.4), (.48, .47, .4), .021), (faixa, (-.32, .01, -.27), (.32, .16, .27), .017)])

def boina():  # um disco cheio que cai para um lado, preso num cós justo; o cabinho sai do próprio feltro
    def feltro(p):
        x, y, z = p.T; a = np.arctan2(z, x); X, W = gira(x + .045, y - .088 + .34 * minimum(x + .05, 0) ** 2, .1); r = hypot(X / .385, z / .31)
        prega = .0045 * cos(10 * a + .6) * passo(.4, .75, r) * passo(.0, -.07, W); d = elip(X, W, z, .385, .135 + .03 * passo(.2, -.3, X), .31) + prega
        return une(d, fio(p, [(-.055, .19, 0), (-.05, .24, 0), (-.04, .262, .003)], [.03, .027, .026]), .05)
    def cos_(p): x, y, z = p.T; r = hypot(x, z / FUNDO); return arred(abs(r - .232) - .034, abs(y + .015) - .036, .03)
    salva('boina', [(feltro, (-.52, -.14, -.36), (.4, .36, .36), .0225), (cos_, (-.3, -.08, -.26), (.3, .06, .26), .0215)])

def bone():  # copa redonda com os gomos marcados de leve e uma aba gorda, curvada
    def copa(p):
        x, y, z, r, a = eixos(p); d = elip(x, y + .01, z, .29, .315, .29 * FUNDO); gomo = .007 * exp(-(sin(3 * a) * r / .034) ** 2) * passo(.04, .16, r) * passo(.0, .06, y); d = maximum(d + gomo, -y - .03 + 0 * d) ; d = une(d, hypot(r - .283, y + .012) - .026, .02)
        return une(d, elip(x, y - .312, z, .038, .02, .038), .012)
    def aba(p):
        x, y, z = p.T; c = -.012 - 1.55 * x * x * passo(.1, .4, z) - .42 * maximum(z - .2, 0) ** 1.6; plano = (hypot(x / .268, (z - .13) / .38) - 1) * .26; return arred(maximum(plano, .1 - z), abs(y - c) - .026, .025) * .8
    salva('bone', [(copa, (-.35, -.08, -.32), (.35, .37, .32), .0185), (aba, (-.36, -.3, .06), (.36, .06, .56), .021)])

def gorro():  # tricô: nervuras macias, barra dobrada e a ponta que tomba com o pompom
    cai = lambda x, y: x + .75 * maximum(y - .1, 0) ** 2
    def la(p):
        x, y, z = p.T; X = cai(x, y); r = hypot(X, z / FUNDO); a = np.arctan2(z / FUNDO, X); d = elip(X, y - .02, z, .27, .375, .27 * FUNDO); d = d - .0065 * abs(cos(11 * a)) * passo(.03, .14, r); return -une(-d, y + .01, .02) * .85
    def barra(p): x, y, z, r, a = eixos(p); return (arred(abs(r - .268) - .05, abs(y - .02) - .068, .048) - .009 * abs(cos(16 * a)) + .006) * .85
    B = (-.074, .435, 0); k = np.arange(30); t = k * 2.39996; h = 1 - 2 * (k + .5) / 30; R = sqrt(1 - h * h)
    def pompom(p):
        d = np.linalg.norm(p - B, axis=1) - .1
        for i in k: d = une(d, np.linalg.norm(p - B - .094 * np.array([R[i] * cos(t[i]), h[i], R[i] * sin(t[i])]), axis=1) - .031, .034)
        return d
    salva('gorro', [(la, (-.42, -.08, -.3), (.36, .44, .3), .02), (barra, (-.36, -.08, -.32), (.36, .12, .32), .0215), (pompom, (-.23, .27, -.16), (.08, .6, .16), .0145)])

def capelo():  # tampo fofo de cantos redondos, com a borla de cordão que passa da beirada e cai
    def pano(p):
        x, y, z = p.T; r = hypot(x, z / FUNDO); c = arred(r - .262 + .1 * passo(0, .25, y) * .3, maximum(y - .24, -y - .035), .03) * .9; u, w = gira(x, z / .9, pi / 4 + .12); q = maximum(abs(u), abs(w)); q = (abs(u) ** 9 + abs(w) ** 9) ** (1 / 9)
        return une(c, arred(q - .315, abs(y - .222 + .16 * (x * x + z * z)) - .029, .028) * .9, .03)
    C = curva([(0, .262, 0), (.13, .262, .05), (.27, .243, .1), (.375, .212, .13), (.412, .14, .142), (.415, .04, .142)])
    def borla(p):
        d = une(fio(p, C, .0145), elip(p[:, 0], p[:, 1] - .258, p[:, 2], .042, .026, .042), .012); q = p - np.array([.415, .02, .142]); r = hypot(q[:, 0], q[:, 2]); a = np.arctan2(q[:, 2], q[:, 0])
        d = une(d, elip(q[:, 0], q[:, 1], q[:, 2], .031, .029, .031), .008); return une(d, arred(r - (.026 + .16 * clip(-q[:, 1] - .02, 0, .14)) + .0035 * cos(8 * a), abs(q[:, 1] + .085) - .062, .014) * .85, .008)
    salva('capelo', [(pano, (-.5, -.08, -.46), (.5, .31, .46), .0225), (borla, (-.08, -.2, -.08), (.51, .33, .24), .0135)])

def almofada(u, v, w, p=2.6): return ((abs(u) ** p + abs(v) ** p) ** (2 / p) + w * w) ** .5 - 1  # travesseiro: contorno mais quadrado, volume redondo
def borboleta():
    def asas(p):
        x, y, z = p.T; X = abs(x); h = .036 + .105 * passo(.02, .23, X); t = .034 + .03 * passo(.02, .12, X); v = y / h; t = t * (1 - .42 * exp(-(v / .24) ** 2) * passo(.21, .05, X)); u = (X - .118) / (.124 - .016 * (1 - minimum(1, v * v))); return almofada(u, v, z / t, 3.4) * .045
    no = lambda p: almofada(p[:, 0] / .043, p[:, 1] / .056, (p[:, 2] - .016) / .046, 3) * .045
    salva('borboleta', [(asas, (-.28, -.18, -.1), (.28, .18, .1), .0145), (no, (-.07, -.09, -.06), (.07, .09, .1), .0145)])
def laco():
    def fita(p):
        x, y, z = p.T; s = np.where(x < 0, -1., 1.); X, W = gira(abs(x), y - .012, .3); h = .032 + .092 * passo(.0, .13, X) - .02 * passo(.14, .25, X); t = (.032 + .036 * passo(0, .12, X)) * (1 - .4 * exp(-(W / h / .26) ** 2) * passo(.2, .05, X)); d = almofada((X - .118) / .128, W / h, z / t, 2.3) * .05
        Q, V = gira(abs(x) - .01, y + .02, -1.12 - .06 * s); w = .026 + .034 * passo(.02, .2, Q); return une(d, almofada((Q - .115 ) / .125, V / w, (z + .008) / .03, 3.) * .03, .016)
    no = lambda p: almofada(p[:, 0] / .046, p[:, 1] / .055, (p[:, 2] - .018) / .05, 2.6) * .048
    salva('laco', [(fita, (-.3, -.3, -.1), (.3, .22, .11), .0145), (no, (-.07, -.09, -.06), (.07, .09, .1), .0145)])
def gravata():
    larg = lambda y: .034 + .044 * passo(-.05, -.27, y) - .07 * passo(-.275, -.40, y)
    def lamina(p, mais=0.): x, y, z = p.T; X = x - .012 * sin((y + .05) * 9); cova = 1 - .4 * exp(-(X / .016) ** 2) * passo(-.17, -.06, y); return arred(abs(X) - larg(y) - mais, abs(z - .006) - .03 * cova * sqrt(clip(1 - .55 * (X / (larg(y) + .012)) ** 2, .1, 1)) - mais, .024) * .8
    corpo = lambda p: maximum(lamina(p), -.375 - p[:, 1] + 0) if 0 else -une(-lamina(p), -(maximum(p[:, 1] + .02, -.372 - p[:, 1])), .02)
    def listra(p): x, y, z = p.T; q = y + .55 * x; return arred(lamina(p, .005), minimum(abs(q + .165), abs(q + .245)) - .0135, .006)
    def no(p): x, y, z = p.T; h = .056 - .02 * passo(.03, -.05, y); return almofada(x / h, (y + .002) / .046, (z - .012) / .046, 3.2) * .044
    salva('gravata', [(corpo, (-.12, -.42, -.07), (.12, .02, .09), .0145), (listra, (-.12, -.34, -.07), (.12, -.08, .09), .0095), (no, (-.09, -.08, -.06), (.09, .08, .09), .0145)])
def medalha():
    def fita(p): x, y, z = p.T; z = z + 1.1 * maximum(y + .02, 0) ** 1.5; d = 9.; r = [arred(abs(q[0]) - .036, maximum(abs(z + .002) - .017, abs(q[1]) - .125), .016) for q in (gira(x - .062 * s, y + .02, -.44 * s) for s in (1, -1))]; return minimum(*r)
    def ouro(p):
        x, y, z = p.T; r = hypot(x, y + .175); d = arred(r - .118, abs(z - .02) - .026, .025); d = une(d, hypot(r - .1, z - .043) - .019, .014); return une(d, elip(x, y + .052, z - .014, .034, .026, .024), .02)
    salva('medalha', [(fita, (-.19, -.18, -.1), (.19, .15, .05), .0135), (ouro, (-.15, -.32, -.03), (.15, .0, .09), .0155)])
def lua():
    F = [(-.3, .35, .88, .06), (.42, -.18, .88, .046), (.28, .5, .8, .032), (-.45, -.42, .78, .038), (.0, -.75, .65, .03), (-.75, .1, .6, .03), (.7, .3, -.6, .06), (-.4, .2, -.9, .055), (.1, -.5, -.85, .04)]
    def f(p):
        d = np.linalg.norm(p, axis=1) - .156
        for a, b, c, r in F: n = np.array([a, b, c]); n /= np.linalg.norm(n); q = np.linalg.norm(p - n * .156, axis=1); d = d - .007 * exp(-((q - r) / (.28 * r)) ** 2) + .55 * r * exp(-(q / (.62 * r)) ** 4) * .6
        return d
    salva('lua', [(f, (-.2,) * 3, (.2,) * 3, .0135)])

PECAS = {f.__name__: f for f in (coroa, cartola, boina, bone, gorro, capelo, borboleta, laco, gravata, medalha, lua)}
if __name__ == '__main__':
    for n in sys.argv[1:] or PECAS: PECAS[n]()
