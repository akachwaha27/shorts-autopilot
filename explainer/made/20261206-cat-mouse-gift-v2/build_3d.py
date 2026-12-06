#!/usr/bin/env python3
"""Low-poly retro 3D Short built entirely in code with Blender's Python module (bpy 5.3, Workbench engine).

usage: python3 build_3d.py <outdir> [--frames a-b | a,b,c] [--res 360x640]
Every model (cat, owner, scientist, mouse, kittens, bedroom, kitchen, forest, classroom) is made below from
bmesh primitives. Poses are a pure function of time: each shot function sets joint rotations from its own
key poses for the frame being rendered, so any frame can be rendered alone. Writes <outdir>/f%04d.png and
<outdir>/anchors_<first>.json (2D positions for the pop-up overlays, used by comp.py).
"""
import json
import math
import os
import random
import sys

import bpy  # noqa: I001 (bpy must load before bmesh)
import bmesh
import numpy as np
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
FPS = 30
DUR = 23.4
rad = math.radians
sin, cos, pi = math.sin, math.cos, math.pi

# ------------------------------------------------------------------ scene
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
COL = S.collection
S.render.engine = "BLENDER_WORKBENCH"
S.render.fps = FPS
S.view_settings.view_transform = "Standard"
S.render.film_transparent = False
sh = S.display.shading
sh.light = "STUDIO"
sh.color_type = "TEXTURE"
sh.show_shadows = True
sh.shadow_intensity = 0.32
sh.show_cavity = True
sh.cavity_type = "BOTH"
sh.cavity_ridge_factor = 0.6
sh.cavity_valley_factor = 0.9
sh.curvature_ridge_factor = 0.6
sh.curvature_valley_factor = 0.8
sh.show_specular_highlight = False
sh.show_object_outline = False
S.display.light_direction = (0.35, 0.45, 0.82)
S.display.render_aa = "OFF"
S.world = bpy.data.worlds.new("w")
S.world.color = (0.02, 0.02, 0.03)


def lin(c):
    return ((c + 0.055) / 1.055) ** 2.4 if c > 0.04045 else c / 12.92


def hexrgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


_mats = {}


def M(h):
    """Flat colour material from a hex string."""
    if h not in _mats:
        m = bpy.data.materials.new(h)
        r, g, b = hexrgb(h)
        m.diffuse_color = (lin(r / 255), lin(g / 255), lin(b / 255), 1)
        _mats[h] = m
    return _mats[h]


def TEX(name, im):
    """Tiny pixel texture (PIL image) as a material with nearest filtering."""
    im = im.convert("RGBA")
    img = bpy.data.images.new(name, im.width, im.height)
    px = np.asarray(im.transpose(Image.FLIP_TOP_BOTTOM), dtype=np.float32) / 255.0
    img.pixels = px.ravel()
    img.pack()
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    n = nt.nodes.new("ShaderNodeTexImage")
    n.image = img
    n.interpolation = "Closest"
    bsdf = next((x for x in nt.nodes if x.type == "BSDF_PRINCIPLED"), None)
    if bsdf:
        nt.links.new(n.outputs["Color"], bsdf.inputs["Base Color"])
    nt.nodes.active = n
    r, g, b = im.resize((1, 1), Image.BOX).getpixel((0, 0))[:3]
    m.diffuse_color = (lin(r / 255), lin(g / 255), lin(b / 255), 1)
    return m


def E(name, parent=None, loc=(0, 0, 0), rot=(0, 0, 0)):
    o = bpy.data.objects.new(name, None)
    COL.objects.link(o)
    o.parent = parent
    o.location = loc
    o.rotation_euler = [rad(a) for a in rot]
    return o


def _obj(name, bm, mat, parent, loc, rot):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    me.materials.append(mat if not isinstance(mat, str) else M(mat))
    o = bpy.data.objects.new(name, me)
    COL.objects.link(o)
    o.parent = parent
    o.location = loc
    o.rotation_euler = [rad(a) for a in rot]
    return o


def boxuv(bm, s):
    """Box-projection UVs in metres/s so pixel textures tile at a known size."""
    uv = bm.loops.layers.uv.verify()
    for f in bm.faces:
        n = f.normal
        ax = max(range(3), key=lambda i: abs(n[i]))
        for l in f.loops:
            c = l.vert.co
            p = (c.y, c.z) if ax == 0 else ((c.x, c.z) if ax == 1 else (c.x, c.y))
            l[uv].uv = (p[0] / s, p[1] / s)


