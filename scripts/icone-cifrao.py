"""O ícone oficial do Cifrão (imagem do Nathan, 30/12/2026: docs/icones/icone-oficial.webp) em todos os lugares: site, iPhone, Android e a tela de abertura dos dois apps.
A imagem não é redesenhada: só os cantos pretos são preenchidos, porque cada sistema arredonda o seu.
Uso: python scripts/icone-cifrao.py [pasta onde gravar também as versões de divulgação] (precisa de Pillow, numpy e scipy)"""
import glob, json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage
from scipy.sparse import csr_matrix
from scipy.sparse.linalg import spsolve

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
orig = np.asarray(Image.open('docs/icones/icone-oficial.webp').convert('RGB')).astype(float)
n = len(orig)


def cheia():
    """Continua as cores da borda para dentro de cada canto preto (equação de Laplace, sem emenda)."""
    marca, _ = ndimage.label(orig.max(-1) < 110)
    falta = np.isin(marca, [marca[0, 0], marca[0, -1], marca[-1, 0], marca[-1, -1]])
    falta = ndimage.binary_dilation(falta, iterations=7)
    falta[:5] = falta[-5:] = True; falta[:, :5] = falta[:, -5:] = True  # a beirada tem restos da borda preta
    ys, xs = np.nonzero(falta); num = -np.ones((n, n), int); num[ys, xs] = np.arange(len(ys))
    L, C, V, b, grau = [], [], [], np.zeros((len(ys), 3)), np.zeros(len(ys))
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
        y, x = ys + dy, xs + dx; ok = (y >= 0) & (y < n) & (x >= 0) & (x < n); i = np.nonzero(ok)[0]; viz = num[y[ok], x[ok]]; dentro = viz >= 0
        grau[i] += 1; L.append(i[dentro]); C.append(viz[dentro]); V.append(-np.ones(dentro.sum())); b[i[~dentro]] += orig[y[ok][~dentro], x[ok][~dentro]]
    k = np.arange(len(ys)); A = csr_matrix((np.concatenate(V + [grau]), (np.concatenate(L + [k]), np.concatenate(C + [k]))))
    r = orig.copy(); r[ys, xs] = np.stack([spsolve(A, b[:, c]) for c in range(3)], -1)
    return Image.fromarray(r.clip(0, 255).round().astype('uint8'))


def redondo(im, lado, raio=.225):
    m = Image.new('L', (lado * 4, lado * 4)); ImageDraw.Draw(m).rounded_rectangle((0, 0, lado * 4 - 1, lado * 4 - 1), lado * 4 * raio, fill=255)
    r = im.resize((lado, lado), Image.LANCZOS).convert('RGBA'); r.putalpha(m.resize((lado, lado), Image.LANCZOS)); return r


def abertura(l, a, lado):
    """O primeiro quadro da abertura do app (src/site/abertura-cifrao.js): o degradê da marca com o nosso Cifrão no quadrado, fotografado por scripts/abertura.js. Assim uma continua da outra sem corte."""
    pontos = [(0, (2, 4, 15)), (.3, (5, 10, 54)), (.72, (14, 28, 150)), (1, (28, 60, 240))]; y = np.linspace(0, 1, a)
    f = np.stack([np.interp(y, [p for p, _ in pontos], [c[i] for _, c in pontos]) for i in range(3)], -1)[:, None].repeat(l, 1)
    im = Image.fromarray(f.round().astype('uint8')).convert('RGBA'); x0, y0 = (l - lado) // 2, (a - lado) // 2
    q = Image.open('assets/img/abertura.png').convert('RGBA').resize((lado, lado), Image.LANCZOS); im.paste(q, (x0, y0), q); return im.convert('RGB')


icone = cheia()
for nome, lado in (('icon-512', 512), ('icon-192', 192), ('apple-touch-icon', 180), ('favicon-64', 64)):
    icone.resize((lado, lado), Image.LANCZOS).save(f'assets/img/{nome}.png', optimize=True)
ios = 'ios/App/App/Assets.xcassets'
icone.resize((1024, 1024), Image.LANCZOS).save(f'{ios}/AppIcon.appiconset/AppIcon-512@2x.png', optimize=True)
# modos do iPhone: Escuro é a imagem preta; Colorido e Transparente partem do Cifrão recortado em tons de cinza (o fundo e a cor quem põe é o sistema)
for conjunto, modo, fonte in (('AppIcon', 'dark', 'preto'), ('AppIcon', 'tinted', 'cinza'), ('IconePreto', 'tinted', 'cinza'), ('IconeBranco', 'tinted', 'cinza')):
    d = f'{ios}/{conjunto}.appiconset'; nome = f'{conjunto}-{fonte}.png'
    Image.open(f'docs/icones/icone-{fonte}.webp').resize((1024, 1024), Image.LANCZOS).save(f'{d}/{nome}', optimize=True)
    c = json.load(open(f'{d}/Contents.json')); c['images'] = [i for i in c['images'] if i['filename'] != nome] + [
        {'appearances': [{'appearance': 'luminosity', 'value': modo}], 'filename': nome, 'idiom': 'universal', 'platform': 'ios', 'size': '1024x1024'}]
    json.dump(c, open(f'{d}/Contents.json', 'w'), indent=2)
s = abertura(2732, 2732, 360)
for f in glob.glob(f'{ios}/Splash.imageset/*.png'): s.save(f, optimize=True)
res = 'android/app/src/main/res'
for f in glob.glob(f'{res}/drawable*/splash.png'):
    l, a = Image.open(f).size; abertura(l, a, round(min(l, a) * .28)).save(f, optimize=True)
# Android 12+: o sistema desenha a tela de carregamento com um ícone de 288 dp; o nosso quadrado ocupa 111 dp no meio, como na abertura
ic12 = Image.new('RGBA', (1152, 1152)); q12 = Image.open('assets/img/abertura.png').convert('RGBA').resize((444, 444), Image.LANCZOS); ic12.paste(q12, (354, 354), q12); ic12.save(f'{res}/drawable-xxxhdpi/abertura_icone.png', optimize=True)
# no mesmo encaixe e recorte dos que já estão lá
for f in [f for t in ('', '_round', '_foreground') for f in glob.glob(f'{res}/mipmap-*/ic_launcher{t}.png')]:
    al = Image.open(f).convert('RGBA').getchannel('A'); c = al.point(lambda v: 255 if v > 8 else 0).getbbox()
    novo = Image.new('RGBA', al.size); novo.paste(icone.resize((c[2] - c[0], c[3] - c[1]), Image.LANCZOS), c[:2]); novo.putalpha(al); novo.save(f, optimize=True)
if len(sys.argv) > 1:
    d = sys.argv[1]; os.makedirs(d, exist_ok=True)
    icone.resize((2048, 2048), Image.LANCZOS).save(f'{d}/cifrao-icone-quadrado-2048.png', optimize=True)
    redondo(icone, 2048).save(f'{d}/cifrao-icone-cantos-redondos-2048.png', optimize=True)
    icone.resize((1024, 1024), Image.LANCZOS).save(f'{d}/app-store-1024.png', optimize=True)
    icone.resize((512, 512), Image.LANCZOS).save(f'{d}/google-play-512.png', optimize=True)
