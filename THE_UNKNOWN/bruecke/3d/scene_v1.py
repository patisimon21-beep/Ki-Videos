# Blender-Szene "Brücke bei Nacht": 4 Cartoon-Figuren, 1 Laterne. Zeitplan aus schedule.json (Sekunden).
# blender -b -P scene.py -- START END BREITE SAMPLES AUSGABE
import bpy, math, sys, json, os
from mathutils import Vector
a = sys.argv[sys.argv.index('--') + 1:]
F0, F1 = int(a[0]), int(a[1]); RW = int(a[2]) if len(a) > 2 else 540; SMP = int(a[3]) if len(a) > 3 else 24; OUT = a[4] if len(a) > 4 else '/tmp/b_'
FPS = 30; SCH = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'schedule.json')))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SMP; sc.cycles.use_denoising = False; sc.cycles.max_bounces = 2
sc.render.resolution_x = RW; sc.render.resolution_y = int(RW * 16 / 9); sc.render.fps = FPS; sc.frame_start, sc.frame_end = F0, F1; sc.render.filepath = OUT; sc.frame_step = 2
vt = [e.identifier for e in bpy.types.ColorManagedViewSettings.bl_rna.properties['view_transform'].enum_items]
sc.view_settings.view_transform = 'Standard'
def f(s): return int(round(s * FPS))
def M(name, col, rough=0.8, emit=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough
    if emit: b.inputs['Emission Color'].default_value = (*col, 1); b.inputs['Emission Strength'].default_value = emit
    return m
def lin(h): h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]; return tuple(x ** 2.2 for x in c)
def obj(kind, loc, scale, mat, rot=(0, 0, 0), parent=None, **kw):
    getattr(bpy.ops.mesh, f'primitive_{kind}_add')(location=loc, rotation=rot, **kw); o = bpy.context.object; o.scale = scale; o.data.materials.append(mat)
    if kind in ('uv_sphere', 'cylinder', 'cone'): bpy.ops.object.shade_smooth()
    if parent: o.parent = parent
    return o
# Welt: Abendhimmel (Verlauf)
w = bpy.data.worlds.new('W'); sc.world = w; w.use_nodes = True; n = w.node_tree.nodes; l = w.node_tree.links; n.clear()
tc = n.new('ShaderNodeTexCoord'); sep = n.new('ShaderNodeSeparateXYZ'); ramp = n.new('ShaderNodeValToRGB'); bg = n.new('ShaderNodeBackground'); wo = n.new('ShaderNodeOutputWorld')
ramp.color_ramp.elements[0].position = 0.35; ramp.color_ramp.elements[0].color = (*lin('#ff9a55'), 1); ramp.color_ramp.elements[1].position = 0.75; ramp.color_ramp.elements[1].color = (*lin('#1b2a6b'), 1)
l.new(tc.outputs['Generated'], sep.inputs[0]); l.new(sep.outputs['Z'], ramp.inputs['Fac']); l.new(ramp.outputs['Color'], bg.inputs['Color']); bg.inputs['Strength'].default_value = 1.1; l.new(bg.outputs['Background'], wo.inputs['Surface'])
# Licht
bpy.ops.object.light_add(type='SUN', rotation=(math.radians(70), 0, math.radians(-120))); S = bpy.context.object; S.data.energy = 2.2; S.data.color = (1, 0.7, 0.45); S.data.angle = 0.08
# Gelände
grass = M('grass', lin('#5fbf3b')); dirt = M('dirt', lin('#a3703a')); wood = M('wood', lin('#c98a3d')); rock = M('rock', lin('#8a8f9c')); water = M('water', lin('#2a8fe0'), 0.2)
obj('cube', (-26, 0, -1.5), (20, 40, 1.5), grass); obj('cube', (26, 0, -1.5), (20, 40, 1.5), grass)   # Ufer
obj('plane', (0, 0, -6), (60, 60, 1), water)                                                          # Fluss tief unten
for sgn in (-1, 1): obj('cube', (sgn * 6.2, 0, -4.2), (0.6, 40, 3), rock)                              # Felskante
bpy.ops.object.empty_add(location=(0, 0, 0)); BR = bpy.context.object
for i in range(20): obj('cube', (-6.0 + i * 0.63, 0, -0.07), (0.31, 1.7, 0.07), wood, parent=BR)
for sy in (-1.65, 1.65):
    obj('cylinder', (0, sy, 0.9), (0.05, 0.05, 6.4), wood, rot=(0, math.radians(90), 0), vertices=12) if False else None
for sy in (-1.7, 1.7):
    for x in (-6, -3, 0, 3, 6): obj('cylinder', (x, sy, 0.5), (0.08, 0.08, 0.6), wood, vertices=10)
    o = obj('cylinder', (0, sy, 1.05), (0.04, 0.04, 6.2), wood, rot=(0, math.radians(90), 0), vertices=10)