def box(size, mat, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), o=(0, 0, 0), taper=1.0, uv=None, fit=False, name="box"):
    """Box of `size`; o shifts the pivot in unit coords (o=(0,0,.5): pivot at the bottom). uv = metres per tile;
    fit=True maps the whole texture once onto the -Y face (boards, posters)."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1, calc_uvs=True)
    for v in bm.verts:
        if taper != 1 and v.co.z > 0:
            v.co.x *= taper
            v.co.y *= taper
        v.co = Vector(((v.co.x + o[0]) * size[0], (v.co.y + o[1]) * size[1], (v.co.z + o[2]) * size[2]))
    bm.normal_update()
    if uv:
        boxuv(bm, uv)
    if fit:
        l_ = bm.loops.layers.uv.verify()
        for f in bm.faces:
            for l in f.loops:
                c = l.vert.co
                l[l_].uv = (c.x / size[0] + 0.5 - o[0], c.z / size[2] + 0.5 - o[2])
    return _obj(name, bm, mat, parent, loc, rot)


def ico(scale, mat, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), sub=1, name="ico", fn=None):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1, calc_uvs=False)
    if isinstance(scale, (int, float)):
        scale = (scale,) * 3
    if fn:
        fn(bm)
    for v in bm.verts:
        v.co = Vector((v.co.x * scale[0], v.co.y * scale[1], v.co.z * scale[2]))
    bm.normal_update()
    return _obj(name, bm, mat, parent, loc, rot)


def cyl(r1, r2, h, mat, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), seg=6, up=False, name="cyl"):
    """Cone/cylinder with its pivot at the top, hanging down -Z (up=True: pivot at the bottom, rising +Z).
    r1 = radius at the pivot end."""
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r2 if not up else r1, radius2=r1 if not up else r2, depth=h)
    for v in bm.verts:
        v.co.z += h / 2 if up else -h / 2
    bm.normal_update()
    return _obj(name, bm, mat, parent, loc, rot)


def font(px, name="silkscreen-latin-400-normal"):
    return ImageFont.truetype(os.path.join(HERE, "fonts", name + ".ttf"), px)


def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def lerp(a, b, u):
    return a + (b - a) * u


def lerp3(a, b, u):
    return tuple(a[i] + (b[i] - a[i]) * u for i in range(len(a)))


def ease(u):
    u = clamp(u)
    return u * u * (3 - 2 * u)


def ramp(t, a, b):
    return clamp((t - a) / (b - a)) if b > a else float(t >= b)


def keys(t, pts):
    """Piecewise-linear key poses: pts = [(time, value), ...] (PS1 puppets move linearly, no easing)."""
    if t <= pts[0][0]:
        return pts[0][1]
    for (t0, v0), (t1, v1) in zip(pts, pts[1:]):
        if t <= t1:
            return lerp(v0, v1, (t - t0) / (t1 - t0))
    return pts[-1][1]


def R(o, x=0, y=0, z=0):
    o.rotation_euler = (rad(x), rad(y), rad(z))


# ------------------------------------------------------------------ pixel textures
rnd = random.Random(7)


def tx_noise(name, base, var=10, n=16):
    im = Image.new("RGB", (n, n))
    r, g, b = hexrgb(base)
    for y in range(n):
        for x in range(n):
            d = rnd.randint(-var, var)
            im.putpixel((x, y), (clamp(r + d, 0, 255).__int__(), clamp(g + d, 0, 255).__int__(), clamp(b + d, 0, 255).__int__()))
    return TEX(name, im)


def tx_wood():
    im = Image.new("RGB", (16, 16), "#9A7452")
    d = ImageDraw.Draw(im)
    for i, y in enumerate(range(0, 16, 4)):
        d.rectangle([0, y, 15, y + 3], fill=["#9A7452", "#8D6A49", "#A47C58", "#93704E"][i])
        d.line([0, y + 3, 15, y + 3], fill="#6E5238")
        d.line([(5 + i * 5) % 16, y, (5 + i * 5) % 16, y + 3], fill="#6E5238")
    return TEX("wood", im)


def tx_plaid():
    im = Image.new("RGB", (16, 16), "#2F8F8A")
    d = ImageDraw.Draw(im)
    for k in (2, 3, 10):
        d.line([k, 0, k, 15], fill="#1F6E6B")
        d.line([0, k, 15, k], fill="#1F6E6B")
    for k in (6, 13):
        d.line([k, 0, k, 15], fill="#F3E9C8")
        d.line([0, k, 15, k], fill="#F3E9C8")
    return TEX("plaid", im)


def tx_wall(c1, c2, name):
    im = Image.new("RGB", (8, 8), c1)
    d = ImageDraw.Draw(im)
    d.line([0, 0, 0, 7], fill=c2)
    d.line([4, 0, 4, 7], fill=c2)
    return TEX(name, im)


def tx_tile(c1, grout, name, n=8):
    im = Image.new("RGB", (n, n), c1)
    d = ImageDraw.Draw(im)
    d.line([0, 0, n - 1, 0], fill=grout)
    d.line([0, 0, 0, n - 1], fill=grout)
    d.point((2, 2), fill="#FFFFFF")
    return TEX(name, im)


def tx_check(c1, c2, name):
    im = Image.new("RGB", (16, 16), c1)
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 7, 7], fill=c2)
    d.rectangle([8, 8, 15, 15], fill=c2)
    return TEX(name, im)


def tx_catbody(fur, dark, cream, name):
    """u = angle round the body (0.5 = spine, 0/1 = belly), v = tail to chest."""
    im = Image.new("RGB", (16, 16), fur)
    d = ImageDraw.Draw(im)
    for x in (0, 1, 2, 13, 14, 15):
        d.line([x, 0, x, 15], fill=cream)
    for y in (2, 5, 8, 11, 14):
        d.line([5, y, 10, y], fill=dark)
        d.point((4, y - 1), fill=dark)
        d.point((11, y - 1), fill=dark)
    return TEX(name, im)


def tx_catface(fur, dark, cream, name):
    """Front projection of the head: u = left to right, v = chin to crown."""
    im = Image.new("RGB", (16, 16), fur)
    d = ImageDraw.Draw(im)
    for x in (6, 8, 10):  # forehead stripes (PIL y grows down: row 0 = crown)
        d.line([x - 1 if x == 6 else x + 1 if x == 10 else x, 0, x, 4], fill=dark)
    d.line([0, 8, 2, 8], fill=dark)
    d.line([13, 8, 15, 8], fill=dark)
    d.line([0, 10, 1, 10], fill=dark)
    d.line([14, 10, 15, 10], fill=dark)
    d.rectangle([5, 10, 10, 15], fill=cream)
    d.rectangle([6, 9, 9, 9], fill=cream)
    return TEX(name, im)


def tx_board(name, size, bg, draw):
    im = Image.new("RGB", size, bg)
    draw(ImageDraw.Draw(im), im)
    return TEX(name, im)


# ------------------------------------------------------------------ characters
class Cat:
    def __init__(s, name, fur="#D9812E", dark="#8A4A17", cream="#F6E3C0", eye="#7BC043", kitten=False, seed=0):
        s.seed = seed
        s.root = E(name)
        s.B = E(name + "B", s.root, (0, 0, 0.30))
        body_m = tx_catbody(fur, dark, cream, name + "_body")
        face_m = tx_catface(fur, dark, cream, name + "_face")
        # body: low-poly ellipsoid along Y with a striped pixel texture
        bm = bmesh.new()
        bmesh.ops.create_uvsphere(bm, u_segments=8, v_segments=6, radius=1, calc_uvs=False)
        for v in bm.verts:
            x, y, z = v.co
            v.co = Vector((x, z, y))  # poles on Y
        uv = bm.loops.layers.uv.verify()
        for f in bm.faces:
            us = []
            for l in f.loops:
                c = l.vert.co
                us.append(math.atan2(c.x, c.z) / (2 * pi) + 0.5)
            if max(us) - min(us) > 0.5:
                us = [u + 1 if u < 0.5 else u for u in us]
            for l, u in zip(f.loops, us):
                l[uv].uv = (u, (l.vert.co.y + 1) / 2)
        for v in bm.verts:
            fat = 1.0 + 0.12 * max(0, -v.co.y)  # chunkier chest
            v.co = Vector((v.co.x * 0.175 * fat, v.co.y * 0.27, v.co.z * 0.165 * fat))
        bm.normal_update()
        s.bodymesh = _obj(name + "body", bm, body_m, s.B, (0, 0, 0), (0, 0, 0))
        # head
        s.N = E(name + "N", s.B, (0, -0.2, 0.08))
        s.H = E(name + "H", s.N, (0, -0.07, 0.09))
        hs = 1.32 if kitten else 1.0
        s.H.scale = (hs, hs, hs)
        bm = bmesh.new()
        bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1, calc_uvs=False)
        uv = bm.loops.layers.uv.verify()
        for f in bm.faces:
            for l in f.loops:
                c = l.vert.co
                l[uv].uv = (clamp(c.x * 0.5 + 0.5, 0.01, 0.99), clamp(c.z * 0.5 + 0.5, 0.01, 0.99))
        for v in bm.verts:
            wide = 1.0 + 0.18 * max(0, -v.co.z)  # cheeks
            v.co = Vector((v.co.x * 0.17 * wide, v.co.y * 0.135, v.co.z * 0.135))
        bm.normal_update()
        _obj(name + "head", bm, face_m, s.H, (0, 0, 0), (0, 0, 0))
        ico((0.062, 0.05, 0.042), cream, s.H, (0, -0.105, -0.05), sub=1)
        ico((0.02, 0.014, 0.014), "#E88A9A", s.H, (0, -0.152, -0.028), sub=1)
        box((0.008, 0.006, 0.03), "#5A2E12", s.H, (0, -0.15, -0.055))
        s.mouth = E(name + "mouth", s.H, (0, -0.165, -0.07))
        s.eyes, s.lids, s.pupils = [], [], []
        for sx in (-1, 1):
            ej = E(name + "eye", s.H, (sx * 0.074, -0.108, 0.028), (-6, 0, sx * 12))
            ico((0.057, 0.02, 0.06), "#2A1A0C", ej, (0, 0.006, 0), sub=2)
            ico((0.05, 0.024, 0.053), eye, ej, (0, 0, 0), sub=2)
            p = ico((0.033, 0.014, 0.043), "#0B0B0B", ej, (0, -0.016, 0), sub=2)
            box((0.016, 0.006, 0.016), "#FFFFFF", ej, (-0.014, -0.031, 0.02))
            box((0.008, 0.006, 0.008), "#FFFFFF", ej, (0.012, -0.03, -0.014))
            lid = box((0.116, 0.04, 0.125), fur, ej, (0, -0.014, 0.064), o=(0, 0, -0.5))
            lid.scale = (1, 1, 0.001)
            s.eyes.append(ej)
            s.lids.append(lid)
            s.pupils.append(p)
        s.ears = []
        for sx in (-1, 1):
            ej = E(name + "ear", s.H, (sx * 0.1, 0.01, 0.085), (0, sx * 18, 0))
            cyl(0.062, 0.004, 0.13, fur, ej, seg=4, up=True, rot=(0, 0, 45))
            cyl(0.04, 0.003, 0.09, "#F2A7B0", ej, (0, -0.02, 0.008), seg=4, up=True, rot=(0, 0, 45))
            s.ears.append(ej)
        for sx in (-1, 1):
            for a in (-12, 10):
                box((0.11, 0.004, 0.004), "#FFFFFF", s.H, (sx * 0.1, -0.12, -0.045 + a * 0.0006), (0, a * sx, sx * -12), o=(sx * 0.5, 0, 0))
        # bow tie (hidden until the waiter gag)
        s.bow = E(name + "bow", s.N, (0, -0.1, -0.03))
        for sx in (-1, 1):
            cyl(0.035, 0.006, 0.05, "#D62828", s.bow, (sx * 0.05, 0, 0), (0, sx * 90, 0), seg=4)
        box((0.02, 0.02, 0.02), "#A01818", s.bow)
        s.bow.scale = (0, 0, 0)
        # legs
        s.hip, s.knee = {}, {}
        for nm, x, y in (("FL", 0.095, -0.15), ("FR", -0.095, -0.15), ("BL", 0.105, 0.15), ("BR", -0.105, 0.15)):
            hp = E(name + nm, s.B, (x, y, -0.07))
            cyl(0.055, 0.045, 0.12, fur, hp)
            kn = E(name + nm + "k", hp, (0, 0, -0.11))
            cyl(0.043, 0.04, 0.1, fur, kn)
            ico((0.05, 0.062, 0.035), cream, kn, (0, -0.016, -0.1), sub=1)
            s.hip[nm], s.knee[nm] = hp, kn
        # tail: 5 segments
        s.tail = []
        par, loc = s.B, (0, 0.24, 0.05)
        for i in range(5):
            j = E(name + "t%d" % i, par, loc)
            cyl(0.036 - i * 0.003, 0.033 - i * 0.003, 0.1, dark if i % 2 else fur, j, seg=5, up=True)
            s.tail.append(j)
            par, loc = j, (0, 0, 0.095)
        s.sit = 0.0
        s.sc = 0.5 if kitten else 1.0

    def place(s, loc, rz=0, scale=None):
        s.root.location = loc
        R(s.root, 0, 0, rz)
        k = scale or s.sc
        s.root.scale = (k, k, k)

    def pose(s, sit=0.0, walk=None, look=(0, 0), tilt=0, lift=0.0):
        """sit 0..1; walk = phase (radians) or None; look = (yaw, pitch) in degrees."""
        s.sit = sit
        a = -42 * sit
        R(s.B, a + lift, 0, 0)
        s.B.location = (0, 0.03 * sit, lerp(0.30, 0.215, sit))
        R(s.N, -a * 0.9, 0, 0)
        R(s.H, look[1], tilt, look[0])
        for nm in ("FL", "FR", "BL", "BR"):
            front = nm[0] == "F"
            ph = 0 if nm in ("FL", "BR") else pi
            sw = kn = 0
            if walk is not None:
                sw = 30 * sin(walk + ph)
                kn = 38 * max(0, cos(walk + ph))
            if front:
                R(s.hip[nm], -a + sw * (1 - sit), 0, 0)
                R(s.knee[nm], -kn * (1 - sit), 0, 0)
            else:
                R(s.hip[nm], lerp(sw, -50, sit), 0, 0)
                R(s.knee[nm], lerp(kn, -8, sit), 0, 0)
        if walk is not None:
            s.B.location.z += 0.012 * sin(2 * walk)

    def idle(s, t, tail=1.0, blink=True, lid=0.0, ear=True, pupil=1.0, shut=0.0):
        """Life: blinks every 2-3 s, tail swish, ear twitches, breathing."""
        k = s.seed * 1.37
        b = 0.0
        if blink:
            ph = (t + k) % 2.3
            b = 1.0 if ph < 0.1 else (0.5 if ph < 0.16 else 0.0)
        b = max(b, shut)
        for lidobj in s.lids:
            lidobj.scale = (1, 1, max(0.001, lid * (1 - b)))
        for e in s.eyes:
            e.scale = (1, 1, 1 - 0.88 * b)
        for p in s.pupils:
            p.scale = (pupil, 1, 1)
        for i, j in enumerate(s.tail):
            sw = tail * 18 * sin(t * 4.2 + k - i * 0.7)
            if s.sit < 0.5:
                R(j, -58 if i == 0 else 13, sw, 0)
            else:
                R(j, -52 if i == 0 else 0, (28 if i else 35) + sw, 0)
        for i, e in enumerate(s.ears):
            sx = -1 if i == 0 else 1
            tw = 0
            if ear:
                ph = (t * 1.0 + k + i * 0.9) % 1.7
                tw = 22 * sin(ph / 0.22 * pi) if ph < 0.22 else 0
            R(e, -tw * 0.5, sx * (18 + tw), 0)
        br = 1 + 0.025 * sin(t * 5 + k)
        s.bodymesh.scale = (br, 1, br)

    def headpos(s, dz=0.0):
        return s.H.matrix_world @ Vector((0, 0, dz))


class Human:
    def __init__(s, name, skin="#E8B48C", hair="#5A3A22", shirt="#6FA8DC", pants="#34507A", shoes="#C94F4F",
                 coat=False, glasses=False, seed=0):
        s.seed = seed
        s.root = E(name)
        s.HIP = E(name + "hip", s.root, (0, 0, 0.9))
        box((0.34, 0.21, 0.18), pants, s.HIP, (0, 0, -0.02))
        s.T = E(name + "T", s.HIP, (0, 0, 0.04))
        box((0.34, 0.22, 0.46), shirt, s.T, o=(0, 0, 0.5), taper=1.16)
        if coat:
            box((0.42, 0.25, 0.42), shirt, s.T, (0, 0, 0.0), o=(0, 0, -0.5), taper=0.9)
            box((0.06, 0.01, 0.3), "#3B6FB5", s.T, (0, -0.125, 0.16), o=(0, 0, 0.5))
        else:
            for i in range(3):
                box((0.03, 0.012, 0.03), "#FFFFFF", s.T, (0, -0.122, 0.1 + i * 0.12))
            box((0.2, 0.02, 0.05), "#FFFFFF", s.T, (0, -0.118, 0.44))
        s.NK = E(name + "NK", s.T, (0, 0, 0.46))
        cyl(0.06, 0.055, 0.08, skin, s.NK, seg=6, up=True)
        s.HD = E(name + "HD", s.NK, (0, 0, 0.03))
        s.HD.scale = (1.55, 1.55, 1.55)

        def jaw(bm):
            for v in bm.verts:
                if v.co.z < 0:
                    v.co.x *= 1 + 0.38 * v.co.z
                    v.co.y = v.co.y * (1 + 0.2 * v.co.z) - 0.1 * (-v.co.z)
        ico((0.108, 0.118, 0.135), skin, s.HD, (0, 0, 0.125), sub=2, fn=jaw)
        dk = "#C98F68" if skin == "#E8B48C" else "#B07850"
        cyl(0.026, 0.006, 0.055, dk, s.HD, (0, -0.105, 0.1), rot=(-105, 0, 0), seg=4, up=True)  # nose
        for sx in (-1, 1):
            ico((0.016, 0.022, 0.032), dk, s.HD, (sx * 0.108, 0.005, 0.115), sub=1)
        s.lids, s.brows, s.pup = [], [], []
        for sx in (-1, 1):
            ej = E(name + "eye", s.HD, (sx * 0.043, -0.103, 0.145), (0, 0, sx * 10))
            ico((0.031, 0.012, 0.03), "#FFFFFF", ej, sub=2)
            p = ico((0.015, 0.008, 0.017), "#1A1A1A", ej, (0, -0.008, 0), sub=2)
            lid = box((0.07, 0.036, 0.064), skin, ej, (0, -0.002, 0.032), o=(0, 0, -0.5))
            lid.scale = (1, 1, 0.001)
            bj = E(name + "brow", s.HD, (sx * 0.045, -0.114, 0.19))
            box((0.052, 0.014, 0.013), hair, bj)
            s.lids.append(lid)
            s.brows.append(bj)
            s.pup.append(p)
            if glasses:
                box((0.06, 0.006, 0.05), "#22262E", ej, (0, -0.022, 0))
                box((0.046, 0.008, 0.036), "#BFE3F2", ej, (0, -0.024, 0))
        if glasses:
            box((0.03, 0.006, 0.008), "#22262E", s.HD, (0, -0.125, 0.15))
        s.mouth = box((0.05, 0.012, 0.012), "#6B2A2A", s.HD, (0, -0.105, 0.058))

        def cut(bm):
            dead = [f for f in bm.faces if (f.calc_center_median().z < -0.12) or
                    (f.calc_center_median().y < -0.25 and f.calc_center_median().z < 0.6)]
            bmesh.ops.delete(bm, geom=dead, context="FACES")
        ico((0.118, 0.13, 0.145), hair, s.HD, (0, 0.006, 0.13), sub=2, fn=cut)
        tufts = [(-0.05, -0.03, 0.25, -25, 20), (0.04, -0.05, 0.255, 20, -15), (0.0, 0.03, 0.27, 0, 30), (0.07, 0.03, 0.24, 35, 10), (-0.08, 0.04, 0.23, -40, -10)]
        if coat:
            ico((0.06, 0.06, 0.055), hair, s.HD, (0, 0.07, 0.27), sub=1)
        else:
            for x, y, z, ry, rx in tufts:
                cyl(0.035, 0.004, 0.08, hair, s.HD, (x, y, z), (rx, ry, 0), seg=4, up=True)
        # kitten gag: cat-ear headband + bib (hidden by default)
        s.kit = E(name + "kit", s.HD, (0, 0, 0))
        box((0.25, 0.02, 0.02), "#222222", s.kit, (0, 0, 0.265))
        for sx in (-1, 1):
            cyl(0.05, 0.004, 0.1, "#D9812E", s.kit, (sx * 0.075, 0, 0.26), (0, sx * 14, 45), seg=4, up=True)
            cyl(0.03, 0.003, 0.065, "#F2A7B0", s.kit, (sx * 0.075, -0.016, 0.265), (0, sx * 14, 45), seg=4, up=True)
        s.kit.scale = (0, 0, 0)
        s.bib = E(name + "bib", s.T, (0, -0.125, 0.4))
        box((0.2, 0.012, 0.2), "#FFFFFF", s.bib, o=(0, 0, -0.5), taper=1.0)
        box((0.06, 0.014, 0.06), "#F2C94C", s.bib, (0, -0.004, -0.1))
        s.bib.scale = (0, 0, 0)
        s.sh, s.el, s.hand, s.hp, s.kn = {}, {}, {}, {}, {}
        for sd, sx in (("L", 1), ("R", -1)):
            j = E(name + "sh" + sd, s.T, (sx * 0.235, 0, 0.42))
            cyl(0.056, 0.048, 0.27, shirt, j)
            e = E(name + "el" + sd, j, (0, 0, -0.26))
            cyl(0.046, 0.04, 0.23, shirt, e)
            ico((0.05, 0.045, 0.055), skin, e, (0, 0, -0.26), sub=1)
            s.hand[sd] = E(name + "hand" + sd, e, (0, 0, -0.27))
            s.sh[sd], s.el[sd] = j, e
            h = E(name + "hp" + sd, s.HIP, (sx * 0.09, 0, -0.05))
            cyl(0.08, 0.064, 0.42, pants, h)
            k = E(name + "kn" + sd, h, (0, 0, -0.41))
            cyl(0.062, 0.052, 0.4, pants, k)
            box((0.11, 0.24, 0.08), shoes, k, (0, -0.05, -0.41))
            s.hp[sd], s.kn[sd] = h, k

    def place(s, loc, rz=0, rx=0, scale=1.0):
        s.root.location = loc
        R(s.root, rx, 0, rz)
        s.root.scale = (scale,) * 3

    def reset(s):
        for d in (s.sh, s.el, s.hp, s.kn):
            for j in d.values():
                R(j)
        R(s.T), R(s.NK), R(s.HD), R(s.HIP)
        s.HIP.location = (0, 0, 0.9)
        s.kit.scale = (0, 0, 0)
        s.bib.scale = (0, 0, 0)
        s.face()

    def face(s, lid=0.0, brow=0.0, ang=0.0, mw=1.0, mh=1.0, t=None, look=(0, 0)):
        """lid 0 open..1 shut; brow raise in cm; ang = inner-brow tilt (worried > 0, angry < 0); mouth w/h scale."""
        if t is not None:
            ph = (t + s.seed * 0.9) % 2.7
            lid = max(lid, 1.0 if ph < 0.1 else 0.0)
        for i, l in enumerate(s.lids):
            l.scale = (1, 1, max(0.001, lid))
        for i, b in enumerate(s.brows):
            sx = -1 if i == 0 else 1
            b.location.z = 0.19 + brow * 0.01
            R(b, 0, sx * ang, 0)
        for i, p in enumerate(s.pup):
            p.location = (look[0] * 0.008, -0.008, look[1] * 0.006)
        s.mouth.scale = (mw, 1, mh)

    def headpos(s, dz=0.16):
        return s.HD.matrix_world @ Vector((0, 0, dz))


class Mouse:
    def __init__(s, name):
        s.root = E(name)
        g = "#9AA0A8"
        ico((0.05, 0.085, 0.045), g, s.root, (0, 0, 0.045), sub=1)
        s.head = E(name + "h", s.root, (0, -0.085, 0.05))
        ico((0.036, 0.045, 0.034), g, s.head, sub=1)
        ico((0.012, 0.012, 0.012), "#F28AA0", s.head, (0, -0.045, 0), sub=1)
        for sx in (-1, 1):
            ico((0.026, 0.008, 0.026), "#F2A7B0", s.head, (sx * 0.032, 0.012, 0.03), sub=1)
            box((0.01, 0.006, 0.01), "#111111", s.head, (sx * 0.02, -0.03, 0.012))
        s.tail = []
        par, loc = s.root, (0, 0.08, 0.04)
        for i in range(4):
            j = E(name + "t%d" % i, par, loc, (-90 if i == 0 else 0, 0, 0))
            cyl(0.008, 0.006, 0.06, "#F2A7B0", j, seg=4, up=True)
            s.tail.append(j)
            par, loc = j, (0, 0, 0.058)

    def place(s, loc, rot=(0, 0, 0), scale=1.0, wag=0.0):
        s.root.location = loc
        R(s.root, *rot)
        s.root.scale = (scale,) * 3
        for i, j in enumerate(s.tail):
            R(j, (-90 if i == 0 else 0) + (wag if i else 0), 0, wag * 0.6)

    def in_mouth(s, cat, t):
        """Held crosswise in the cat's mouth, tail swinging."""
        p = cat.mouth.matrix_world @ Vector((0, 0, 0))
        m = cat.H.matrix_world.to_euler()
        k = cat.root.scale[0] * (1.32 if abs(cat.H.scale[0] - 1.32) < 0.01 else 1)
        s.root.location = p + Vector((0, 0, -0.035 * k))
        s.root.rotation_euler = (m.x, m.y + rad(8 * sin(t * 5)), m.z + rad(90))
        s.root.scale = (0.95,) * 3
        for i, j in enumerate(s.tail):
            R(j, (-140 if i == 0 else 12 * sin(t * 5 + i)), 0, 0)


