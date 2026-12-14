# Blender-Szene "8 Minuten" (headless: blender -b -P scene.py -- START END [BREITE] [SAMPLES] [AUSGABE])
import bpy, math, sys, random
from mathutils import Vector
a = sys.argv[sys.argv.index('--') + 1:]
F0, F1 = int(a[0]), int(a[1]); RW = int(a[2]) if len(a) > 2 else 540; SMP = int(a[3]) if len(a) > 3 else 24
OUT = a[4] if len(a) > 4 else '/tmp/f_'
FPS = 30
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SMP; sc.cycles.use_denoising = False
sc.cycles.max_bounces = 3; sc.render.resolution_x = RW; sc.render.resolution_y = int(RW * 16 / 9); sc.render.fps = FPS
sc.frame_start, sc.frame_end = F0, F1; sc.render.image_settings.file_format = 'PNG'; sc.render.filepath = OUT
sc.view_settings.view_transform = 'Filmic' if 'Filmic' in [e.identifier for e in bpy.types.ColorManagedViewSettings.bl_rna.properties['view_transform'].enum_items] else 'Standard'
sc.view_settings.look = 'None'
vt=[e.identifier for e in bpy.types.ColorManagedViewSettings.bl_rna.properties['view_transform'].enum_items]
if 'AgX' in vt: sc.view_settings.view_transform='AgX'
def t2f(s): return int(round(s * FPS))
def mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; n.clear(); return m, n, l
# --- Welt: Sterne
w = bpy.data.worlds.new('W'); sc.world = w; w.use_nodes = True; wn = w.node_tree.nodes; wl = w.node_tree.links; wn.clear()
tc = wn.new('ShaderNodeTexCoord'); no = wn.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 900; no.inputs['Detail'].default_value = 0
cr = wn.new('ShaderNodeMapRange'); cr.inputs['From Min'].default_value = 0.87; cr.inputs['From Max'].default_value = 0.9
bg = wn.new('ShaderNodeBackground'); bg.inputs['Strength'].default_value = 2.2; wo = wn.new('ShaderNodeOutputWorld')
wl.new(tc.outputs['Generated'], no.inputs['Vector']); wl.new(no.outputs['Fac'], cr.inputs['Value']); wl.new(cr.outputs['Result'], bg.inputs['Color']); wl.new(bg.outputs['Background'], wo.inputs['Surface'])
# --- Sonne
OFF0 = t2f(1.75)
bpy.ops.mesh.primitive_uv_sphere_add(radius=3, segments=96, ring_count=48, location=(0, 0, 0)); sun = bpy.context.object; sun.name = 'Sun'; bpy.ops.object.shade_smooth()
m, n, l = mat('SunM'); tc = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); no = n.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 5; no.inputs['Detail'].default_value = 12
ramp = n.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].color = (0.9, 0.18, 0.02, 1); ramp.color_ramp.elements[1].color = (1, 0.82, 0.35, 1)
em = n.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = 2.2; o = n.new('ShaderNodeOutputMaterial')
l.new(tc.outputs['Object'], mp.inputs['Vector']); l.new(mp.outputs['Vector'], no.inputs['Vector']); l.new(no.outputs['Fac'], ramp.inputs['Fac']); l.new(ramp.outputs['Color'], em.inputs['Color']); l.new(em.outputs['Emission'], o.inputs['Surface'])
sun.data.materials.append(m)
sun.hide_render = False; sun.keyframe_insert('hide_render', frame=OFF0)
sun.hide_render = True; sun.keyframe_insert('hide_render', frame=OFF0 + 1)
for fc in sun.animation_data.action.fcurves: [setattr(k, 'interpolation', 'CONSTANT') for k in fc.keyframe_points]
dr = mp.inputs['Rotation']  # Granulation wandert
dr.default_value = (0, 0, 0); dr.keyframe_insert('default_value', frame=0); dr.default_value = (0, 0, 1.5); dr.keyframe_insert('default_value', frame=t2f(2))
OFF = t2f(1.75)  # Sonne aus
em.inputs['Strength'].default_value = 2.2; em.inputs['Strength'].keyframe_insert('default_value', frame=OFF - 1)
em.inputs['Strength'].default_value = 0; em.inputs['Strength'].keyframe_insert('default_value', frame=OFF)
for fc in sun.data.materials[0].node_tree.animation_data.action.fcurves: [setattr(k, 'interpolation', 'CONSTANT') for k in fc.keyframe_points] if 'Strength' in fc.data_path else None
# Sonnenlicht (Punktlicht, Stellvertreter fürs Licht, das noch unterwegs ist): aus bei Ankunft der Lichtfront
ARR = t2f(13)
bpy.ops.object.light_add(type='POINT', location=(0, 0, 0)); L = bpy.context.object; L.data.energy = 9e4; L.data.shadow_soft_size = 3
L.data.keyframe_insert('energy', frame=ARR - 1); L.data.energy = 0; L.data.keyframe_insert('energy', frame=ARR)
# --- Erde: Bahn bis ARR, dann geradeaus (Tangente)
R = 26; om = 0.5 / ARR
def pos(f):
    if f <= ARR: ang = 0.2 + om * f; return Vector((R * math.cos(ang), R * math.sin(ang), 0))
    ang = 0.2 + om * ARR; p0 = Vector((R * math.cos(ang), R * math.sin(ang), 0)); v = Vector((-math.sin(ang), math.cos(ang), 0)) * (R * om); return p0 + v * (f - ARR) * 1.6
