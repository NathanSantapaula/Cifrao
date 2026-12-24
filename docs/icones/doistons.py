# Quarta passada (2026-11-30): todos os ícones do App em dois tons, no estilo dos ícones da barra (basIcF):
# corpo cheio e gordinho em currentColor + UMA peça mais clara (fill-opacity) separada por um vão.
# Sem máscara e sem id (os vãos são recortes de verdade na forma), então vale em qualquer fundo e no Safari.
# Uso: python doistons.py prancha <saida.html> | app      (precisa de shapely em E:/tools/pylibs)
import sys, os, re, json, glob, math, html
sys.path.insert(0, 'E:/tools/pylibs')
from shapely.geometry import Polygon, Point, LineString, box
from shapely.ops import unary_union
from shapely import affinity

D = os.path.dirname(os.path.abspath(__file__))
ROOT = os.environ.get('CIFRAO_ROOT') or os.path.abspath(os.path.join(D, '..', '..'))
Q, G, CLARO = 10, 1.1, '.42'  # segmentos por quarto de círculo, vão entre corpo e peça, opacidade da peça clara

# ---------- kit de formas ----------
U = lambda *g: unary_union([x for x in g if x is not None])
def circ(x, y, r): return Point(x, y).buffer(r, quad_segs=Q)
def rr(x, y, w, h, r=0):
    r = min(r, w / 2, h / 2)
    return box(x + r, y + r, x + w - r, y + h - r).buffer(r, quad_segs=Q) if r > 0 else box(x, y, x + w, y + h)
def cap(pts, w): return LineString(pts).buffer(w / 2, quad_segs=Q)
def poly(pts, r=0):
    p = Polygon(pts)
    return p.buffer(-r, join_style=2).buffer(r, quad_segs=Q) if r else p
def arc(cx, cy, r, a0, a1, n=28):
    return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + r * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
