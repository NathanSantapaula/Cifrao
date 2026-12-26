# Objetos 3D do app, modelados e renderizados no Blender (Cycles), com a mesma luz de estúdio e fundo transparente.
# Uso: "E:/tools/blender/blender.exe" -b --factory-startup --python scripts/objetos3d.py -- <pasta de saída> <objeto,objeto...> [amostras] [px]
# Com MALHA=1 sai a malha para o 3D vivo dos sonhos (assets/3d/o3). Sai PNG; scripts/objetos3d-webp.py corta e grava em assets/img. Objeto novo: uma função com @peca.
import bpy, sys, math, os
from math import sin, cos, pi, radians as rd
from mathutils import Vector, Matrix
A = sys.argv[sys.argv.index('--') + 1:]; SAI, QUAIS = A[0], A[1].split(','); AM = int(A[2]) if len(A) > 2 else 160; PX = int(A[3]) if len(A) > 3 else 900
PECAS = {}
def peca(f): PECAS[f.__name__] = f; return f
C = bpy.context
def lin(h): h = h.lstrip('#'); v = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]; return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in v) + (1,)
def limpa():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles; c.samples = AM; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.use_adaptive_sampling = True; c.adaptive_threshold = .015
    c.max_bounces = 14; c.transmission_bounces = 14; c.transparent_max_bounces = 16; c.caustics_reflective = False; c.caustics_refractive = False; c.film_transparent_glass = True; c.sample_clamp_indirect = 6
    s.render.film_transparent = True; s.render.resolution_x = s.render.resolution_y = PX; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'; s.view_settings.view_transform = 'Standard'; s.render.threads_mode = 'FIXED'; s.render.threads = 6
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; n = w.node_tree.nodes; l = w.node_tree.links; bg = n.get('Background') or n.new('ShaderNodeBackground'); out = n.get('World Output') or n.new('ShaderNodeOutputWorld'); l.new(bg.outputs[0], out.inputs[0])
    tc = n.new('ShaderNodeTexCoord'); sp = n.new('ShaderNodeSeparateXYZ'); r = n.new('ShaderNodeValToRGB'); mp = n.new('ShaderNodeMapRange'); mp.inputs[1].default_value = -1; l.new(tc.outputs['Generated'], sp.inputs[0]); l.new(sp.outputs[2], mp.inputs[0]); l.new(mp.outputs[0], r.inputs[0]); l.new(r.outputs[0], bg.inputs[0])
    e = r.color_ramp.elements; e[0].position = .15; e[0].color = lin('#3048ff'); e[1].position = .85; e[1].color = lin('#eef1ff'); m = e.new(.5); m.color = lin('#93a4ff'); bg.inputs[1].default_value = .55
def luz(pos, alvo, tam, forca, cor='#ffffff', forma='RECTANGLE', ty=None):
    d = bpy.data.lights.new('l', 'AREA'); d.shape = forma; d.size = tam; d.size_y = ty or tam; d.energy = forca; d.color = lin(cor)[:3]; o = bpy.data.objects.new('l', d); C.scene.collection.objects.link(o); o.location = pos; o.rotation_euler = (Vector(alvo) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler(); return o
def estudio(k=1):  # chave no alto à esquerda, preenchimento frio à direita, contraluz e uma faixa fina que desenha a borda
    luz((-3.2, -3.4, 4.6), (0, 0, 0), 2.6, 330 * k); luz((4.2, -2.6, 1.2), (0, 0, 0), 2.4, 90 * k, '#a9b8ff'); luz((1.5, 3.6, 3.6), (0, 0, .2), 2.4, 260 * k, '#cfd8ff'); luz((-4.4, 1.2, .8), (0, 0, 0), .5, 90 * k, '#ffffff', ty=3.4); luz((0, -1, -3.4), (0, 0, 0), 4, 40 * k, '#5470ff')
def camera(dist=9, alt=12, giro=0, alvo=(0, 0, 0), escala=2.6, lente=None):
    d = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', d); C.scene.collection.objects.link(o); C.scene.camera = o; a, g = rd(alt), rd(giro); o.location = Vector(alvo) + Vector((sin(g) * cos(a), -cos(g) * cos(a), sin(a))) * dist; o.rotation_euler = (Vector(alvo) - o.location).to_track_quat('-Z', 'Y').to_euler()
    if lente: d.lens = lente
    else: d.type = 'ORTHO'; d.ortho_scale = escala
def mat(nome, cor, rug=.4, metal=0, capa=0, sss=0, trans=0, ior=1.45, emi=0, capa_rug=.08, aniso=0, ruido=0):
    m = bpy.data.materials.new(nome); m.use_nodes = True; nt = m.node_tree; b = next(x for x in nt.nodes if x.type == 'BSDF_PRINCIPLED'); i = b.inputs
    i['Base Color'].default_value = lin(cor); i['Roughness'].default_value = rug; i['Metallic'].default_value = metal; i['Coat Weight'].default_value = capa; i['Coat Roughness'].default_value = capa_rug; i['IOR'].default_value = ior; i['Transmission Weight'].default_value = trans; i['Anisotropic'].default_value = aniso
    if sss: i['Subsurface Weight'].default_value = sss; i['Subsurface Radius'].default_value = (.9, .75, 1); i['Subsurface Scale'].default_value = .08
    if emi: i['Emission Color'].default_value = lin(cor); i['Emission Strength'].default_value = emi
    if ruido: t = nt.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 26; bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = ruido; bp.inputs['Distance'].default_value = .02; nt.links.new(t.outputs[0], bp.inputs['Height']); nt.links.new(bp.outputs[0], i['Normal'])
    return m
massa = lambda cor='#f4f5ff', **k: mat('massa', cor, k.pop('rug', .42), capa=k.pop('capa', .25), capa_rug=.25, sss=k.pop('sss', .25), **k)
vidro = lambda cor='#e6ecff', rug=.02: mat('vidro', cor, rug, trans=1, ior=1.42)
def fino(cor='#eef2ff', borda=.62, meio=.07):  # vidro fino: some no meio, acende na borda e reflete as luzes (sem refração, então o que está dentro continua limpo)
    m = bpy.data.materials.new('fino'); m.use_nodes = True; nt = m.node_tree; n = nt.nodes; l = nt.links; n.clear(); out = n.new('ShaderNodeOutputMaterial'); tr = n.new('ShaderNodeBsdfTransparent'); b = n.new('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = lin(cor); b.inputs['Roughness'].default_value = .5; b.inputs['Emission Color'].default_value = lin(cor); b.inputs['Emission Strength'].default_value = .25
    g = n.new('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value = .04; lw = n.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = .5; pw = n.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = 2.6; mr = n.new('ShaderNodeMapRange'); mr.inputs[3].default_value = meio; mr.inputs[4].default_value = borda; l.new(lw.outputs['Facing'], pw.inputs[0]); l.new(pw.outputs[0], mr.inputs[0])
    a = n.new('ShaderNodeMixShader'); l.new(mr.outputs[0], a.inputs[0]); l.new(tr.outputs[0], a.inputs[1]); l.new(b.outputs[0], a.inputs[2]); p5 = n.new('ShaderNodeMath'); p5.operation = 'POWER'; p5.inputs[1].default_value = 4; l.new(lw.outputs['Facing'], p5.inputs[0]); f = n.new('ShaderNodeMapRange'); f.inputs[3].default_value = .05; f.inputs[4].default_value = .5; l.new(p5.outputs[0], f.inputs[0]); z = n.new('ShaderNodeMixShader'); l.new(f.outputs[0], z.inputs[0]); l.new(a.outputs[0], z.inputs[1]); l.new(g.outputs[0], z.inputs[2]); l.new(z.outputs[0], out.inputs[0]); return m
ouroc = lambda rug=.24: mat('ouroc', '#ffb61f', rug, metal=.3, capa=1, emi=.1)  # ouro claro: a face de frente não escurece
ouro = lambda rug=.2: mat('ouro', '#ffd473', rug + .06, metal=1); prata = lambda rug=.2, cor='#dfe5fb': mat('prata', cor, rug, metal=1)
def obj(me, m=None, liso=True):
    o = me if isinstance(me, bpy.types.Object) else bpy.data.objects.new('o', me)
    if o.name not in C.scene.collection.all_objects: C.scene.collection.objects.link(o)
    if m: o.data.materials.clear(); o.data.materials.append(m)
    if liso and o.type == 'MESH': o.data.shade_smooth()
    return o
def poe(o, p=None, r=None, s=None):
    if p: o.location = p
    if r: o.rotation_euler = [rd(x) for x in r]
    if s: o.scale = s if hasattr(s, '__len__') else (s,) * 3
    return o
def esfera(m, p, s, r=None): bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=48); return poe(obj(C.object, m), p, r, s)
def tubo(m, p, raio, alt, r=None, bis=.03, raio2=None, v=128): bpy.ops.mesh.primitive_cone_add(vertices=v, radius1=raio, radius2=raio if raio2 is None else raio2, depth=alt); o = poe(obj(C.object, m), p, r); return bisel(o, bis)
def bisel(o, w, seg=6):
    if w: b = o.modifiers.new('b', 'BEVEL'); b.width = w; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = rd(35); b.harden_normals = True
    return o
def caixa(m, p, s, bis=.05, r=None, seg=8):
    bpy.ops.mesh.primitive_cube_add(size=1); o = C.object; o.scale = s; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); return bisel(poe(obj(o, m), p, r), bis, seg)
def placa(m, p, larg, alt, prof, raio, bis=.02, r=None):  # retângulo de cantos redondos, de frente para a câmera
    P = []; n = 16
    for cx, cz, a0 in ((larg/2-raio, alt/2-raio, 0), (-larg/2+raio, alt/2-raio, 90), (-larg/2+raio, -alt/2+raio, 180), (larg/2-raio, -alt/2+raio, 270)): P += [(cx + raio*cos(rd(a0+90*i/n)), cz + raio*sin(rd(a0+90*i/n))) for i in range(n + 1)]
    return extruda(m, P, prof, bis, p, r)
def extruda(m, P, prof, bis=.02, p=None, r=None, liso=True):
    k = len(P); me = bpy.data.meshes.new('e'); V = [(x, -prof/2, z) for x, z in P] + [(x, prof/2, z) for x, z in P]; F = [tuple(range(k)), tuple(range(2*k-1, k-1, -1))] + [(i, i+k, (i+1) % k + k, (i+1) % k) for i in range(k)]; me.from_pydata(V, [], F); me.validate(); o = obj(me, m, liso)
    import bmesh; bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); return bisel(poe(o, p, r), bis)