# ------------------------------------------------------------------ cast and props
cat = Cat("cat", seed=1)
wild = Cat("wild", fur="#B08A5A", dark="#4A3B2C", cream="#EBDCC0", eye="#E8C23A", seed=2)
kits = [Cat("kit%d" % i, kitten=True, seed=3 + i, fur=f, dark=d, eye=e) for i, (f, d, e) in enumerate(
    (("#8C8F96", "#4A4D55", "#F2C94C"), ("#B08A5A", "#4A3B2C", "#7BC043"), ("#E9E4DA", "#B9AF9C", "#5AB0E0")))]
owner = Human("owner", seed=1)
sci = Human("sci", shirt="#F4F4F4", hair="#9A9A9A", pants="#55606E", shoes="#33363C", skin="#D9A27A", coat=True, glasses=True, seed=2)
mouse = Mouse("mouse")
CATS = [cat, wild] + kits

# binoculars on the cat's face
binoc = E("binoc", cat.H, (0, -0.15, 0.03))
for sx in (-1, 1):
    cyl(0.05, 0.062, 0.17, "#2B2F36", binoc, (sx * 0.074, 0.03, 0), (-90, 0, 0), seg=8)
    cyl(0.052, 0.052, 0.012, "#8FD3F4", binoc, (sx * 0.074, -0.14, 0), (-90, 0, 0), seg=8)
