# Objetos 3D do app, modelados e renderizados no Blender (Cycles), com a mesma luz de estúdio e fundo transparente.
# Uso: "E:/tools/blender/blender.exe" -b --factory-startup --python scripts/objetos3d.py -- <pasta de saída> <objeto,objeto...> [amostras] [px]
# Sai PNG; scripts/objetos3d-webp.py corta e grava em assets/img. Objeto novo: uma função com @peca.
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
    s.render.film_transparent = True; s.render.resolution_x = s.render.resolution_y = PX; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'; s.view_settings.view_transform = 'Standard'; s.render.threads_mode = 'FIXED'; s.render.threads = 8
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
ouro = lambda rug=.2: mat('ouro', '#f2bd52', rug, metal=1); prata = lambda rug=.2, cor='#dfe5fb': mat('prata', cor, rug, metal=1)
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
        for x in (.5, -.52): L.append(tubo(rosa, (x, d*.42, -.78), .21, .5, None, .08, .17))
    corpo = funde(L, rosa, .02, 26)
    for d in (-1, 1):
        o = funde([esfera(rosa, (0, 0, 0), (.21, .1, .26)), esfera(rosa, (.05, 0, .2), (.09, .06, .14))], rosa, .012, 10); poe(o, (.42, d*.5, .74), (d*-24, 24, d*16)); i = esfera(esc, (0, 0, 0), (.12, .05, .17)); poe(i, (.485, d*.515, .75), (d*-24, 24, d*16))
        esfera(esc, (1.165, d*.115, .03), (.03, .05, .088)); esfera(preto, (.8, d*.42, .3), (.088, .088, .112), (0, 0, d*24)); esfera(bran, (.866, d*.42 - .035, .35), .03); esfera(mat('bo', '#ff6f9c', .5, sss=.4), (.79, d*.58, .04), (.05, .1, .075), (0, 0, d*38))
    curva(rosa, [(-.98 - .035*i/4, .15*sin(i*.62), .16 + .14*cos(i*.62)) for i in range(17)], .045, taper=[1 - .035*i for i in range(17)])
    caixa(mat('f', '#8d2a4c', .5), (-.02, 0, .905), (.5, .1, .1), .045)
    moeda(ouro(.18), (-.02, 0, 1.16), (90, 0, 0), .36, .24)
    grupo([o for o in bpy.data.objects if o.parent is None and o.type in ('MESH', 'CURVE')], (0, 0, -.12), (0, 0, -38))
    estudio(); camera(alt=14, escala=3.05)
@peca
def presente():
    azul = mat('azul', '#2146ff', .3, capa=1, capa_rug=.06); tampa = mat('tampa', '#3b61ff', .28, capa=1, capa_rug=.05); fita = mat('fita', '#f6f7ff', .22, capa=.8, sss=.15)
    caixa(azul, (0, 0, -.38), (1.62, 1.62, 1.2), .07); caixa(tampa, (0, 0, .36), (1.78, 1.78, .42), .08)
    for r in (0, 90): caixa(fita, (0, 0, -.38), (.36, 1.66, 1.21), .015, (0, 0, r)); caixa(fita, (0, 0, .362), (.36, 1.82, .435), .03, (0, 0, r))
    def laco(ang, tam, inc, alt):  # alça de fita larga, com espessura e dobra
        P = [(0, 0), (.22, .1), (.55, .34), (.86, .46), (1.02, .34), (.98, .14), (.72, .02), (.36, -.02), (0, 0)]; d = bpy.data.curves.new('l', 'CURVE'); d.dimensions = '3D'; d.extrude = .17; d.bevel_depth = .012; d.bevel_resolution = 4; d.resolution_u = 32; s = d.splines.new('BEZIER'); s.bezier_points.add(len(P) - 1)
        for q, (x, z) in zip(s.bezier_points, P): q.co = (x*tam, 0, z*tam); q.handle_left_type = q.handle_right_type = 'AUTO'
        o = bpy.data.objects.new('l', d); C.scene.collection.objects.link(o); d.materials.append(fita); d.twist_mode = 'Z_UP'
        for q in s.bezier_points: q.tilt = rd(90)
        so = o.modifiers.new('s', 'SOLIDIFY'); so.thickness = .03; return poe(o, (0, 0, alt), (0, -inc, ang))
    for a, t, i in ((0, .86, 14), (180, .86, 14), (90, .8, 20), (270, .8, 20), (45, .66, 42), (135, .66, 42), (225, .66, 42), (315, .66, 42)): laco(a, t, i, .6)
    esfera(fita, (0, 0, .72), (.2, .2, .17))
    grupo([o for o in bpy.data.objects if o.parent is None], (0, 0, -.12), (0, 0, 32)); estudio(); camera(alt=24, escala=3.25)
@peca
def moedas(): moeda(prata(.2), (0, 0, 0), (0, 0, 0)); estudio(); camera(alt=26, escala=2.2)

for q in QUAIS: limpa(); PECAS[q](); render(q)