def torno(m, P, p=None, seg=160, r=None):  # perfil (raio, altura) girado em volta de Z
    me = bpy.data.meshes.new('t'); V = []; F = []; k = len(P)
    for s in range(seg): a = 2*pi*s/seg; V += [(x*cos(a), x*sin(a), z) for x, z in P]
    for s in range(seg):
        t = (s+1) % seg
        for i in range(k-1): F.append((s*k+i, t*k+i, t*k+i+1, s*k+i+1))
    me.from_pydata(V, [], F); o = obj(me, m); import bmesh; bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); o.data.shade_smooth(); return poe(o, p, r)
def curva(m, P, raio, fecha=False, p=None, r=None, taper=None):
    d = bpy.data.curves.new('c', 'CURVE'); d.dimensions = '3D'; d.bevel_depth = raio; d.bevel_resolution = 10; d.resolution_u = 24; d.use_fill_caps = True; s = d.splines.new('NURBS'); s.points.add(len(P)-1)
    for q, x in zip(s.points, P): q.co = (*x, 1)
    if taper:
        for q, t in zip(s.points, taper): q.radius = t
    s.use_endpoint_u = not fecha; s.use_cyclic_u = fecha; s.order_u = 4; o = bpy.data.objects.new('c', d); C.scene.collection.objects.link(o); d.materials.append(m); return poe(o, p, r)
def funde(L, m, voxel=.018, suave=14):  # várias formas viram uma peça só, com as junções arredondadas
    for o in bpy.data.objects: o.select_set(False)
    for o in L: o.select_set(True)
    C.view_layer.objects.active = L[0]; bpy.ops.object.convert(target='MESH'); bpy.ops.object.join(); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); o = C.object
    a = o.modifiers.new('r', 'REMESH'); a.mode = 'VOXEL'; a.voxel_size = voxel; a.use_smooth_shade = True; s = o.modifiers.new('s', 'SMOOTH'); s.factor = .5; s.iterations = suave; return obj(o, m)
def grupo(L, p=(0, 0, 0), r=(0, 0, 0), s=1):
    e = bpy.data.objects.new('g', None); C.scene.collection.objects.link(e)
    for o in L:
        if o.parent is None: o.parent = e
    return poe(e, p, r, s)
def chao(z, raio=3): bpy.ops.mesh.primitive_plane_add(size=raio * 2, location=(0, 0, z)); o = C.object; o.is_shadow_catcher = True; return o
def claro(o): o.visible_shadow = False; return o  # vidro não faz sombra no que está dentro dele
def render(nome): C.scene.render.filepath = os.path.join(SAI, nome + '.png'); bpy.ops.render.render(write_still=True); print('feito', nome, flush=True)

# contorno do Cifrão (CORPO de src/mascote/cifrao.js) para cunhar as moedas
def contorno():
    import re; t = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src/mascote/cifrao.js'), encoding='utf-8').read(); d = re.search(r"const CORPO = `<path d=\"([^\"]+)\"", t).group(1); n = [float(x) for x in re.findall(r'-?\d+\.?\d*', d)]; p0 = n[:2]; P = []
    for k in range(2, len(n) - 5, 6):
        b = [n[k:k+2], n[k+2:k+4], n[k+4:k+6]]
        for i in range(10): u = i / 10; P.append(tuple(((1-u)**3*p0[j] + 3*(1-u)**2*u*b[0][j] + 3*(1-u)*u*u*b[1][j] + u**3*b[2][j]) for j in (0, 1)))
        p0 = b[2]
    return [((x-500)/500, (500-y)/500) for x, y in P]
def moeda(m, p=(0, 0, 0), r=(0, 0, 0), raio=1, esp=.2, m2=None):  # deitada (eixo Z); aro alto, campo rebaixado, serrilha e o Cifrão em relevo nas duas faces
    h = esp/2; P = [(0, h*.62), (.76, h*.62), (.8, h*.7), (.83, h*.96), (.86, h), (.95, h), (.985, h*.9), (1, h*.72), (1, -h*.72), (.985, -h*.9), (.95, -h), (.86, -h), (.83, -h*.96), (.8, -h*.7), (.76, -h*.62), (0, -h*.62)]
    L = [torno(m, [(x*raio, z*raio) for x, z in P], seg=240)]; me = L[0].data
    for v in me.vertices:
        q = math.hypot(v.co.x, v.co.y)
        if q > .984*raio: a = math.atan2(v.co.y, v.co.x); k = 1 - .012*(.5 + .5*cos(a*60)); v.co.x *= k; v.co.y *= k
    for d in (1, -1): c = extruda(m2 or m, [(x*.62*raio, z*.62*raio) for x, z in contorno()], .09*raio, .03*raio, (0, 0, d*h*.62*raio), (90 if d < 0 else -90, 0, 0)); L.append(c)
    return grupo(L, p, r)

@peca
def porquinho():
    rosa = mat('rosa', '#ff9dbb', .22, capa=1, capa_rug=.04, sss=.3); claro = mat('claro', '#ffc0d3', .25, capa=1, sss=.3); esc = mat('esc', '#d9557f', .35, capa=.6); preto = mat('preto', '#07070c', .08, capa=1); bran = mat('b', '#ffffff', .1, emi=.6)
    L = [esfera(rosa, (0, 0, .02), (1.02, .84, .82)), esfera(rosa, (-.12, 0, .1), (.92, .8, .8))]
    f = tubo(rosa, (1.0, 0, .02), .33, .3, (0, 90, 0), .1); L.append(f)
    for d in (-1, 1):
        for x in (.46, -.5): L += [esfera(rosa, (x, d*.4, -.62), (.3, .27, .3)), esfera(rosa, (x + .02, d*.41, -.8), (.235, .22, .13))]  # patinhas curtas e gordas, que nascem da barriga
    corpo = funde(L, rosa, .02, 46)
    for d in (-1, 1):
        o = extruda(rosa, [(.3*sin(t)*(1 - .42*((1 + cos(t))/2)**1.5), .34*cos(t)) for t in [2*pi*k/64 for k in range(64)]], .13, .06); o.modifiers.new('s', 'SUBSURF').levels = 1; i = extruda(esc, [(.17*sin(t)*(1 - .42*((1 + cos(t))/2)**1.5), .2*cos(t) - .04) for t in [2*pi*k/64 for k in range(64)]], .03, .014, (0, -.062, 0)); g = grupo([o, i], (.46, d*.48, .78), (d*-20, 30, 90 + d*24))
        esfera(esc, (1.165, d*.115, .03), (.03, .05, .088)); esfera(preto, (.8, d*.42, .3), (.088, .088, .112), (0, 0, d*24)); esfera(bran, (.866, d*.42 - .035, .35), .03); esfera(mat('bo', '#ff6f9c', .5, sss=.4), (.79, d*.58, .04), (.05, .1, .075), (0, 0, d*38))
    curva(rosa, [(-.98 - .035*i/4, .15*sin(i*.62), .16 + .14*cos(i*.62)) for i in range(17)], .045, taper=[1 - .035*i for i in range(17)])
    # a fenda é um corte de verdade: fundo escuro, borda macia e a moeda metade para dentro
    fundo = mat('fundo', '#3a0a1c', .7); bpy.ops.object.select_all(action='DESELECT'); C.view_layer.objects.active = corpo
    for md in list(corpo.modifiers): bpy.ops.object.modifier_apply(modifier=md.name)
    corte = placa(fundo, (-.2, 0, .8), .98, .2, .9, .098, 0, (90, 0, 0)); corpo.data.materials.append(fundo); b = corpo.modifiers.new('fenda', 'BOOLEAN'); b.object = corte; b.operation = 'DIFFERENCE'; b.solver = 'EXACT'; bpy.ops.object.modifier_apply(modifier='fenda'); bpy.data.objects.remove(corte)
    aro = []
    for k in range(48):
        t = 2*pi*k/48; x = .45*(1 if cos(t) > 0 else -1)*abs(cos(t))**.35*1.08; y = .118*(1 if sin(t) > 0 else -1)*abs(sin(t))**.8; h = max(corpo.ray_cast(Vector((x*1.03 - .2, y*1.15, 3)), Vector((0, 0, -1)))[1].z, .7); aro.append((x - .2, y, h))
    curva(rosa, aro, .034, True)
    moeda(ouroc(), (-.2, 0, 1.05), (90, 0, 0), .4, .3)
    grupo([o for o in bpy.data.objects if o.parent is None and o.type in ('MESH', 'CURVE')], (0, 0, -.12), (0, 0, -38))
    estudio(); camera(alt=27, escala=3.0, alvo=(0, 0, .05))
