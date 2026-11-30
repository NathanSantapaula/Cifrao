# Leva os ícones de gerar.py para o app. Uso: python aplicar.py prancha <saida.html> | python aplicar.py app
# O traço herda stroke/currentColor do CSS do app; o vidro vira fill="currentColor" translúcido sem traço.
import re, sys, os, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gerar import ICONS
ROOT = os.environ.get('CIFRAO_ROOT') or os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
UI, APP = os.path.join(ROOT, 'src/comum/ui.js'), os.path.join(ROOT, 'src/app/app.js')
N = lambda v: ('%g' % v).replace('0.', '.') if 0 < v < 1 else '%g' % v

def el(s):
    t = s['type']; a = {'path': ['d'], 'circle': ['cx', 'cy', 'r'], 'rect': ['x', 'y', 'width', 'height', 'rx']}[t]
    at = ' '.join('%s="%s"' % (k, s[k] if k == 'd' else N(s[k])) for k in a if k in s)
    if s.get('tone') == 'glass': at += ' fill="currentColor" stroke="none" mask="url(#cf-vidro)"'  # máscara definida em VIDRO_DEFS
    elif s.get('paint') == 'fill': at += ' fill="currentColor" stroke="none"'
    return '<%s %s/>' % (t, at)
# vidro esculpido: gradiente como máscara (e não como fill) para seguir o currentColor de cada lugar do app
VIDRO_DEFS = ('<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="cf-vidro-g" x1="0" y1="0" x2="0" y2="1">'
              '<stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity=".14"/></linearGradient>'
              '<mask id="cf-vidro" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="url(#cf-vidro-g)"/></mask></defs></svg>')  # no grid 24 inteiro: objectBoundingBox não pegou no Chrome
svgd = lambda k: ''.join(el(s) for s in ICONS[k][2])

def blocos():  # [(arquivo, objeto, chave_no_app, chave_em_gerar)]
    out = [(UI, 'I', k, k) for k in ['geral', 'rendas', 'despesas', 'inv', 'pro', 'cart', 'clientes', 'relatorio', 'mais', 'chat', 'lock', 'user', 'edit', 'mail', 'tel']]
    for k in ['comida', 'mercado', 'casa', 'carro', 'saude', 'lazer', 'compras', 'contas', 'educacao', 'pessoal', 'coracao', 'pet', 'viagem', 'tech', 'assin', 'esporte', 'presente', 'outros']:
        out.append((APP, 'BAS_CAT_IC', k, k if k in ('presente', 'outros') else 'cat-' + k))
    for k in ['salario', 'vale', 'cartao', 'freela', 'negocio', 'aluguel', 'invest', 'bonus', 'pix', 'presente', 'outros']:
        out.append((APP, 'BAS_REN_IC', k, k if k in ('presente', 'outros') else 'ren-' + k))
    return out

def bloco(txt, obj):  # trecho do objeto no fonte
    i = txt.index('const %s = {' % obj); j = txt.index('\n};', i); return i, j

def atual(txt, obj, k):
    i, j = bloco(txt, obj); seg = txt[i:j]
    m = re.search(r"\n  %s: (?:ic\('|\['[^']*', ')(.*?)'\)?\]?,\n" % re.escape(k), seg + '\n')
    return m.group(1)

def prancha(out):
    src = {UI: open(UI, encoding='utf-8').read(), APP: open(APP, encoding='utf-8').read()}
    g = {}
    for f, obj, k, nk in blocos(): g.setdefault(obj, []).append((k, ICONS[nk][0], atual(src[f], obj, k), svgd(nk)))
    sv = lambda d: '<svg viewBox="0 0 24 24">%s</svg>' % d
    sec = ''
    for obj, tit in [('I', 'Telas e ações (I)'), ('BAS_CAT_IC', 'Categorias de gasto (BAS_CAT_IC)'), ('BAS_REN_IC', 'Fontes de entrada (BAS_REN_IC)')]:
        cards = ''.join('<div class="c"><div class="p"><i>%s</i><span>→</span><i class="n">%s</i></div><b>%s</b><small>%s</small></div>' % (sv(a), sv(n), html.escape(lb), k) for k, lb, a, n in g[obj])
        sec += '<h2>%s</h2><div class="g">%s</div>' % (tit, cards)
    css = """body{margin:0;font-family:-apple-system,'SF Pro Text',Inter,sans-serif;color:#fff;background:linear-gradient(160deg,#1F3BFF 0%,#1530C8 40%,#0A1450 100%);min-height:100vh;padding:28px 24px}
h1{margin:0 0 4px;font-size:26px;letter-spacing:-.5px}p.s{margin:0 0 18px;opacity:.75;font-size:14px}h2{font-size:15px;font-weight:650;opacity:.85;margin:26px 0 10px}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.c{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(14px);border-radius:18px;padding:12px;display:flex;flex-direction:column;align-items:center;gap:2px}
.p{display:flex;align-items:center;gap:8px;margin-bottom:6px}.p span{opacity:.5;font-size:13px}
.p i{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:rgba(255,255,255,.08);opacity:.55}.p i.n{opacity:1;background:rgba(255,255,255,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.35)}
svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
b{font-size:13px}small{font-size:11px;opacity:.6;font-family:ui-monospace,monospace}
.claro{margin-top:30px;background:#fff;color:#0B1A66;border-radius:22px;padding:16px;display:flex;flex-wrap:wrap;gap:14px}.claro i{color:#1F3BFF}.claro svg{width:22px;height:22px}"""
    todos = ''.join('<i>%s</i>' % sv(svgd(nk)) for _, _, _, nk in blocos())
    open(out, 'w', encoding='utf-8').write('<!doctype html><meta charset="utf-8"><title>Ícones Cifrão: atual × novo</title><style>%s</style>%s<h1>Ícones do Cifrão: atual → novo</h1><p class="s">Esquerda: hoje (apagado). Direita: novo, desenho Inflado em vidro esculpido. Mesmas chaves.</p>%s<h2>Os novos num cartão claro</h2><div class="claro">%s</div>' % (css, VIDRO_DEFS, sec, todos))
    print('prancha:', out)

def aplicar():
    src = {UI: open(UI, encoding='utf-8').read(), APP: open(APP, encoding='utf-8').read()}
    for f, obj, k, nk in blocos():
        txt = src[f]; i, j = bloco(txt, obj); seg = txt[i:j] + '\n'
        velho = atual(txt, obj, k); novo = svgd(nk)
        a = "\n  %s: " % k; p = seg.index(a); q = seg.index('\n', p + 1)
        linha = seg[p:q]; assert linha.count(velho) == 1, (obj, k)
        seg = seg[:p] + linha.replace(velho, novo) + seg[q:]
        src[f] = txt[:i] + seg[:-1] + txt[j:]
    for f, t in src.items(): open(f, 'w', encoding='utf-8', newline='\r\n').write(t)  # os fontes do app são CRLF
    print('aplicado:', len(blocos()), 'ícones')

if __name__ == '__main__':
    prancha(sys.argv[2]) if sys.argv[1] == 'prancha' else aplicar()
