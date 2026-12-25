"""Recorta o busto do consultor (assets/img/nathan.jpg) para a tela da Assessoria: assets/img/nathan-busto.webp.
Contorno traçado à mão e assentado na borda de verdade por watershed; trocou a foto, trace de novo. Uso: python scripts/nathan-busto.py"""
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
E1 = nd.distance_transform_edt(w) - nd.distance_transform_edt(~w); Y = np.clip((np.arange(H) - 405) / 40, 0, 1)[:, None]; E1 = nd.gaussian_filter(E1, 2.2) * (1 - Y) + (nd.gaussian_filter(E1, 7) - .8) * Y  # contorno liso: fino no rosto, largo na malha
al = np.clip((E1 - .4) / 2.0, 0, 1); al = al * al * (3 - 2 * al)
# a borda leva a cor de dentro: sem halo do fundo do escritório
den = E1 > 3.2; ix = nd.distance_transform_edt(~den, return_distances=False, return_indices=True); F = A[ix[0], ix[1]]; F = np.stack([nd.gaussian_filter(F[..., c], .8) for c in range(3)], -1)
k = np.clip((3.4 - E1) / 2, 0, 1)[..., None]; C = A * (1 - k) + F * k
# luz azul do app no contorno do lado direito e sombras puxadas para a noite da marca
lum = C.mean(-1, keepdims=True) / 255; C = C * (1 + .10 * (1 - lum)) + np.array([4, 8, 26]) * (1 - lum)
O = np.dstack([np.clip(C, 0, 255), al * 255]).astype(np.uint8); o = Image.fromarray(O, 'RGBA').crop((0, 44, W, 870))
o.resize((720, round(o.height * 720 / o.width)), Image.LANCZOS).save(R / 'nathan-busto.webp', quality=86, method=6)