bpy.ops.mesh.primitive_uv_sphere_add(radius=2.4, segments=96, ring_count=48); E = bpy.context.object; E.name = 'Earth'; bpy.ops.object.shade_smooth()
m, n, l = mat('EarthM'); tc = n.new('ShaderNodeTexCoord'); no = n.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 2.2; no.inputs['Detail'].default_value = 8
ramp = n.new('ShaderNodeValToRGB'); ramp.color_ramp.interpolation = 'CONSTANT'
ramp.color_ramp.elements[0].position = 0; ramp.color_ramp.elements[0].color = (0.02, 0.12, 0.45, 1); ramp.color_ramp.elements[1].position = 0.52; ramp.color_ramp.elements[1].color = (0.12, 0.3, 0.1, 1)
e3 = ramp.color_ramp.elements.new(0.64); e3.color = (0.45, 0.38, 0.22, 1); e4 = ramp.color_ramp.elements.new(0.8); e4.color = (0.9, 0.92, 0.95, 1)
cn = n.new('ShaderNodeTexNoise'); cn.inputs['Scale'].default_value = 3.5; cn.inputs['Detail'].default_value = 10; cm = n.new('ShaderNodeMapRange'); cm.inputs['From Min'].default_value = 0.52; cm.inputs['From Max'].default_value = 0.68
mix = n.new('ShaderNodeMixRGB'); mix.inputs['Color2'].default_value = (1, 1, 1, 1)
bs = n.new('ShaderNodeBsdfPrincipled'); bs.inputs['Roughness'].default_value = 0.55
# Stadtlichter: Emission nur auf Land, sichtbar wenn unbeleuchtet (Stärke konstant klein)
ci = n.new('ShaderNodeTexNoise'); ci.inputs['Scale'].default_value = 40; ci.inputs['Detail'].default_value = 0
cmr = n.new('ShaderNodeMapRange'); cmr.inputs['From Min'].default_value = 0.72; cmr.inputs['From Max'].default_value = 0.76
land = n.new('ShaderNodeMath'); land.operation = 'GREATER_THAN'; land.inputs[1].default_value = 0.54
lm = n.new('ShaderNodeMath'); lm.operation = 'MULTIPLY'; ce = n.new('ShaderNodeEmission'); ce.inputs['Color'].default_value = (1, 0.72, 0.35, 1); ce.inputs['Strength'].default_value = 1.6
mixs = n.new('ShaderNodeAddShader'); o = n.new('ShaderNodeOutputMaterial')
for a_, b_ in [(tc.outputs['Object'], no.inputs['Vector']), (tc.outputs['Object'], cn.inputs['Vector']), (tc.outputs['Object'], ci.inputs['Vector']), (no.outputs['Fac'], ramp.inputs['Fac']), (ramp.outputs['Color'], mix.inputs['Color1']),
               (cn.outputs['Fac'], cm.inputs['Value']), (cm.outputs['Result'], mix.inputs['Fac']), (mix.outputs['Color'], bs.inputs['Base Color']), (no.outputs['Fac'], land.inputs[0]), (ci.outputs['Fac'], cmr.inputs['Value']),
               (land.outputs['Value'], lm.inputs[0]), (cmr.outputs['Result'], lm.inputs[1]), (lm.outputs['Value'], ce.inputs['Strength']), (bs.outputs['BSDF'], mixs.inputs[0]), (ce.outputs['Emission'], mixs.inputs[1]), (mixs.outputs['Shader'], o.inputs['Surface'])]: l.new(a_, b_)