@peca
def presente():
    azul = mat('azul', '#2146ff', .3, capa=1, capa_rug=.06); tampa = mat('tampa', '#3b61ff', .28, capa=1, capa_rug=.05); fita = mat('fita', '#f6f7ff', .22, capa=.8, sss=.15)
    caixa(azul, (0, 0, -.38), (1.62, 1.62, 1.2), .07); caixa(tampa, (0, 0, .36), (1.78, 1.78, .42), .08)
    for r in (0, 90): caixa(fita, (0, 0, -.38), (.36, 1.66, 1.21), .015, (0, 0, r)); caixa(fita, (0, 0, .362), (.36, 1.82, .435), .03, (0, 0, r))
    def laco(ang, tam, inc, alt):  # alça de fita larga: gota no perfil, estreita no nó e cheia na ponta
        N = 56; K = 8; V = []; F = []
        for k in range(N + 1):
            t = 2*pi*k/N; x = tam*(1 - cos(t))/2; z = tam*.6*sin(t)*sin(t/2)**.7; w = .08 + .15*sin(t/2)**.8
            for q in range(K + 1): u = 2*q/K - 1; V.append((x, u*w, z*(1 - .06*u*u)))
        for k in range(N):
            for q in range(K): a = k*(K+1) + q; F.append((a, a + 1, a + K + 2, a + K + 1))
        me = bpy.data.meshes.new('l'); me.from_pydata(V, [], F); o = obj(me, fita); so = o.modifiers.new('s', 'SOLIDIFY'); so.thickness = .035; so.offset = 0; bisel(o, .012, 3); return poe(o, (0, 0, alt), (0, -inc, ang))
    for a, t, i in ((0, .84, 20), (180, .84, 20), (90, .84, 20), (270, .84, 20), (45, .66, 54), (135, .66, 54), (225, .66, 54), (315, .66, 54)): laco(a, t, i, .6)
    esfera(fita, (0, 0, .78), (.17, .17, .15))
    grupo([o for o in bpy.data.objects if o.parent is None], (0, 0, -.12), (0, 0, 32)); estudio(); camera(alt=24, escala=3.25)
@peca
def moedas(): moeda(prata(.2), (0, 0, 0), (0, 0, 0)); estudio(); camera(alt=26, escala=2.2)

# ---------- categorias de gasto (cat-<id>, os ids de BAS_CAT_IC) ----------
def cena(giro=-28, alt=20, escala=2.6, dz=0): grupo([o for o in bpy.data.objects if o.parent is None and o.type != 'LIGHT'], (0, 0, dz), (0, 0, giro)); estudio(); camera(alt=alt, escala=escala)
def onda(raio, amp, n, z, esp, m):  # disco de borda ondulada (alface, queijo derretido)
    P = [(raio*(1 + amp*cos(n*t))*cos(t), raio*(1 + amp*cos(n*t))*sin(t)) for t in [2*pi*k/240 for k in range(240)]]; o = extruda(m, P, esp, esp*.45, (0, 0, z), (90, 0, 0)); return o
@peca
def cat_comida():
    pao = mat('pao', '#f0a243', .34, capa=.55, capa_rug=.2, sss=.35); miolo = mat('miolo', '#ffe2ae', .6, sss=.3); carne = mat('carne', '#6b2f1c', .55, capa=.5, ruido=.7); queijo = mat('q', '#ffc21f', .3, capa=.5, sss=.4); alface = mat('a', '#59c23b', .4, capa=.4, sss=.4); tomate = mat('t', '#ee3f32', .25, capa=.8, sss=.3); gerg = mat('g', '#fff2d2', .4)
    torno(pao, [(0, -.72), (.78, -.72), (.92, -.68), (.99, -.58), (1.0, -.48), (.96, -.38), (.9, -.36), (0, -.36)]); torno(carne, [(0, -.34), (.9, -.34), (1.0, -.3), (1.05, -.2), (1.03, -.1), (.95, -.05), (0, -.05)])
    q = placa(queijo, (0, 0, -.02), 1.72, 1.72, .05, .06, .02, (90, 0, 12)); q.modifiers.new('sd', 'SUBSURF').subdivision_type = 'SIMPLE'; q.modifiers['sd'].levels = 4
    for x in (.5, -.45): tubo(tomate, (x, -.3 if x > 0 else .25, .05), .52, .09, None, .035)
    torno(tomate, [(0, .02), (.9, .02), (.95, .06), (.9, .1), (0, .1)]); L = [onda(1.0, .045, 11, .15, .09, alface)]
    torno(pao, [(0, .92), (.3, .9), (.58, .81), (.82, .64), (.97, .43), (1.0, .32), (.97, .24), (.88, .2), (0, .2)])
    import random; random.seed(4)
    for k in range(34):
        a = k*2.39996; r = .8*math.sqrt((k + .5)/34); z = .92 - .2*(r/.8)**2 - .36*(r/.8)**5*.5 - .02; n = Vector((r*cos(a)*.9, r*sin(a)*.9, 1.2)).normalized(); o = esfera(gerg, (r*cos(a), r*sin(a), z), (.062, .036, .03)); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = n.to_track_quat('Z', 'Y') @ Matrix.Rotation(random.random()*6, 4, 'Z').to_quaternion()
    cena(-20, 16, 2.5)
@peca
def cat_mercado():
    cesta = mat('c', '#2d55ff', .35, capa=.7); verde = mat('v', '#4fbf3e', .4, capa=.4, sss=.3); lar = mat('l', '#ff8a24', .42, capa=.4, sss=.3, ruido=.15); ver = mat('m', '#ee3b3b', .2, capa=1, sss=.2); leite = massa('#ffffff'); pao = mat('p', '#e9a454', .45, capa=.3, sss=.3); am = mat('am', '#ffd21f', .35, capa=.5, sss=.3)
    b = placa(cesta, (0, 0, -.5), 1.9, 1.15, .72, .3, .03, (90, 0, 0)); b.data.materials[0] = cesta
    for v in b.data.vertices:
        if v.co.y < 0: v.co.x *= 1; v.co.z *= 1
    for z in (-.66, -.46, -.26): placa(mat('ri', '#163ae0', .4, capa=.5), (0, 0, z), 1.925, 1.175, .07, .31, .03, (90, 0, 0))
    placa(massa(), (0, 0, -.1), 2.04, 1.29, .14, .35, .06, (90, 0, 0))
    caixa(leite, (-.55, .15, .35), (.5, .46, 1.0), .05); caixa(cesta, (-.55, -.085, .3), (.505, .02, .36), .008); extruda(leite, [(-.25, 0), (.25, 0), (0, .24)], .46, .03, (-.55, .15, .84)); caixa(leite, (-.55, .15, 1.09), (.08, .46, .14), .02)
    esfera(ver, (.02, -.3, .13), (.27, .27, .25)); esfera(lar, (.5, -.3, .13), .26); esfera(ver, (.25, .1, .2), (.27, .27, .25)); curva(mat('cb', '#5b3a1f', .6), [(.02, -.3, .33), (.03, -.3, .42), (.08, -.3, .48)], .02)
    curva(pao, [(.35, .35, 0), (.5, .32, .6), (.66, .28, 1.1)], .17, taper=[1, 1, .75])
    for k in range(3): curva(am, [(-.1 + k*.1, -.38 + k*.02, .1 + k*.05), (-.28 + k*.1, -.46, .28 + k*.05), (-.34 + k*.1, -.42, .5 + k*.04)], .075, taper=[.7, 1, .45])
    for a in range(5): esfera(verde, (.62 + .12*cos(a*1.3), .1 + .12*sin(a*1.3), .42 + .07*(a % 2)), .16)
    curva(massa(), [(-.95, 0, -.1), (-1.0, 0, .5), (-.6, 0, 1.28), (0, 0, 1.45), (.6, 0, 1.28), (1.0, 0, .5), (.95, 0, -.1)], .045)
    cena(-24, 20, 3.0, -.2)
@peca
def cat_casa():
    par = massa('#fff6ea'); telha = mat('t', '#ff5b47', .4, capa=.45, sss=.15); azul = mat('a', '#2d55ff', .3, capa=.7); jan = mat('j', '#ffd98a', .15, capa=1, emi=.35); mad = mat('m', '#b8703a', .5, capa=.3); grama = mat('g', '#5cc74a', .55, sss=.3)
    placa(grama, (0, 0, -.86), 2.5, 2.2, .16, .5, .07, (90, 0, 0)); extruda(par, [(-.75, -.8), (.75, -.8), (.75, .15), (0, .82), (-.75, .15)], 1.25, .04)
    for d in (-1, 1): caixa(telha, (d*.5, 0, .5), (1.32, 1.6, .15), .06, (0, d*41.8, 0))
    caixa(par, (.42, .25, .85), (.24, .24, .6), .04); caixa(telha, (.42, .25, 1.16), (.32, .32, .1), .04)
    placa(azul, (-.28, -.63, -.42), .4, .74, .08, .12, .02); esfera(ouro(), (-.15, -.69, -.42), .035); placa(par, (.32, -.63, -.28), .52, .52, .08, .08, .02); placa(jan, (.32, -.66, -.28), .42, .42, .06, .05, .01)
    caixa(par, (.32, -.7, -.28), (.035, .03, .42), .008); caixa(par, (.32, -.7, -.28), (.42, .03, .035), .008); placa(jan, (0, -.63, .32), .3, .3, .06, .149, .01); caixa(mad, (.32, -.74, -.59), (.6, .16, .1), .03)
    for x, y, r in ((.95, -.6, .24), (.98, .3, .3), (-1.0, -.35, .26)): esfera(grama, (x, y, -.62), r)
    cena(-30, 18, 2.95, -.1)
