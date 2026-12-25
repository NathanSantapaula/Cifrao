"""Recorta o busto do consultor (assets/img/nathan.jpg) para a tela da Assessoria: assets/img/nathan-busto.webp.
Cabeça: curva traçada à mão, com a borda macia onde a foto está desfocada. Corpo: contorno assentado na borda por watershed; trocou a foto, trace de novo. Uso: python scripts/nathan-busto.py"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
R = Path(__file__).resolve().parent.parent / 'assets/img'
P = [(10,870),(25,800),(33,740),(50,690),(55,660),(66,643),(73,630),(82,600),(85,580),(100,558),(130,525),(155,500),(200,480),(245,455),(300,433),(325,423),(331,410),(345,393),(360,380),(358,365),(345,345),(340,325),(335,316),(327,314),(320,300),(316,280),(315,255),(318,238),(326,232),(329,232),(328,215),(323,180),(323,155),(328,135),(335,115),(347,92),(362,78),(385,65),(415,57),(445,56),(470,60),(500,72),(525,88),(538,103),(550,118),(560,135),(565,160),(566,185),(563,210),(558,232),(566,229),(578,232),(588,242),(591,258),(588,275),(578,292),(567,308),(555,316),(542,314),(540,330),(537,350),(536,370),(535,395),(537,403),(550,425),(565,447),(585,458),(620,475),(660,494),(700,514),(725,545),(745,570),(755,590),(765,625),(770,660),(778,700),(785,740),(790,780),(797,812),(804,870)]
im = Image.open(R / 'nathan.jpg').convert('RGB').crop((0, 0, 843, 870)); A = np.asarray(im, float); H, W = A.shape[:2]
m = Image.new('L', (W, H)); ImageDraw.Draw(m).polygon(P, fill=255); m = np.asarray(m) > 0
D = nd.distance_transform_edt(m) - nd.distance_transform_edt(~m)
g = np.sqrt(sum(nd.gaussian_gradient_magnitude(A[..., c], .9) ** 2 for c in range(3))); g = np.clip(g / np.percentile(g, 98), 0, 1) * 220 + np.abs(D) * 3
mk = np.zeros((H, W), np.int16); mk[D > 5] = 1; mk[D < -5] = 2
w = nd.watershed_ift(np.clip(g, 0, 255).astype(np.uint8), mk) == 1
E1 = nd.distance_transform_edt(w) - nd.distance_transform_edt(~w); Y = np.clip((np.arange(H) - 405) / 40, 0, 1)[:, None]; E1 = nd.gaussian_filter(E1, 2.2) * (1 - Y) + (nd.gaussian_filter(E1, 7) - .8) * Y  # corpo: fino no pescoço, largo na malha
# a cabeça: curva lisa pelos pontos (o watershed serrilhava o cabelo do lado desfocado). Traçada na foto ampliada 6 vezes
B = [(338,320),(331,317),(325,310),(321,299),(317.5,286),(316.5,270),(316,256),(315.500,244),(317,235),(321.500,231.500),(326.500,229),(327,219),(326,205),(324.500,190),(323,176),(323.500,163),(326.500,152),(330.500,141),(334.500,130),(338.500,119),(343.500,107),(350,96),(359,86.500),(369.500,78),(381,70.500),(394,65.500),(408,62),(422,59),(436,57),(450,57),(463,58.500),(476,61.500),(490,65),(503,70),(515,77),(525.500,86),(534.500,96),(541.500,106),(548,115.500),(553.500,125),(557,136),(559.500,148),(561.500,160),(563,175),(563.500,190),(563,204),(561.500,216),(560,226),(564,230),(574,229),(582,234),(587.500,243),(590.500,255),(591,267),(589,279),(583.500,290),(575.500,301),(566,309.500),(556,314.500),(547,315.500),(541,320)]
G = 3; q = np.array(B, float); a, b, c, d = np.roll(q, 1, 0), q, np.roll(q, -1, 0), np.roll(q, -2, 0); t = np.linspace(0, 1, 8, endpoint=False)[:, None, None]
cv = (.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3)).transpose(1, 0, 2)[:-1].reshape(-1, 2)  # Catmull-Rom
X0, X1 = 300, 610; hm = Image.new('L', ((X1 - X0) * G, 330 * G)); ImageDraw.Draw(hm).polygon([((x - X0) * G, y * G) for x, y in cv], fill=255); hm = np.asarray(hm) > 0
E2 = ((nd.distance_transform_edt(hm) - nd.distance_transform_edt(~hm)) / G).reshape(330, G, X1 - X0, G).mean((1, 3)); E2 = np.pad(E2, ((0, 0), (X0, W - X1)), constant_values=-60); xx, yy = np.meshgrid(np.arange(W), np.arange(330))
Z = np.clip((318 - yy) / 8, 0, 1); E1[:330] = E1[:330] * (1 - Z) + E2 * Z
L = np.full((H, W), 2.0); L[:330] += nd.gaussian_filter(((xx > 505) & (yy > 70) & (yy < 228)) * 3.2, 9) + nd.gaussian_filter(((yy < 100) & (xx <= 505)) * .8, 9)  # largura da borda: maior onde a foto está desfocada
al = np.clip((E1 + L * .22) / L, 0, 1); al = al * al * (3 - 2 * al)
# a borda leva a cor de dentro: sem halo do fundo do escritório
den = E1 > 3.2; ix = nd.distance_transform_edt(~den, return_distances=False, return_indices=True); F = A[ix[0], ix[1]]; F = np.stack([nd.gaussian_filter(F[..., c], .8) for c in range(3)], -1)
k = np.clip((3.4 - E1) / 2, 0, 1)[..., None]; C = A * (1 - k) + F * k
# luz azul do app no contorno do lado direito e sombras puxadas para a noite da marca
lum = C.mean(-1, keepdims=True) / 255; C = C * (1 + .10 * (1 - lum)) + np.array([4, 8, 26]) * (1 - lum)
rim = np.clip(1 - E1 / 9, 0, 1)[..., None] ** 1.6; C = C + rim * np.array([26, 46, 118]) * (.2 + .8 * (1 - lum)) * .6  # a luz do fundo pega na borda
O = np.dstack([np.clip(C, 0, 255), al * 255]).astype(np.uint8); o = Image.fromarray(O, 'RGBA').crop((0, 44, W, 870))
o.save(R / 'nathan-busto.webp', quality=88, method=6)
