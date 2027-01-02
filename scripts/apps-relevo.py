"""A espessura e a sombra dos logos das conexões, prontas dentro do SVG: assets/img/apps/relevo/<app>.svg.
No iPhone, filtro do CSS numa camada 3D borra o logo e deixa riscos roxos na beirada; aqui o filtro é resolvido ao desenhar a imagem.
Uso: python scripts/apps-relevo.py (logo novo em assets/img/apps? rode de novo)"""
import glob, os, re
AQUI = os.path.join(os.path.dirname(__file__), '..', 'assets', 'img', 'apps')
os.makedirs(os.path.join(AQUI, 'relevo'), exist_ok=True)

def grava(nome, arq, branco=False):
    s = re.sub(r'<\?xml.*?\?>|<!--.*?-->', '', open(arq, encoding='utf-8').read(), flags=re.S).strip()
    x, y, w, h = map(float, re.search(r'viewBox=["\']([^"\']+)', s).group(1).replace(',', ' ').split())
    raiz, resto = re.match(r'<svg[^>]*>', s).group(0), s[re.match(r'<svg[^>]*>', s).end():]
    raiz = re.sub(r'\s(width|height|x|y)="[^"]*"', '', raiz)
    L = max(w, h); T = L * 1.4  # a folga da sombra; no CSS a imagem cresce igual (78.4% = 56% x 1.4)
    raiz = raiz.replace('<svg', f'<svg x="{(T - w) / 2:.2f}" y="{(T - h) / 2:.2f}" width="{w:g}" height="{h:g}"', 1)
    cor = '<feColorMatrix in="SourceGraphic" values="%s 0 0 0 1 0" result="e"/>' % ('0 0 0 0 .68 ' * 3 if branco else '.68 0 0 0 0 0 .68 0 0 0 0 0 .68 0 0')
    open(os.path.join(AQUI, 'relevo', nome + '.svg'), 'w', encoding='utf-8', newline='\n').write(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {T:g} {T:g}"><filter id="r" x="-30%" y="-30%" width="160%" height="170%" color-interpolation-filters="sRGB">{cor}'
        f'<feGaussianBlur in="SourceAlpha" stdDeviation="{L * .05:.2f}"/><feOffset dy="{L * .07:.2f}"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .42 0"/><feMerge><feMergeNode/><feMergeNode in="e"/></feMerge></filter><g filter="url(#r)">{raiz}{resto}</g></svg>\n')

for a in glob.glob(os.path.join(AQUI, '*.svg')):
    n = os.path.basename(a)[:-4]
    if n != 'chatgpt-branco': grava(n, a)
grava('chatgpt-branco', os.path.join(AQUI, 'chatgpt.svg'), True)