@peca
def cat_carro():
    lata = mat('l', '#ff4338', .18, capa=1, capa_rug=.03); vid = mat('v', '#0d1a3f', .06, capa=1); pneu = mat('p', '#15161c', .6); aro = prata(.25); luzm = mat('f', '#fff3c4', .1, capa=1, emi=.5); lan = mat('la', '#ff2a2a', .15, capa=1, emi=.3); para = prata(.2)
    c = extruda(lata, [(-1.25, -.28), (1.22, -.28), (1.3, -.12), (1.26, .12), (1.12, .24), (.66, .32), (-.98, .34), (-1.22, .22), (-1.3, 0)], 1.12, .16); c.modifiers['b'].segments = 10
    t = extruda(lata, [(-.88, .25), (.6, .25), (.26, .82), (.14, .88), (-.6, .88), (-.72, .82)], .98, .14); t.modifiers['b'].segments = 10
    extruda(vid, [(-.84, .25), (.56, .25), (.24, .8), (-.68, .8)], .93, .1)  # vidro por dentro; a lata é recortada nas janelas
    def corta(o): b = t.modifiers.new('x', 'BOOLEAN'); b.object = o; b.solver = 'EXACT'; C.view_layer.objects.active = t; [bpy.ops.object.modifier_apply(modifier=m.name) for m in list(t.modifiers)]; bpy.data.objects.remove(o)
    corta(extruda(vid, [(-.09, .36), (.45, .36), (.2, .75), (-.09, .75)], 3, .03)); corta(extruda(vid, [(-.76, .36), (-.2, .36), (-.2, .75), (-.63, .75)], 3, .03)); corta(placa(vid, (0, 0, .555), .8, .39, 4, .08, .02, (0, 0, 90))); t.data.shade_auto_smooth() if hasattr(t.data, 'shade_auto_smooth') else None
    for x in (-.74, .74):
        for d in (-1, 1): tubo(mat('ca', '#0a0b10', .8), (x, d*.5, -.24), .37, .16, (90, 0, 0), .02); tubo(pneu, (x, d*.53, -.32), .31, .22, (90, 0, 0), .07); tubo(aro, (x, d*.645, -.32), .18, .04, (90, 0, 0), .015); [caixa(pneu, (x + .1*cos(a), d*.665, -.32 + .1*sin(a)), (.045, .02, .045), .015) for a in [2*pi*k/5 for k in range(5)]]
    for d in (-1, 1): esfera(luzm, (1.21, d*.38, .06), (.09, .14, .11)); esfera(lan, (-1.25, d*.4, .08), (.05, .12, .09)); None if d > 0 else caixa(lata, (.47, -.6, .42), (.12, .16, .1), .04)
    caixa(para, (1.3, 0, -.2), (.1, 1.1, .1), .04); caixa(para, (-1.3, 0, -.18), (.1, 1.1, .1), .04); caixa(vid, (1.29, 0, -.02), (.04, .44, .1), .02)
    cena(-42, 20, 2.95, -.1)
@peca
def cat_saude():
    ver = mat('v', '#ff3d5e', .2, capa=1, sss=.25); br = massa('#ffffff', capa=.8); L = []
    P = [(.062*16*sin(t)**3, .062*(13*cos(t) - 5*cos(2*t) - 2*cos(3*t) - cos(4*t))) for t in [2*pi*k/160 for k in range(160)]]; bpy.context.view_layer.update()
    o = extruda(ver, P, .3, 0); r = funde([o], ver, .03, 60); 
    for v in r.data.vertices: pass
    c = extruda(br, [(x*.13, z*.13) for x, z in ((1, 3), (1, 1), (3, 1), (3, -1), (1, -1), (1, -3), (-1, -3), (-1, -1), (-3, -1), (-3, 1), (-1, 1), (-1, 3))], .22, .055, (0, -.22, .1)); c.modifiers['b'].segments = 10
    cena(-22, 12, 2.5)
@peca
def cat_lazer():
    br = massa('#ffffff'); ver = mat('v', '#ff3b4e', .35, capa=.5); pip = mat('pi', '#ffe9a8', .5, sss=.5); pc = mat('pc', '#ffcf5a', .45, sss=.4); n = 16
    for k in range(n):
        a0, a1 = 2*pi*k/n, 2*pi*(k+1)/n; q = [a0 + (a1-a0)*i/6 for i in range(7)]; me = bpy.data.meshes.new('f'); V = [(.6*cos(a), .6*sin(a), -.95) for a in q] + [((.9 + .03*sin(pi*(i/6)))*cos(a), (.9 + .03*sin(pi*(i/6)))*sin(a), .3 + .07*sin(pi*(i/6))) for i, a in enumerate(q)]; me.from_pydata(V, [], [(i, i+1, i+8, i+7) for i in range(6)]); o = obj(me, ver if k % 2 else br); so = o.modifiers.new('s', 'SOLIDIFY'); so.thickness = .05
    tubo(br, (0, 0, -.94), .6, .06); import random; random.seed(7)
    for k in range(46):
        a = k*2.4; r = .84*math.sqrt((k + .5)/46); z = .3 + .42*math.sqrt(max(0, 1 - (r/.95)**2)); q = []
        for j in range(5): d = Vector((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(-.6, 1))).normalized()*.085; esfera(pip if j else pc, (r*cos(a) + d.x, r*sin(a) + d.y, z + d.z), random.uniform(.075, .11))
    cena(-20, 20, 2.55, .08)
@peca
def cat_compras():
    az = mat('az', '#ff5fa2', .32, capa=.7, capa_rug=.1); esc = mat('es', '#d93a80', .4, capa=.5); br = massa('#ffffff'); p2 = mat('p2', '#2d55ff', .32, capa=.7)
    def sacola(m, x, y, z, k, g, mi):
        L = [extruda(m, [(-.62, -.8), (.62, -.8), (.7, .62), (-.7, .62)], .66, .035)]; L.append(caixa(mi, (0, 0, .6), (1.3, .56, .08), .02)); L += [curva(br, [(-.3, d*.34, .5), (-.32, d*.36, .95), (-.16, d*.36, 1.18), (.16, d*.36, 1.18), (.32, d*.36, .95), (.3, d*.34, .5)], .042) for d in (-1, 1)]; L += [tubo(ouro(), (e*.3, -.345, .5), .06, .03, (90, 0, 0), .01) for e in (-1, 1)]
        L.append(extruda(br, [(a*.36, b*.36) for a, b in contorno()], .03, .012, (0, -.345, -.12))); return grupo(L, (x, y, z), (0, 0, g), k)
    sacola(p2, .5, .42, .1, .92, 16, mat('e2', '#173ad8', .4)); sacola(az, -.3, -.25, -.12, .95, -8, esc)
    cena(-20, 17, 2.9, -.1)
@peca
def cat_contas():
    pap = mat('p', '#fffdf6', .55, sss=.15); cin = mat('c', '#c9cde0', .6); az = mat('a', '#2d55ff', .35, capa=.6); am = mat('am', '#ffc21f', .22, capa=1, sss=.2); n = 9; W = 1.36
    P = [(-W/2, 1.0), (W/2, 1.0)] + [(W/2 - W*i/(2*n), -1.0 + (.1 if i % 2 else 0)) for i in range(2*n + 1)]; o = extruda(pap, P, .05, .008)
    caixa(az, (0, -.04, .74), (W, .02, .5), .004); extruda(pap, [(a*.17, b*.17) for a, b in contorno()], .03, .008, (0, -.06, .74))
    for k, (l, m) in enumerate(((.62, cin), (.5, cin), (.7, cin), (.42, cin))): caixa(m, (-W/2 + .16 + l/2, -.035, .3 - k*.22), (l, .02, .075), .008); caixa(cin, (W/2 - .26, -.035, .3 - k*.22), (.2, .02, .075), .008)
    caixa(az, (.3, -.035, -.68), (.5, .02, .13), .01)
    r = extruda(am, [(.12, .62), (-.4, -.1), (-.04, -.1), (-.16, -.66), (.42, .14), (.05, .14), (.3, .62)], .24, .07, (.66, -.34, -.42), (0, 8, 0)); r.modifiers['b'].segments = 10
    cena(-24, 12, 2.7)