# Haus rechts
obj('cube', (17, 0, 2), (3.4, 3.2, 2), M('wall', lin('#f3dfb0'))); r = obj('cone', (17, 0, 5.1), (4.9, 4.9, 1.6), M('roof', lin('#c0392b')), vertices=4, rot=(0, 0, math.radians(45)))
obj('cube', (13.55, 0, 1.3), (0.05, 0.7, 1.1), M('door', lin('#ffd27a'), emit=3)); obj('cube', (13.58, 2.1, 2.6), (0.05, 0.5, 0.5), M('win', lin('#ffe08a'), emit=2.5))
bpy.ops.object.light_add(type='POINT', location=(12.5, 0, 1.8)); P = bpy.context.object; P.data.energy = 900; P.data.color = (1, 0.8, 0.5)
# Bäume
import random; random.seed(4)
leaf = M('leaf', lin('#2f9a46')); trunk = M('trunk', lin('#6b4423'))
for i in range(26):
    x = random.choice([-1, 1]) * random.uniform(9, 36); y = random.uniform(-16, 16)
    if abs(x) < 11 and abs(y) < 4: continue
    h = random.uniform(1.4, 2.6); obj('cylinder', (x, y, h * 0.5 - 0.2), (0.25, 0.25, h * 0.6), trunk, vertices=8); obj('cone', (x, y, h + 1.0), (1.2, 1.2, h * 0.9), leaf, vertices=8)
# Figuren
def person(name, col, h, hair, x, y, hat=None, beard=False):
    root = bpy.data.objects.new(name, None); sc.collection.objects.link(root); root.location = (x, y, 0)
    skin = M(name + 's', lin('#f2c29b')); cl = M(name + 'c', lin(col)); pn = M(name + 'p', lin('#2b3a67')); hr = M(name + 'h', lin(hair)); wh = M(name + 'w', (1, 1, 1)); bk = M(name + 'b', (0.01, 0.01, 0.01))
    L = {}
    L['body'] = obj('uv_sphere', (0, 0, 0.95 * h), (0.34 * h, 0.27 * h, 0.42 * h), cl, parent=root, segments=24, ring_count=12)
    L['head'] = obj('uv_sphere', (0, 0, 1.62 * h), (0.3 * h, 0.3 * h, 0.3 * h), skin, parent=root, segments=24, ring_count=12)
    for s in (-1, 1):
        obj('uv_sphere', (0.24 * h, s * 0.1 * h, 1.68 * h), (0.075 * h, 0.075 * h, 0.095 * h), wh, parent=root); obj('uv_sphere', (0.3 * h, s * 0.1 * h, 1.68 * h), (0.035 * h, 0.035 * h, 0.05 * h), bk, parent=root)
        L['arm%d' % s] = obj('cylinder', (0, s * 0.37 * h, 1.05 * h), (0.07 * h, 0.07 * h, 0.32 * h), cl, parent=root, vertices=12)
        L['leg%d' % s] = obj('cylinder', (0, s * 0.14 * h, 0.32 * h), (0.09 * h, 0.09 * h, 0.34 * h), pn, parent=root, vertices=12)
        obj('uv_sphere', (0.07 * h, s * 0.14 * h, 0.04 * h), (0.15 * h, 0.1 * h, 0.07 * h), bk, parent=root)
    obj('uv_sphere', (-0.04 * h, 0, 1.78 * h), (0.31 * h, 0.31 * h, 0.2 * h), hr, parent=root)
    if hat: obj('cylinder', (-0.02 * h, 0, 1.93 * h), (0.34 * h, 0.34 * h, 0.07 * h), M(name + 'hat', lin(hat)), parent=root, vertices=20); obj('cylinder', (-0.02 * h, 0, 2.02 * h), (0.2 * h, 0.2 * h, 0.1 * h), M(name + 'hat2', lin(hat)), parent=root, vertices=20)
    if beard: obj('uv_sphere', (0.2 * h, 0, 1.5 * h), (0.14 * h, 0.2 * h, 0.14 * h), M(name + 'bd', lin('#dddddd')), parent=root)
    root['L'] = list(L.keys()); P_[name] = (root, L, h); return root
P_ = {}
person('p1', '#ff8a1f', 1.0, '#3b2a1d', -9.0, -1.2)             # 1 Min: sportlich orange
person('p2', '#2fbf71', 0.9, '#c0541c', -9.0, -0.4)             # 2 Min: grün
person('p3', '#3b82f6', 1.05, '#222222', -9.0, 0.4, hat='#ffd23f')  # 5 Min: blau mit Hut
person('p4', '#9a63d1', 1.0, '#eeeeee', -9.0, 1.2, beard=True)       # 10 Min: lila, weisser Bart
# Laterne an p1
lamp_m = M('lamp', lin('#ffd27a'), emit=4)
lamp = obj('uv_sphere', (0.35, -0.55, 0.9), (0.13, 0.13, 0.17), lamp_m, parent=P_['p1'][0]); bpy.ops.object.light_add(type='POINT', location=(0, 0, 0)); LL = bpy.context.object; LL.parent = lamp; LL.data.energy = 120; LL.data.color = (1, 0.85, 0.5)
# Bewegung nach Zeitplan: SCH['trips'] = [{"t0":..,"t1":..,"who":["p1","p2"],"dir":1/-1}, ...]; SCH['reset'] = Zeit, ab der alle wieder links stehen
START = {k: (v[0].location.x, v[0].location.y) for k, v in P_.items()}
END_X = 11.0
def setloc(k, fr, x, y, z=0, rz=0): r = P_[k][0]; r.location = (x, y, z); r.rotation_euler = (0, 0, rz); r.keyframe_insert('location', frame=fr); r.keyframe_insert('rotation_euler', frame=fr)
def walk_pose(k, fr, ph, amp):
    _, L, h = P_[k]
    for s in (-1, 1):
        L['leg%d' % s].rotation_euler = (0, math.sin(ph) * amp * s, 0); L['leg%d' % s].keyframe_insert('rotation_euler', frame=fr)
        L['arm%d' % s].rotation_euler = (0, -math.sin(ph) * amp * 0.8 * s, 0); L['arm%d' % s].keyframe_insert('rotation_euler', frame=fr)
