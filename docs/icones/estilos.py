# Prancha de variações de estilo: os mesmos 8 ícones em 5 tratamentos, para escolher um.
# Uso: python estilos.py  -> escreve estilos.html ao lado
import os, sys, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gerar import ICONS
from aplicar import N
D = os.path.dirname(os.path.abspath(__file__))
AMOSTRA = ['geral', 'inv', 'cat-comida', 'cat-casa', 'cat-carro', 'cat-saude', 'ren-salario', 'ren-invest']
uid = [0]

def geo(s):
    t = s['type']; a = {'path': ['d'], 'circle': ['cx', 'cy', 'r'], 'rect': ['x', 'y', 'width', 'height', 'rx']}[t]
    return t, ' '.join('%s="%s"' % (k, s[k] if k == 'd' else N(s[k])) for k in a if k in s)

def partes(k):
    g, l, d = [], [], []
    for s in ICONS[k][2]:
        t, a = geo(s)
        (g if s.get('tone') == 'glass' else d if s.get('paint') == 'fill' else l).append('<%s %s' % (t, a))
    return g, l, d

def svg(body, defs=''):
    return '<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><defs>%s</defs>%s</svg>' % (defs, body)

def grad(i, a, b, x2='0', y2='1'):
    return '<linearGradient id="%s" x1="0" y1="0" x2="%s" y2="%s"><stop offset="0" stop-color="%s"/><stop offset="1" stop-color="%s"/></linearGradient>' % (i, x2, y2, a, b)

# 1. Vidro esculpido: corpo em vidro com gradiente e brilho, traço branco fino por cima
def vidro(k):
    uid[0] += 1; i = 'v%d' % uid[0]; g, l, d = partes(k)
    defs = grad(i, 'rgba(255,255,255,.95)', 'rgba(255,255,255,.18)') + grad(i + 's', 'rgba(255,255,255,.9)', 'rgba(255,255,255,0)')
    b = ''.join('%s fill="url(#%s)" stroke="url(#%ss)" stroke-width=".6"/>' % (x, i, i) for x in g)
    b += ''.join('%s stroke="#fff" stroke-width="1.5"/>' % x for x in l) + ''.join('%s fill="#fff"/>' % x for x in d)
    return svg(b, defs)

# 2. Ficha: cada ícone numa ficha (squircle) em gradiente da marca com aro e reflexo, glifo branco
def ficha(k):
    uid[0] += 1; i = 'f%d' % uid[0]; g, l, d = partes(k)
    defs = grad(i, '#4D66FF', '#0A1450') + grad(i + 'r', 'rgba(255,255,255,.7)', 'rgba(255,255,255,.05)')
    b = ''.join('%s fill="rgba(255,255,255,.28)"/>' % x for x in g) + ''.join('%s stroke="#fff" stroke-width="1.7"/>' % x for x in l) + ''.join('%s fill="#fff"/>' % x for x in d)
    return '<span class="tile"><svg viewBox="0 0 40 40"><defs>%s</defs><rect x="1" y="1" width="38" height="38" rx="12" fill="url(#%s)" stroke="url(#%sr)" stroke-width="1"/><path d="M6 8a6 6 0 0 1 6-5h16a6 6 0 0 1 6 5c-8 3-20 3-28 0z" fill="rgba(255,255,255,.14)"/><g transform="translate(8 8) scale(1)" fill="none" stroke-linecap="round" stroke-linejoin="round">%s</g></svg></span>' % (defs, i, i, b)

# 3. Duotone encorpado: massa cheia a 45% + traço grosso 2.2, mais peso e presença
def duo(k):
    g, l, d = partes(k)
    b = ''.join('%s fill="currentColor" opacity=".42"/>' % x for x in g) + ''.join('%s stroke="currentColor" stroke-width="2.2"/>' % x for x in l) + ''.join('%s fill="currentColor"/>' % x for x in d)
    return svg(b)