box((0.06, 0.05, 0.03), "#2B2F36", binoc, (0, -0.03, 0))
# teacher's pointer in the cat's paw
pointer = E("pointer", cat.knee["FL"], (0, -0.03, -0.1))
box((0.016, 0.016, 0.6), "#8D6E53", pointer, o=(0, 0, -0.5))
box((0.03, 0.03, 0.05), "#D62828", pointer, (0, 0, -0.6))
# butterfly net in the owner's right hand
net = E("net", owner.hand["R"], (0, 0, 0))
box((0.025, 0.025, 1.0), "#C9A46A", net, o=(0, 0, -0.5))
hoop = E("hoop", net, (0, 0, -1.0))
for i in range(8):
    a = i * pi / 4
    box((0.16, 0.02, 0.02), "#C9A46A", hoop, (0.19 * cos(a), 0, -0.19 + 0.19 * sin(a)), (0, -math.degrees(a) - 90, 0))
cyl(0.19, 0.03, 0.35, "#EDEDED", hoop, (0, 0.02, -0.19), (-90, 0, 0), seg=8)
# drumstick in the owner's left hand
drum = E("drum", owner.hand["L"], (0, 0, 0))
box((0.02, 0.02, 0.12), "#F4F0E6", drum, o=(0, 0, -0.5))
ico((0.06, 0.06, 0.08), "#B8692E", drum, (0, 0, -0.17), sub=1)
# dinner service
tray = E("tray")
box((0.5, 0.36, 0.02), "#8D6E53", tray, (0, 0, 0.01))
cyl(0.13, 0.13, 0.015, "#FFFFFF", tray, (0, 0, 0.035), seg=10)
box((0.1, 0.1, 0.012), "#F5F5F5", tray, (-0.19, 0.0, 0.03), (0, 0, 45))
cyl(0.012, 0.012, 0.1, "#F6EFD8", tray, (0.2, 0.08, 0.02), seg=5, up=True)
flame = ico((0.012, 0.012, 0.025), "#FFC83D", tray, (0.2, 0.08, 0.14), sub=1)
cloche = E("cloche")


def _dome(bm):
    dead = [f for f in bm.faces if f.calc_center_median().z < -0.02]
    bmesh.ops.delete(bm, geom=dead, context="FACES")


ico((0.115, 0.115, 0.1), "#C9D1D9", cloche, sub=2, fn=_dome)
ico(0.02, "#8A939C", cloche, (0, 0, 0.11), sub=1)
PROPS = [binoc, pointer, net, drum]
FAR = (0, 0, -500)

# ------------------------------------------------------------------ sets (each at its own origin, 100 m apart)
BED, KIT, FOR, CLS, LAB = Vector((0, 0, 0)), Vector((100, 0, 0)), Vector((200, 0, 0)), Vector((300, 0, 0)), Vector((400, 0, 0))
wood, plaid = tx_wood(), tx_plaid()


def build_bedroom():
    o = E("bedroom", None, BED)
    box((7, 7, 0.1), wood, o, (0, -1, -0.05), uv=0.8)
    box((7, 0.1, 3.4), tx_wall("#E6CFA8", "#DCC197", "wallp"), o, (0, 1.65, 1.7), uv=0.5)
    box((0.1, 7, 3.4), tx_wall("#DDBF95", "#D2B386", "wallp2"), o, (-2.0, -1, 1.7), uv=0.5)

    def dawn(d, im):
        for y in range(16):
            u = y / 15
            d.line([0, y, 15, y], fill=tuple(int(lerp(a, b, u)) for a, b in zip((120, 150, 220), (255, 184, 120))))
        d.ellipse([9, 9, 14, 14], fill="#FFE9A8")
    box((1.0, 0.06, 1.2), "#FFFFFF", o, (-1.05, 1.6, 1.75))
    box((0.88, 0.07, 1.08), tx_board("dawn", (16, 16), "#88A", dawn), o, (-1.05, 1.59, 1.75), fit=True)
    box((0.04, 0.08, 1.1), "#FFFFFF", o, (-1.05, 1.585, 1.75))
    box((0.9, 0.08, 0.04), "#FFFFFF", o, (-1.05, 1.585, 1.75))
    for sx in (-1, 1):
        box((0.28, 0.08, 1.45), "#C8553D", o, (-1.05 + sx * 0.62, 1.56, 1.72))
    # framed fish above the bed
    def fish(d, im):
        d.rectangle([0, 0, 23, 17], outline="#7A5230", width=2)
        d.ellipse([6, 6, 16, 12], fill="#F28C28")
        d.polygon([(16, 9), (20, 5), (20, 13)], fill="#F28C28")
        d.point((8, 8), fill="#000000")
    box((0.6, 0.05, 0.45), tx_board("fish", (24, 18), "#BFE3F2", fish), o, (0.45, 1.6, 2.05), fit=True)
    # bed
    box((1.6, 2.2, 0.3), "#6E4B30", o, (0.3, 0.5, 0.15))
    box((1.5, 2.1, 0.22), "#F4F1EA", o, (0.3, 0.5, 0.4))
    box((1.7, 0.12, 1.15), "#7A5230", o, (0.3, 1.58, 0.6))
    box((1.54, 1.5, 0.14), plaid, o, (0.3, 0.02, 0.56), uv=0.5)
    box((0.62, 1.42, 0.2), plaid, o, (0.3, 0.02, 0.66), uv=0.5, taper=0.8)
    box((0.9, 0.5, 0.14), "#FFFFFF", o, (0.3, 1.25, 0.56), (12, 0, 0))
    # nightstand, lamp, clock
    box((0.5, 0.45, 0.6), "#8D6E53", o, (-0.8, 1.35, 0.3))
    box((0.4, 0.02, 0.2), "#7A5C44", o, (-0.8, 1.12, 0.4))
    cyl(0.06, 0.08, 0.25, "#D9D2C0", o, (-0.9, 1.4, 0.6), seg=6, up=True)
    cyl(0.17, 0.1, 0.22, "#F2C94C", o, (-0.9, 1.4, 0.83), seg=6, up=True)
    box((0.16, 0.08, 0.12), "#D62828", o, (-0.66, 1.25, 0.66))
    box((0.1, 0.01, 0.07), "#F4F1EA", o, (-0.66, 1.205, 0.66))
    box((1.6, 1.1, 0.02), tx_check("#C8553D", "#E6CFA8", "rug"), o, (-1.0, -0.6, 0.01), uv=0.4)


def build_kitchen():
    o = E("kitchen", None, KIT)
    box((8, 8, 0.1), tx_check("#EDE6D3", "#C97B5A", "kfloor"), o, (0, -1, -0.05), uv=1.0)
    box((8, 0.1, 3.4), tx_tile("#7FA58F", "#5F8672", "ktile"), o, (0, 1.55, 1.7), uv=0.4)
    box((0.1, 8, 3.4), tx_wall("#E5E7DC", "#D9DCCD", "kwall"), o, (-2.2, -1, 1.7), uv=0.5)
    box((8, 0.1, 3.4), "#E5E7DC", o, (0, -3.7, 1.7))
    # counter with cabinets
    box((2.3, 0.62, 0.86), "#E5E7DC", o, (-1.0, 1.2, 0.43))
    box((2.36, 0.68, 0.06), wood, o, (-1.0, 1.19, 0.89), uv=0.5)
    for i in range(4):
        box((0.5, 0.02, 0.6), "#D2D6C4", o, (-1.86 + i * 0.57, 0.885, 0.45))
        box((0.04, 0.03, 0.12), "#8A8F80", o, (-1.68 + i * 0.57, 0.87, 0.6))
    # scoreboard

    def score(d, im):
        f = font(8)
        d.rectangle([0, 0, 47, 35], outline="#C9A46A", width=2)
        d.text((5, 3), "MICE", font=f, fill="#FFFFFF")
        d.text((5, 13), "CAT 247", font=f, fill="#FFE600")
        d.text((5, 23), "YOU   0", font=f, fill="#FF8A8A")
    box((1.0, 0.05, 0.75), tx_board("score", (48, 36), "#2E5B45", score), o, (-1.0, 1.49, 2.0), fit=True)
    # fridge: shell, bright inside, door on a hinge
    box((0.9, 0.7, 2.0), "#E9EDF0", o, (1.0, 1.15, 1.0))
    box((0.78, 0.02, 1.84), "#DFF6FF", o, (1.0, 0.795, 1.0))
    for z in (0.55, 1.0, 1.45):
        box((0.78, 0.16, 0.03), "#B9D9E8", o, (1.0, 0.76, z))
    box((0.14, 0.12, 0.26), "#FFFFFF", o, (0.78, 0.74, 1.14))
    box((0.14, 0.12, 0.06), "#3B8FD9", o, (0.78, 0.74, 1.3))
    ico((0.09, 0.07, 0.07), "#F2C94C", o, (1.1, 0.74, 1.08), sub=1)
    ico((0.07, 0.07, 0.07), "#D62828", o, (1.22, 0.74, 0.63), sub=1)
    ico((0.07, 0.07, 0.07), "#6BBF59", o, (0.9, 0.74, 0.63), sub=1)
    box((0.3, 0.12, 0.1), "#E88A9A", o, (1.0, 0.74, 1.52))
    door = E("fdoor", o, (1.45, 0.78, 0))
    box((0.9, 0.07, 2.0), "#F4F6F8", door, (0, 0, 1.0), o=(-0.5, -0.5, 0))
    box((0.04, 0.05, 0.5), "#8A939C", door, (-0.8, -0.1, 1.2))
    box((0.2, 0.01, 0.2), "#F2C94C", door, (-0.4, -0.075, 1.5), (0, 8, 0))
    # plant, table, window
    cyl(0.2, 0.15, 0.3, "#C97B5A", o, (-1.5, -0.3, 0), seg=6, up=True)
    for i in range(7):
        a = i * 0.9
        cyl(0.07, 0.01, 0.75, "#3E8E41" if i % 2 else "#4FA64F", o, (-1.5 + 0.05 * cos(a), -0.3 + 0.05 * sin(a), 0.28), (28 * cos(a * 2.1), 28 * sin(a * 1.7), 0), seg=4, up=True)
    st = E("kstool", o, (0.42, -0.8, 0))
    cyl(0.2, 0.2, 0.06, "#C8553D", st, (0, 0, 0.8), seg=8)
    for i in range(3):
        a = i * 2.1
        box((0.04, 0.04, 0.76), "#8A939C", st, (0.13 * cos(a), 0.13 * sin(a), 0.38))
    box((0.9, 0.05, 0.7), "#FFFFFF", o, (0.05, 1.5, 1.9))
    box((0.8, 0.06, 0.6), "#8FD3F4", o, (0.05, 1.49, 1.9))
    return door, st