def bz(p0, p1, p2, p3, n=16):
    return [tuple((1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d for a, b, c, d in zip(p0, p1, p2, p3)) for t in [i / n for i in range(n + 1)]]
def sector(cx, cy, r, a0, a1): return Polygon([(cx, cy)] + arc(cx, cy, r, a0, a1))
def ellipse(cx, cy, rx, ry): return affinity.scale(circ(cx, cy, 1), rx, ry)
def soft(g, r): return g.buffer(-r, join_style=2).buffer(r, quad_segs=Q)  # arredonda cantos convexos
def fill_in(g, r): return g.buffer(r, quad_segs=Q).buffer(-r, quad_segs=Q)  # arredonda cantos côncavos
def cut(a, b, g=G): return a.difference(b.buffer(g, quad_segs=Q))
def arrow(p0, p1, w=3, hl=6.5, hw=8.5):
    (x0, y0), (x1, y1) = p0, p1; L = math.hypot(x1 - x0, y1 - y0); dx, dy = (x1 - x0) / L, (y1 - y0) / L
    bx, by = x1 - dx * hl, y1 - dy * hl
    head = poly([(x1, y1), (bx - dy * hw / 2, by + dx * hw / 2), (bx + dy * hw / 2, by - dx * hw / 2)], 1.1)
    return U(cap([p0, (bx + dx, by + dy)], w), head)
def dollar(cx, cy, s=1, w=1.65):
    r = 1.75 * s
    pts = arc(cx, cy - r, r, 335, 90, 20) + arc(cx, cy + r, r, 270, 515, 20)[1:]
    return U(cap(pts, w), cap([(cx, cy - 5.2 * s), (cx, cy - 3.3 * s)], w), cap([(cx, cy + 3.3 * s), (cx, cy + 5.2 * s)], w))
def sparkle(cx, cy, r, k=.3):
    pts = []
    for i in range(8):
        a = math.radians(-90 + 45 * i); rr_ = r if i % 2 == 0 else r * k
        pts.append((cx + rr_ * math.cos(a), cy + rr_ * math.sin(a)))
    return fill_in(soft(Polygon(pts), r * .08), r * .25)
def star(cx, cy, ro, ri):
    pts = [(cx + (ro if i % 2 == 0 else ri) * math.cos(math.radians(-90 + 36 * i)), cy + (ro if i % 2 == 0 else ri) * math.sin(math.radians(-90 + 36 * i))) for i in range(10)]
    return fill_in(soft(Polygon(pts), 1.0), .6)
def gear(cx=12, cy=12, ro=9.8, ri=7.4, n=8):
    pts = []
    for k in range(n):
        a = 2 * math.pi * k / n
        for da, r in ((-0.26, ri), (-0.15, ro), (0.15, ro), (0.26, ri)):
            pts.append((cx + r * math.cos(a + da), cy + r * math.sin(a + da)))
    return fill_in(soft(Polygon(pts), .7), .6)
def heart(cx=12, cy=12, s=1):
    g = U(circ(8 - 12, 8.4 - 12, 4.7), circ(16 - 12, 8.4 - 12, 4.7), poly([(3.55 - 12, 10.3 - 12), (20.45 - 12, 10.3 - 12), (0, 20.6 - 12)]))
    g = soft(g, .9)
    return affinity.translate(affinity.scale(g, s, s, origin=(0, 0)), cx, cy)

# ---------- desenhos: nome -> (corpo, peça clara) ----------
def casa():
    traco = rr(8.6, 14.4, 6.8, 2.5, 1.25)
    return cut(poly([(12, 5), (19.2, 10.2), (17.9, 18.9), (6.1, 18.9), (4.8, 10.2)]).buffer(2, quad_segs=Q), traco), traco
def carteira():
    moeda = circ(18.4, 17, 3.9)
    corpo = rr(2.1, 4.9, 17.8, 13.4, 3.5).difference(U(rr(6.2, 9.2, 4.2, 1.9, .95), circ(18.4, 17, 5.5)))
    return corpo, moeda
def barras(): return U(rr(3.2, 13, 4.8, 8, 2.4), rr(9.6, 8.6, 4.8, 12.4, 2.4)), rr(16, 3.6, 4.8, 17.4, 2.4)
def rendas():
    b = rr(4, 17.6, 16, 3.4, 1.7)
    return arrow((12, 3), (12, 15.2), 3, 6.5, 9.5), b
def importar():
    bandeja = rr(3.5, 11.5, 17, 9.5, 3.4).difference(rr(7.3, 8, 9.4, 9.4, 1.6))
    return arrow((12, 2.8), (12, 15.6), 3, 6, 9), bandeja
def moeda():  # proventos: pilha de moedas (corpo) e uma moeda caindo (clara)
    m = circ(16.4, 8.2, 5.6)
    pilha = U(rr(2.6, 17.8, 13, 3.8, 1.9), rr(2.6, 13.6, 13, 3.8, 1.9), rr(3.6, 9.4, 11, 3.8, 1.9))
    pilha = cut(pilha, m).difference(U(box(0, 17.1, 24, 17.8), box(0, 12.9, 24, 13.6)))
    return pilha, m
def pizza():
    fatia = affinity.translate(soft(sector(11, 13, 8.3, 270, 360), .7), 1.9, -1.9)
    return soft(sector(11, 13, 8.3, 0, 270), .7), fatia
def pessoas():
    frente = U(circ(9, 8, 3.7), rr(2.4, 13.4, 13.2, 8.1, 4))
    tras = cut(U(circ(16.6, 7.6, 3.1), rr(12.6, 12.8, 9, 7.6, 3.6)), frente)
    return frente, tras
def pessoa(): return circ(12, 7.4, 4.3), rr(4.2, 13.3, 15.6, 8.2, 4.1)
def conta():
    disco = circ(12, 12, 9.6)
    p = U(circ(12, 9.6, 3.4), circ(12, 21.2, 6.6)).intersection(circ(12, 12, 8))
    return cut(disco, p), p
def relatorio():
    b = U(rr(7.4, 13, 2.6, 5.2, 1.3), rr(10.7, 9.6, 2.6, 8.6, 1.3), rr(14, 11.4, 2.6, 6.8, 1.3))
    return cut(rr(4.2, 2.4, 15.6, 19.2, 3.8), b).difference(cap([(8.4, 6.4), (12.8, 6.4)], 2)), b
def resumo():
    b = U(rr(6.9, 12.6, 2.6, 5.4, 1.3), rr(10.7, 7.4, 2.6, 10.6, 1.3), rr(14.5, 10.2, 2.6, 7.8, 1.3))
    return cut(rr(2.6, 2.6, 18.8, 18.8, 5), b), b
def conversa():
    bal = soft(U(ellipse(11, 12.2, 8.6, 7.4), poly([(4.6, 15.4), (3.6, 21), (10.5, 18.2)])), .8)
    bal = bal.difference(U(circ(7.4, 12.2, 1.35), circ(11, 12.2, 1.35), circ(14.6, 12.2, 1.35)))
    tras = cut(ellipse(17, 7.4, 5.2, 4.6), bal)
    return bal, tras
def balao():
    b = soft(U(rr(2.8, 3.2, 18.4, 13.6, 4.6), poly([(6.4, 14.5), (5.8, 21), (12.8, 15.6)])), .7)
    linhas = U(cap([(8, 8.4), (16, 8.4)], 2.2), cap([(8, 12), (12.6, 12)], 2.2))
    return cut(b, linhas, 1), linhas
def cadeado():
    corpo = rr(3.8, 9.8, 16.4, 11.8, 4).difference(U(circ(12, 14.4, 1.75), cap([(12, 14.8), (12, 17.6)], 1.7)))
    alca = cut(cap([(7.9, 10.5)] + arc(12, 7.6, 4.1, 180, 360) + [(16.1, 10.5)], 2.8), corpo)
    return corpo, alca
def lapis():
    ponta = poly([(7.1, 8.9), (7.1, 15.1), (1.6, 12)], .7)
    corpo = rr(8.2, 8.9, 9.6, 6.2, 1)
    borracha = rr(18.9, 8.9, 4, 6.2, 2)
    rot = lambda g: affinity.rotate(g, -45, origin=(12, 12))
    return rot(U(ponta, corpo)), rot(borracha)
def envelope():
    env = rr(2.4, 4.8, 19.2, 14.4, 4)
    aba = poly([(4.6, 6.6), (19.4, 6.6), (12, 12.6)], 1.2)
    return cut(env, aba), aba
def telefone():
    pts = arc(19.4, 4.6, 13.6, 180, 90)
    g = U(cap(pts, 3.6), circ(6.6, 6, 2.9), circ(18, 17.4, 2.9))
    g = fill_in(g, 1.2)
    return g, cut(U(cap(arc(14.2, 9.8, 2.6, 270, 360, 8), 1.9), cap(arc(14.2, 9.8, 5.6, 270, 360, 12), 1.9)), g)
def hamburguer():
    pao = soft(circ(12, 10.4, 8.4).intersection(box(0, 0, 24, 10.4)), .8)
    return U(pao, rr(4, 16.4, 16, 4.8, 2.4)), rr(2.8, 11.9, 18.4, 3.1, 1.55)
def mercado():
    cesto = poly([(5.4, 6.4), (21.2, 6.4), (19.2, 15), (7.4, 15)], 1.2)
    return U(cesto, cap([(2.6, 4.2), (4.6, 4.2), (6.6, 9)], 2.4)), U(circ(9, 19.2, 2.1), circ(17.4, 19.2, 2.1))
def sofa():
    encosto = rr(7.4, 4.6, 9.2, 7.6, 2.8)
    corpo = U(rr(2.4, 9.8, 4.6, 10.2, 2.3), rr(17, 9.8, 4.6, 10.2, 2.3), rr(5, 13.2, 14, 5.6, 1.6), cap([(5, 19.8), (5, 21)], 1.8), cap([(19, 19.8), (19, 21)], 1.8))
    return cut(corpo, encosto), encosto
def carro():
    janela = poly([(8.4, 10.6), (9.5, 7.4), (14.5, 7.4), (15.6, 10.6)], .6)
    c = U(rr(2.4, 10.4, 19.2, 7.2, 3), poly([(5.8, 11), (7.8, 5.2), (16.2, 5.2), (18.2, 11)], 1.6))
    c = cut(c, janela).difference(U(circ(7, 17.6, 3.5), circ(17, 17.6, 3.5)))
    return U(c, circ(7, 17.6, 2.4), circ(17, 17.6, 2.4)), janela
def maleta_saude():
    caixa = rr(2.4, 7, 19.2, 14, 4.2).difference(U(cap([(12, 10.4), (12, 17.6)], 2.8), cap([(8.4, 14), (15.6, 14)], 2.8)))
    alca = cut(cap([(8.6, 7.4), (8.6, 4.2), (15.4, 4.2), (15.4, 7.4)], 2.3), caixa)
    return caixa, alca
def pipoca():
    balde = poly([(4.6, 10.6), (19.4, 10.6), (17.4, 21.4), (6.6, 21.4)], 1.3).difference(U(cap([(10, 13), (10.3, 19)], 1.5), cap([(14, 13), (13.7, 19)], 1.5)))
    pip = cut(U(circ(7.9, 8.4, 3), circ(12, 6.3, 3.5), circ(16.1, 8.4, 3)), balde)
    return balde, pip
def sacola():
    s = poly([(4.2, 8.2), (19.8, 8.2), (18.8, 21.4), (5.2, 21.4)], 2.2)
    return s, cut(cap(arc(12, 8.4, 3.8, 180, 360), 2.3), s)
def recibo():
    pts = [(4.8, 2.6), (19.2, 2.6), (19.2, 21.4), (16.8, 19.8), (14.4, 21.4), (12, 19.8), (9.6, 21.4), (7.2, 19.8), (4.8, 21.4)]
    r = poly(pts, .9).difference(U(cap([(8.4, 7.4), (15.6, 7.4)], 2), cap([(8.4, 11.2), (12.6, 11.2)], 2)))
    m = circ(17.4, 16.8, 4.4).difference(dollar(17.4, 16.8, .52, 1.25))
    return cut(r, m), m
def livro():
    return poly([(2.4, 5), (11.2, 6.4), (11.2, 20.4), (2.4, 19)], 1.3), poly([(12.8, 6.4), (21.6, 5), (21.6, 19), (12.8, 20.4)], 1.3)
def coracao():
    h = heart(12, 12.6, .95)
    s = sparkle(19.4, 4.4, 3.1)
    return cut(h, s), s
def pata():
    pad = soft(U(ellipse(12, 16.6, 5.4, 4.4), poly([(8, 14.2), (16, 14.2), (12, 11.2)])), .5)
    return pad, U(circ(5.2, 11, 2.3), circ(9.1, 6.4, 2.4), circ(14.9, 6.4, 2.4), circ(18.8, 11, 2.3))
def mala():
    m = rr(3.2, 7.4, 17.6, 14, 3.8).difference(U(cap([(8.6, 10.6), (8.6, 18.2)], 1.8), cap([(15.4, 10.6), (15.4, 18.2)], 1.8)))
    return m, cut(rr(8.4, 2.6, 7.2, 6.2, 2.3).difference(rr(10.3, 4.5, 3.4, 6, 1)), m)
def celular():
    tela = rr(8.6, 5, 6.8, 10.6, 1.2)
    return cut(rr(5.6, 2.2, 12.8, 19.6, 3.8), tela).difference(cap([(10.6, 18.7), (13.4, 18.7)], 1.6)), tela
def tv():
    t = rr(2.2, 3.6, 19.6, 13.8, 3.8).difference(poly([(9.8, 7.2), (15.6, 10.5), (9.8, 13.8)], .9))
    return t, rr(7.2, 18.8, 9.6, 2.6, 1.3)
def halter():
    return U(rr(2.4, 5.6, 5.2, 12.8, 2.6), rr(16.4, 5.6, 5.2, 12.8, 2.6)), rr(8.7, 10.5, 6.6, 3, 1.5)
def presente():
    tampa = rr(2.8, 7.2, 18.4, 4.4, 1.9).difference(box(11.1, 0, 12.9, 24))
    laco = U(circ(9.2, 4.9, 2.5), circ(14.8, 4.9, 2.5)).difference(U(circ(9.2, 4.9, 1), circ(14.8, 4.9, 1)))
    caixa = rr(4.2, 12.7, 15.6, 8.9, 2.5).difference(box(11.1, 0, 12.9, 24))
    return cut(U(laco, caixa), tampa, .9), tampa
def outros(): return circ(8.2, 8.2, 5.1), rr(12.6, 12.6, 8.8, 8.8, 2.9)
def saco():
    sac = U(circ(12, 14.8, 7.1), poly([(9.4, 9), (14.6, 9), (13.4, 6.4), (10.6, 6.4)])).difference(dollar(12, 15.1, .78, 1.5))
    topo = poly([(7.8, 2.4), (16.2, 2.4), (14.2, 5.8), (9.8, 5.8)], 1)
    return cut(fill_in(sac, .8), topo), topo
def vale():
    t = rr(2.2, 5.4, 19.6, 13.2, 3.2).difference(U(circ(2.2, 12, 2.3), circ(21.8, 12, 2.3)))
    return t.intersection(box(0, 0, 15, 24)).difference(dollar(8.8, 12, .72, 1.45)), t.intersection(box(16.1, 0, 24, 24))
def cartao():
    chip = rr(5.4, 8.4, 5.2, 4.2, 1.3)
    return cut(rr(2.2, 4.8, 19.6, 14.4, 3.6), chip).difference(cap([(6, 15.6), (10.2, 15.6)], 1.9)), chip
def notebook():
    tela = rr(3.8, 3.6, 16.4, 12.4, 3).difference(U(cap([(10.2, 7.8), (8, 9.8), (10.2, 11.8)], 1.6), cap([(13.8, 7.8), (16, 9.8), (13.8, 11.8)], 1.6)))
    return tela, rr(1.4, 17.2, 21.2, 3.6, 1.8)
def loja():
    toldo = poly([(4.4, 3), (19.6, 3), (21.6, 9.2), (2.4, 9.2)], 1.3)
    return rr(3.8, 10.4, 16.4, 11.2, 2.6).difference(rr(9.8, 14.6, 4.4, 9, 1.4)), toldo
def chave():
    arg = circ(7.8, 15.8, 5.4).difference(circ(7.8, 15.8, 2))
    return arg, cut(U(cap([(11.4, 12.2), (19.8, 3.8)], 2.9), cap([(16.6, 7), (18.8, 9.2)], 2.5)), arg)
def tendencia():
    linha = U(cap([(3, 17.4), (8.8, 11.6), (12.8, 15.2), (17.6, 10.4)], 3), poly([(13.6, 4.4), (21.4, 4.4), (21.4, 12.2)], 1))
    area = cut(poly([(3, 17.4), (8.8, 11.6), (12.8, 15.2), (17.6, 10.4), (20.4, 10.4), (20.4, 21.4), (3, 21.4)], .8), linha)
    return linha, area
def estrela():
    s = sparkle(19.6, 4.2, 3.2)
    return cut(star(11.4, 13, 9.4, 4.5), s), s
def pix():
    return arrow((3.4, 7.6), (20.8, 7.6), 2.9, 6, 8.4), arrow((20.6, 16.6), (3.2, 16.6), 2.9, 6, 8.4)
def alvo():
    return U(circ(12, 12, 9.6).difference(circ(12, 12, 7.3)), circ(12, 12, 2.4)), circ(12, 12, 6.2).difference(circ(12, 12, 3.5))
def sol():
    raios = U(*[cap([(12 + 7.4 * math.cos(a), 12 + 7.4 * math.sin(a)), (12 + 9.6 * math.cos(a), 12 + 9.6 * math.sin(a))], 2.5) for a in [k * math.pi / 4 for k in range(8)]])
    return circ(12, 12, 4.9), raios
def lua():
    s = sparkle(17.6, 6.4, 3.3)
    return cut(circ(10.8, 12.8, 8.6).difference(circ(16.6, 8.2, 6.6)), s), s
def aplicar():
    m = U(cap([(12, 7.6), (12, 16.4)], 2.7), cap([(7.6, 12), (16.4, 12)], 2.7))
    return cut(circ(12, 12, 9.6), m), m
def brilho():
    p = sparkle(18.6, 5.4, 3.6)
    return cut(sparkle(10.6, 13.2, 9.2), p), p
def dicas():
    p = sparkle(18, 17.6, 4)
    return cut(sparkle(10.2, 9.8, 8.4), p), p
def sino():
    b = U(circ(12, 9.8, 6.4), box(5.6, 9.8, 18.4, 15), poly([(3.2, 17.7), (20.8, 17.7), (18.4, 13.4), (5.6, 13.4)]))
    b = fill_in(soft(b, 1), 1.4)
    return U(b, circ(12, 3.2, 1.5)), cut(circ(12, 19.4, 2.6), b)
def ondas():
    xs, hs = [3.4, 8, 12.6, 17.2], [5.4, 11.4, 16.4, 8.4]
    bar = [rr(x, 12 - h / 2, 3.2, h, 1.6) for x, h in zip(xs, hs)]
    return U(bar[0], bar[2]), U(bar[1], bar[3])
def mic():
    m = rr(8.3, 2.2, 7.4, 12.6, 3.7)
    pe = U(cap(arc(12, 10.6, 6.3, 0, 180), 2.3), cap([(12, 16.9), (12, 21)], 2.3), cap([(8.6, 21), (15.4, 21)], 2.3))
    return m, cut(pe, m)
def teclado():
    barra = cap([(8, 14.4), (16, 14.4)], 2.1)
    return cut(rr(1.8, 5.2, 20.4, 13.6, 3.6), barra).difference(U(*[circ(x, 9.6, 1.15) for x in (6.4, 10.1, 13.9, 17.6)])), barra
def camera():
    lente = circ(12, 13.6, 3.4)
    c = U(rr(2.2, 7, 19.6, 13.8, 4), rr(7.8, 4, 8.4, 4.6, 1.8)).difference(U(circ(12, 13.6, 4.6), circ(18.2, 10.2, 1)))
    return c, lente
def calendario(furos):
    card = rr(2.8, 4.4, 18.4, 17.2, 4.2)
    argolas = U(cap([(8, 2.4), (8, 6.6)], 2.3), cap([(16, 2.4), (16, 6.6)], 2.3))
    topo = cut(card.intersection(box(0, 0, 24, 9.6)), argolas)
    base = card.intersection(box(0, 10.7, 24, 24)).difference(furos)
    return U(base, argolas), topo
def cal(): return calendario(U(*[circ(x, y, 1.25) for x, y in ((7.8, 14.2), (12, 14.2), (16.2, 14.2), (7.8, 18), (12, 18))]))
def calcheck(): return calendario(cap([(8.6, 15.6), (11, 18), (15.6, 13.4)], 2.1))
def despertador():
    c = circ(12, 13.2, 8.2).difference(cap([(12, 8.8), (12, 13.2), (15, 15.2)], 2.1))
    sinos = cut(U(cap([(3.4, 6.8), (6.6, 3.6)], 2.8), cap([(20.6, 6.8), (17.4, 3.6)], 2.8)), c)
    return c, sinos
def lupa(check=False):
    vidro = circ(10.4, 10.4, 4.1)
    if check: vidro = vidro.difference(cap([(8.3, 10.5), (9.9, 12.1), (12.7, 9.2)], 1.5))
    return U(circ(10.4, 10.4, 7.7).difference(circ(10.4, 10.4, 5.2)), cap([(16, 16), (20.6, 20.6)], 3.3)), vidro
def partilha():
    seta = arrow((12, 15.4), (12, 2.4), 2.8, 5.6, 8)
    bandeja = rr(3.6, 9.6, 16.8, 12, 3.8).difference(rr(7.2, 6, 9.6, 11.8, 1.6))
    return bandeja, cut(seta, bandeja)
def trofeu():
    taca = U(rr(6.2, 2.6, 11.6, 6, 1.2), circ(12, 8.2, 5.8).intersection(box(0, 8, 24, 24)), cap(arc(6.4, 8, 2.6, 90, 270), 2), cap(arc(17.6, 8, 2.6, 270, 450), 2), cap([(12, 13.4), (12, 17.2)], 2.4))
    base = rr(7.2, 17.8, 9.6, 3.6, 1.6)
    return cut(taca, base), base
def engrenagem(): return gear().difference(circ(12, 12, 3.4)), circ(12, 12, 2.2)
def medidor():
    return cap(arc(12, 16.2, 8, 180, 360), 3.2), U(cap([(12, 16.2), (15.4, 12.4)], 2.5), circ(12, 16.2, 2.5))
def prancheta():
    clipe = rr(8.4, 1.8, 7.2, 4.4, 1.9)
    f = U(cap([(7.8, 10.8), (9.2, 12.2), (11.6, 9.8)], 1.7), cap([(7.8, 16.2), (9.2, 17.6), (11.6, 15.2)], 1.7), cap([(14, 11.2), (16.2, 11.2)], 1.7), cap([(14, 16.6), (16.2, 16.6)], 1.7))
    return cut(rr(4.2, 3.6, 15.6, 18.6, 3.6), clipe).difference(f), clipe
def paleta():  # aparência: leque de amostras de cor
    frente = rr(3.4, 2.4, 8.4, 19.2, 3.4).difference(circ(7.6, 17.4, 1.6))
    tras = affinity.rotate(rr(3.4, 2.4, 8.4, 19.2, 3.4), 30, origin=(7.6, 17.4))
    tras2 = affinity.rotate(rr(3.4, 2.4, 8.4, 19.2, 3.4), 60, origin=(7.6, 17.4))
    return frente, cut(U(tras, cut(tras2, tras, .9)).intersection(box(0, 0, 24, 24)), frente)
def pino():
    p = fill_in(U(circ(12, 9.4, 7), poly([(6.2, 13.2), (17.8, 13.2), (12, 21.8)])), 1).buffer(-.3).buffer(.3)
    return p.difference(circ(12, 9.4, 2.9)), circ(12, 9.4, 1.8)
def olho():
    lente = soft(circ(12, 12 - 4.79, 11.09).intersection(circ(12, 12 + 4.79, 11.09)), .9)
    return lente.difference(circ(12, 12, 4.6)), circ(12, 12, 3.4)
def olho_off():
    pts = arc(12, 5.4, 9.9, 149, 31)
    tampa = cap(pts, 2.8)
    cilios = cut(U(cap([(12, 16.6), (12, 19.6)], 2.3), cap([(7.2, 15.2), (5.6, 17.8)], 2.3), cap([(16.8, 15.2), (18.4, 17.8)], 2.3)), tampa, .9)
    return tampa, cilios
def escudo():
    dir_ = [(12, 2.4), (20, 5.2), (20, 10.6)] + bz((20, 10.6), (20, 15.8), (16.6, 19.6), (12, 21.6))[1:]
    esc = soft(Polygon(dir_ + [(24 - x, y) for x, y in reversed(dir_[1:-1])]), 1)
    return esc.intersection(box(12.55, 0, 24, 24)), esc.intersection(box(0, 0, 11.45, 24))
def vibrar():
    return rr(7, 2.6, 10, 18.8, 3.4).difference(cap([(10.8, 18.2), (13.2, 18.2)], 1.5)), U(cap([(3.4, 8.8), (3.4, 15.2)], 2.4), cap([(20.6, 8.8), (20.6, 15.2)], 2.4))
def doc_baixa():
    s = arrow((12, 6.6), (12, 17.2), 2.4, 4.8, 6.8)
    return cut(rr(4.2, 2.4, 15.6, 19.2, 3.8), s), s
def folha(linhas):
    dobra = poly([(13.6, 2.4), (19.8, 8.6), (13.6, 8.6)], .7)
    pag = soft(poly([(4.2, 2.4), (13.4, 2.4), (19.8, 8.8), (19.8, 21.6), (4.2, 21.6)]), 2.4)
    pag = cut(pag, dobra)
    if linhas: pag = pag.difference(U(cap([(8, 13), (16, 13)], 1.9), cap([(8, 17), (13.4, 17)], 1.9)))
    return pag, dobra
def doc_linhas():
    l = U(cap([(8.2, 8), (15.8, 8)], 2), cap([(8.2, 12), (15.8, 12)], 2), cap([(8.2, 16), (12.6, 16)], 2))
    return cut(rr(4, 2.4, 16, 19.2, 3.8), l, 1), l
def sair():
    seta = arrow((10, 12), (21.6, 12), 2.8, 5.8, 8)
    return cut(rr(2.6, 2.6, 11.4, 18.8, 3.6), seta), seta
def lixo():
    tampa = U(rr(3.2, 4.8, 17.6, 3.1, 1.55), rr(9.4, 2.2, 5.2, 3.6, 1.4))
    lata = poly([(5.2, 9.3), (18.8, 9.3), (17.6, 21.6), (6.4, 21.6)], 1.8).difference(U(cap([(10, 12.6), (10.1, 18.2)], 1.7), cap([(14, 12.6), (13.9, 18.2)], 1.7)))
    return lata, cut(tampa, lata)
def check(): return cap([(4.6, 12.6), (9.6, 17.4), (19.4, 7)], 3.2), None
def chevron(pts): return (lambda: (cap(pts, 3.2), None))
def mais(): return U(cap([(12, 4.4), (12, 19.6)], 3.4), cap([(4.4, 12), (19.6, 12)], 3.4)), None
def xis(): return U(cap([(6, 6), (18, 18)], 3.3), cap([(18, 6), (6, 18)], 3.3)), None
def pontos(): return U(circ(5, 12, 2.2), circ(12, 12, 2.2), circ(19, 12, 2.2)), None
def ordem(): return arrow((7.6, 3.4), (7.6, 20.6), 2.7, 5.4, 7.6), arrow((16.4, 20.6), (16.4, 3.4), 2.7, 5.4, 7.6)
def alca(): return U(cap([(4.6, 9), (19.4, 9)], 2.8), cap([(4.6, 15), (19.4, 15)], 2.8)), None
def play(): return poly([(6.6, 3.8), (20.2, 12), (6.6, 20.2)], 2), None
def pausa(): return U(rr(5.6, 4.2, 4.8, 15.6, 2.4), rr(13.6, 4.2, 4.8, 15.6, 2.4)), None
def diagonal(): return arrow((5.4, 18.6), (18.8, 5.2), 3, 6.8, 8.6), None
def expandir(): return arrow((13.2, 10.8), (20.6, 3.4), 2.7, 6, 7.6), arrow((10.8, 13.2), (3.4, 20.6), 2.7, 6, 7.6)
def sliders():
    k = U(circ(15.6, 7, 3.5), circ(8.4, 17, 3.5))
    return k, cut(U(cap([(3.2, 7), (20.8, 7)], 2.5), cap([(3.2, 17), (20.8, 17)], 2.5)), k)
def historico():
    rel = circ(12.6, 12.6, 8.8).difference(cap([(12.6, 8.2), (12.6, 12.6), (15.6, 14.6)], 2.1))
    return rel, cut(poly([(2.4, 3.2), (9, 3.2), (2.4, 9.8)], 1), rel)
def organizar():
    return U(rr(2.8, 2.8, 8, 8, 2.6), rr(13.2, 2.8, 8, 8, 2.6), rr(2.8, 13.2, 8, 8, 2.6)), U(cap([(17.2, 13.6), (17.2, 20.8)], 2.9), cap([(13.6, 17.2), (20.8, 17.2)], 2.9))
def linhas(): return cap([(4, 6), (20, 6)], 3), U(cap([(4, 12), (15, 12)], 3), cap([(4, 18), (10, 18)], 3))
def destaques():
    s = sparkle(19, 5.2, 3.8)
    return cut(cap([(3.6, 18.6), (9.2, 12.6), (13.2, 15.8), (17.8, 10.2)], 2.9), s), s
def moedas():
    a = circ(9.2, 9.2, 6.6).difference(dollar(9.2, 9.2, .64, 1.4))
    return a, cut(circ(15.2, 15.2, 6.6), a)
def bandeira():
    f = poly([(6.8, 3.2), (19.6, 3.2), (16.8, 8.2), (19.6, 13.2), (6.8, 13.2)], 1.1)
    return f, cut(cap([(4.8, 3), (4.8, 21.2)], 2.7), f)
def raio():
    r = poly([(13.8, 1.8), (3.8, 13.8), (11, 13.8), (10, 22.2), (20.2, 10), (13, 10)], 1)
    s = sparkle(19.4, 18.6, 3.2)
    return cut(r, s), s
def nascer():
    raios = U(circ(12, 4.6, 1.5), circ(5, 8.6, 1.5), circ(19, 8.6, 1.5))
    return soft(circ(12, 17.2, 7.2).intersection(box(0, 0, 24, 17.2)), .7), U(raios, cap([(2.6, 19.8), (21.4, 19.8)], 2.6))
def ampulheta():
    vidro = poly([(7.4, 5.6), (16.6, 5.6), (13, 12), (16.6, 18.4), (7.4, 18.4), (11, 12)], 1)
    return vidro, U(cap([(5.8, 3.2), (18.2, 3.2)], 2.7), cap([(5.8, 20.8), (18.2, 20.8)], 2.7))
def predio():
    jan = U(*[rr(x, y, 2.6, 2.6, .8) for x in (7.7, 13.7) for y in (5.6, 10.2)])
    return cut(rr(4.2, 2.2, 15.6, 19.6, 3.2), jan, .95).difference(rr(10.2, 15.6, 3.6, 9, 1.1)), jan
def globo():
    lente = ellipse(12, 12, 3.4, 8.2).difference(cap([(2, 12), (22, 12)], 1.4))
    return cut(circ(12, 12, 9.6), lente).difference(cap([(2, 12), (22, 12)], 1.5)), lente
def familia():
    adulto = U(circ(9, 7.4, 3.7), rr(2.4, 12.8, 13.2, 8.8, 4.2))
    return adulto, cut(U(circ(17.4, 10.4, 2.7), rr(13.8, 15, 7.6, 6.6, 3.2)), adulto)
def capelo():
    placa = poly([(1.6, 9.2), (12, 4), (22.4, 9.2), (12, 14.4)], 1)
    base = cut(rr(6, 10, 12, 8.6, 3.8).intersection(box(0, 11.5, 24, 24)), placa)
    return U(placa, cap([(20.4, 9.8), (20.4, 15.4)], 1.7)), base
def guarda_chuva():
    copa = soft(circ(12, 12.6, 9.6).intersection(box(0, 0, 24, 12.6)), .9)
    return copa, cut(cap([(12, 12.6), (12, 18.6)] + arc(10.1, 18.6, 1.9, 0, 180), 2.3), copa)
def aliancas():
    a = circ(8.8, 15, 5.6).difference(circ(8.8, 15, 3.7))
    diam = poly([(12, 2.2), (14.6, 4.8), (12, 7.8), (9.4, 4.8)], .4)
    return U(a, diam), cut(circ(15.2, 15, 5.6).difference(circ(15.2, 15, 3.7)), a)
def pasta():
    p = rr(2.2, 7.4, 19.6, 14, 3.8).difference(rr(10.2, 12.2, 3.6, 2.8, 1))
    return p, cut(rr(8.4, 2.8, 7.2, 6.2, 2.3).difference(rr(10.3, 4.7, 3.4, 6, 1)), p)

# ---------- quinta passada (2026-12-24): o que ainda era traço fino; saem em src/comum/icones.js (icn('nome')) ----------
def estrela_mais():
    m = U(cap([(19, 2.4), (19, 9.2)], 2.5), cap([(15.6, 5.8), (22.4, 5.8)], 2.5))
    return cut(star(10.8, 13.2, 9.4, 4.5), m), m
def seta(giro):  # seta gordinha de ponta aberta; 0 = para cima
    g = U(cap([(12, 20.2), (12, 4.6)], 3.3), cap([(5.4, 11), (12, 4.4), (18.6, 11)], 3.3))
    return affinity.rotate(g, giro, origin=(12, 12)), None
def menos(): return cap([(5, 12), (19, 12)], 3.4), None
def copiar():
    f = rr(8.4, 8.4, 13, 13, 3.8)
    return f, cut(rr(2.6, 2.6, 13, 13, 3.8), f)
def joinha(baixo=False):
    mao = fill_in(U(rr(8.8, 9.2, 12.2, 11.8, 3.4), poly([(8.8, 11.6), (11.4, 3.6), (15.4, 4.6), (14.4, 10.6), (8.8, 14)], 1.4)), .9)
    punho = rr(2.8, 9.8, 4.6, 11.2, 1.9)
    g = (mao, cut(punho, mao))
    return tuple(affinity.scale(x, 1, -1, origin=(12, 12)) for x in g) if baixo else g
def som():
    cx = fill_in(soft(U(rr(2.6, 8.4, 6, 7.2, 1.8), poly([(5.8, 9), (12.6, 3.6), (12.6, 20.4), (5.8, 15)])), .9), .4)
    return cx, U(cap(arc(12.2, 12, 4.4, -42, 42), 2.4), cap(arc(12.2, 12, 8.6, -44, 44), 2.4))
def compor():
    lapis_ = affinity.rotate(U(poly([(8.6, 9), (8.6, 14.6), (3.4, 11.8)], .6), rr(9.6, 9, 13.2, 5.6, 1.7)), -45, origin=(12, 12))
    lapis_ = affinity.translate(affinity.scale(lapis_, .92, .92, origin=(12, 12)), 1.4, -1.2)
    folha_ = rr(2.8, 4.4, 16.8, 16.8, 4.4)
    return cut(folha_, lapis_), lapis_
def contraste():
    c = circ(12, 12, 9.4)
    return c.intersection(box(12.5, 0, 24, 24)), c.intersection(box(0, 0, 11.5, 24))
def letras():
    A = U(cap([(3.2, 19), (8.6, 5.2), (14, 19)], 2.9), cap([(5.6, 14.6), (11.6, 14.6)], 2.6))
    a = U(circ(18.2, 15.6, 3.9).difference(circ(18.2, 15.6, 1.5)), cap([(21.4, 12.6), (21.4, 19)], 2.1))
    return A, cut(a, A, .8)
def conexao():
    nos = U(circ(12, 5, 3.2), circ(5, 18, 3.2), circ(19, 18, 3.2))
    return nos, cut(U(*[cap([a, b], 2.3) for a, b in (((12, 5), (5, 18)), ((12, 5), (19, 18)), ((5, 18), (19, 18)))]), nos, .9)
def alerta():
    m = U(cap([(12, 9.4), (12, 13.6)], 2.6), circ(12, 17.3, 1.45))
    return cut(poly([(12, 1.6), (23, 21.2), (1, 21.2)], 2.8), m, .9), m
def info():
    m = U(cap([(12, 11.4), (12, 16.8)], 2.6), circ(12, 7.4, 1.55))
    return cut(circ(12, 12, 9.6), m, .9), m
def duvida():
    m = U(cap(arc(12, 9.4, 2.9, 190, 385) + [(12, 12.4), (12, 13.6)], 2.3), circ(12, 17.2, 1.4))
    return cut(circ(12, 12, 9.6), m, .9), m
def cookie():
    c = circ(11.4, 12.6, 9).difference(U(circ(20, 4.6, 6), circ(8, 9.4, 1.5), circ(8.4, 15.8, 1.5), circ(14.2, 16, 1.5), circ(12.4, 11.6, 1.2)))
    return soft(c, .5), U(circ(18.6, 5, 2.1), circ(21.2, 9.6, 1.3))
def banco():
    teto = poly([(12, 2), (22, 7.4), (22, 9.4), (2, 9.4), (2, 7.4)], .9)
    return U(teto, rr(2.2, 18.8, 19.6, 3.2, 1.5)), U(*[rr(x, 10.6, 3, 7.1, 1.1) for x in (4.6, 10.5, 16.4)])
def grade(): return U(rr(2.8, 2.8, 8.4, 8.4, 2.7), rr(2.8, 12.8, 8.4, 8.4, 2.7), rr(12.8, 12.8, 8.4, 8.4, 2.7)), rr(12.8, 2.8, 8.4, 8.4, 2.7)
def velas():
    vela = lambda x, y, h, a, b: U(rr(x - 3, y, 6, h, 1.8), cap([(x, a), (x, b)], 1.9))
    return vela(17, 7.4, 8.6, 3.4, 19.6), vela(7, 9, 8, 5.4, 20.6)
def sync():
    def meia(g0):
        a = cap(arc(12, 12, 7.4, g0, g0 + 118), 3)
        t = math.radians(g0 + 118); x, y = 12 + 7.4 * math.cos(t), 12 + 7.4 * math.sin(t); dx, dy = -math.sin(t), math.cos(t)
        return U(a, poly([(x + dx * 5.2, y + dy * 5.2), (x - dy * 4.3 - dx * .4, y + dx * 4.3 - dy * .4), (x + dy * 4.3 - dx * .4, y - dx * 4.3 - dy * .4)], .9))
    a, b = meia(190), meia(10)
    return a, cut(b, a, .9)
def apagar():
    x = U(cap([(11.6, 9.2), (17.2, 14.8)], 2.3), cap([(17.2, 9.2), (11.6, 14.8)], 2.3))
    return cut(fill_in(soft(U(rr(7.4, 4.4, 14.8, 15.2, 3.6), poly([(9.4, 4.4), (9.4, 19.6), (1.6, 12)])), 1.1), .6), x, .9), x
def aberto():  # cadeado aberto
    corpo = rr(3.8, 10.6, 16.4, 11, 4).difference(U(circ(12, 15, 1.75), cap([(12, 15.4), (12, 18)], 1.7)))
    return corpo, cut(cap([(7.9, 11)] + arc(12, 6.8, 4.1, 180, 345), 2.8), corpo)
def whats():
    bal = soft(U(circ(12.4, 11.6, 9.4), poly([(4.2, 14.6), (2.2, 21.8), (10.4, 20)])), .8)
    fone = fill_in(U(cap(arc(17.2, 6.8, 8.6, 172, 98), 2.5), circ(9.2, 8.4, 1.8), circ(15.6, 14.8, 1.8)), .7)
    return cut(bal, fone, .9), fone
def tabela():
    return rr(2.6, 3.4, 18.8, 5.6, 2.4), U(rr(2.6, 10.2, 5.8, 10.4, 1.8), rr(9.6, 10.2, 11.8, 4.6, 1.6), rr(9.6, 16, 11.8, 4.6, 1.6))
def lida():
    a = cap([(2.6, 13), (6.8, 17), (14.6, 7.8)], 3)
    return a, cut(cap([(12.4, 16.8), (13, 17), (21.4, 7.8)], 3), a, .9)
def texto_ab(): return cap([(4, 6), (20, 6)], 3), U(cap([(4, 12), (20, 12)], 3), cap([(4, 18), (14, 18)], 3))

N = {  # nome -> desenho
 'voltar': chevron([(14.6, 5.4), (8.4, 12), (14.6, 18.6)]), 'chev': chevron([(9.4, 5.4), (15.6, 12), (9.4, 18.6)]),
 'down': chevron([(5.4, 9.2), (12, 15.6), (18.6, 9.2)]), 'up': chevron([(5.4, 14.8), (12, 8.4), (18.6, 14.8)]),
 'gasto': lambda: seta(0), 'entrada': lambda: seta(180),
 'mais': mais, 'x': xis, 'check': check, 'pontos': pontos, 'ordem': ordem, 'alca': alca, 'play': play, 'pausa': pausa,
 'diagonal': diagonal, 'expandir': expandir,
 'casa': casa, 'carteira': carteira, 'barras': barras, 'rendas': rendas, 'importar': importar, 'moeda': moeda, 'pizza': pizza,
 'pessoas': pessoas, 'pessoa': pessoa, 'conta': conta, 'relatorio': relatorio, 'resumo': resumo, 'conversa': conversa, 'balao': balao,
 'cadeado': cadeado, 'lapis': lapis, 'envelope': envelope, 'telefone': telefone, 'hamburguer': hamburguer, 'mercado': mercado,
 'sofa': sofa, 'carro': carro, 'saude': maleta_saude, 'pipoca': pipoca, 'sacola': sacola, 'recibo': recibo, 'livro': livro,
 'coracao': coracao, 'pata': pata, 'mala': mala, 'celular': celular, 'tv': tv, 'halter': halter, 'presente': presente, 'outros': outros,
 'saco': saco, 'vale': vale, 'cartao': cartao, 'notebook': notebook, 'loja': loja, 'chave': chave, 'tendencia': tendencia,
 'estrela': estrela, 'pix': pix, 'alvo': alvo, 'sol': sol, 'lua': lua, 'aplicar': aplicar, 'brilho': brilho, 'dicas': dicas,
 'sino': sino, 'ondas': ondas, 'mic': mic, 'teclado': teclado, 'camera': camera, 'cal': cal, 'calcheck': calcheck,
 'despertador': despertador, 'lupa': lupa, 'raiox': lambda: lupa(True), 'partilha': partilha, 'trofeu': trofeu,
 'engrenagem': engrenagem, 'medidor': medidor, 'prancheta': prancheta, 'paleta': paleta, 'pino': pino, 'olho': olho,
 'olho_off': olho_off, 'escudo': escudo, 'vibrar': vibrar, 'doc_baixa': doc_baixa, 'termos': lambda: folha(True),
 'doc': lambda: folha(False), 'doc_linhas': doc_linhas, 'sair': sair, 'lixo': lixo, 'sliders': sliders, 'historico': historico,
 'organizar': organizar, 'linhas': linhas, 'destaques': destaques, 'moedas': moedas, 'bandeira': bandeira, 'raio': raio,
 'nascer': nascer, 'ampulheta': ampulheta, 'predio': predio, 'globo': globo, 'familia': familia, 'capelo': capelo,
 'guarda_chuva': guarda_chuva, 'aliancas': aliancas, 'pasta': pasta,
 'estrela_mais': estrela_mais, 'menos': menos, 'copiar': copiar, 'joinha': joinha, 'joinha_b': lambda: joinha(True), 'som': som, 'compor': compor,
 'contraste': contraste, 'letras': letras, 'conexao': conexao, 'alerta': alerta, 'info': info, 'duvida': duvida, 'cookie': cookie,
 'banco': banco, 'grade': grade, 'velas': velas, 'sync': sync, 'apagar': apagar, 'aberto': aberto, 'whats': whats, 'tabela': tabela,
 'lida': lida, 'menu': texto_ab, 'seta_d': lambda: seta(90), 'ponto': lambda: (circ(12, 12, 4.6), None),
}
# índice em atual.json (inventário do código de hoje) -> desenho. Fora: barra (0-6), rosto (58-59), radio do tema (76), painel adm (116-125)
M = {7: 'voltar', 8: 'gasto', 9: 'entrada', 10: 'alvo', 11: 'moeda', 12: 'pizza', 13: 'sol', 14: 'aplicar', 15: 'ordem', 16: 'brilho',
 17: 'sino', 18: 'ondas', 19: 'hamburguer', 20: 'mercado', 21: 'sofa', 22: 'carro', 23: 'saude', 24: 'pipoca', 25: 'sacola',
 26: 'recibo', 27: 'livro', 28: 'pessoa', 29: 'coracao', 30: 'pata', 31: 'mala', 32: 'celular', 33: 'tv', 34: 'halter',
 35: 'presente', 36: 'outros', 37: 'saco', 38: 'vale', 39: 'cartao', 40: 'notebook', 41: 'loja', 42: 'chave', 43: 'tendencia',
 44: 'estrela', 45: 'pix', 46: 'camera', 47: 'importar', 48: 'cal', 49: 'raiox', 50: 'play', 51: 'partilha', 52: 'trofeu',
 53: 'engrenagem', 54: 'mic', 55: 'teclado', 56: 'pausa', 57: 'medidor', 60: 'prancheta', 61: 'calcheck', 62: 'resumo',
 63: 'dicas', 64: 'paleta', 65: 'pino', 66: 'balao', 67: 'olho', 68: 'escudo', 69: 'vibrar', 70: 'doc_baixa', 71: 'termos',
 72: 'sair', 73: 'lixo', 74: 'lua', 75: 'check', 77: 'doc', 78: 'cadeado', 79: 'cartao', 80: 'carteira', 81: 'despertador',
 82: 'bandeira', 83: 'lupa', 84: 'nascer', 85: 'ampulheta', 86: 'predio', 87: 'globo', 88: 'familia', 89: 'capelo',
 90: 'guarda_chuva', 91: 'aliancas', 92: 'pasta', 93: 'bandeira', 94: 'diagonal', 95: 'casa', 96: 'rendas', 97: 'barras',
 98: 'pessoas', 99: 'relatorio', 100: 'pontos', 101: 'chev', 102: 'down', 103: 'mais', 104: 'x', 105: 'conversa',
 106: 'conta', 107: 'up', 108: 'lapis', 109: 'check', 110: 'envelope', 111: 'telefone', 112: 'olho_off', 113: 'sliders',
 114: 'historico', 115: 'expandir', 126: 'moeda', 127: 'rendas', 128: 'cartao', 129: 'organizar', 130: 'tendencia',
 131: 'medidor', 132: 'barras', 133: 'doc_linhas', 134: 'pizza', 135: 'linhas', 136: 'destaques', 137: 'balao', 138: 'alvo',
 139: 'moedas', 140: 'sino', 141: 'raio', 142: 'historico', 143: 'alca'}

# ---------- saída SVG ----------
def num(v):
    s = ('%.1f' % v).rstrip('0').rstrip('.')
    s = s.replace('-0.', '-.') if s.startswith('-0.') else (s[1:] if s.startswith('0.') else s)
    return '0' if s in ('-0', '') else s
def anel(coords):
    pts = [(round(x, 1), round(y, 1)) for x, y in coords[:-1]]
    out, (px, py) = ['M' + num(pts[0][0]) + ' ' + num(pts[0][1])], pts[0]
    seq = []
    for x, y in pts[1:]:
        dx, dy = round(x - px, 1), round(y - py, 1)
        if dx == 0 and dy == 0: continue
        seq.append(num(dx) + ('' if num(dy).startswith('-') else ' ') + num(dy)); px, py = x, y
    s = 'l' + ' '.join(seq) + 'z' if seq else 'z'
    return out[0] + re.sub(r' (?=-)', '', s)
def d(g):
    if g is None or g.is_empty: return ''
    g = g.simplify(.04)
    ps = [g] if g.geom_type == 'Polygon' else [p for p in g.geoms if p.geom_type == 'Polygon']
    return ''.join(anel(p.exterior.coords) + ''.join(anel(i.coords) for i in p.interiors) for p in ps if p.area > .05)
def svg(nome):
    b, s = N[nome]()
    out = '<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="%s"/>' % d(b)
    if s is not None and not s.is_empty: out += '<path fill-opacity="%s" d="%s"/>' % (CLARO, d(s))
    return out + '</g>'

FILES = lambda: sorted(glob.glob(os.path.join(ROOT, 'src/app/*.js')) + glob.glob(os.path.join(ROOT, 'src/comum/*.js')) + glob.glob(os.path.join(ROOT, 'src/assistente/*.js')) + glob.glob(os.path.join(ROOT, 'src/saas/*.js')))
ATUAL = lambda: json.load(open(os.path.join(D, 'atual.json'), encoding='utf-8'))

def prancha(out):
    at = ATUAL(); sv = lambda x: '<svg viewBox="0 0 24 24">%s</svg>' % x
    nomes = sorted(set(M.values()), key=list(M.values()).index)
    velho = {}
    for i, n in M.items(): velho.setdefault(n, at[i][0])
    cards = ''.join('<div class="c"><div class="p"><i>%s</i><span>→</span><i class="n">%s</i></div><b>%s</b></div>' % (sv(velho[n]), sv(svg(n)), n) for n in nomes)
    todos = ''.join('<i>%s</i>' % sv(svg(n)) for n in nomes)
    css = """body{margin:0;font-family:-apple-system,'SF Pro Text',Inter,sans-serif;color:#fff;background:linear-gradient(160deg,#1F3BFF 0%,#1530C8 40%,#0A1450 100%);min-height:100vh;padding:20px 16px}
h1{margin:0 0 14px;font-size:22px}h2{font-size:15px;margin:22px 0 10px;opacity:.85}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}
.c{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);border-radius:16px;padding:10px 6px;display:flex;flex-direction:column;align-items:center}
.p{display:flex;align-items:center;gap:4px;margin-bottom:4px}.p span{opacity:.5;font-size:11px}.p i{width:40px;height:40px;border-radius:12px;display:grid;place-items:center}.p i:first-child{opacity:.45}.p i.n{background:rgba(255,255,255,.16)}
.p i.n svg{width:28px;height:28px}svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}b{font-size:11px;font-weight:600;opacity:.8}
.claro{background:#fff;color:#1F3BFF;border-radius:20px;padding:14px;display:flex;flex-wrap:wrap;gap:12px}.claro svg{width:26px;height:26px}
.esc{background:#0b0f1e;color:#fff;border-radius:20px;padding:14px;display:flex;flex-wrap:wrap;gap:12px;margin-top:10px}.esc svg{width:20px;height:20px}"""
    open(out, 'w', encoding='utf-8').write('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ícones dois tons</title><style>%s</style><h1>Ícones do Cifrão em dois tons</h1><div class="g">%s</div><h2>Cartão claro (26px)</h2><div class="claro">%s</div><h2>Escuro pequeno (20px)</h2><div class="esc">%s</div>' % (css, cards, todos, todos))
    print('prancha:', out, len(nomes), 'desenhos')

def app():
    at = ATUAL(); tot = 0
    troca = {at[i][0]: svg(n) for i, n in M.items()}
    for f in FILES():
        raw = open(f, 'rb').read(); crlf = b'\r\n' in raw
        t = raw.decode('utf-8'); t0 = t
        for old, new in troca.items():
            k = "'%s'" % old; tot += t.count(k); t = t.replace(k, "'%s'" % new)
        if t != t0: open(f, 'w', encoding='utf-8', newline='\r\n' if crlf else '\n').write(t.replace('\r\n', '\n'))
    print('trocas:', tot)

# os que o app chama por icn('nome'); nome novo: ponha aqui e rode `python doistons.py icones`
APP = """sliders estrela_mais menos copiar joinha joinha_b som partilha compor pontos historico medidor sino tendencia trofeu alerta lupa camera
 cartao alvo velas pessoas grade brilho contraste letras lixo x check lida voltar chev down up gasto entrada seta_d diagonal ponto lapis
 aberto apagar cadeado raio conexao duvida whats cookie casa familia info pausa pizza moeda importar balao estrela relatorio notebook
 carteira bandeira escudo celular chave globo rendas doc_baixa doc sync banco cal menu paleta doc_linhas barras tabela""".split()
def icones():
    linhas = ["  %s: '%s'," % (n, svg(n)) for n in APP]
    open(os.path.join(ROOT, 'src/comum/icones.js'), 'w', encoding='utf-8', newline='\n').write(
        "/* Ícones do app em dois tons (corpo cheio e uma peça mais clara). Gerado por `python docs/icones/doistons.py icones`: não editar à mão.\n"
        "   Uso: icn('lupa') ou icn('chev', 'minha-classe'). Ícone novo entra aqui, nunca em traço fino. */\n'use strict';\nconst ICN = {\n"
        + '\n'.join(linhas) + "\n};\nconst icn = (nome, cls) => `<svg class=\"icn${cls ? ' ' + cls : ''}\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">${ICN[nome]}</svg>`;\n")
    print('icones.js:', len(APP))

if __name__ == '__main__':
    if sys.argv[1] == 'icones': icones(); sys.exit()
    assert all(n in N for n in M.values())
    prancha(sys.argv[2]) if sys.argv[1] == 'prancha' else app()
