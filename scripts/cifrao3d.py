# Gera assets/3d/cifrao.bin: o Cifrão inflado em 3D a partir do contorno do mascote (CORPO, em src/mascote/cifrao.js). Rode de novo se o desenho mudar.
# Altura = raiz da solução de Poisson dentro do contorno (o formato de um balão); as normais saem da mesma conta, por isso a luz não tem facetas.
# Formato: uint32 vértices, uint32 índices, int16[3v] posição (/32767), int8[3v] normal (/127) + folga até múltiplo de 4, uint16[i] índices.
import re, struct, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import spsolve
from scipy.spatial import Delaunay
def infla(d, G=.43, passo=6, grade=13., volume=None):  # passo do contorno e da grade: maiores = arquivo menor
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
    if volume: u = nd.gaussian_filter(volume(m, K / 500), 1.6) / G ** 2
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
    # lasca feita só com pontos da borda e do lado de fora (curva para dentro): vira um risco na lateral, sai
    vira = lambda A, B, C_: (B[..., 0] - A[..., 0]) * (C_[..., 1] - A[..., 1]) - (B[..., 1] - A[..., 1]) * (C_[..., 0] - A[..., 0])
    o = np.sort(T, 1); area = (C[:, 0] * np.roll(C[:, 1], -1) - np.roll(C[:, 0], -1) * C[:, 1]).sum(); T = T[~((T < k).all(1) & (vira(V[o[:, 0]], V[o[:, 1]], V[o[:, 2]]) * area <= 0))]
    # o Delaunay deixa lascas abertas na borda reta: fecha cada furo com um leque
    ct = {}
    for t in T.tolist():
        for e in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0])): e = tuple(sorted(e)); ct[e] = ct.get(e, 0) + 1
    borda = {tuple(sorted((i, (i + 1) % k))) for i in range(k)}; viz = {}
    for x, y in [e for e in borda if e not in ct] + [e for e, q in ct.items() if q == 1 and e not in borda]: viz.setdefault(x, set()).add(y); viz.setdefault(y, set()).add(x)
    tampa = []
    while any(viz.values()):
        at = ini = next(q for q in viz if viz[q]); laco = []
        while viz[at]: prox = viz[at].pop(); viz[prox].discard(at); laco.append(at); at = prox
        tampa += [(laco[0], laco[i], laco[i + 1]) for i in range(1, len(laco) - 1)]
    if tampa: T = np.r_[T, np.array(tampa, T.dtype)]
    h = G*np.sqrt(np.clip(am(u, V), 0, None)); h[:k] = 0; nz = np.c_[-am(gx, V)*G*G, am(gy, V)*G*G, 2*h]; nz[:k] = np.c_[nr[:, 0], -nr[:, 1], 0*nr[:, 0]]
    nz /= np.linalg.norm(nz, axis=1)[:, None] + 1e-9; pos = np.c_[(V[:, 0]-500)/500, (520-V[:, 1])/500, h]; M = len(V)
    a, b, e = pos[T[:, 0], :2], pos[T[:, 1], :2], pos[T[:, 2], :2]; hor = (b[:, 0]-a[:, 0])*(e[:, 1]-a[:, 1]) - (b[:, 1]-a[:, 1])*(e[:, 0]-a[:, 0]) < 0; T[hor] = T[hor][:, ::-1]
    vol = np.r_[np.arange(k), np.arange(M-k) + M]; pos2 = np.r_[pos, pos[k:]*[1, 1, -1]]; nz2 = np.r_[nz, nz[k:]*[1, 1, -1]]; F = np.r_[T, vol[T][:, ::-1]]; assert len(pos2) < 65536
    return pos2, nz2, F
def malha(d, saida, *a): salva(saida, [infla(d, *a)])
def salva(saida, pecas):  # uma ou mais peças no mesmo arquivo
    n = np.cumsum([0] + [len(p[0]) for p in pecas]); pos2, nz2 = (np.concatenate([p[k] for p in pecas]) for k in (0, 1)); F = np.concatenate([p[2] + b for p, b in zip(pecas, n)]); assert len(pos2) < 65536
    nb = np.round(nz2*127).astype('<i1').tobytes(); nb += b'\0' * (-(8 + len(pos2)*6 + len(nb)) % 4)
    open(saida, 'wb').write(struct.pack('<II', len(pos2), F.size) + np.round(pos2*32767).astype('<i2').tobytes() + nb + F.astype('<u2').tobytes())
    print(saida, len(pos2), 'vertices', len(F), 'triangulos', pos2.min(0), pos2.max(0))