def build_forest():
    o = E("forest", None, FOR)
    box((60, 60, 0.1), tx_noise("grass", "#7FB03A", 14), o, (0, 5, -0.05), uv=1.2)
    r = random.Random(5)
    leaf = [tx_noise("leaf1", "#3E8E41", 10, 8), tx_noise("leaf2", "#2F7A3A", 10, 8), tx_noise("leaf3", "#5AA846", 10, 8)]
    bark = tx_noise("bark", "#7A5230", 12, 8)
    for i in range(46):
        x, y = r.uniform(-9, 9), r.uniform(2.6, 14)
        if abs(x) < 1.6 and y < 4.2:
            continue
        k = r.uniform(0.8, 1.5)
        cyl(0.16 * k, 0.12 * k, 1.1 * k, bark, o, (x, y, 0), seg=5, up=True)
        for j in range(3):
            cyl((0.95 - j * 0.22) * k, 0.05, 1.2 * k, leaf[(i + j) % 3], o, (x, y, (0.8 + j * 0.75) * k), (0, 0, r.uniform(0, 60)), seg=6, up=True)
    for i in range(30):
        x, y = r.uniform(-7, 7), r.uniform(-1.5, 9)
        if abs(x) < 2.0 and -1 < y < 2.6:
            continue
        if i % 3 == 0:
            ico((r.uniform(0.15, 0.4), r.uniform(0.15, 0.35), r.uniform(0.12, 0.25)), "#8E9499", o, (x, y, 0.05), sub=1)
        elif i % 3 == 1:
            ico((r.uniform(0.3, 0.6), r.uniform(0.3, 0.5), r.uniform(0.25, 0.4)), leaf[i % 3], o, (x, y, 0.15), sub=1)
        else:
            cyl(0.03, 0.03, 0.12, "#F4F1EA", o, (x, y, 0), seg=5, up=True)
            cyl(0.09, 0.02, 0.07, "#D62828", o, (x, y, 0.12), seg=6, up=True)
    for i in range(9):
        ico((r.uniform(5, 9), 3, r.uniform(2.5, 5)), "#5E9C4A" if i % 2 else "#6FAE55", o, (-24 + i * 6, 22, 0), sub=1)
    for i in range(7):
        ico((r.uniform(1.4, 2.4), 0.8, 0.5), "#FFFFFF", o, (-10 + i * 3.4, 20, r.uniform(7, 11)), sub=1)
    # den: a hollow log with a rock
    cyl(0.75, 0.75, 1.9, bark, o, (1.2, 3.3, 0.6), (0, 90, 20), seg=7)
    cyl(0.55, 0.55, 0.1, "#2B1B10", o, (-0.02 + 0.3, 3.0 - 0.02, 0.6), (0, 90, 20), seg=7)
    ico((0.7, 0.6, 0.5), "#8E9499", o, (-1.5, 3.2, 0.2), sub=1)


def build_class():
    o = E("class", None, CLS)
    box((8, 8, 0.1), tx_check("#D9C39A", "#CDB68A", "cfloor"), o, (0, -1, -0.05), uv=1.0)
    box((8, 0.1, 3.6), tx_wall("#DCE6E0", "#D0DCD5", "cwall"), o, (0, 2.05, 1.8), uv=0.5)
    box((0.1, 8, 3.6), "#CFDAD3", o, (-2.6, -1, 1.8))

    def board(d, im):
        d.rectangle([0, 0, 95, 51], outline="#C9A46A", width=2)
        d.text((6, 3), "HUNTING 101", font=font(8), fill="#FFFFFF")
        d.line([6, 14, 88, 14], fill="#FFFFFF")
        d.ellipse([10, 24, 30, 36], outline="#FFE600")
        d.ellipse([27, 22, 33, 28], outline="#FFE600")
        d.line([10, 30, 3, 34], fill="#FFE600")
        d.line([36, 30, 52, 30], fill="#FFFFFF")
        d.polygon([(52, 27), (57, 30), (52, 33)], fill="#FFFFFF")
        d.text((62, 21), "POUNCE", font=font(8, "silkscreen-latin-400-normal"), fill="#FF8A8A")
        d.text((6, 40), "STEP 1: TRY", font=font(8), fill="#BFE3F2")
    box((2.3, 0.06, 1.25), tx_board("board", (96, 52), "#2E5B45", board), o, (-0.1, 1.98, 1.75), fit=True)
    box((2.3, 0.1, 0.05), "#C9A46A", o, (-0.1, 1.94, 1.1))
    # tall stool for the teacher
    cyl(0.2, 0.2, 0.06, "#8D6E53", o, (0.8, 1.35, 1.0), seg=8)
    for i in range(3):
        a = i * 2.1
        box((0.04, 0.04, 0.95), "#7A5230", o, (0.8 + 0.13 * cos(a), 1.35 + 0.13 * sin(a), 0.47))
    # desks
    for (x, y) in ((-0.9, 0.2), (0.0, 0.0), (0.9, 0.2), (-0.9, -1.1), (0.9, -1.1)):
        box((0.6, 0.42, 0.04), "#E0B56A", o, (x, y, 0.5))
        for sx in (-1, 1):
            box((0.04, 0.38, 0.5), "#8A939C", o, (x + sx * 0.27, y, 0.25))
        box((0.2, 0.26, 0.01), "#FFFFFF", o, (x - 0.1, y, 0.525), (0, 0, 12))


def build_lab():
    o = E("lab", None, LAB)
    box((8, 8, 0.1), tx_check("#DDE3E8", "#C9D1D9", "lfloor"), o, (0, -1, -0.05), uv=1.0)
    box((8, 0.1, 3.6), tx_wall("#BFD8E6", "#B2CEDD", "lwall"), o, (0, 1.55, 1.8), uv=0.5)

    def wb(d, im):
        d.rectangle([0, 0, 63, 47], outline="#8A939C", width=2)
        # cat head
        d.ellipse([6, 10, 24, 26], outline="#D9812E", width=2)
        d.polygon([(7, 13), (8, 5), (13, 10)], fill="#D9812E")
        d.polygon([(23, 13), (22, 5), (17, 10)], fill="#D9812E")
        d.point((12, 17), fill="#000")
        d.point((18, 17), fill="#000")
        d.line([28, 18, 36, 18], fill="#333", width=1)
        d.polygon([(36, 15), (40, 18), (36, 21)], fill="#333")
        # human
        d.ellipse([46, 6, 54, 14], outline="#3B6FB5", width=2)
        d.line([50, 14, 50, 26], fill="#3B6FB5", width=2)
        d.line([44, 18, 56, 18], fill="#3B6FB5", width=2)
        d.line([50, 26, 45, 32], fill="#3B6FB5", width=2)
        d.line([50, 26, 55, 32], fill="#3B6FB5", width=2)
        d.text((4, 35), "= KITTEN ?", font=font(8), fill="#D62828")
    box((1.5, 0.06, 1.1), tx_board("wb", (64, 48), "#FFFFFF", wb), o, (0.2, 1.48, 2.15), fit=True)
    box((1.2, 0.6, 0.85), "#E9EDF0", o, (0.5, 0.6, 0.42))
    cyl(0.03, 0.1, 0.2, "#6BBF59", o, (0.3, 0.5, 0.85), seg=6, up=True)
    cyl(0.03, 0.03, 0.12, "#BFE3F2", o, (0.3, 0.5, 1.0), seg=6, up=True)
    cyl(0.03, 0.09, 0.16, "#E88A9A", o, (0.75, 0.6, 0.85), seg=6, up=True)
    # the scientist's stick
    stick = E("stick", sci.hand["L"], (0, 0, 0))
    box((0.016, 0.016, 0.55), "#333333", stick, o=(0, 0, -0.5))


build_bedroom()
FDOOR, KSTOOL = build_kitchen()
build_forest()
build_class()
build_lab()

cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
COL.objects.link(cam)
S.camera = cam
cam.data.clip_start = 0.05
cam.data.clip_end = 80
OV = []          # overlays registered by the shot for this frame: (kind, world point fn, params)
SKY = {"v": "#101018"}


def CAM(O, p0, t0, p1, t1, u, lens=45, lens1=None, t=0.0, shake=0.006):
    p = Vector(lerp3(p0, p1, u)) + O
    tg = Vector(lerp3(t0, t1, u)) + O
    p += Vector((sin(t * 2.3) * shake, sin(t * 1.7 + 1) * shake, sin(t * 2.9 + 2) * shake))
    cam.location = p
    cam.data.lens = lerp(lens, lens1 if lens1 else lens, u)
    cam.rotation_euler = (tg - p).to_track_quat("-Z", "Y").to_euler()


def ov(kind, fn, **kw):
    OV.append((kind, fn, kw))


def park():
    for c in CATS:
        c.place(FAR)
        c.pose()
        c.idle(0)
        c.bow.scale = (0, 0, 0)
    for h in (owner, sci):
        h.reset()
        h.place(FAR)
    mouse.place(FAR)
    for p in PROPS:
        p.scale = (0, 0, 0)
    tray.location = FAR
    cloche.location = FAR
    R(cloche)
    R(FDOOR)
    KSTOOL.location = (0.42, -0.8, 0)
    R(pointer), R(net), R(drum)


