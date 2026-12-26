# Leva os renders de scripts/objetos3d.py para o app: python scripts/objetos3d-webp.py <pasta dos PNG>. cat_<id>.png vai para assets/img/cat; os outros, conforme DESTINO.
import sys, os, glob
from PIL import Image, ImageFilter
D = sys.argv[1]; R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'img')
DESTINO = {'saco': ('obj', 420), 'calendario': ('obj', 480), 'porquinho': ('obj', 560), 'presente': ('obj', 560), 'aliancas': ('obj', 420)}; VIDRO = ('gui_redoma', 'gui_pote', 'gui_impressora')
for f in sorted(glob.glob(os.path.join(D, '*.png'))):
    n = os.path.basename(f)[:-4]; pasta, px = ('cat', 360) if n.startswith('cat_') else DESTINO.get(n, ('obj', 620) if n.startswith('gui_') else (None, 0))
    if not pasta: continue
    os.makedirs(os.path.join(R, pasta), exist_ok=True); s = os.path.join(R, pasta, n.replace('cat_', '') + '.webp'); i = Image.open(f).convert('RGBA')
    if n.startswith(VIDRO):  # a transparência do vidro sai do render com grão: alisa só onde é vidro
        a = i.getchannel('A'); lisa = a.filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(3)); i.putalpha(Image.composite(lisa, a, a.point(lambda v: 255 if 4 < v < 215 else 0).filter(ImageFilter.MinFilter(3))))
    i.resize((px, px), Image.LANCZOS).save(s, quality=88, method=4); print(n, os.path.getsize(s) // 1024, 'KB')
