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

fonte = open('src/mascote/cifrao.js', encoding='utf-8').read()
malha(re.search(r'const CORPO = `<path d="([^"]+)"', fonte).group(1), 'assets/3d/cifrao.bin')
for f in ('mais', 'seta', 'coracao', 'balao', 'estrela'): malha(re.search(r"\n  %s: \{ d: '([^']+)'" % f, fonte).group(1), f'assets/3d/{f}.bin', .36, 9, 20.)  # aparecem menores: malha mais leve (moeda e cadeado são modelados em cifrao-3d.js)
# Volume redondo, como num torno: de lado a lâmpada tem a mesma cara que de frente. Devolvem a altura ao quadrado em cada ponto
def linhas(m, e, fundo=.93):  # cada linha é um círculo do tamanho da largura dela
    H = np.zeros(m.shape)
    L = np.nonzero(m.any(1))[0]; E = np.array([np.nonzero(m[y])[0][[0, -1]] for y in L], float); liso = lambda v: nd.gaussian_filter1d(v, 4, mode='nearest'); q = liso(((E[:, 1] - E[:, 0] + 1) / 2) ** 2); c = liso(E.mean(1))  # alisa a largura (o quadrado dela), senão o quadriculado vira faixa no vidro
    for y, a, b in zip(L, q, c): x = np.nonzero(m[y])[0]; H[y, x] = np.clip(a - (x - b) ** 2, 0, None) * (e * fundo) ** 2
    return H
def disco(m, e, fundo=.93):  # um disco de borda arredondada, mesmo torto ou curvo no desenho
    H = np.zeros(m.shape); X = np.nonzero(m.any(0))[0]; c, a = (X[0] + X[-1]) / 2, (X[-1] - X[0] + 1) / 2
    for x in X: y = np.nonzero(m[:, x])[0]; v = (y - (y[0] + y[-1]) / 2) / ((y[-1] - y[0] + 1) / 2); H[y, x] = np.clip(a * a - (x - c) ** 2, 0, None) * (e * fundo) ** 2 * np.clip(1 - v ** 4, 0, None)
    return H
def bulbo(m, e):  # o corte de baixo, onde entraria a rosca, fecha arredondado
    H = linhas(m, e); y1 = np.nonzero(m.any(1))[0][-1]; X = np.nonzero(m[y1 - 5])[0]; r = .09 / e
    for x in range(X[0], X[-1] + 1): y = np.nonzero(m[:, x])[0]; H[y, x] *= 1 - np.clip(1 - (y[-1] + .5 - y) / r, 0, 1) ** 3
    return H
# lâmpada: três peças separadas, como no desenho do Nathan (bulbo, anel da rosca e base); o contorno inteiro, sem os vãos, está em FORMAS
LAMPADA = ['M531 118C541 117 552 118 562 118C573 119 583 120 593 121C604 123 614 125 624 128C634 131 644 134 654 138C664 142 673 146 683 151C692 156 701 162 709 168C717 175 726 181 733 189C741 196 748 204 754 212C761 220 767 229 773 237C778 246 783 256 787 265C792 275 796 284 799 294C802 304 805 315 807 325C809 335 810 346 811 356C812 367 812 377 812 388C812 398 811 409 809 419C808 429 805 440 803 450C800 460 797 470 793 480C789 489 785 499 780 509C776 518 770 527 765 536C759 544 753 553 746 561C740 569 733 577 726 585C719 593 711 600 704 608C697 615 689 623 682 631C676 639 669 647 663 656C657 665 654 676 648 683C641 691 632 696 622 701C613 705 602 707 592 709C582 711 571 713 561 714C550 715 540 716 530 716C519 716 508 716 498 716C488 716 477 715 467 714C456 713 445 712 435 710C425 708 413 707 406 701C398 695 396 683 390 674C385 665 380 655 374 647C368 638 360 631 353 624C345 616 337 610 329 603C321 597 312 591 303 585C295 578 287 572 279 565C271 558 263 551 256 543C249 535 243 527 237 518C231 509 226 500 222 491C217 481 214 471 211 461C208 451 206 441 205 430C204 420 203 409 204 399C204 388 205 378 207 367C209 357 212 347 215 337C218 327 222 317 226 307C230 298 235 289 241 280C246 271 252 262 258 253C264 245 271 237 278 229C285 222 293 214 301 207C309 200 317 194 325 187C334 181 342 175 351 170C360 164 369 159 379 154C388 150 398 146 408 142C418 138 427 135 438 132C448 129 458 126 468 124C478 122 489 121 499 120C510 119 520 118 531 118Z',
    'M631 719C635 719 641 720 645 722C650 724 654 728 656 733C658 737 658 743 658 748C657 752 655 758 652 762C650 766 646 770 642 772C637 775 633 777 628 779C623 781 618 782 613 784C608 785 603 786 598 788C594 789 589 790 584 791C579 792 574 793 569 794C563 794 558 795 553 796C548 796 543 797 538 798C533 798 528 799 523 799C518 799 513 800 508 800C503 800 498 800 492 800C487 800 482 800 477 800C472 800 467 799 462 799C457 799 452 799 447 798C442 798 437 797 432 797C426 796 421 796 416 794C412 793 407 791 403 787C399 784 396 780 393 776C391 771 390 766 390 761C390 756 392 751 394 746C397 742 400 738 404 735C408 732 414 731 419 731C424 730 429 731 434 732C439 732 444 733 449 734C454 734 459 735 464 735C469 735 475 736 480 736C485 736 490 737 495 737C500 737 505 737 510 737C515 737 520 737 525 737C530 737 536 736 541 736C546 736 551 735 556 735C561 734 566 733 571 733C576 732 581 731 586 730C591 729 596 728 601 727C606 726 611 725 616 723C621 722 626 719 631 719Z',
    'M621 802C625 803 629 804 632 806C635 809 637 813 638 816C639 820 639 824 638 828C637 832 635 836 632 839C630 842 627 845 623 847C620 849 616 850 613 852C609 854 605 856 602 858C600 861 598 865 595 868C593 871 590 874 587 877C584 879 581 882 577 884C574 886 570 888 567 890C563 891 559 893 555 894C552 895 548 896 544 896C540 897 536 897 532 897C528 898 524 898 520 897C516 897 512 897 508 896C504 895 500 894 496 893C492 892 488 890 485 889C481 887 478 885 474 882C471 880 469 877 465 874C462 872 459 869 456 868C452 866 448 867 444 866C440 865 436 865 432 863C428 861 425 859 422 856C419 854 417 850 416 846C414 842 414 838 414 834C415 830 417 826 419 823C422 821 426 818 429 817C433 816 437 818 441 818C445 818 449 819 453 819C458 819 462 819 466 819C470 819 474 820 478 820C482 820 486 820 490 820C494 820 498 820 502 820C506 820 510 819 514 819C518 819 522 819 526 819C530 819 534 818 538 818C542 817 546 817 550 816C554 816 558 815 562 815C566 814 570 814 574 813C578 812 582 811 586 811C589 810 593 809 597 808C601 807 605 806 609 805C613 804 617 802 621 802Z']
salva('assets/3d/lampada.bin', [infla(LAMPADA[0], .5, 8, 16., bulbo), infla(LAMPADA[1], .24, 5, 8., disco), infla(LAMPADA[2], .22, 5, 8., lambda m, e: np.minimum(disco(m, e), linhas(m, e)))])