def owner_in_bed(t, up=0.0, lid=1.0, **face):
    """Asleep on his back under the blanket, breathing; up 0..1 sits him bolt upright."""
    owner.place(BED + Vector((0.3, -0.42, 0.66)), rx=-90)
    br = sin(t * 2.6)
    owner.T.scale = (1, 1 + 0.03 * br, 1)
    R(owner.T, 72 * up, 0, 0)
    R(owner.NK, lerp(28, 5, up) + 1.5 * br, 0, lerp(-8, 0, up))
    owner.face(lid=lid, **face)
    for sd, sx in (("L", 1), ("R", -1)):
        R(owner.hp[sd], 14, 0, 0)
        R(owner.sh[sd], lerp(0, -120, up), sx * lerp(-8, -30, up), 0)
        R(owner.el[sd], lerp(0, -50, up), 0, 0)


# ------------------------------------------------------------------ shots (lt = seconds into the shot, u = 0..1, t = film time)
def hook_pose(t):
    owner_in_bed(t)
    cat.place(BED + Vector((-0.2, 0.05, 0.7)), rz=6)
    cat.pose(sit=1, look=(6 * sin(t * 1.3), 2), tilt=3 * sin(t * 0.9))
    cat.idle(t, tail=1.4)
    bpy.context.view_layer.update()
    mouse.in_mouth(cat, t)
    ov("zzz", lambda: owner.headpos(0.3), ph=t)


def s_hook(lt, u, t):
    SKY["v"] = "#E6CFA8"
    hook_pose(t)
    CAM(BED, (0.0, -1.45, 1.55), (-0.08, 0.4, 0.98), (-0.02, -1.2, 1.46), (-0.08, 0.4, 0.98), u, 42, t=t)
    ov("hook", None, a=1.0)


def s_hook_close(lt, u, t):
    hook_pose(t)
    cat.pose(sit=1, look=(keys(lt, [(0, 10), (0.3, 0), (1.1, -4)]), 0), tilt=keys(lt, [(0, 0), (0.3, 0), (0.5, 9)]))
    cat.idle(t, tail=1.4, blink=False, lid=keys(lt, [(0, 0), (0.3, 0), (0.45, 0.42)]))
    bpy.context.view_layer.update()
    mouse.in_mouth(cat, t)
    OV.clear()
    CAM(BED, (-0.05, -1.0, 1.2), (-0.2, 0.05, 1.14), (-0.08, -0.82, 1.18), (-0.2, 0.05, 1.14), u, 35, t=t)


def s_binoc(lt, u, t):
    # the cat slides out from behind the plant with binoculars: it has watched you for years
    x = keys(lt, [(0, -1.42), (0.35, -1.05), (2, -1.0)])
    cat.place(KIT + Vector((x, 0.1, 0)), rz=-6)
    cat.pose(sit=1, look=(keys(lt, [(0, -14), (0.45, 0), (0.7, 12), (1.0, 4)]), -3), tilt=keys(lt, [(0, -14), (0.35, 0)]))
    cat.idle(t, tail=1.6, blink=False)
    binoc.scale = (1, 1, 1)
    CAM(KIT, (-0.75, -1.5, 0.62), (-1.1, 0.1, 0.5), (-0.85, -1.15, 0.6), (-1.08, 0.1, 0.52), u, 45, t=t)
    ov("glint", lambda: binoc.matrix_world @ Vector((0.074, -0.15, 0)), ph=lt)


def s_net(lt, u, t):
    # the owner swings a butterfly net at a mouse and misses
    owner.place(KIT + Vector((-0.3, 0.35, 0)), rz=keys(lt, [(0, -10), (0.8, -10), (1.0, 0)]))
    sw = keys(lt, [(0, 0), (0.75, 0.12), (0.93, 1.0), (2, 1.0)])
    R(owner.T, lerp(-8, 48, sw), 0, 0)
    R(owner.sh["R"], lerp(-165, -62, sw), 0, 0)
    R(owner.sh["L"], lerp(-150, -50, sw), 0, 0)
    R(owner.el["R"], -10, 0, 0)
    R(owner.hp["L"], lerp(0, -30, sw), 0, 0)
    R(owner.kn["L"], lerp(0, 35, sw), 0, 0)
    R(owner.NK, lerp(10, -30, sw), 0, 0)
    owner.face(brow=-1, ang=-14, mw=1.4, mh=keys(lt, [(0, 1), (0.8, 1), (0.95, 4)]), t=t)
    net.scale = (1, 1, 1)
    R(net, -70, 0, 0)
    mx = keys(lt, [(0, 0.6), (1.25, -1.3)])
    mouse.place(KIT + Vector((mx, -0.25, abs(sin(lt * 22)) * 0.03)), (0, 0, -90), 1.3, wag=20 * sin(lt * 20))
    CAM(KIT, (-0.55, -2.3, 1.45), (-0.3, 0.2, 0.95), (-0.5, -2.0, 1.35), (-0.3, 0.2, 0.85), u, 36, t=t)
    if lt > 0.95:
        ov("pow", lambda: hoop.matrix_world @ Vector((0, 0, -0.19)), ph=lt - 0.95)


def s_escape(lt, u, t):
    # low angle: the mouse strolls past the lens, the owner face-down behind it with the net on his head
    owner.place(KIT + Vector((-0.7, 0.9, 0.14)), rz=-25, rx=84)
    R(owner.sh["R"], -165, 0, 0)
    R(owner.sh["L"], -160, 0, 20)
    R(owner.NK, -40 + 6 * sin(lt * 9), 0, 0)
    R(owner.kn["L"], keys(lt, [(0, 60), (0.4, 20), (0.8, 50), (1.3, 15)]), 0, 0)
    R(owner.kn["R"], keys(lt, [(0, 10), (0.4, 55), (0.8, 15), (1.3, 50)]), 0, 0)
    owner.face(lid=0.5, brow=1, ang=16, mh=2, t=t)
    net.scale = (1, 1, 1)
    R(net, -60, 0, 0)
    mx = keys(lt, [(0, -0.3), (1.3, -1.1)])
    mouse.place(KIT + Vector((mx, -0.75, abs(sin(lt * 20)) * 0.025)), (0, 0, -70), 1.5, wag=25 * sin(lt * 18))
    CAM(KIT, (-0.7, -1.45, 0.16), (-0.8, -0.3, 0.42), (-0.88, -1.35, 0.16), (-0.9, -0.3, 0.42), u, 32, t=t)
    ov("stars", lambda: owner.headpos(0.3), ph=lt)


def s_score(lt, u, t):
    # "Not one." the cat on the counter under the scoreboard, slowly shaking its head
    cat.place(KIT + Vector((-1.0, 1.1, 0.92)), rz=4)
    cat.pose(sit=1, look=(keys(lt, [(0, 0), (0.3, 0), (0.5, -16), (0.72, 16), (0.94, -12), (1.1, 0)]), 4))
    cat.idle(t, tail=1.2, lid=0.4, blink=False)
    CAM(KIT, (-0.9, -1.25, 1.6), (-1.0, 1.1, 1.46), (-0.93, -0.95, 1.58), (-1.0, 1.1, 1.45), u, 50, t=t)


def s_fridge(lt, u, t):
    # the owner opens the cold box; the cat watches from the floor
    KSTOOL.location = (0.42, -0.8, -50)
    R(FDOOR, 0, 0, keys(lt, [(0, 0), (0.15, 0), (0.6, 105), (1.2, 112)]))
    owner.place(KIT + Vector((0.5, 0.12, 0)), rz=180 - 28)
    R(owner.sh["L"], keys(lt, [(0, -80), (0.6, -60)]), 0, keys(lt, [(0, 0), (0.6, 40)]))
    R(owner.el["L"], -20, 0, 0)
    R(owner.sh["R"], keys(lt, [(0.4, 0), (0.9, -85)]), 0, 0)
    R(owner.T, keys(lt, [(0.4, 0), (0.9, 14)]), 0, 0)
    R(owner.NK, 6 * sin(lt * 6), 0, 0)
    owner.face(t=t)
    cat.place(KIT + Vector((1.05, -0.05, 0)), rz=180 - 8)
    cat.pose(sit=1, look=(keys(lt, [(0, 0), (0.5, -10)]), -12), tilt=keys(lt, [(0.3, 0), (0.6, -14)]))
    cat.idle(t, tail=1.5)
    CAM(KIT, (0.55, -2.1, 1.3), (0.8, 0.6, 1.0), (0.6, -1.8, 1.25), (0.82, 0.6, 1.0), u, 36, t=t)


def s_munch(lt, u, t):
    # from inside the fridge: he eats a drumstick, the cat judges from the table
    R(FDOOR, 0, 0, 112)
    owner.place(KIT + Vector((1.15, 0.0, 0)), rz=180)
    drum.scale = (1, 1, 1)
    bite = 0.5 + 0.5 * sin(lt * 13)
    R(owner.sh["L"], -78 - 8 * bite, 0, -22)
    R(owner.el["L"], -118 - 8 * bite, 0, 0)
    R(drum, 60, 0, 0)
    R(owner.NK, 6 + 4 * bite, 0, 0)
    owner.face(lid=0.25, brow=1, mw=1.2, mh=1 + 4 * bite, t=t)
    cat.place(KIT + Vector((0.42, -0.8, 0.83)), rz=180 - 25)
    cat.pose(sit=1, look=(0, 0), tilt=keys(lt, [(0, 0), (0.3, 16)]))
    cat.idle(t, tail=1.5, lid=0.38, blink=False)
    CAM(KIT, (1.06, 0.66, 1.5), (0.96, 0.0, 1.46), (1.04, 0.6, 1.5), (0.96, 0.0, 1.46), u, 24, t=t)
    ov("q", lambda: cat.headpos(0.3), ph=lt)


def s_walk(lt, u, t):
    SKY["v"] = "#6EC1F0"
    x = lerp(-1.0, 0.25, u)
    wild.place(FOR + Vector((x, 0.6, 0)), rz=90)
    wild.pose(walk=lt * 13, look=(0, -4 + 3 * sin(lt * 13)))
    wild.idle(t, tail=1.2)
    bpy.context.view_layer.update()
    mouse.in_mouth(wild, t)
    CAM(FOR, (x + 0.75, -1.35, 0.42), (x + 0.2, 0.6, 0.42), (x + 0.6, -1.25, 0.4), (x + 0.2, 0.6, 0.42), u, 45, t=t)


