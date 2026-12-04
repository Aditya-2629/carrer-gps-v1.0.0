"""Render the Career GPS relief model. Run from the project root with Blender 4.2+.

    blender -b -t 4 --python scripts/render-terrain.py
"""
from math import cos, exp, floor, sin, sqrt
from pathlib import Path
from random import Random

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

OUT = Path(__file__).resolve().parents[1] / "public" / "assets" / "terrain"
OUT.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
rng = Random(524)
HALF = 2.45
STEP = .119
GRID = 117


def linear(v):
    return v / 12.92 if v < .04045 else ((v + .055) / 1.055) ** 2.4


def rgb(hex_value):
    return tuple(linear(int(hex_value[i:i + 2], 16) / 255) for i in (0, 2, 4))


def material(name, color, roughness=.65):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1)
    shader.inputs["Roughness"].default_value = roughness
    return mat


def mesh(name, points, faces, mat):
    data = bpy.data.meshes.new(name)
    data.from_pydata(points, [], faces)
    data.update()
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    data.materials.append(mat)
    return obj


def bevel(obj, radius):
    modifier = obj.modifiers.new("Soft milled edges", "BEVEL")
    modifier.width = radius
    modifier.segments = 2
    obj.modifiers.new("Face normals", "WEIGHTED_NORMAL")


def block(name, z, thickness, mat):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, z))
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = (HALF * 2, HALF * 2, thickness)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(mat)
    bevel(obj, .038)


def elevation(x, y):
    # Warping the axes makes the paths of the ridges independent of the tile.
    u = x + .22 * sin(y * 2.3 + .5) + .18 * sin(x * 2 - y) + .05 * cos(4*y+x)
    v = y + .20 * cos(x * 2 + y) + .09 * sin(3.6*x-y)
    def hill(cx, cy, rx, ry, h):
        return h * exp(-(((u - cx) / rx) ** 2 + ((v - cy) / ry) ** 2))
    return (.12 + hill(1.02, .95, 1.12, 1.35, 1.72)
            + hill(-1.36, .8, .94, 1.47, .96)
            + hill(-.67, -1.58, 1.65, .69, .39)
            + hill(.3, -.02, 1.59, 1.1, .34)
            + .055 * sin(2.7 * x + 1.3 * y) * cos(y * 1.6))


def z_at(x, y):
    return floor(elevation(x, y) / STEP) * STEP


def relief():
    # Clip the triangles of a height field to produce level planes. This keeps
    # depressions open wherever a contour doubles back on itself.
    extent = HALF + .07
    pitch = 2 * extent / (GRID - 1)
    coords = [-extent + i * pitch for i in range(GRID)]
    samples = []
    for y in coords:
        for x in coords:
            dx = abs(x) - (HALF - .07)
            dy = abs(y) - (HALF - .07)
            edge = .07 - (sqrt(max(dx, 0)**2 + max(dy, 0)**2) + min(max(dx, dy), 0))
            samples.append((x,y,elevation(x,y),edge*8))

    base = material("Evergreen edges", rgb("265342"))
    block("Relief base", -.137, .274, base)
    for level in range(1, 21):
        fraction = min(1, (level - 1) / 16)
        color = tuple(a + (b-a)*fraction for a,b in zip(rgb("529074"), rgb("d9e5ad")))
        mat = material(f"Sage paper {level}", color)
        z = level * STEP
        points, faces, lookup = [], [], {}
        def vertex(x,y,height):
            key = (round(x,6),round(y,6),height)
            if key not in lookup:
                lookup[key] = len(points)
                points.append(key)
            return lookup[key]
        values = [min(height-z, edge) for x,y,height,edge in samples]
        for j in range(GRID - 1):
            for i in range(GRID - 1):
                a = j * GRID + i
                cell = (a, a+1, a+GRID+1, a+GRID)
                if all(values[k] <= 0 for k in cell):
                    continue
                if all(values[k] > 0 for k in cell):
                    faces.append(tuple(vertex(*samples[k][:2],z) for k in cell))
                    continue
                for tri in ((cell[0],cell[1],cell[2]),(cell[0],cell[2],cell[3])):
                    poly, crosses = [], []
                    for q,k in enumerate(tri):
                        nxt = tri[(q+1)%3]
                        ax,ay = samples[k][:2]
                        bx,by = samples[nxt][:2]
                        if values[k] > 0:
                            poly.append(vertex(ax,ay,z))
                        if (values[k] > 0) != (values[nxt] > 0):
                            f = values[k] / (values[k] - values[nxt])
                            x,y = ax+(bx-ax)*f, ay+(by-ay)*f
                            poly.append(vertex(x,y,z))
                            crosses.append((x,y))
                    if len(poly) >= 3:
                        faces.append(tuple(poly))
                    if len(crosses) == 2:
                        m,n = crosses if values[tri[0]] > 0 else crosses[::-1]
                        faces.append((vertex(*m,z), vertex(*m,z-STEP),
                                      vertex(*n,z-STEP),vertex(*n,z)))
        if faces:
            mesh(f"Elevation layer {level}", points, faces, mat)


