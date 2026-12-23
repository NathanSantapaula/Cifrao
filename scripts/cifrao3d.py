# Gera assets/3d/cifrao.bin: o Cifrão inflado em 3D a partir do contorno do mascote (CORPO, em src/mascote/cifrao.js). Rode de novo se o desenho mudar.
# Altura = raiz da solução de Poisson dentro do contorno (o formato de um balão); as normais saem da mesma conta, por isso a luz não tem facetas.
# Formato: uint32 vértices, uint32 índices, int16[3v] posição (/32767), int8[3v] normal (/127) + folga até múltiplo de 4, uint16[i] índices.
import re, struct
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import spsolve
from scipy.spatial import Delaunay
def malha(d, saida, G=.43, passo=6, grade=13.):  # passo do contorno e da grade: maiores = arquivo menor
    n = [float(x) for x in re.findall(r'-?\d+\.?\d*', d)]; assert set(re.findall('[A-Za-z]', d)) <= set('MCZ')
    p0 = np.array(n[:2]); c = np.array(n[2:]).reshape(-1, 3, 2); P = []
    for b in c:
        for t in np.linspace(0, 1, 12, endpoint=False): P.append((1-t)**3*p0 + 3*(1-t)**2*t*b[0] + 3*(1-t)*t*t*b[1] + t**3*b[2])
        p0 = b[2]
    P = np.array(P); K = 4; S = 1000 // K  # campo em 250 x 250
    im = Image.new('L', (S*8, S*8)); ImageDraw.Draw(im).polygon([tuple(p*8/K) for p in P], fill=255)
    m = np.asarray(im.resize((S, S), Image.BOX)) > 127
    idx = -np.ones(m.shape, int); idx[m] = np.arange(m.sum()); ys, xs = np.nonzero(m); N = len(ys); r, cc, v = [np.arange(N)], [np.arange(N)], [np.full(N, 4.0)]
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
        q = idx[ys+dy, xs+dx]; o = q >= 0; r.append(np.arange(N)[o]); cc.append(q[o]); v.append(np.full(o.sum(), -1.0))
    u = np.zeros(m.shape); u[m] = spsolve(coo_matrix((np.concatenate(v), (np.concatenate(r), np.concatenate(cc))), (N, N)).tocsc(), np.ones(N))
    u = nd.gaussian_filter(u, 1.2); u /= u.max(); u = u ** .8  # .8: as partes finas ficam mais cheias
    gy, gx = np.gradient(u, K / 500)
    am = lambda A, p: nd.map_coordinates(A, [p[:, 1]/K - .5, p[:, 0]/K - .5], order=1, mode='nearest')
    seg = np.linalg.norm(np.roll(P, -1, 0) - P, axis=1); s = np.r_[0, np.cumsum(seg)]; k = int(s[-1] / passo); Q = np.r_[P, P[:1]]; t = np.linspace(0, s[-1], k, endpoint=False)
    C = np.c_[np.interp(t, s, Q[:, 0]), np.interp(t, s, Q[:, 1])]; tg = np.roll(C, -1, 0) - np.roll(C, 1, 0); nr = np.c_[tg[:, 1], -tg[:, 0]]; nr /= np.linalg.norm(nr, axis=1)[:, None]
    dist = nd.distance_transform_edt(m) * K; test = C + nr*8
    if np.mean(am(dist, test)) > np.mean(am(dist, C - nr*8)): nr = -nr  # normal para fora
    V = [C]
    for a, pl in ((1, 1), (3.4, 1), (7.5, 1), (14, 2), (22, 2)):
        A = (C - nr*a)[::pl]; V.append(A[am(dist, A) > a*.8])
    g = np.stack(np.meshgrid(np.arange(0, 1000, grade), np.arange(0, 1000, grade)), -1).reshape(-1, 2); g[(np.arange(len(g)) // len(np.arange(0, 1000, grade))) % 2 == 1, 0] += grade / 2
    V.append(g[am(dist, g) > 30]); V = np.concatenate(V); T = Delaunay(V).simplices; ce = V[T].mean(1)
    im4 = np.asarray(im); T = T[im4[np.clip((ce[:, 1]*8/K).astype(int), 0, S*8-1), np.clip((ce[:, 0]*8/K).astype(int), 0, S*8-1)] > 0]
    h = G*np.sqrt(np.clip(am(u, V), 0, None)); h[:k] = 0; nz = np.c_[-am(gx, V)*G*G, am(gy, V)*G*G, 2*h]; nz[:k] = np.c_[nr[:, 0], -nr[:, 1], 0*nr[:, 0]]
    nz /= np.linalg.norm(nz, axis=1)[:, None] + 1e-9; pos = np.c_[(V[:, 0]-500)/500, (520-V[:, 1])/500, h]; M = len(V)
    a, b, e = pos[T[:, 0], :2], pos[T[:, 1], :2], pos[T[:, 2], :2]; hor = (b[:, 0]-a[:, 0])*(e[:, 1]-a[:, 1]) - (b[:, 1]-a[:, 1])*(e[:, 0]-a[:, 0]) < 0; T[hor] = T[hor][:, ::-1]
    vol = np.r_[np.arange(k), np.arange(M-k) + M]; pos2 = np.r_[pos, pos[k:]*[1, 1, -1]]; nz2 = np.r_[nz, nz[k:]*[1, 1, -1]]; F = np.r_[T, vol[T][:, ::-1]]; assert len(pos2) < 65536
    nb = np.round(nz2*127).astype('<i1').tobytes(); nb += b'\0' * (-(8 + len(pos2)*6 + len(nb)) % 4)
    open(saida, 'wb').write(struct.pack('<II', len(pos2), F.size) + np.round(pos2*32767).astype('<i2').tobytes() + nb + F.astype('<u2').tobytes())
    print(saida, len(pos2), 'vertices', len(F), 'triangulos', 'z max', pos[:, 2].max(), pos.min(0), pos.max(0))

fonte = open('src/mascote/cifrao.js', encoding='utf-8').read()
malha(re.search(r'const CORPO = `<path d="([^"]+)"', fonte).group(1), 'assets/3d/cifrao.bin')
for f in ('mais', 'seta', 'coracao', 'balao'): malha(re.search(r"\n  %s: \{ d: '([^']+)'" % f, fonte).group(1), f'assets/3d/{f}.bin', .36, 9, 20.)  # aparecem menores: malha mais leve (moeda e cadeado são modelados em cifrao-3d.js)