# 4. Linha + ouro: traço fino branco e UM detalhe em ouro (o toque de dinheiro/premium)
def ouro(k):
    uid[0] += 1; i = 'o%d' % uid[0]; g, l, d = partes(k)
    defs = grad(i, '#FFE7A3', '#E0A93B')
    b = ''.join('%s fill="url(#%s)"/>' % (x, i) for x in g) + ''.join('%s stroke="currentColor" stroke-width="1.4"/>' % x for x in l) + ''.join('%s fill="currentColor"/>' % x for x in d)
    return svg(b, defs)

# 5. Neon suave: traço com gradiente branco→ciano e brilho, vidro azul claro
def neon(k):
    uid[0] += 1; i = 'n%d' % uid[0]; g, l, d = partes(k)
    defs = grad(i, '#FFFFFF', '#7FE3FF', '1', '1') + '<filter id="%sb" x="-30%%" y="-30%%" width="160%%" height="160%%"><feGaussianBlur stdDeviation=".9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' % i
    b = ''.join('%s fill="#7FE3FF" opacity=".18"/>' % x for x in g) + '<g filter="url(#%sb)">%s%s</g>' % (i, ''.join('%s stroke="url(#%s)" stroke-width="1.6"/>' % (x, i) for x in l), ''.join('%s fill="#7FE3FF"/>' % x for x in d))
    return svg(b, defs)

ESTILOS = [('1', 'Vidro esculpido', 'Corpo em vidro com gradiente e brilho, traço fino por cima. Mais fiel à marca, ar de iOS.', vidro),
           ('2', 'Ficha', 'Cada ícone vira uma ficha azul com aro e reflexo, como uma moeda. Muita personalidade; ocupa mais espaço.', ficha),
           ('3', 'Duotone encorpado', 'Massa cheia + traço grosso. Forte e legível em tamanho pequeno, menos delicado.', duo),
           ('4', 'Linha + ouro', 'Traço fino e um único detalhe em ouro. Ar de banco privado, bem premium.', ouro),
           ('5', 'Neon suave', 'Traço em gradiente branco→ciano com brilho. Moderno, tecnológico.', neon)]

def main():
    rows = ''
    for n, nome, desc, f in ESTILOS:
        az = ''.join('<div class="i"><i>%s</i><small>%s</small></div>' % (f(k), html.escape(ICONS[k][0])) for k in AMOSTRA)
        rows += '<section><header><span class="num">%s</span><div><h2>%s</h2><p>%s</p></div></header><div class="row">%s</div></section>' % (n, nome, desc, az)
    css = """*{box-sizing:border-box}body{margin:0;font-family:-apple-system,'SF Pro Display',Inter,sans-serif;color:#fff;background:linear-gradient(160deg,#1F3BFF 0%,#1530C8 45%,#0A1450 100%);min-height:100vh;padding:28px 20px}
h1{margin:0 0 4px;font-size:28px;letter-spacing:-.6px}p.s{margin:0 0 22px;opacity:.75;font-size:14px}
section{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(16px);border-radius:24px;padding:18px;margin-bottom:14px;box-shadow:inset 0 1px 0 rgba(255,255,255,.2)}
header{display:flex;gap:12px;align-items:center;margin-bottom:14px}.num{width:34px;height:34px;flex:none;border-radius:50%;display:grid;place-items:center;background:#fff;color:#1F3BFF;font-weight:800}
h2{margin:0;font-size:18px;letter-spacing:-.3px}header p{margin:2px 0 0;font-size:13px;opacity:.72}
.row{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:10px}
.i{display:flex;flex-direction:column;align-items:center;gap:6px}.i i{width:64px;height:64px;display:grid;place-items:center;border-radius:20px;background:rgba(255,255,255,.1);color:#fff}
.i svg{width:32px;height:32px}.tile svg{width:52px;height:52px;filter:drop-shadow(0 6px 10px rgba(0,0,30,.35))}.i i:has(.tile){background:none}
small{font-size:11.5px;opacity:.8}"""
    out = os.path.join(D, 'estilos.html')
    open(out, 'w', encoding='utf-8').write('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Estilos de ícone</title><style>%s</style><h1>Ícones do Cifrão: 5 estilos</h1><p class="s">Os mesmos 8 ícones em cada estilo. Escolha um número; o desenho de cada ícone também será refeito no estilo escolhido.</p>%s' % (css, rows))
    print(out)

if __name__ == '__main__':
    main()
