# Uso: python aplicar_extras.py validar | prancha <saida.html> | app
# Troca cada conteúdo antigo de extras.X pelo novo onde ele aparece inteiro: ic('...'), '...' em listas e <svg ...>...</svg>.
import os, sys, json, glob, html, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from extras import X, ENG
from aplicar import el, ROOT
D = os.path.dirname(os.path.abspath(__file__))
FILES = sorted(glob.glob(os.path.join(ROOT, 'src/app/*.js')) + glob.glob(os.path.join(ROOT, 'src/comum/*.js')) + glob.glob(os.path.join(ROOT, 'src/assistente/*.js')) + glob.glob(os.path.join(ROOT, 'src/saas/*.js')))
# engrenagem: o conteúdo antigo é longo, então vem do próprio código (I_ENGRENAGEM)
_src = open(os.path.join(ROOT, 'src/app/app.js'), encoding='utf-8').read()
if "const I_ENGRENAGEM = ic('" in _src:
    i = _src.index("const I_ENGRENAGEM = ic('") + len("const I_ENGRENAGEM = ic('"); X[_src[i:_src.index("')", i)]] = ('Configurações', ENG)
novo = lambda shapes: ''.join(el(s) for s in shapes)
formas = lambda old: ["ic('%s')" % old, "'%s'" % old, '<svg viewBox="0 0 24 24" aria-hidden="true">%s</svg>' % old]

def validar():
    p = os.path.join(D, 'extras.json'); st = json.load(open(os.path.join(D, 'icon-style.json'), encoding='utf-8'))
    json.dump({"package": {"name": "x"}, "framework": "svg", "style": st, "icons": [{"name": 'e%d' % i, "label": v[0], "shapes": v[1]} for i, v in enumerate(X.values())]}, open(p, 'w', encoding='utf-8'), ensure_ascii=False)
    r = subprocess.run([sys.executable, 'E:/skills/generate-icons/scripts/validate.py', p], capture_output=True, text=True)
    nomes = list(X.values()); out = r.stdout + r.stderr
    for i in range(len(nomes) - 1, -1, -1): out = out.replace("'e%d'" % i, "'%s'" % nomes[i][0])
    print(out.strip()[-1500:])
    src = {f: open(f, encoding='utf-8').read() for f in FILES}
    for old, (nome, _) in X.items():
        n = sum(t.count(fm) for t in src.values() for fm in formas(old))
        if not n: print('SEM USO:', nome)

def prancha(out):
    sv = lambda d: '<svg viewBox="0 0 24 24">%s</svg>' % d
    cards = ''.join('<div class="c"><div class="p"><i>%s</i><span>→</span><i class="n">%s</i></div><b>%s</b></div>' % (sv(old), sv(novo(sh)), html.escape(nm)) for old, (nm, sh) in X.items())
    todos = ''.join('<i>%s</i>' % sv(novo(sh)) for _, (nm, sh) in X.items())
    css = open(os.path.join(D, 'prancha.html'), encoding='utf-8').read().split('<style>')[1].split('</style>')[0]
    open(out, 'w', encoding='utf-8').write('<!doctype html><meta charset="utf-8"><title>Ícones Cifrão: segunda leva</title><style>%s</style><h1>Os outros ícones: atual → novo</h1><p class="s">Setas, botões das bolhas, calendário, olho, sino, sonhos e avisos, no mesmo desenho Inflado, só traço.</p><div class="g">%s</div><h2>Num cartão claro</h2><div class="claro">%s</div>' % (css, cards, todos))
    print('prancha:', out)

def app():
    tot = 0
    for f in FILES:
        t = open(f, encoding='utf-8').read(); t0 = t
        for old, (nm, sh) in X.items():
            nw = novo(sh)
            for a, b in zip(formas(old), formas(nw)): tot += t.count(a); t = t.replace(a, b)
        if t != t0: open(f, 'w', encoding='utf-8', newline='\r\n' if b'\r\n' in open(f, 'rb').read() else '\n').write(t)
    print('trocas:', tot)

if __name__ == '__main__':
    {'validar': validar, 'app': app}.get(sys.argv[1], lambda: prancha(sys.argv[2]))()
