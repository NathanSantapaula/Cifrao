# Prancha de variações de DESENHO (forma e construção), todas no acabamento "vidro esculpido".
# Uso: python desenhos.py -> escreve desenhos.html ao lado
import os, sys, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gerar import ICONS, L, G, C, R, DOT
from aplicar import N
D = os.path.dirname(os.path.abspath(__file__))

def RP(x, y, w, h, r):  # retângulo arredondado como subpath (para recortes evenodd)
    return 'M%s %sh%sa%s %s 0 0 1 %s %sv%sa%s %s 0 0 1 -%s %sh-%sa%s %s 0 0 1 -%s -%sv-%sa%s %s 0 0 1 %s -%sz' % tuple(N(v) for v in (
        x + r, y, w - 2 * r, r, r, r, r, h - 2 * r, r, r, r, r, w - 2 * r, r, r, r, r, h - 2 * r, r, r, r, r))
def CP(cx, cy, r):  # círculo como subpath
    return 'M%s %sa%s %s 0 1 0 %s 0a%s %s 0 1 0 -%s 0z' % tuple(N(v) for v in (cx - r, cy, r, r, 2 * r, r, r, 2 * r))
GE = lambda d: {"type": "path", "d": d, "tone": "glass", "paint": "fill", "fillRule": "evenodd"}
both = lambda s: [G(s), s]

# A. Camadas de vidro: cada ícone são duas peças de vidro sobrepostas; onde cruzam, o vidro fica mais denso
CAM = {
 'geral': both(R(3.5, 3.5, 10.5, 10.5, 3)) + both(R(10, 10, 10.5, 10.5, 3)),
 'inv': both(R(3.5, 12.5, 6, 8, 2)) + both(R(9, 8.5, 6, 12, 2)) + both(R(14.5, 3.5, 6, 17, 2)),
 'cat-comida': both(C(12, 9, 5.5)) + both(L("M3.5 12.5h17c0 4.4-3.8 8-8.5 8s-8.5-3.6-8.5-8z")),
 'cat-casa': both(L("M12 3.5 20.5 11h-17z")) + both(R(5.5, 9, 13, 11.5, 2.5)) + [L("M10.5 20.5v-4h3v4")],
 'cat-carro': both(L("M6.5 11.5 8.5 6.5h7l2 5z")) + both(R(3.5, 10.5, 17, 6.5, 2.5)) + both(C(7.5, 18.5, 2)) + both(C(16.5, 18.5, 2)),
 'cat-saude': both(R(9, 3.5, 6, 17, 3)) + both(R(3.5, 9, 17, 6, 3)),
 'ren-salario': both(R(6, 4, 15, 10, 2.5)) + both(R(3, 9.5, 15, 10, 2.5)) + [C(10.5, 14.5, 2.2)],
 'ren-invest': both(L("M12 14c0-4-2.6-6.8-7.5-7 0 4.4 2.8 7 7.5 7z")) + both(L("M12 12c0-4.2 2.8-7.2 7.5-7.5 0 4.6-2.8 7.5-7.5 7.5z")) + [L("M12 20.5V11M8 20.5h8")],
}