def ribbon(points, mat):
    # A narrow raised inlay follows the local slope. Sampling both sides of the
    # trail keeps its upper face visible as it traverses a contour edge.
    vertices, faces = [], []
    for i, point in enumerate(points):
        direction = (points[min(i+1,len(points)-1)] - points[max(i-1,0)]).normalized()
        normal = Vector((-direction.y, direction.x)) * .052
        left,right = point-normal, point+normal
        bottom = min(z_at(*left),z_at(*right))-.012
        top = max(elevation(*left),elevation(*right))+.013
        vertices.extend([(left.x,left.y,bottom),(right.x,right.y,bottom),
                         (right.x,right.y,top),(left.x,left.y,top)])
        if i:
            offset = 4 * i
            for j in (1,2,3):
                nxt = (j+1)%4
                faces.append((offset-4+j,offset-4+nxt,offset+nxt,offset+j))
    mesh("Orange route inlay",vertices,faces,mat)


def disk(name, x, y, z, radius, height, mat):
    bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=radius, depth=height, location=(x,y,z))
    obj = bpy.context.object
    obj.name = name
    obj.data.materials.append(mat)
    bevel(obj, min(.012, height/4))


def route_xy():
    knots = [(-1.95,-1.75),(-1.57,-1.18),(-.85,-1.05),(-.27,-1.24),
             (.24,-1.12),(.32,-.81),(-.13,-.37),(-.23,-.08),(.08,.18),
             (.74,.04),(1.31,-.04),(1.63,.21),(1.52,.48),(1.12,.60),(.98,.96)]
    # Cardinal spline along the map. A dense sample locates the edge of each step.
    points = []
    for i in range(len(knots)-1):
        a,b,c,d = [Vector(knots[max(0,min(len(knots)-1,i+offset))]) for offset in (-1,0,1,2)]
        for j in range(65):
            t = j / 65
            points.append((2*b + (-a+c)*t + (2*a-5*b+4*c-d)*t*t + (-a+3*b-3*c+d)*t*t*t) / 2)
    return points + [Vector(knots[-1])]