def s_walk_close(lt, u, t):
    SKY["v"] = "#6EC1F0"
    y = lerp(1.2, 0.55, u)
    wild.place(FOR + Vector((0.3, y, 0)), rz=0)
    wild.pose(walk=lt * 13 + 2, look=(5 * sin(lt * 6), -2))
    wild.idle(t, tail=1.2)
    bpy.context.view_layer.update()
    mouse.in_mouth(wild, t)
    CAM(FOR, (0.42, y - 1.15, 0.46), (0.3, y, 0.36), (0.4, y - 1.05, 0.46), (0.3, y, 0.36), u, 42, t=t)


def kit_row(t, lt, look):
    for i, k in enumerate(kits):
        k.place(FOR + Vector((-0.42 + i * 0.42, 2.1 + 0.08 * (i % 2), 0)), rz=(i - 1) * -10)
        k.pose(sit=1, look=look(i), tilt=8 * sin(t * 3 + i * 2))
        k.idle(t + i * 0.5, tail=2.0)


def s_kittens(lt, u, t):
    SKY["v"] = "#6EC1F0"
    # mother drops the mouse in front of three kittens; their heads follow it down
    drop = ramp(lt, 0.3, 0.55)
    wild.place(FOR + Vector((-0.2, 1.25, 0)), rz=180 + 15)
    wild.pose(sit=0, look=(0, lerp(0, 22, ramp(lt, 0.1, 0.3))))
    wild.idle(t, tail=1.2)
    bpy.context.view_layer.update()
    if drop <= 0:
        mouse.in_mouth(wild, t)
    else:
        z = lerp(0.3, 0.0, drop) + (0.06 * abs(sin((lt - 0.55) * 14)) * max(0, 1 - (lt - 0.55) * 3) if lt > 0.55 else 0)
        mouse.place(FOR + Vector((-0.02, 1.62, z)), (0, 0, 60), 1.2)
    kit_row(t, lt, lambda i: ((1 - i) * 14, lerp(-12, 16, drop)))
    CAM(FOR, (0.9, 0.2, 0.7), (0.0, 1.9, 0.16), (0.75, 0.45, 0.58), (0.0, 1.9, 0.14), u, 36, t=t)
    if lt > 0.55:
        ov("ex", lambda: kits[1].headpos(0.22), ph=lt - 0.55, s=0.7)


def s_pounce(lt, u, t):
    SKY["v"] = "#6EC1F0"
    wild.place(FOR + Vector((-1.0, 2.5, 0)), rz=-40)
    wild.pose(sit=1, look=(0, 6))
    wild.idle(t, tail=1.5)
    kit_row(t, lt, lambda i: ((1 - i) * 14, 14))
    # the middle kitten wiggles, leaps and lands on the mouse
    k = kits[1]
    j = ramp(lt, 0.3, 0.62)
    y = lerp(2.15, 1.3, j)
    z = 0.5 * sin(j * pi)
    k.place(FOR + Vector((0.0 + 0.02 * sin(lt * 40) * (lt < 0.3), y, z)), rz=0)
    k.pose(sit=1 - ramp(lt, 0.2, 0.32), look=(0, 10), lift=lerp(0, 24, sin(j * pi)) - 22 * (lt < 0.3))
    k.idle(t, tail=3.0)
    mouse.place(FOR + Vector((-0.02, 1.12, 0.0)), (0, 0, 60), 1.2)
    CAM(FOR, (0.12, 0.2, 0.22), (0.0, 2.1, 0.3), (0.1, 0.3, 0.2), (0.0, 2.1, 0.27), u, 30, t=t)
    if j >= 1:
        ov("pow", lambda: FOR + Vector((0.0, 1.15, 0.1)), ph=lt - 0.62)


def s_sci(lt, u, t):
    SKY["v"] = "#BFD8E6"
    sci.place(LAB + Vector((-0.2, 0.6, 0)), rz=-18)
    tap = keys(lt % 0.5, [(0, 0), (0.12, 1), (0.25, 0), (0.5, 0)])
    R(sci.sh["L"], 0, -128 - 8 * tap, 0)
    R(sci.el["L"], 0, 0, 0)
    R(sci.sh["R"], -20, 0, 0)
    R(sci.el["R"], -95, 0, 0)
    R(sci.NK, 4 * sin(lt * 9), 0, 10 * sin(lt * 3))
    R(sci.T, 3 * sin(lt * 4.5), 0, 0)
    sci.face(brow=1 + sin(lt * 9), mw=1.1, mh=1 + 2.6 * abs(sin(lt * 11)), t=t)
    CAM(LAB, (0.0, -1.5, 1.62), (0.05, 1.0, 1.6), (0.02, -1.25, 1.62), (0.05, 1.0, 1.6), u, 36, t=t)


def s_stare(lt, u, t):
    # your cat studies you; the thought bubble shows what it sees: you as a kitten
    cat.place(KIT + Vector((-1.0, 1.1, 0.92)), rz=2)
    cat.pose(sit=1, look=(keys(lt, [(0, 8), (0.3, 0)]), 2), tilt=keys(lt, [(0, 0), (0.45, 0), (0.6, 13)]))
    cat.idle(t, tail=1.3, lid=keys(lt, [(0, 0), (0.5, 0), (0.62, 0.34)]))
    CAM(KIT, (-0.95, -0.75, 1.55), (-1.0, 1.1, 1.36), (-0.97, -0.3, 1.53), (-1.0, 1.1, 1.36), u, 50, t=t)
    ov("bubble", lambda: cat.headpos(0.2), ph=lt)


def big_kitten(t, lt):
    kit_row(t, lt, lambda i: (-40, -14))
    cat.place(FOR + Vector((-1.05, 2.3, 0)), rz=-60)
    cat.pose(sit=1, look=(0, -10))
    cat.idle(t, tail=1.4, lid=0.35)
    owner.kit.scale = (1, 1, 1)
    owner.bib.scale = (1, 1, 1)


def s_bigkit(lt, u, t):
    SKY["v"] = "#6EC1F0"
    big_kitten(t, lt)
    # the owner sits cross-legged at the end of the kitten row, in cat ears and a bib, blinking slowly
    owner.place(FOR + Vector((0.9, 2.25, -0.62)), rz=18)
    for sd, sx in (("L", 1), ("R", -1)):
        R(owner.hp[sd], -88, sx * -38, 0)
        R(owner.kn[sd], 110, 0, 0)
        R(owner.sh[sd], -30, sx * -8, 0)
        R(owner.el[sd], -50, 0, sx * -30)
    R(owner.NK, 6, 8 * sin(lt * 5), keys(lt, [(0, -20), (0.5, 12)]))
    owner.face(lid=0.3 if (lt % 0.6) > 0.15 else 1.0, brow=2, ang=8, mw=0.7, mh=2)
    CAM(FOR, (0.0, 0.6, 0.3), (0.0, 2.1, 0.22), (0.6, -0.2, 0.7), (0.8, 2.25, 0.62), u, 30, t=t)


def s_fail(lt, u, t):
    SKY["v"] = "#6EC1F0"
    big_kitten(t, lt)
    for i, k in enumerate(kits):
        k.pose(sit=1, look=(-50 + i * 12, keys(lt, [(0, -20), (0.45, 0), (0.6, 14)])))
        k.idle(t + i * 0.5, tail=2)
    # the owner pounces at the mouse... and belly-flops
    j = ramp(lt, 0.12, 0.5)
    owner.place(FOR + Vector((lerp(1.9, 1.35, j), 1.1, lerp(0, 0.16, j) + 0.5 * sin(j * pi))), rz=-90, rx=lerp(35, 86, j))
    for sd, sx in (("L", 1), ("R", -1)):
        R(owner.sh[sd], lerp(-60, -168, j), sx * -14, 0)
        R(owner.hp[sd], lerp(-70, 0, j) + (10 * sin(lt * 14 + sx) if j >= 1 else 0), 0, 0)
        R(owner.kn[sd], lerp(100, 0, j) + (35 + 30 * sin(lt * 12 + sx * 1.5) if j >= 1 else 0), 0, 0)
    R(owner.NK, -35, 0, 0)
    owner.face(lid=0 if j < 1 else 1, brow=2, ang=18, mw=1.3, mh=4 if j < 1 else 1.5)
    mx = keys(lt, [(0, -0.6), (0.3, -0.6), (0.5, -0.95), (1.0, -1.15)])
    mouse.place(FOR + Vector((mx, 0.95, 0.03 * abs(sin(lt * 18)))), (0, 0, -80), 1.4, wag=20 * sin(lt * 15))
    CAM(FOR, (-1.9, 0.75, 0.42), (0.5, 1.2, 0.5), (-1.75, 0.8, 0.36), (0.5, 1.2, 0.45), u, 36, t=t)
    if j >= 1:
        ov("pow", lambda: owner.headpos(0.0), ph=lt - 0.5)
        ov("tears", lambda: owner.headpos(0.14), ph=lt - 0.5)


def s_facepalm(lt, u, t):
    SKY["v"] = "#6EC1F0"
    cat.place(FOR + Vector((-1.05, 2.3, 0)), rz=18)
    d = ramp(lt, 0.08, 0.3)
    cat.pose(sit=1, look=(8 * sin(lt * 10) * d, 18 * d), tilt=-6 * d)
    cat.idle(t, tail=0.6, lid=0.3, blink=False, shut=d)
    R(cat.hip["FL"], lerp(42, -118, d), 0, -30 * d)
    R(cat.knee["FL"], -75 * d, 0, 0)
    CAM(FOR, (-0.6, 0.9, 0.5), (-1.05, 2.3, 0.38), (-0.65, 1.15, 0.5), (-1.05, 2.3, 0.38), u, 42, t=t)
    ov("sweat", lambda: cat.headpos(0.12), ph=lt)


def s_pillow(lt, u, t):
    SKY["v"] = "#E6CFA8"
    # top-down: the mouse lies on the pillow beside his sleeping face; one eye opens, then both, wide
    op = keys(lt, [(0, 1.0), (0.42, 1.0), (0.52, 0.5), (0.7, 0.5), (0.78, 0.0)])
    owner_in_bed(t, lid=op, brow=keys(lt, [(0.7, 0), (0.8, 3)]), ang=keys(lt, [(0.7, 0), (0.8, 12)]), mh=keys(lt, [(0.75, 1), (0.9, 3)]), look=(-1.0 * ramp(lt, 0.5, 0.6), 0))
    R(owner.NK, 28, 0, keys(lt, [(0, -8), (0.5, -8), (0.62, -24)]))
    mouse.place(BED + Vector((-0.02, 1.2, 0.64)), (0, 12, 25), 1.5, wag=6 * sin(t * 3))
    cat.place(BED + Vector((-0.3, 0.5, 0.63)), rz=180 + 30)
    cat.pose(sit=1, look=(0, 0), tilt=6 * sin(t * 2))
    cat.idle(t, tail=1.8)
    CAM(BED, (0.12, 0.75, 1.75), (0.14, 1.12, 0.72), (0.14, 0.8, 1.58), (0.14, 1.12, 0.72), u, 36, t=t)
    if lt < 0.45:
        ov("zzz", lambda: owner.headpos(0.3), ph=t)