# B. Silhueta vazada: uma peça sólida de vidro com os detalhes recortados (como um objeto cortado a laser)
SIL = {
 'geral': [GE(RP(3, 3, 18, 18, 5.5) + RP(6.5, 6.5, 4.5, 4.5, 1.5) + RP(13, 6.5, 4.5, 4.5, 1.5) + RP(6.5, 13, 4.5, 4.5, 1.5) + CP(15.25, 15.25, 2.25)), R(3, 3, 18, 18, 5.5)],
 'inv': [GE("M3.5 20.5V14h5.5V9.5h5.5V3.5h5.5v17z" + CP(17.25, 7.5, 1.5)), L("M3.5 20.5V14h5.5V9.5h5.5V3.5h5.5v17z")],
 'cat-comida': [GE("M4.5 17a7.5 7.5 0 0 1 15 0z"), L("M4.5 17a7.5 7.5 0 0 1 15 0zM3 17h18M12 9.5V8"), DOT(12, 6.8, 1.4), L("M8 13.5a4.5 4.5 0 0 1 2.5-2.6")],
 'cat-casa': [GE("M3.5 11.5 12 4l8.5 7.5V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19z" + RP(10, 14.5, 4, 6, 1.2) + CP(12, 10.5, 1.6)), L("M3.5 11.5 12 4l8.5 7.5V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19z")],
 'cat-carro': [GE("M3 16.5v-3c0-1 .7-1.8 1.7-2l2.3-.5 2.3-3.2c.4-.5 1-.8 1.6-.8h3.4c.6 0 1.2.3 1.5.8l2.2 3.2 1.3.3c.9.2 1.7 1 1.7 2v3.2z" + "M10.3 8.7h3.4l1.6 2.3H8.7z"), L("M3 16.5v-3c0-1 .7-1.8 1.7-2l2.3-.5 2.3-3.2c.4-.5 1-.8 1.6-.8h3.4c.6 0 1.2.3 1.5.8l2.2 3.2 1.3.3c.9.2 1.7 1 1.7 2v3.2z")] + both(C(7.5, 17, 2.2)) + both(C(16.5, 17, 2.2)),
 'cat-saude': both(L("M5.03 14.03 14.03 5.03A3.5 3.5 0 0 1 18.97 9.97L9.97 18.97A3.5 3.5 0 0 1 5.03 14.03z")) + [G(L("M5.03 14.03 9.53 9.53 14.47 14.47 9.97 18.97A3.5 3.5 0 0 1 5.03 14.03z")), L("M9.53 9.53 14.47 14.47")],
 'ren-salario': [GE(RP(3, 6, 18, 12, 3) + CP(12, 12, 2.8) + CP(6.5, 12, 1) + CP(17.5, 12, 1)), R(3, 6, 18, 12, 3)],
 'ren-invest': both(C(9, 15.5, 5)) + [L("M9 13.5v4")] + [L("M15.5 13V8.5")] + both(L("M15.5 9.5c0-3 1.9-5 5-5.2 0 3.2-1.9 5.2-5 5.2z")),
}

# C. Inflado: formas gordinhas e redondas, amigáveis, como objetos de vidro soprado
INF = {
 'geral': both(C(7.5, 7.5, 4)) + both(C(16.5, 7.5, 4)) + both(C(7.5, 16.5, 4)) + [C(16.5, 16.5, 4)],
 'inv': both(R(3.5, 13, 4.6, 7.5, 2.3)) + both(R(9.7, 9, 4.6, 11.5, 2.3)) + both(R(15.9, 4, 4.6, 16.5, 2.3)),
 'cat-comida': both(L("M4.5 10C4.5 6.5 8 4 12 4s7.5 2.5 7.5 6z")) + [R(3.5, 12, 17, 2.8, 1.4)] + both(L("M4.5 16.8h15v1.2a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 18z")),
 'cat-casa': both(L("M4 11.2c0-.8.4-1.5 1-2l5.5-4.3a2.4 2.4 0 0 1 3 0L19 9.2c.6.5 1 1.2 1 2V18a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18z")) + [R(10, 14, 4, 6.5, 2)],
 'cat-carro': both(L("M3.5 16v-2.5a3 3 0 0 1 3-3h.4l2-3.3A2.5 2.5 0 0 1 11 6h2.8a2.5 2.5 0 0 1 2.1 1.2l2 3.3h.6a2 2 0 0 1 2 2V16z")) + both(C(7.5, 17, 2.6)) + both(C(16.5, 17, 2.6)),
 'cat-saude': both(L("M12 20.5C5.5 15.2 3 11.6 3 8.4A4.4 4.4 0 0 1 7.4 4c1.9 0 3.6 1.1 4.6 2.7C13 5.1 14.7 4 16.6 4A4.4 4.4 0 0 1 21 8.4c0 3.2-2.5 6.8-9 12.1z")) + [L("M12 9v5M9.5 11.5h5")],
 'ren-salario': both(L("M10.5 7.5C6.5 9 4.5 12.5 4.5 15.5c0 3 2.5 5 7.5 5s7.5-2 7.5-5c0-3-2-6.5-6-8z")) + both(L("M9 3.5h6l-1.5 4h-3z")) + [L("M13.5 12.4c-.3-.6-.9-.9-1.6-.9-.9 0-1.6.5-1.6 1.2 0 1.6 3.3.8 3.3 2.5 0 .7-.7 1.2-1.7 1.2-.8 0-1.4-.4-1.7-1M12 10.5v.9M12 16.5v.9")],
 'ren-invest': both(L("M7 14h10l-1.2 6.5H8.2z")) + both(L("M12 13.5c0-3.4-2.2-5.6-6-5.8 0 3.6 2.2 5.8 6 5.8z")) + both(L("M12 12c0-3.6 2.4-6.2 6-6.5 0 3.8-2.4 6.5-6 6.5z")) + [L("M12 14v-2")],
}

# D. Disco de vidro: o traço de hoje, mais um disco de vidro deslocado atrás de todo ícone (a assinatura do Cifrão)
def disco(k):
    return [G(C(14.5, 14.5, 6.5))] + [s for s in ICONS[k][2] if s.get('tone') != 'glass']