pos = {k: [START[k][0], START[k][1]] for k in P_}
lane = {'p1': 0.55, 'p2': -0.55, 'p3': 0.55, 'p4': -0.55}
state = {k: ('L', START[k]) for k in P_}   # Ufer links = x<-6.5, rechts = x>6.5
LX = {k: START[k][0] for k in P_}; RX = {'p1': 9.0, 'p2': 9.6, 'p3': 10.2, 'p4': 10.8}
cur = {k: START[k][0] for k in P_}; yc = {k: START[k][1] for k in P_}
total = f(SCH['end'])
evs = []  # (frame, key, x, y, z, rz)
for k in P_:
    setloc(k, 0, cur[k], yc[k]); walk_pose(k, 0, 0, 0)
def go(k, t0, t1, x1, ylane):
    x0, y0 = cur[k], yc[k]; n = max(2, f(t1) - f(t0))
    for i in range(0, n + 1, 3):
        u = i / n; fr = f(t0) + i; ease = u
        x = x0 + (x1 - x0) * ease; y = y0 + (ylane - y0) * min(1, u * 3) if abs(x0) > 6 or abs(x1) > 6 else ylane
        ph = u * (t1 - t0) * 9; bob = abs(math.sin(ph)) * 0.05
        setloc(k, fr, x, y, bob, 0 if x1 > x0 else math.pi); walk_pose(k, fr, ph, 0.55)
    setloc(k, f(t1), x1, ylane, 0, 0 if x1 > x0 else math.pi); walk_pose(k, f(t1), 0, 0); cur[k] = x1; yc[k] = ylane
def stand(k, t, x, y, rz=0): setloc(k, f(t), x, y, 0, rz); walk_pose(k, f(t), 0, 0); cur[k] = x; yc[k] = y
for tr in SCH['trips']:
    for j, k in enumerate(tr['who']):
        if tr['dir'] > 0: tx = RX[k]; ty = 0.55 if j == 0 else -0.55
        else: tx = LX[k]; ty = 0.55 if j == 0 else -0.55
        setloc(k, f(tr['t0']) - 1, cur[k], yc[k], 0, 0 if tr['dir'] > 0 else math.pi)
        go(k, tr['t0'], tr['t1'], tx if tr['dir'] > 0 else LX[k], ty)
# Reset: alle zurück an den Start (harter Schnitt)
if 'reset' in SCH:
    for k in P_:
        stand(k, SCH['reset'] - 0.02, cur[k], yc[k]); stand(k, SCH['reset'], START[k][0], START[k][1], 0)
# Laterne folgt p1 (ist an p1 geparentet). Kamera:
cd = bpy.data.cameras.new('C'); cam = bpy.data.objects.new('Cam', cd); sc.collection.objects.link(cam); sc.camera = cam
def key(s, loc, tgt, lens=35):
    cam.location = loc; cd.lens = lens; cam.keyframe_insert('location', frame=f(s)); cd.keyframe_insert('lens', frame=f(s))
    cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); cam.keyframe_insert('rotation_euler', frame=f(s))
for c in SCH['cam']: key(c['t'], tuple(c['loc']), tuple(c['tgt']), c.get('lens', 35))
for fc in list(cam.animation_data.action.fcurves) + list(cd.animation_data.action.fcurves):
    for k in fc.keyframe_points: k.interpolation = 'BEZIER'
sc.frame_set(F0)
# Kopfpositionen (Bild-Koordinaten 0..1) für Beschriftungen in Remotion
from bpy_extras.object_utils import world_to_camera_view
if os.environ.get('HEADS'):
    out = []
    for fr in range(F0, F1 + 1):
        sc.frame_set(fr); row = {}
        for k, (r, L, h) in P_.items():
            wp = L['head'].matrix_world.translation + Vector((0, 0, 0.5 * h)); v = world_to_camera_view(sc, cam, wp); row[k] = [round(v.x, 4), round(1 - v.y, 4)]
        out.append(row)
    json.dump(out, open(os.environ['HEADS'], 'w'))
else:
    bpy.ops.render.render(animation=(F1 > F0), write_still=(F1 == F0))