@peca
def cat_educacao():
    pap = mat('p', '#fffaf0', .6); azul = mat('a', '#1b2f9e', .4, capa=.5)
    def livro(cor, z, g, w=1.7, p=1.25, h=.3): m = mat('l', cor, .35, capa=.6); return grupo([caixa(pap, (.03, 0, 0), (w - .1, p - .1, h - .08), .02), caixa(m, (0, 0, h/2 - .025), (w, p, .055), .025), caixa(m, (0, 0, -h/2 + .025), (w, p, .055), .025), tubo(m, (-w/2 + .02, 0, 0), h/2, p, (90, 0, 0), .025), caixa(massa(), (-w/2 - .115, 0, 0), (.03, .3, .16), .01)], (0, 0, z), (0, 0, g))
    livro('#ff5b47', -.75, 6); livro('#2fbf71', -.44, -8, 1.6); livro('#ffb020', -.13, 5, 1.55)
    tubo(azul, (0, 0, .2), .48, .34, None, .05, .52); placa(azul, (0, 0, .42), 1.62, 1.62, .08, .06, .03, (90, 0, 45)); esfera(ouro(), (0, 0, .48), (.07, .07, .04)); curva(ouro(.3), [(0, 0, .48), (.4, -.42, .49), (.62, -.68, .47), (.66, -.72, .2)], .022); tubo(ouro(.35), (.66, -.72, .02), .05, .3, None, .02, .085)
    cena(-22, 22, 2.75, .1)
@peca
def cat_pessoal():
    vd = mat('v', '#ff9fc4', .06, capa=1, trans=.55); liq = mat('li', '#ff6fa8', .1, capa=1); tp = prata(.18); br = massa('#ffffff')
    placa(vd, (0, 0, -.3), 1.35, 1.3, .62, .3, .1); placa(br, (0, -.33, -.3), .74, .62, .03, .08, .01); extruda(liq, [(a*.2, b*.2) for a, b in contorno()], .03, .008, (0, -.36, -.3)); tubo(tp, (0, 0, .42), .26, .2, None, .04); tubo(ouro(.2), (0, 0, .56), .2, .12, None, .03); caixa(tp, (0, 0, .86), (.56, .46, .5), .1)
    cena(-26, 16, 2.6)
@peca
def cat_coracao():
    v = mat('v', '#ff3d6e', .16, capa=1, sss=.3)
    for k, p, g in ((.062, (-.18, -.2, -.1), 10), (.036, (.78, .2, .5), -16)): o = extruda(v, [(k*16*sin(t)**3, k*(13*cos(t) - 5*cos(2*t) - 2*cos(3*t) - cos(4*t))) for t in [2*pi*j/160 for j in range(160)]], .42*k/.062, 0); o = funde([o], v, .03 if k > .05 else .018, 70 if k > .05 else 60); poe(o, p, (0, g, 0))
    cena(-16, 10, 2.7)
@peca
def cat_pet():
    p = mat('p', '#f2a65a', .5, capa=.2, sss=.4); r = mat('r', '#ff8fb0', .4, capa=.4, sss=.4); os = massa('#fffaf0', capa=.6)
    funde([esfera(p, (0, 0, -.3), (.72, .3, .6)), esfera(p, (-.38, 0, -.5), (.36, .28, .34)), esfera(p, (.38, 0, -.5), (.36, .28, .34))], p, .025, 30); esfera(r, (0, -.27, -.36), (.44, .1, .34))
    for x, z, g in ((-.72, .22, 22), (-.27, .56, 8), (.27, .56, -8), (.72, .22, -22)): esfera(p, (x, 0, z), (.235, .24, .31), (0, -g, 0)); esfera(r, (x, -.2, z), (.13, .07, .18), (0, -g, 0))
    L = [tubo(os, (0, 0, 0), .11, .7, (0, 90, 0), .02)] + [esfera(os, (a*.38, 0, b*.13), .17) for a in (-1, 1) for b in (-1, 1)]; o = funde(L, os, .02, 16); poe(o, (.62, -.5, -.86), (0, -22, 0))
    cena(-20, 12, 2.75, .05)
@peca
def cat_viagem():
    m = mat('m', '#ff6b4a', .28, capa=.9); e = mat('e', '#d9452a', .35, capa=.6); pr = prata(.22); pt = mat('pt', '#1a1c26', .4, capa=.4); am = mat('am', '#ffc83a', .3, capa=.6); az = mat('az', '#2d55ff', .3, capa=.6); br = massa('#ffffff')
    placa(m, (0, 0, -.12), 1.28, 1.62, .56, .22, .1)
    for x in (-.42, -.21, 0, .21, .42): placa(e, (x, -.275, -.12), .055, 1.36, .05, .027, .02)
    placa(pt, (0, 0, -.12), 1.3, 1.64, .035, .23, .008); 
    for x in (-.24, .24): caixa(pr, (x, .12, .95), (.05, .05, .6), .015)
    caixa(pt, (0, .12, 1.27), (.62, .12, .11), .05); curva(pt, [(-.2, 0, .68), (-.18, 0, .84), (.18, 0, .84), (.2, 0, .68)], .045)
    for x in (-.46, .46):
        for y in (-.17, .17): tubo(pt, (x, y, -1.04), .1, .08, (0, 90, 0), .03)
    tubo(br, (-.2, -.315, .22), .25, .03, (90, 0, 0), .01); tubo(az, (-.2, -.335, .22), .21, .03, (90, 0, 0), .01); extruda(br, [(a*.15, b*.15) for a, b in contorno()], .02, .006, (-.2, -.355, .22)); placa(am, (.24, -.315, -.42), .5, .28, .03, .06, .01, (0, -10, 0)); caixa(br, (.24, -.335, -.42), (.3, .01, .05), .004, (0, -10, 0))
    cena(-28, 14, 2.85, -.05)