def trail(points):
    coral = material("Trail enamel", rgb("ff671b"), .42)
    porcelain = material("Warm white ceramic", rgb("fff2ca"))
    graphite = material("Forest pole", rgb("243d37"), .4)
    vertices = [(p.x,p.y,z_at(*p)+.034) for p in points]
    ribbon(points,coral)
    x,y = points[0]
    z = elevation(x,y)
    disk("Start ring",x,y,z+.045,.14,.07,porcelain)
    disk("Start point",x,y,z+.09,.07,.03,coral)
    x,y = points[-1]
    z = elevation(x,y)
    disk("Survey post base",x,y,z+.038,.12,.075,porcelain)
    disk("Post inset",x,y,z+.082,.077,.022,coral)
    disk("Survey post",x,y,z+.43,.027,.85,graphite)
    # The flag has a folded surface, a swallowtail, and a visible stitched edge.
    flag_z = z+.83
    flag_points = [(x,y,flag_z),(x+.25,y-.04,flag_z+.01),(x+.55,y+.035,flag_z-.025),
                   (x+.44,y,flag_z-.16),(x+.55,y+.035,flag_z-.30),
                   (x+.25,y-.04,flag_z-.27),(x,y,flag_z-.26)]
    flag = mesh("Destination pennant",flag_points,[(0,1,5,6),(1,2,3,5),(3,4,5)],coral)
    flag.modifiers.new("Flag thickness","SOLIDIFY").thickness=.021
    bevel(flag,.009)
    return vertices[0], (x,y,flag_z)


def conifers(path):
    colors = [material("Pine needles "+str(i),rgb(s)) for i,s in enumerate(("2c6753","416d51","407355"))]
    bark = material("Bark",rgb("615e43"))
    bases = [(-1.65,.9),(-1.95,-.55),(-.92,.08),(.14,-1.88),(1.85,-1.23),(.12,1.91),(2.0,1.48)]
    for bx,by in bases:
        for i in range(rng.randrange(4,8)):
            x,y = bx + rng.uniform(-.30,.30),by+rng.uniform(-.36,.36)
            if min((p.x-x)**2+(p.y-y)**2 for p in path[::15]) < .19**2:
                continue
            z=z_at(x,y)
            h=rng.uniform(.17,.36)
            disk("Trunk",x,y,z+.045,h*.075,.09,bark)
            tree_mat=rng.choice(colors)
            for offset, radius, height in ((.17,.26,.61),(.43,.20,.60)):
                bpy.ops.mesh.primitive_cone_add(vertices=8,radius1=h*radius,depth=h*height,
                                               location=(x,y,z+h*(offset+height*.5)))
                bpy.context.object.name="Model spruce"
                bpy.context.object.data.materials.append(tree_mat)


def look_at(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z","Y").to_euler()


def light(name, location, power, size):
    data = bpy.data.lights.new(name,"AREA")
    data.energy=power
    data.shape="DISK"
    data.size=size
    lamp=bpy.data.objects.new(name,data)
    scene.collection.objects.link(lamp)
    lamp.location=location
    look_at(lamp,(0,0,.3))


relief()
path = route_xy()
markers = trail(path)
conifers(path)
world = bpy.data.worlds.new("Diffuse skylight")
world.use_nodes=True
world.node_tree.nodes["Background"].inputs["Color"].default_value=(.76,.83,.76,1)
world.node_tree.nodes["Background"].inputs["Strength"].default_value=.38
scene.world = world
light("Softbox",(-4,-3,7.5),750,3.5)
light("Edge light",(3.5,4,6),340,4)
bpy.ops.object.camera_add(location=(6,-10,7.2))
camera=bpy.context.object
camera.data.type="ORTHO"
camera.data.ortho_scale=7.24
look_at(camera,(0,0,.5))
scene.camera=camera
scene.render.engine="CYCLES"
scene.cycles.samples=24
scene.cycles.use_denoising=True
scene.render.film_transparent=True
scene.view_settings.view_transform="Khronos PBR Neutral"
scene.render.image_settings.file_format="WEBP"
scene.render.image_settings.color_mode="RGBA"
scene.render.image_settings.quality=89
scene.render.resolution_x=1100
scene.render.resolution_y=780
scene.render.resolution_percentage=100
scene.render.filepath=str(OUT / "route.webp")
bpy.ops.render.render(write_still=True)
for point in markers:
    p = world_to_camera_view(scene,camera,Vector(point))
    print("Marker image fraction:",round(p.x,3),round(1-p.y,3))
image=bpy.data.images.load(scene.render.filepath)
image.scale(600,round(600*780/1100))
image.filepath_raw=str(OUT/"route-small.webp")
image.file_format="WEBP"
image.save()