def s_recoil(lt, u, t):
    SKY["v"] = "#E6CFA8"
    up = keys(lt, [(0, 0.0), (0.16, 1.08), (0.24, 0.96), (0.32, 1.0)])
    owner_in_bed(t, up=up, lid=0, brow=3, ang=14, mw=1.2, mh=5)
    R(owner.NK, 5 + 4 * sin(lt * 30), 0, -22)
    for sd, sx in (("L", 1), ("R", -1)):
        R(owner.sh[sd], -150 * min(1, up) + 8 * sin(lt * 28 + sx), sx * -28, 0)
        R(owner.el[sd], -40, 0, 0)
    fl = ramp(lt, 0.0, 0.35)
    mouse.place(BED + Vector((-0.02 - 0.25 * fl, 1.2 - 0.25 * fl, 0.64 + 0.45 * sin(fl * pi))), (fl * 360, 12, 25), 1.5)
    cat.place(BED + Vector((-0.3, 0.85, 0.63)), rz=-50)
    cat.pose(sit=1, look=(-10, -8), tilt=4 * sin(t * 2))
    cat.idle(t, tail=2.0, lid=0.3)
    CAM(BED, (-0.9, -1.45, 1.6), (0.1, 0.6, 0.98), (-0.75, -1.25, 1.5), (0.1, 0.6, 0.98), u, 36, t=t)
    if lt > 0.12:
        ov("ex", lambda: owner.headpos(0.36), ph=lt - 0.12, s=1.2)


def s_dinner(lt, u, t):
    SKY["v"] = "#E6CFA8"
    # the cat, in a bow tie, lifts a silver cloche: the mouse on a plate, napkin and candle
    owner_in_bed(t, up=1.0, lid=0, brow=3, ang=16, mw=1.0, mh=keys(lt, [(0, 1), (0.45, 1), (0.6, 4)]), look=(0.6, -1))
    R(owner.NK, 18, 0, 0)
    for sd, sx in (("L", 1), ("R", -1)):
        R(owner.sh[sd], -40, sx * -12, 0)
        R(owner.el[sd], -90, 0, sx * -30)
    lift = keys(lt, [(0, 0), (0.38, 0), (0.62, 1), (2, 1)])
    cat.place(BED + Vector((-0.2, -0.2, 0.63)), rz=-28)
    cat.pose(sit=1, look=(keys(lt, [(0, 16), (0.6, 16), (0.8, -6)]), 4), tilt=3 * sin(t * 2))
    cat.idle(t, tail=1.6, lid=0.3)
    cat.bow.scale = (1, 1, 1)
    R(cat.hip["FL"], lerp(42, -40 - 40 * lift, 1), 0, -30)
    R(cat.knee["FL"], -30, 0, 0)
    tp = BED + Vector((0.3, -0.35, 0.77))
    tray.location = tp
    R(tray, 0, 0, 12)
    flame.scale = (1 + 0.2 * sin(t * 23), 1, 1 + 0.3 * sin(t * 17))
    mouse.place(tp + Vector((0, 0, 0.045)), (0, 0, 70), 1.25, wag=0)
    cloche.location = tp + Vector((-0.02 - 0.2 * lift, 0.0, 0.05 + 0.3 * lift + 0.01 * sin(t * 6)))
    R(cloche, 0, -35 * lift, 0)
    CAM(BED, (0.02, -1.9, 1.55), (0.02, -0.1, 0.92), (0.02, -1.65, 1.48), (0.02, -0.1, 0.92), u, 40, t=t)
    if lift >= 1:
        ov("sparkle", lambda: tp + Vector((0, 0, 0.12)), ph=lt - 0.62)


def s_class(lt, u, t):
    SKY["v"] = "#DCE6E0"
    # HUNTING 101: the cat teaches from a stool with a pointer; the owner is squeezed in with the kittens
    cat.place(CLS + Vector((0.8, 1.35, 1.03)), rz=22)
    cat.pose(sit=1, look=(keys(lt, [(0, -30), (0.5, -30), (0.65, 10)]), 6))
    cat.idle(t, tail=1.5, lid=0.25)
    pointer.scale = (1, 1, 1)
    tap = keys(lt % 0.4, [(0, 0), (0.1, 1), (0.2, 0), (0.4, 0)])
    R(cat.hip["FL"], -70 - 8 * tap, 0, 0)
    R(cat.knee["FL"], -20, 0, 0)
    R(pointer, 60, 55, 0)
    owner.place(CLS + Vector((0.0, -0.45, -0.42)), rz=180)
    for sd, sx in (("L", 1), ("R", -1)):
        R(owner.hp[sd], -85, sx * -10, 0)
        R(owner.kn[sd], 85, 0, 0)
    R(owner.sh["R"], keys(lt, [(0, -20), (0.3, -20), (0.5, -170)]), 0, 0)
    R(owner.sh["L"], -45, 0, 0)
    R(owner.el["L"], -70, 0, 0)
    R(owner.NK, 0, 6 * sin(lt * 7), 0)
    owner.kit.scale = (1, 1, 1)
    for i, (x, y) in enumerate(((-0.9, 0.2), (0.9, 0.2), (-0.9, -1.1))):
        kits[i].place(CLS + Vector((x, y - 0.05, 0.52)), rz=180 + (x * 10))
        kits[i].pose(sit=1, look=(0, -8), tilt=10 * sin(t * 3 + i))
        kits[i].idle(t + i, tail=2.2)
    CAM(CLS, (-0.25, -2.7, 1.6), (0.0, 1.9, 1.3), (-0.2, -2.3, 1.55), (0.0, 1.9, 1.3), u, 36, t=t)


def s_loop(lt, u, t):
    SKY["v"] = "#E6CFA8"
    hook_pose(t)
    cat.pose(sit=1, look=(keys(lt, [(0, -12), (0.5, 0), (1.3, 6 * sin(0))]), 2), tilt=keys(lt, [(0, 8), (0.6, 0)]))
    cat.idle(t, tail=1.4)
    bpy.context.view_layer.update()
    mouse.in_mouth(cat, t)
    CAM(BED, (0.08, -2.0, 1.9), (-0.08, 0.4, 0.98), (0.0, -1.45, 1.55), (-0.08, 0.4, 0.98), u, 42, t=t)


SHOTS = [
    (0.00, s_hook), (1.30, s_hook_close), (2.20, s_binoc), (3.35, s_net), (4.60, s_escape), (5.85, s_score),
    (6.95, s_fridge), (7.95, s_munch), (8.78, s_walk), (9.85, s_walk_close), (10.62, s_kittens), (11.60, s_pounce),
    (12.66, s_sci), (13.82, s_stare), (15.05, s_bigkit), (16.00, s_fail), (17.00, s_facepalm), (17.82, s_pillow),
    (18.85, s_recoil), (19.95, s_dinner), (21.18, s_class), (22.12, s_loop),
]


def frame(f):
    t = f / FPS
    idx = max(i for i, (t0, _) in enumerate(SHOTS) if t0 <= t + 1e-6)
    t0 = SHOTS[idx][0]
    t1 = SHOTS[idx + 1][0] if idx + 1 < len(SHOTS) else DUR
    OV.clear()
    park()
    SKY["v"] = "#E6CFA8"
    SHOTS[idx][1](t - t0, (t - t0) / (t1 - t0), t)
    r, g, b = hexrgb(SKY["v"])
    S.world.color = (lin(r / 255), lin(g / 255), lin(b / 255))
    bpy.context.view_layer.update()
    out = []
    for kind, fn, kw in OV:
        d = {"k": kind}
        d.update(kw)
        if fn:
            c = world_to_camera_view(S, cam, Vector(fn()))
            d["x"], d["y"] = round(c.x, 4), round(1 - c.y, 4)
        out.append(d)
    return {"shot": idx, "lt": round(t - t0, 3), "ov": out}


def main():
    a = sys.argv[1:]
    out = a[0]
    os.makedirs(out, exist_ok=True)
    res = a[a.index("--res") + 1] if "--res" in a else "360x640"
    S.render.resolution_x, S.render.resolution_y = [int(v) for v in res.split("x")]
    S.render.resolution_percentage = 100
    S.render.image_settings.file_format = "PNG"
    if "--bubble" in a:   # the owner as a kitten, for the thought bubble
        S.render.film_transparent = True
        S.render.resolution_x = S.render.resolution_y = 200
        park()
        owner.place((500, 0, 0))
        owner.kit.scale = (1, 1, 1)
        owner.bib.scale = (1, 1, 1)
        owner.face(lid=0.3, brow=2, ang=8, mw=0.7, mh=2)
        CAM(Vector((500, 0, 0)), (0.15, -1.6, 1.55), (0, 0, 1.52), (0.15, -1.6, 1.55), (0, 0, 1.52), 0, 60, shake=0)
        S.render.filepath = os.path.join(out, "bubble.png")
        bpy.ops.render.render(write_still=True)
        return
    total = int(round(DUR * FPS))
    fr = list(range(total))
    if "--frames" in a:
        v = a[a.index("--frames") + 1]
        if "-" in v:
            lo, hi = v.split("-")
            fr = list(range(int(lo), min(total, int(hi) + 1)))
        else:
            fr = [int(x) for x in v.split(",")]
    if "--mid" in a:      # one frame from the middle of every shot (for the contact sheet)
        ts = [t0 for t0, _ in SHOTS] + [DUR]
        k = float(a[a.index("--mid") + 1])
        fr = [int((ts[i] + (ts[i + 1] - ts[i]) * k) * FPS) for i in range(len(SHOTS))]
    anchors = {}
    for f in fr:
        anchors[f] = frame(f)
        S.render.filepath = os.path.join(out, "f%04d.png" % f)
        bpy.ops.render.render(write_still=True)
    json.dump(anchors, open(os.path.join(out, "anchors_%04d.json" % fr[0]), "w"))


if __name__ == "__main__":
    main()