@peca
def cat_tech():
    cor = prata(.25, '#c9d3ff'); tela = mat('t', '#1a35ff', .08, capa=1, emi=.35); pt = mat('p', '#05060c', .1, capa=1); br = mat('b', '#ffffff', .3, emi=.6); cores = ['#ff5b6e', '#ffc13a', '#35c97a', '#ffffff', '#ff8a24', '#a66bff', '#39b8ff', '#ff6fb0', '#7ee08b']
    placa(cor, (0, 0, 0), 1.08, 2.14, .16, .22, .05); placa(pt, (0, -.075, 0), 1.0, 2.06, .03, .19, .01); placa(tela, (0, -.092, 0), .93, 1.99, .012, .16, .004); placa(pt, (0, -.102, .85), .3, .09, .012, .044, .004)
    for i, c in enumerate(cores): placa(mat('i', c, .3, capa=.6, emi=.12), (-.27 + .27*(i % 3), -.11, .3 - .28*(i//3)), .2, .2, .03, .055, .01)
    placa(br, (0, -.105, -.9), .34, .025, .01, .012, .002); placa(mat('d', '#7f98ff', .3, emi=.2), (0, -.104, -.72), .8, .2, .012, .08, .004); caixa(cor, (.55, 0, .3), (.03, .06, .3), .012)
    cena(-24, 10, 2.6)
@peca
def cat_assin():
    cor = mat('c', '#1b1d29', .3, capa=.7); tela = mat('t', '#e5183a', .12, capa=1, emi=.25); br = massa('#ffffff', capa=.7)
    placa(cor, (0, 0, .1), 2.1, 1.36, .16, .2, .06); placa(tela, (0, -.085, .1), 1.92, 1.18, .03, .13, .01); p = extruda(br, [(-.24, .34), (.38, 0), (-.24, -.34)], .16, .07, (0, -.16, .1)); p.modifiers['b'].segments = 10
    caixa(cor, (0, .02, -.68), (.24, .1, .28), .03); placa(cor, (0, .02, -.84), .95, .5, .08, .2, .03, (90, 0, 0))
    cena(-24, 12, 2.75)
@peca
def cat_esporte():
    ps = mat('p', '#20222e', .35, capa=.6); az = mat('a', '#2d55ff', .3, capa=.8); pr = prata(.2); tubo(pr, (0, 0, 0), .11, 2.3, (0, 90, 0), .03); tubo(ps, (0, 0, 0), .135, .7, (0, 90, 0), .02)
    for d in (-1, 1): tubo(az, (d*.55, 0, 0), .62, .22, (0, 90, 0), .07); tubo(ps, (d*.79, 0, 0), .5, .2, (0, 90, 0), .06); tubo(az, (d*.98, 0, 0), .36, .14, (0, 90, 0), .05); tubo(pr, (d*.665, 0, 0), .24, .02, (0, 90, 0), .005)
    grupo([o for o in bpy.data.objects], (0, 0, 0), (0, 24, 0)); cena(-34, 20, 2.75)
@peca
def cat_outros():
    m = mat('m', '#8a6bff', .3, capa=.8, sss=.15)
    for k, (x, z) in enumerate(((-.52, .52), (.52, .52), (-.52, -.52), (.52, -.52))): placa(mat('q', ['#2d55ff', '#ffc13a', '#35c97a', '#ff5b6e'][k], .28, capa=.9, sss=.1), (x, 0, z), .88, .88, .5, .26, .12)
    cena(-26, 18, 2.75)


@peca
def saco():  # o peso da gangorra: saco de dinheiro de pano, com o Cifrão estampado
    pano = mat('pano', '#f1f2ff', .6, capa=.15, sss=.25, ruido=.1); corda = mat('cd', '#ffd58a', .5, capa=.2); br = mat('em', '#2d49ff', .35, capa=.5)
    P = [(0, -.92), (.55, -.92), (.8, -.86), (.96, -.68), (1.0, -.42), (.94, -.12), (.78, .18), (.54, .42), (.34, .54), (.29, .62), (.33, .7), (.46, .86), (.56, .98), (.5, .99), (.36, .88), (0, .8)]; me = bpy.data.curves.new('p', 'CURVE'); o = torno(pano, P, seg=192)
    for v in o.data.vertices:
        a = math.atan2(v.co.y, v.co.x); z = v.co.z; k = max(0, min(1, (z - .05)/.5)); amp = .075*k + .006; f = 1 + amp*sin(a*11 + z*2) + .012*sin(a*5 + 1); v.co.x *= f; v.co.y *= f*.82
        if z > .8: v.co.z += .06*sin(a*5.5)
    o.modifiers.new('s', 'SUBSURF').render_levels = 2; bpy.ops.mesh.primitive_torus_add(major_radius=.33, minor_radius=.055, major_segments=96, minor_segments=24, location=(0, 0, .62)); q = obj(C.object, corda); q.scale = (1, .84, 1); esfera(corda, (.06, -.31, .6), (.09, .07, .08))
    for d in (-1, 1): curva(corda, [(.06, -.33, .6), (.06 + d*.12, -.42, .5), (.06 + d*.17, -.5, .3)], .032)
    e = extruda(br, [(a*.52, b*.52) for a, b in contorno()], .07, .02, (0, 0, 0)); me = e.data; C.view_layer.objects.active = e; bpy.ops.object.select_all(action='DESELECT'); e.select_set(True)
    m = e.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = .014; bpy.ops.object.convert(target='MESH'); e.data.shade_smooth(); e.modifiers.new('sm', 'SMOOTH').iterations = 4
    for v in e.data.vertices:  # acompanha a barriga do saco, por fora das pregas
        z = v.co.z - .24; r = next((a[0] + (b[0] - a[0])*(z - a[1])/(b[1] - a[1]) for a, b in zip(P[1:], P[2:]) if a[1] <= z <= b[1]), .9)*1.035; v.co.y = v.co.y - math.sqrt(max(.01, r*r - v.co.x**2))*.82 - .02; v.co.z = z
    cena(0, 10, 2.35)
@peca
def calendario():  # de frente: o número é escrito por cima, na página em branco (x 14% a 86%, y 36% a 84%)
    pg = mat('pg', '#ffffff', .5, emi=.16); az = mat('az', '#ff4b57', .28, capa=.8); pr = prata(.2); 
    for k in range(3): placa(pg, (0, .1 - k*.045, -.02 + k*.012), 1.9, 1.9, .035, .24, .014)
    extruda(az, [(.95, .46)] + [(.95 - .24 + .24*cos(rd(a)), .81 + .24*sin(rd(a))) for a in range(0, 91, 6)] + [(-.95 + .24 - .24*sin(rd(a)), .81 + .24*cos(rd(a))) for a in range(0, 91, 6)] + [(-.95, .46)], .16, .035, (0, -.04, 0))
    for x in (-.52, .52): tubo(mat('b', '#7c1420', .6), (x, -.125, .74), .085, .02, (90, 0, 0), .005); curva(pr, [(x, -.12, .74), (x, -.3, .84), (x, -.24, 1.06), (x, 0, 1.12), (x, .14, 1.0), (x, .14, .8)], .045)
    estudio(); camera(alt=7, escala=2.45, alvo=(0, 0, .04))

# ---------- primeiro uso guiado (gui-*): partes vazias por dentro, para o app encher com o que a pessoa responde ----------
@peca
def gui_moeda():  # uma moeda da pilha, vista um pouco de cima; a pilha é a mesma imagem repetida
    moeda(prata(.24, '#e9edff'), (0, 0, 0), (0, 0, -20), 1, .34, mat('m2', '#4a68ff', .25, metal=.6, capa=.8)); estudio(1.05); camera(alt=17, escala=2.12)
@peca
def gui_pote():  # vidro de verdade; o app escolhe o quadro pelo valor (gui_pote_0 a 8)
    import random; random.seed(3); vd = fino(); tp = massa('#ffffff', capa=.8); az = prata(.2, '#dfe5fb')
    P = [(0, -1.0), (.3, -1.0), (.6, -1.0), (.76, -.97), (.85, -.88), (.885, -.72), (.885, -.4), (.885, 0), (.885, .36), (.865, .52), (.8, .64), (.72, .72), (.7, .78), (.7, .86), (.7, .92)]
    po = claro(torno(vd, P)); po.modifiers.new('s', 'SUBSURF').render_levels = 2; torno(tp, [(0, .82), (.76, .82), (.8, .86), (.8, 1.06), (.76, 1.12), (0, 1.12)]); torno(az, [(.8, .9), (.815, .92), (.815, 1.0), (.8, 1.02)])
    base = moeda(ouro(.2), (0, 0, 0), (0, 0, 0), .245, .3); filhos = [o for o in bpy.data.objects if o.parent == base]
    for o in filhos: o.select_set(True)
    L = []; z = -.9; n = 0
    while z < .66:  # camadas de moedas deitadas e tortas, como quem encheu aos poucos
        rmax = .56 if z < .5 else .44
        for k in range(9 if rmax > .5 else 6):
            a = k*2*pi/(7 if k < 7 else 2) + n*.9 + random.uniform(-.2, .2); r = (rmax if k < (7 if rmax > .5 else 5) else .16) * random.uniform(.92, 1); L.append((r*cos(a), r*sin(a), z + random.uniform(0, .05), random.uniform(-26, 26), random.uniform(-26, 26), random.uniform(0, 360)))
        z += .1; n += 1
    copias = []
    for i, (x, y, zz, ra, rb, rc) in enumerate(L):
        e = bpy.data.objects.new('g', None); C.scene.collection.objects.link(e); poe(e, (x, y, zz), (ra, rb, rc)); 
        for f in filhos: c = f.copy(); C.scene.collection.objects.link(c); c.parent = e; c.matrix_parent_inverse = Matrix(); c.matrix_basis = f.matrix_basis; copias.append((i, c))
    for f in filhos: f.hide_render = True
    estudio(1.0); camera(alt=9, escala=2.5, alvo=(0, 0, .04))
    for q in (range(9) if PX > 400 else (2, 8)):
        for i, c in copias: c.hide_render = i >= len(L)*q/8
        render('gui_pote_%d' % q)
@peca
def gui_maquina():  # maquininha com a tela em branco (o app escreve por cima)
    cor = massa('#f7f8ff', capa=.7); lado = mat('ld', '#2d49ff', .3, capa=.8); tela = mat('t', '#0b1a8f', .1, capa=1); pt = mat('p', '#101432', .25, capa=.8); tec = massa('#ffffff', capa=.5); ver = mat('v', '#ff4b57', .3, capa=.7); am = mat('am', '#ffc21f', .3, capa=.7); vd = mat('vd', '#20bf73', .3, capa=.7); cinza = mat('cz', '#8f9ad8', .5)
    placa(lado, (0, .1, 0), 1.62, 2.36, .3, .32, .1); placa(cor, (0, -.08, 0), 1.6, 2.34, .22, .31, .09); placa(pt, (0, -.2, .56), 1.36, .86, .05, .17, .02); placa(tela, (0, -.225, .56), 1.27, .77, .03, .13, .012)
    for l in range(4):
        for c in range(3): m = [ver, am, vd][c] if l == 3 else tec; placa(m, (-.43 + c*.43, -.235, -.12 - l*.27), .36, .2, .13, .075, .04); placa(massa() if l == 3 else cinza, (-.43 + c*.43, -.305, -.12 - l*.27), .09, .035, .012, .017, .004)
    placa(pt, (0, -.1, -1.165), 1.0, .06, .24, .028, .01); estudio(); camera(alt=7, escala=2.62)
@peca
def gui_cartao():  # o cartão que entra por baixo da maquininha
    placa(mat('c', '#1d37ff', .25, capa=1), (0, 0, 0), 1.0, 1.55, .035, .1, .012); placa(prata(.25), (0, -.025, .3), .26, .2, .015, .04, .006); extruda(massa(), [(a*.2, b*.2) for a, b in contorno()], .02, .006, (0, -.025, -.32)); estudio(); camera(alt=7, escala=2.62)
@peca
def aliancas():  # duas alianças cruzadas, uma com brilhante de verdade
    o1 = ouro(.12); dm = mat('dm', '#f4f8ff', .0, trans=1, ior=2.1, capa=1); pr = prata(.12)
    def anel(R, p, r): L = [torno(o1, [(R + .13*cos(a)*(1 if cos(a) > 0 else .7), .17*sin(a)) for a in [2*pi*k/40 for k in range(41)]], seg=256)]; return grupo(L, p, r)
    anel(.82, (-.34, 0, 0), (90, 0, 18)); anel(.7, (.52, .02, -.28), (68, 14, -30))
    n = 8; V = [(0, 0, -.3)] + [(.3*cos(2*pi*k/16), .3*sin(2*pi*k/16), .02) for k in range(16)] + [(.17*cos(2*pi*(k + .5)/8), .17*sin(2*pi*(k + .5)/8), .14) for k in range(8)]; F = [(0, 1 + (k + 1) % 16, 1 + k) for k in range(16)] + [tuple(range(17, 25))]
    for k in range(8): a = 1 + (2*k) % 16; b = 1 + (2*k + 1) % 16; c = 1 + (2*k + 2) % 16; F += [(a, b, 17 + k), (b, c, 17 + k), (c, 17 + (k + 1) % 8, 17 + k)]
    me = bpy.data.meshes.new('d'); me.from_pydata(V, [], F); d = obj(me, dm, False); q = [d]
    for k in range(6): a = 2*pi*k/6; q.append(curva(pr, [(.1*cos(a), .1*sin(a), -.36), (.22*cos(a), .22*sin(a), -.12), (.29*cos(a), .29*sin(a), .05), (.25*cos(a), .25*sin(a), .08)], .024))
    q.append(tubo(pr, (0, 0, -.35), .13, .08, None, .02)); grupo(q, (-.34, 0, 1.3), (0, 0, 10), 1.25); cena(-14, 14, 2.9, -.25)
@peca
def gui_celular():  # corpo de titânio e tela acesa em branco
    cor = prata(.28, '#cfd7ff'); pt = mat('p', '#04050c', .1, capa=1); tela = mat('t', '#1a35ff', .1, capa=1, emi=.25)
    placa(cor, (0, 0, 0), 2.0, 3.6, .22, .36, .07); placa(pt, (0, -.1, 0), 1.9, 3.5, .04, .32, .016); placa(tela, (0, -.122, 0), 1.8, 3.4, .012, .28, .004); placa(pt, (0, -.134, 1.5), .52, .15, .012, .074, .004)
    for z, h in ((.95, .2), (.55, .36), (.1, .36)): caixa(cor, (-1.0, 0, z), (.05, .09, h), .02)
    estudio(); camera(alt=5, escala=2.3, alvo=(0, 0, .8))
@peca
def gui_impressora():  # de onde a nota sai: corpo branco, tampa de vidro com a bobina dentro, fenda escura
    cor = massa('#ffffff', capa=.7); az = mat('az', '#2d49ff', .28, capa=.9); pt = mat('p', '#0a0d26', .5); pap = mat('pap', '#fffdf6', .6, sss=.1); vd = vidro('#dfe7ff', .03); lz = mat('lz', '#39e08e', .3, emi=2); vd = fino(borda=.5)
    placa(cor, (0, 0, -.02), 3.3, .92, 1.0, .32, .1); placa(az, (0, -.47, -.22), 3.02, .3, .12, .14, .03); placa(pt, (0, -.525, -.24), 2.7, .11, .06, .05, .01)
    tubo(pap, (0, -.05, .5), .34, 2.3, (0, 90, 0), .02); tubo(az, (0, -.05, .5), .09, 2.46, (0, 90, 0), .02)
    arco = [(a, .5) for a in range(-8, 189, 4)] + [(a, .455) for a in range(188, -9, -4)]; o = extruda(vd, [(r*cos(rd(a)), r*sin(rd(a))) for a, r in arco], 2.6, .008, (0, -.05, .42), (0, 0, 90)); claro(o)
    for d in (-1, 1): tubo(cor, (d*1.33, -.05, .42), .53, .12, (0, 90, 0), .04)
    placa(lz, (1.32, -.55, .16), .1, .1, .03, .049, .008); placa(massa('#c9d2ff'), (-1.32, -.55, .16), .22, .1, .03, .049, .008)
    estudio(); camera(alt=12, escala=3.7, alvo=(0, 0, .16))
@peca
def gui_redoma():  # campânula de vidro; o sonho entra no meio (frente e fundo na mesma imagem)
    vd = fino(); br = massa('#ffffff', capa=.8); az = prata(.2, '#dfe5fb'); n = 40
    F = [(.92*cos(t), .18 + .92*sin(t)) for t in [pi/2*(1 - k/n) for k in range(n + 1)]]; D = [(.885*cos(t), .18 + .885*sin(t)) for t in [pi/2*k/n for k in range(n + 1)]]
    claro(torno(vd, [(max(0, x), z) for x, z in F] + [(.92, -.72)])); esfera(br, (0, 0, 1.14), .085)
    torno(br, [(0, -.95), (1.06, -.95), (1.12, -.9), (1.12, -.8), (1.06, -.73), (0, -.73)]); torno(mat('aro', '#2d49ff', .3, capa=.8), [(.95, -.74), (.99, -.72), (.99, -.69), (.95, -.67), (.94, -.7)]); estudio(); camera(alt=11, escala=2.42, alvo=(0, 0, .08))
    M = [o for o in bpy.data.objects if o.type == 'MESH']; frente = [M[0], M[1]]  # o sonho fica entre as duas imagens
    for nome, L in (('gui_redoma_base', M[2:]), ('gui_redoma_vidro', frente)):
        for o in M: o.hide_render = o not in L
        render(nome)
@peca
def gui_cama():  # cabeceira, travesseiro, colchão e edredom em gomos; a parte da frente sai separada (gui_cama_frente)
    az = mat('az', '#2d49ff', .4, capa=.5); br = massa('#ffffff', capa=.1, rug=.6); ed = mat('ed', '#5f7bff', .62, sss=.2); mad = mat('md', '#1b2fc4', .35, capa=.6)
    placa(az, (0, .95, .55), 3.3, 1.9, .3, .5, .12)
    for x in (-.8, 0, .8):
        for z in (.2, .85): placa(az, (x, .78, z), .74, .58, .18, .2, .08)
    tr = []
    for x in (-.0,): c = caixa(br, (x, .42, .52), (2.1, .55, .95), .24, (-14, 0, 0), 12); c.modifiers.new('s', 'SUBSURF').render_levels = 1; tr.append(c)
    caixa(br, (0, -.4, -.32), (3.0, 2.6, .5), .16); caixa(mad, (0, -.4, -.7), (3.2, 2.8, .32), .1)
    for x in (-1.35, 1.35): tubo(mad, (x, -1.6, -.95), .11, .3, None, .03, .08)
    fr = []; bpy.ops.mesh.primitive_grid_add(x_subdivisions=200, y_subdivisions=130, size=1); g = obj(C.object, ed); g.scale = (3.24, 1.75, 1); bpy.ops.object.transform_apply(scale=True)
    for v in g.data.vertices:
        x, y = v.co.x, v.co.y; q = (abs(sin(x*pi/.54))*abs(sin((y + .87)*pi/.58)))**.45; v.co.z = .16*q + .03*sin(x*2.3 + y); bx = max(0, abs(x) - 1.42); by = max(0, -.42 - y)
        v.co.z -= max(bx*2.6, by*2.1); v.co.x -= math.copysign(bx*.72, x) if bx else 0; v.co.y += by*.62
    poe(g, (0, -.92, .06)); so = g.modifiers.new('so', 'SOLIDIFY'); so.thickness = .07; g.modifiers.new('sb', 'SUBSURF').render_levels = 1; fr.append(g)
    d = caixa(br, (0, -.1, .12), (3.2, .42, .24), .11, None, 10); d.modifiers.new('s', 'SUBSURF').render_levels = 1; fr.append(d)
    estudio(); camera(alt=20, escala=3.75, alvo=(0, 0, .15)); todos = [o for o in bpy.data.objects if o.type == 'MESH']
    for o in todos: o.hide_render = o in fr
    render('gui_cama_fundo')
    for o in todos: o.hide_render = o not in fr
    render('gui_cama_frente')
@peca
def gui_envelope():  # o papel fica no meio: fundo e frente do envelope em vidro fosco, com o lacre do Cifrão
    vd = mat('ev', '#dbe3ff', .28, trans=.85, ior=1.25, capa=.6); az = mat('az', '#2d49ff', .3, capa=.9); br = massa()
    placa(vd, (0, 0, 0), 3.0, 1.5, .1, .16, .04)
    for d in (-1, 1): extruda(vd, [(d*1.47, -.68), (d*1.47, .7), (d*.04, -.12)] if d > 0 else [(d*1.47, .7), (d*1.47, -.68), (d*.04, -.12)], .05, .02, (0, -.09, 0))
    extruda(vd, [(-1.44, -.72), (1.44, -.72), (.1, .12), (0, .16), (-.1, .12)], .06, .025, (0, -.14, 0)); tubo(az, (0, -.21, .02), .27, .08, (90, 0, 0), .035); extruda(br, [(a*.17, b*.17) for a, b in contorno()], .04, .012, (0, -.26, .02)); estudio(); camera(alt=5, escala=3.2)

@peca
def diamante():  # lapidação brilhante de verdade: mesa, coroa e pavilhão em facetas
    d = mat('d', '#9fd8ff', .03, capa=1, trans=.0, metal=.12); import bmesh; n = 16; me = bpy.data.meshes.new('d'); V = [(0, 0, -1.0)]; F = []
    aneis = [(8, .56, .5, 0), (8, .78, .36, .5), (16, 1.0, .1, 0), (16, 1.0, .03, 0), (8, .52, -.45, .5)]; ini = []
    for q, r, z, f in aneis: ini.append(len(V)); V += [(r*cos(2*pi*(k + f)/q), r*sin(2*pi*(k + f)/q), z) for k in range(q)]
    A, B, G, H, I = ini; F.append(tuple(A + k for k in range(8)))
    for k in range(8):
        j = (k + 1) % 8; F += [(A+k, B+k, A+j), (B+k, G+2*k+1, G+(2*k+2) % 16, A+j)[:0] or (A+j, B+k, G+(2*k+2) % 16, B+j)]; F += [(B+k, G+2*k, G+2*k+1), (B+k, G+2*k+1, G+(2*k+2) % 16)]
        F += [(I+k, H+(2*k+1), H+2*k), (I+k, H+(2*k+2) % 16, H+2*k+1), (I+k, 0, I+j, H+(2*k+2) % 16)]
    for k in range(16): j = (k + 1) % 16; F.append((G+k, H+k, H+j, G+j))
    me.from_pydata(V, [], F); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    cores = ['#d9f1ff', '#6db9ff', '#ffffff', '#2f86ff', '#a8dcff', '#0f5cf0']; me2 = me; o = obj(me, liso=False)
    for i, c in enumerate(cores): me.materials.append(mat('f%d' % i, c, .04, capa=1, metal=.1))  # cada faceta devolve uma luz diferente, como a pedra cortada
    for i, p in enumerate(me.polygons): p.material_index = 2 if len(p.vertices) == 8 else (i*7 + i//5) % 6
    bisel(o, .008, 2); o.rotation_euler = (rd(0), 0, rd(11)); cena(0, 18, 2.5, .22)
@peca
def estrela():
    m = ouroc(.2); P = []; n = 5  # pontas redondas e o miolo estufado, como um balão macio
    for k in range(10): a = pi/2 + 2*pi*k/10; r = .5 if k % 2 else 1.02; P.append((r*cos(a), r*sin(a)))
    L = [extruda(m, P, .34, 0)]; o = funde(L, m, .024, 70)
    for x in [o]:
        C.view_layer.objects.active = x; [bpy.ops.object.modifier_apply(modifier=q.name) for q in list(x.modifiers)]
        for v in x.data.vertices: r = math.hypot(v.co.x, v.co.z); v.co.y *= 1 + 1.15*max(0, 1 - r/.95)**1.1
        x.data.shade_smooth()
    cena(-20, 10, 2.5)
@peca
def trofeu():
    m = ouroc(.17); az = mat('a', '#1f3fe0', .28, capa=1, capa_rug=.05); esc = mat('e', '#16207a', .35, capa=.8)
    torno(m, [(0, .0), (.16, .01), (.36, .1), (.52, .28), (.62, .56), (.66, .86), (.675, 1.0), (.72, 1.04), (.73, 1.08), (.7, 1.12), (.65, 1.1), (.61, 1.0), (.56, .62), (.46, .34), (.3, .18), (0, .12)])
    torno(m, [(0, -.62), (.36, -.62), (.38, -.58), (.36, -.53), (.24, -.49), (.13, -.4), (.09, -.28), (.1, -.2), (.17, -.15), (.18, -.1), (.12, -.06), (.12, .02), (0, .03)])
    for d in (-1, 1): curva(m, [(d*.64, 0, .92), (d*.86, 0, 1.02), (d*1.08, 0, .86), (d*1.04, 0, .56), (d*.8, 0, .36), (d*.5, 0, .3)], .062, taper=[1.1, 1, 1, 1, .95, 1.1])
    caixa(az, (0, 0, -.76), (.98, .98, .28), .06); caixa(esc, (0, 0, -.96), (1.18, 1.18, .16), .05); caixa(m, (0, -.5, -.76), (.5, .03, .14), .014)
    P = []  # estrela em relevo na taça
    for k in range(10): a = pi/2 + 2*pi*k/10; r = .095 if k % 2 else .21; P.append((r*cos(a), r*sin(a)))
    e = extruda(mat('b', '#fff6d8', .2, capa=1), P, .09, .025, (0, -.63, .62), (-9, 0, 0)); cena(-24, 14, 2.75, -.1)
@peca
def maleta():
    c = mat('c', '#a8562c', .34, capa=.75, capa_rug=.18, ruido=.12); esc = mat('e', '#6f3216', .4, capa=.5); m = ouroc(.2); cl = mat('cl', '#e9b27a', .5)
    placa(c, (0, 0, -.12), 2.0, 1.3, .62, .2, .1); placa(esc, (0, 0, .2), 2.014, .634, .03, .1, .008, (90, 0, 0))
    for x in (-.62, .62): placa(esc, (x, 0, -.12), .2, 1.33, .655, .05, .02); placa(m, (x, -.345, .2), .26, .3, .05, .06, .018); tubo(esc, (x, -.38, .14), .03, .03, (90, 0, 0), .008); [tubo(m, (x, -.335, z), .028, .03, (90, 0, 0), .01) for z in (-.62, -.42)]
    curva(esc, [(-.36, 0, .52), (-.36, 0, .82), (-.2, 0, .92), (.2, 0, .92), (.36, 0, .82), (.36, 0, .52)], .066)
    for x in (-.36, .36): caixa(m, (x, 0, .555), (.2, .2, .07), .025)
    placa(cl, (0, -.32, -.32), .5, .26, .03, .05, .01); extruda(esc, [(a*.1, b*.1) for a, b in contorno()], .02, .006, (0, -.342, -.32))
    cena(-26, 16, 2.75, -.05)

VARIAS = {'gui_pote', 'gui_cama', 'gui_redoma'}  # estas renderizam os próprios quadros
def malha(nome):  # a mesma peça para o 3D vivo (src/comum/sonhos-3d.js): malha por material, com a sombra dos vãos já pronta em cada ponto
    import struct, json, array; dg = C.evaluated_depsgraph_get(); G = {}; T = Matrix.Rotation(rd(-float(os.environ.get('TILT', '8'))), 4, 'X').inverted(); tris = 0; alvo = int(os.environ.get('TRI', '16000'))
    bruto = []
    for o in [x for x in bpy.data.objects if x.type in ('MESH', 'CURVE') and not x.hide_render]:
        e = o.evaluated_get(dg); me = bpy.data.meshes.new_from_object(e, preserve_all_data_layers=True, depsgraph=dg); me.transform(T @ o.matrix_world); me.calc_loop_triangles(); bruto.append((o, me)); tris += len(me.loop_triangles)
    for o in list(bpy.data.objects):
        if o.type in ('MESH', 'CURVE'): bpy.data.objects.remove(o)
    L = []; raiz = sum(math.sqrt(len(me.loop_triangles)) for o, me in bruto)
    for o, me in bruto:
        n = bpy.data.objects.new('x', me); C.scene.collection.objects.link(n); k = len(me.loop_triangles)
        if tris > alvo and k > 300: d = n.modifiers.new('d', 'DECIMATE'); d.ratio = min(1, max(300, alvo*math.sqrt(k)/raiz)/k)  # peça pequena guarda mais detalhe
        L.append(n)
    dg = C.evaluated_depsgraph_get(); bv = []; from mathutils.bvhtree import BVHTree; VV = []; FF = []; pronto = []
    for n in L:
        me = bpy.data.meshes.new_from_object(n.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg); me.calc_loop_triangles(); b = len(VV); VV += [v.co.copy() for v in me.vertices]; FF += [tuple(b + i for i in t.vertices) for t in me.loop_triangles]; pronto.append(me)
    bvh = BVHTree.FromPolygons(VV, FF); import random; random.seed(3); D = []
    for k in range(48): z = 1 - (k + .5)/48; r = math.sqrt(1 - z*z); a = k*2.39996; D.append(Vector((r*cos(a), r*sin(a), z)))
    tam = max(max(v[i] for v in VV) - min(v[i] for v in VV) for i in range(3)); alc = tam*.42; cache = {}
    def ao(p, n):
        q = n.to_track_quat('Z', 'Y'); s = 0
        for d in D: h = bvh.ray_cast(p + n*tam*.002, q @ d, alc); s += 1 if h[0] is None else min(1, h[3]/alc)*.75
        return s/48
    for me in pronto:
        ns = me.corner_normals
        for t in me.loop_triangles:
            m = me.materials[t.material_index] if me.materials else None; g = G.setdefault(m.name if m else '-', {'m': m, 'v': {}, 'P': [], 'I': []})
            for li in t.loops:
                v = me.vertices[me.loops[li].vertex_index].co; nn = ns[li].vector; ch = (round(v.x, 4), round(v.y, 4), round(v.z, 4), round(nn.x, 1), round(nn.y, 1), round(nn.z, 1)); i = g['v'].get(ch)
                if i is None: i = g['v'][ch] = len(g['P']); g['P'].append((v.copy(), nn.copy()))
                g['I'].append(i)
    esc = max(max(abs(c) for c in v) for v in VV); cab = {'e': round(esc, 5), 'g': []}; pos = array.array('h'); nor = array.array('b'); idx = array.array('H'); nt = 0
    for g in G.values():
        assert len(g['P']) < 65536; b = next(x for x in g['m'].node_tree.nodes if x.type == 'BSDF_PRINCIPLED').inputs; lin1 = lambda c: [round(x, 4) for x in list(c)[:3]]
        cab['g'].append({'n': len(g['P']), 'i': len(g['I']), 'c': lin1(b['Base Color'].default_value), 'r': round(b['Roughness'].default_value, 3), 'm': round(b['Metallic'].default_value, 3), 'k': round(b['Coat Weight'].default_value, 3), 'kr': round(b['Coat Roughness'].default_value, 3), 'x': round(b['Emission Strength'].default_value, 3)})
        for p, n in g['P']: pos.extend((round(p.x/esc*32767), round(p.z/esc*32767), round(-p.y/esc*32767), 0)); nor.extend((round(n.x*127), round(n.z*127), round(-n.y*127), round((.38 + .62*ao(p, n))*127)))
        idx.extend(g['I']); nt += len(g['I'])//3
    h = json.dumps(cab, separators=(',', ':')).encode(); h += b' '*(-len(h) % 4); f = os.path.join(SAI, nome + '.bin'); open(f, 'wb').write(struct.pack('<I', len(h)) + h + pos.tobytes() + nor.tobytes() + idx.tobytes()); print('malha', nome, nt, 'tri', os.path.getsize(f)//1024, 'KB', flush=True)
MALHA = os.environ.get('MALHA')  # MALHA=1: em vez da foto, grava <objeto>.bin

for q in QUAIS:
    try: limpa(); PECAS[q](); malha(q) if MALHA else q in VARIAS or render(q)
    except Exception as e: import traceback; traceback.print_exc()