E.data.materials.append(m); E.rotation_euler = (math.radians(23), 0, 0)
E.rotation_euler = (math.radians(23), 0, 0); E.keyframe_insert('rotation_euler', frame=0); E.rotation_euler = (math.radians(23), 0, 14); E.keyframe_insert('rotation_euler', frame=t2f(22))
for f in range(0, t2f(22) + 1, 3): E.location = pos(f); E.keyframe_insert('location', frame=f)
# Lichtfront (dünner Ring, wächst mit Lichtgeschwindigkeits-Verhältnis: Sonne-Erde ~ 8:20 -> sichtbar ab 6 s bis 13 s)
bpy.ops.mesh.primitive_torus_add(major_radius=1, minor_radius=0.012, major_segments=256, minor_segments=12); T = bpy.context.object; T.name = 'Front'
m, n, l = mat('FrontM'); em = n.new('ShaderNodeEmission'); em.inputs['Color'].default_value = (1, 0.85, 0.5, 1); em.inputs['Strength'].default_value = 40; o = n.new('ShaderNodeOutputMaterial'); l.new(em.outputs['Emission'], o.inputs['Surface']); T.data.materials.append(m)
for f, r in [(t2f(6), 3.2), (ARR, R)]: T.scale = (r, r, r); T.keyframe_insert('scale', frame=f)
T.hide_render = True; T.keyframe_insert('hide_render', frame=0); T.hide_render = False; T.keyframe_insert('hide_render', frame=t2f(6) - 1); T.keyframe_insert('hide_render', frame=ARR); T.hide_render = True; T.keyframe_insert('hide_render', frame=ARR + 1)
for fc in T.animation_data.action.fcurves:
    if 'hide_render' in fc.data_path: [setattr(k, 'interpolation', 'CONSTANT') for k in fc.keyframe_points]
# --- Kamera
cd = bpy.data.cameras.new('C'); cd.lens = 40; cam = bpy.data.objects.new('Cam', cd); sc.collection.objects.link(cam); sc.camera = cam
def key(s, loc, tgt, lens=40):
    cam.location = loc; cd.lens = lens; cam.keyframe_insert('location', frame=t2f(s)); cd.keyframe_insert('lens', frame=t2f(s))
    d = Vector(tgt) - Vector(loc); cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); cam.keyframe_insert('rotation_euler', frame=t2f(s))
# A Sonne Nahaufnahme, B Totale, C Fahrt zur Erde (folgt der Front), D Erde fliegt weg, E Nachtseite
key(0, (0, -16, 0.5), (0, 0, 0), 35); key(1.7, (0, -9.5, 0.3), (0, 0, 0), 35)
key(2.0, (4, -70, 50), (13, 0, 0), 24); key(6, (6, -66, 47), (13, 0, 0), 24)
P=pos(ARR); pp = Vector((P.y, -P.x, 0)).normalized(); key(9.5, tuple(P*0.55 + pp*18 + Vector((0, 0, 10))), tuple(P*0.8), 30); key(13, tuple(P*0.78 + pp*10 + Vector((0, 0, 4))), tuple(P), 40)
key(19, (-5 + pos(t2f(19)).x, pos(t2f(19)).y - 14, 4), tuple(pos(t2f(19))), 50)
key(22, (pos(t2f(22)).x - 3, pos(t2f(22)).y - 6, 1.6), tuple(pos(t2f(22))), 50)
for fc in list(cam.animation_data.action.fcurves) + list(cd.animation_data.action.fcurves):
    for k in fc.keyframe_points: k.interpolation = 'BEZIER'
# Kontrastierende Gegenlicht-Hilfe für dunkle Erde (sehr schwach, Mond-/Sternlicht)
bpy.ops.object.light_add(type='SUN', rotation=(math.radians(60), 0, math.radians(30))); S2 = bpy.context.object; S2.data.energy = 0.08; S2.data.color = (0.5, 0.6, 1)
# Glare
sc.use_nodes = True; ct = sc.node_tree; ct.nodes.clear(); rl = ct.nodes.new('CompositorNodeRLayers'); gl = ct.nodes.new('CompositorNodeGlare'); gl.glare_type = 'FOG_GLOW'; gl.quality = 'MEDIUM'; gl.threshold = 2.5; gl.mix = 0.0
co = ct.nodes.new('CompositorNodeComposite'); ct.links.new(rl.outputs['Image'], gl.inputs['Image']); ct.links.new(gl.outputs['Image'], co.inputs['Image'])
if '--still' in a or F0 == F1: pass
sc.frame_set(F0)
bpy.ops.render.render(animation=(F1 > F0), write_still=(F1 == F0))