fonte = open('src/mascote/cifrao.js', encoding='utf-8').read(); SO = sys.argv[1:]  # python scripts/cifrao3d.py lampada: refaz só ela
if not SO: malha(re.search(r'const CORPO = `<path d="([^"]+)"', fonte).group(1), 'assets/3d/cifrao.bin')
for f in () if SO else ('mais', 'seta', 'coracao', 'balao', 'estrela'): malha(re.search(r"\n  %s: \{ d: '([^']+)'" % f, fonte).group(1), f'assets/3d/{f}.bin', .36, 9, 20.)  # aparecem menores: malha mais leve (moeda e cadeado são modelados em cifrao-3d.js)
# Lâmpada: uma peça só, como uma de verdade (pedido do Nathan, 26/12/2026): o bulbo é o traço dele, girado como num torno (de lado tem a mesma cara que de frente), e o vidro
# afina e entra na rosca, com o filete em espiral, o ombro e a ponta de contato. Nada solto. Grava a malha e o contorno de frente em FORMAS (cifrao.js), o mesmo volume.
BULBO = 'M531 118C541 117 552 118 562 118C573 119 583 120 593 121C604 123 614 125 624 128C634 131 644 134 654 138C664 142 673 146 683 151C692 156 701 162 709 168C717 175 726 181 733 189C741 196 748 204 754 212C761 220 767 229 773 237C778 246 783 256 787 265C792 275 796 284 799 294C802 304 805 315 807 325C809 335 810 346 811 356C812 367 812 377 812 388C812 398 811 409 809 419C808 429 805 440 803 450C800 460 797 470 793 480C789 489 785 499 780 509C776 518 770 527 765 536C759 544 753 553 746 561C740 569 733 577 726 585C719 593 711 600 704 608C697 615 689 623 682 631C676 639 669 647 663 656C657 665 654 676 648 683C641 691 632 696 622 701C613 705 602 707 592 709C582 711 571 713 561 714C550 715 540 716 530 716C519 716 508 716 498 716C488 716 477 715 467 714C456 713 445 712 435 710C425 708 413 707 406 701C398 695 396 683 390 674C385 665 380 655 374 647C368 638 360 631 353 624C345 616 337 610 329 603C321 597 312 591 303 585C295 578 287 572 279 565C271 558 263 551 256 543C249 535 243 527 237 518C231 509 226 500 222 491C217 481 214 471 211 461C208 451 206 441 205 430C204 420 203 409 204 399C204 388 205 378 207 367C209 357 212 347 215 337C218 327 222 317 226 307C230 298 235 289 241 280C246 271 252 262 258 253C264 245 271 237 278 229C285 222 293 214 301 207C309 200 317 194 325 187C334 181 342 175 351 170C360 164 369 159 379 154C388 150 398 146 408 142C418 138 427 135 438 132C448 129 458 126 468 124C478 122 489 121 499 120C510 119 520 118 531 118Z'
def lampada(voltas=80, fundo=.93):
    n = [float(x) for x in re.findall(r'-?\d+\.?\d*', BULBO)]; p0 = np.array(n[:2]); P = []
    for b in np.array(n[2:]).reshape(-1, 3, 2):
        for t in np.linspace(0, 1, 16, endpoint=False): P.append((1-t)**3*p0 + 3*(1-t)**2*t*b[0] + 3*(1-t)*t*t*b[1] + t**3*b[2])
        p0 = b[2]
    P = np.array(P); y0, y1, yb = P[:, 1].min(), 897., 690.; k = P[:, 1].argmin(); P = np.roll(P, -k, 0); j = P[:, 1].argmax(); L, R = P[j:], P[:j + 1]  # os dois lados do traço, do alto ao fundo
    if L[:, 0].mean() > R[:, 0].mean(): L, R = R, L
    ys = np.linspace(y0, y1, 1600); lado = lambda A: np.interp(ys, *(lambda o: (np.maximum.accumulate(A[o, 1]), A[o, 0]))(np.argsort(A[:, 1])))
    pas = lambda a, b, y: (lambda t: t*t*(3-2*t))(np.clip((y - a) / (b - a), 0, 1)); l, r = lado(L), lado(R); a2, c = ((r - l) / 2) ** 2, (l + r) / 2
    liso = lambda v, d: nd.gaussian_filter1d(v, d / (ys[1] - ys[0]), mode='nearest'); a2 = np.where(ys < y0 + 30, a2, liso(a2, 5))
    base = np.interp(ys, [660, 700, 716, 730, 835, 846, 897], [138, 116, 107, 105, 97, 92, 92]); base = liso(base, 7); q = np.clip((ys - 842) / 24, 0, 1); ponta = 43 * np.sqrt(np.clip(1 - np.clip((ys - 866) / 31, 0, 1) ** 2.4, 0, 1))
    base = np.where(ys < 842, base, np.where(ys < 866, 45 + (base - 45) * np.sqrt(np.clip(1 - q ** 2.2, 0, 1)), 0)); base = np.maximum(np.where(ys < 866, base, 0), np.where(ys > 838, ponta, 0)); h2 = np.where(ys < 880, liso(base ** 2, 2.5), base ** 2)  # ombro redondo e a ponta de contato
    w = pas(636, 706, ys); a2 = a2 * (1 - w) + h2 * w; c = liso(c * (1 - w) + 521 * w, 14); a2[[0, -1]] = 0; a = np.sqrt(np.clip(a2, 0, None))
    s = np.r_[0, np.cumsum(np.hypot(np.diff(a), np.diff(ys)) * np.where(ys[1:] > 690, 1.9, 1))]; K = 104; vy = np.interp(np.linspace(0, s[-1], K), s, ys)  # as fileiras se juntam na rosca, onde o desenho é mais fino
    def ponto(y, t):  # y de cima para baixo, t em volta
        fil = 8.8 * np.sin(2 * np.pi * (y - 724) / 47 - t) * pas(708, 730, y) * (1 - pas(822, 842, y)); A = np.interp(y, ys, a) + fil; C = np.interp(y, ys, c); return np.stack([(C + A * np.cos(t) - 500) / 500, (520 - y) / 500, A * np.sin(t) * fundo / 500], -1)
    t = np.arange(voltas) / voltas * 2 * np.pi; Y, TT = np.meshgrid(vy[1:-1], t, indexing='ij'); V = ponto(Y, TT); e = .6; dt = ponto(Y, TT + .01) - ponto(Y, TT - .01); dy = ponto(np.minimum(Y + e, y1), TT) - ponto(np.maximum(Y - e, y0), TT); N = np.cross(dt, dy); N /= np.linalg.norm(N, axis=-1)[..., None]
    if (N[len(N) // 3, 0] @ np.array([1, 0, 0])) < 0: N = -N
    m = K - 2; V = np.r_[V.reshape(-1, 3), ponto(np.array([y0, y1]), np.zeros(2))]; N = np.r_[N.reshape(-1, 3), [[0, 1, 0], [0, -1, 0]]]; I = lambda i, j: i * voltas + j % voltas; F = [q for i in range(m - 1) for j in range(voltas) for q in ((I(i, j), I(i, j+1), I(i+1, j)), (I(i, j+1), I(i+1, j+1), I(i+1, j)))] + [q for j in range(voltas) for q in ((m*voltas, I(0, j+1), I(0, j)), (m*voltas+1, I(m-1, j), I(m-1, j+1)))]
    F = np.array(F); A, B, D = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]; vira = (np.cross(B - A, D - A) * N[F].mean(1)).sum(1) < 0; F[vira] = F[vira][:, ::-1]; salva('assets/3d/lampada.bin', [(V, N, F)])
    q = np.interp(np.linspace(0, s[-1], 74), s, ys); D, E = (np.c_[(lambda p: (p[:, 0] * 500 + 500, 520 - p[:, 1] * 500))(ponto(q, np.full(len(q), g)))] for g in (0, np.pi)); O = np.r_[D, E[1:-1][::-1]]; Z = lambda k: O[k % len(O)]; f = lambda p: '%g %g' % tuple(np.round(p, 1)); d = 'M' + f(O[0]) + ''.join('C' + ' '.join(f(x) for x in (Z(i) + (Z(i+1) - Z(i-1)) / 6, Z(i+1) - (Z(i+2) - Z(i)) / 6, Z(i+1))) for i in range(len(O))) + 'Z'
    novo, k = re.subn(r"(\n  lampada: \{ d: ')[^']+'", lambda g: g.group(1) + d + "'", open('src/mascote/cifrao.js', encoding='utf-8', newline='').read()); assert k == 1; open('src/mascote/cifrao.js', 'w', encoding='utf-8', newline='').write(novo)
lampada()