DIS = {k: disco(k) for k in CAM}

AMOSTRA = ['geral', 'inv', 'cat-comida', 'cat-casa', 'cat-carro', 'cat-saude', 'ren-salario', 'ren-invest']
uid = [0]
def vidro(shapes):  # acabamento escolhido: vidro com gradiente e brilho na borda, traço branco 1.5
    uid[0] += 1; i = 'v%d' % uid[0]
    defs = ('<linearGradient id="%s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity=".16"/></linearGradient>'
            '<linearGradient id="%ss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>') % (i, i)
    out = ''
    for s in shapes:
        t = s['type']; a = {'path': ['d'], 'circle': ['cx', 'cy', 'r'], 'rect': ['x', 'y', 'width', 'height', 'rx']}[t]
        at = ' '.join('%s="%s"' % (k, s[k] if k == 'd' else N(s[k])) for k in a if k in s)
        if s.get('fillRule'): at += ' fill-rule="evenodd"'
        if s.get('tone') == 'glass': out += '<%s %s fill="url(#%s)" stroke="url(#%ss)" stroke-width=".6"/>' % (t, at, i, i)
        elif s.get('paint') == 'fill': out += '<%s %s fill="#fff"/>' % (t, at)
        else: out += '<%s %s fill="none" stroke="#fff" stroke-width="1.5"/>' % (t, at)
    return '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><defs>%s</defs>%s</svg>' % (defs, out)

VARS = [('A', 'Camadas de vidro', 'Duas peças de vidro sobrepostas; onde cruzam, o vidro fica mais denso. Elegante e bem "Cifrão".', CAM),
        ('B', 'Silhueta vazada', 'Uma peça sólida de vidro com os detalhes recortados, como corte a laser. Moderno, tipo SF Symbols cheio.', SIL),
        ('C', 'Inflado', 'Formas gordinhas e redondas, como vidro soprado. Amigável, divertido, com metáforas próprias (hambúrguer, saco de dinheiro, vaso).', INF),
        ('D', 'Disco de vidro', 'O traço de hoje mais um disco de vidro deslocado atrás de todos: uma assinatura visual repetida em todo o app.', DIS)]

def main():
    rows = ''
    for n, nome, desc, V in VARS:
        rows += '<section><header><span class="num">%s</span><div><h2>%s</h2><p>%s</p></div></header><div class="row">%s</div><div class="mini">%s</div></section>' % (
            n, nome, desc, ''.join('<div class="i"><i>%s</i><small>%s</small></div>' % (vidro(V[k]), html.escape(ICONS[k][0])) for k in AMOSTRA),
            ''.join('<b>%s</b>' % vidro(V[k]) for k in AMOSTRA))
    css = """*{box-sizing:border-box}body{margin:0;font-family:-apple-system,'SF Pro Display',Inter,sans-serif;color:#fff;background:linear-gradient(160deg,#1F3BFF 0%,#1530C8 45%,#0A1450 100%);min-height:100vh;padding:28px 20px}
h1{margin:0 0 4px;font-size:28px;letter-spacing:-.6px}p.s{margin:0 0 22px;opacity:.75;font-size:14px}
section{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(16px);border-radius:24px;padding:18px;margin-bottom:14px;box-shadow:inset 0 1px 0 rgba(255,255,255,.2)}
header{display:flex;gap:12px;align-items:center;margin-bottom:14px}.num{width:34px;height:34px;flex:none;border-radius:50%;display:grid;place-items:center;background:#fff;color:#1F3BFF;font-weight:800}
h2{margin:0;font-size:18px;letter-spacing:-.3px}header p{margin:2px 0 0;font-size:13px;opacity:.72}
.row{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:10px}
.i{display:flex;flex-direction:column;align-items:center;gap:6px}.i i{width:68px;height:68px;display:grid;place-items:center;border-radius:20px;background:rgba(255,255,255,.1)}
.i svg{width:38px;height:38px}small{font-size:11.5px;opacity:.8}
.mini{display:flex;flex-wrap:wrap;gap:14px;margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,.14)}.mini svg{width:22px;height:22px}"""
    out = os.path.join(D, 'desenhos.html')
    open(out, 'w', encoding='utf-8').write('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Desenhos de ícone</title><style>%s</style><h1>Ícones do Cifrão: 4 jeitos de desenhar</h1><p class="s">Todos no acabamento vidro esculpido. Em cima, grande; embaixo, no tamanho real do app (22 px).</p>%s' % (css, rows))
    print(out)

if __name__ == '__main__':
    main()
