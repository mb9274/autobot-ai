import math
import os
import bpy

# Clear default scene
bpy.ops.wm.read_factory_settings(use_empty=True)

def make_material(name, base_color, metallic=0.4, roughness=0.2, coat=0.0, emission=None, emission_strength=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
    if emission is not None and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat

mat_purple = make_material("ArmorPurple", (0.149, 0.090, 0.345), metallic=0.42, roughness=0.20, coat=1.0)
mat_indigo = make_material("ArmorIndigo", (0.192, 0.180, 0.506), metallic=0.38, roughness=0.22, coat=0.9)
mat_dark = make_material("DarkMetal", (0.059, 0.090, 0.165), metallic=0.85, roughness=0.28)
mat_silver = make_material("SilverAccent", (0.796, 0.835, 0.882), metallic=0.90, roughness=0.18)
mat_cyan = make_material("CyanGlow", (0.0, 0.898, 1.0), metallic=0.1, roughness=0.15, emission=(0.0, 0.898, 1.0), emission_strength=4.5)
mat_visor = make_material("VisorDark", (0.015, 0.025, 0.065), metallic=0.1, roughness=0.05, coat=1.0)

def smooth_obj(obj):
    for poly in obj.data.polygons:
        poly.use_smooth = True

def add_sphere(name, loc, scale, radius, mat):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=20, radius=radius, location=loc)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale
    obj.data.materials.append(mat)
    smooth_obj(obj)
    return obj

def add_cylinder(name, loc, rot, radius, depth, mat):
    bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=radius, depth=depth, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    obj.data.materials.append(mat)
    smooth_obj(obj)
    return obj

def add_box(name, loc, rot, scale, mat):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale
    bpy.ops.object.modifier_add(type="BEVEL")
    obj.modifiers["Bevel"].width = 0.025
    obj.modifiers["Bevel"].segments = 3
    obj.data.materials.append(mat)
    smooth_obj(obj)
    return obj

def add_torus(name, loc, rot, major_r, minor_r, mat):
    bpy.ops.mesh.primitive_torus_add(
        major_segments=36, minor_segments=14,
        major_radius=major_r, minor_radius=minor_r,
        location=loc, rotation=rot
    )
    obj = bpy.context.active_object
    obj.name = name
    obj.data.materials.append(mat)
    smooth_obj(obj)
    return obj

# Create Armature (Z-up in Blender -> Y-up in GLB)
bpy.ops.object.armature_add(enter_editmode=True, location=(0, 0, 0))
arm_obj = bpy.context.active_object
arm_obj.name = "AutoBotRig"
arm = arm_obj.data
arm.edit_bones.remove(arm.edit_bones[0])

def add_bone(name, head, tail, parent=None):
    b = arm.edit_bones.new(name)
    b.head = head
    b.tail = tail
    if parent:
        b.parent = parent
    return b

b_root = add_bone("Root", (0, 0, 0), (0, 0, 0.35))
b_torso = add_bone("Torso", (0, 0, 0.95), (0, 0, 1.75), b_root)
b_head = add_bone("Head", (0, 0, 1.85), (0, 0, 2.75), b_torso)

# Left arm (+X in Blender = robot's left, viewer's right)
b_uarm_l = add_bone("UpperArm_L", (0.68, 0, 1.68), (0.74, 0, 1.22), b_torso)
b_farm_l = add_bone("Forearm_L", (0.74, 0, 1.22), (0.76, -0.04, 0.84), b_uarm_l)
b_hand_l = add_bone("Hand_L", (0.76, -0.04, 0.84), (0.76, -0.06, 0.62), b_farm_l)

# Right arm (-X in Blender = robot's right, viewer's left)
b_uarm_r = add_bone("UpperArm_R", (-0.68, 0, 1.68), (-0.74, 0, 1.22), b_torso)
b_farm_r = add_bone("Forearm_R", (-0.74, 0, 1.22), (-0.76, -0.04, 0.84), b_uarm_r)
b_hand_r = add_bone("Hand_R", (-0.76, -0.04, 0.84), (-0.76, -0.06, 0.62), b_farm_r)

b_leg_l = add_bone("Leg_L", (0.27, 0, 0.82), (0.27, 0, 0.05), b_root)
b_leg_r = add_bone("Leg_R", (-0.27, 0, 0.82), (-0.27, 0, 0.05), b_root)

bpy.ops.object.mode_set(mode="OBJECT")

def parent_to_bone(obj, bone_name):
    obj.parent = arm_obj
    obj.parent_type = "BONE"
    obj.parent_bone = bone_name
    # Offset so object stays at world position relative to bone tail
    bone = arm_obj.data.bones[bone_name]
    obj.matrix_parent_inverse = (arm_obj.matrix_world @ bone.matrix_local).inverted()

# Build Torso & Pelvis
pelvis = add_cylinder("Pelvis", (0, 0, 0.88), (0, 0, 0), 0.36, 0.28, mat_indigo)
parent_to_bone(pelvis, "Torso")

chest = add_sphere("Chest", (0, 0, 1.38), (1.05, 0.86, 1.04), 0.56, mat_purple)
parent_to_bone(chest, "Torso")

collar = add_torus("Collar", (0, -0.04, 1.76), (0.2, 0, 0), 0.30, 0.05, mat_silver)
parent_to_bone(collar, "Torso")

# Chest geometric diamond emblem + cyan chevrons (facing -Y in Blender = +Z in GLB)
emblem = add_box("ChestEmblem", (0, -0.49, 1.40), (0, math.pi / 4, 0), (0.22, 0.04, 0.22), mat_cyan)
parent_to_bone(emblem, "Torso")

for side in (-1, 1):
    chev = add_box(f"ChestChevron_{side}", (side * 0.27, -0.44, 1.46), (0.2, 0, side * 0.55), (0.26, 0.025, 0.025), mat_cyan)
    parent_to_bone(chev, "Torso")

neck = add_cylinder("Neck", (0, 0, 1.92), (0, 0, 0), 0.16, 0.24, mat_dark)
parent_to_bone(neck, "Torso")

# Build Head
helmet = add_sphere("Helmet", (0, 0, 2.42), (1.18, 0.98, 0.96), 0.72, mat_purple)
parent_to_bone(helmet, "Head")

visor = add_sphere("Visor", (0, -0.08, 2.40), (0.98, 0.88, 0.72), 0.68, mat_visor)
parent_to_bone(visor, "Head")

ant_stem = add_cylinder("AntennaStem", (0, 0.02, 3.18), (0, 0, 0), 0.026, 0.30, mat_dark)
parent_to_bone(ant_stem, "Head")
ant_orb = add_sphere("AntennaOrb", (0, 0.02, 3.35), (1, 1, 1), 0.072, mat_cyan)
parent_to_bone(ant_orb, "Head")

for side in (-1, 1):
    ear = add_cylinder(f"Ear_{side}", (side * 0.85, 0, 2.42), (0, math.pi / 2, 0), 0.21, 0.13, mat_silver)
    parent_to_bone(ear, "Head")
    ear_ring = add_torus(f"EarRing_{side}", (side * 0.915, 0, 2.42), (0, math.pi / 2, 0), 0.155, 0.022, mat_cyan)
    parent_to_bone(ear_ring, "Head")

# Build Arms & Detailed Hands
for side, suffix in ((1, "L"), (-1, "R")):
    sh = add_sphere(f"Shoulder_{suffix}", (side * 0.68, 0, 1.68), (1, 1, 1), 0.135, mat_dark)
    parent_to_bone(sh, f"UpperArm_{suffix}")
    uarm = add_cylinder(f"UpperArmMesh_{suffix}", (side * 0.71, 0, 1.45), (0, -side * 0.1, 0), 0.085, 0.42, mat_purple)
    parent_to_bone(uarm, f"UpperArm_{suffix}")

    elb = add_sphere(f"Elbow_{suffix}", (side * 0.74, 0, 1.22), (1, 1, 1), 0.086, mat_dark)
    parent_to_bone(elb, f"Forearm_{suffix}")
    farm = add_cylinder(f"ForearmMesh_{suffix}", (side * 0.75, -0.02, 1.03), (0.14, 0, 0), 0.085, 0.36, mat_indigo)
    parent_to_bone(farm, f"Forearm_{suffix}")
    fstrip = add_box(f"ForearmGlow_{suffix}", (side * 0.83, -0.02, 1.03), (0.14, 0, 0), (0.018, 0.025, 0.22), mat_cyan)
    parent_to_bone(fstrip, f"Forearm_{suffix}")

    palm = add_box(f"Palm_{suffix}", (side * 0.76, -0.05, 0.79), (0, 0, 0), (0.115, 0.065, 0.12), mat_purple)
    parent_to_bone(palm, f"Hand_{suffix}")
    palm_orb = add_sphere(f"PalmOrb_{suffix}", (side * 0.76, -0.085, 0.79), (1, 1, 1), 0.028, mat_cyan)
    parent_to_bone(palm_orb, f"Hand_{suffix}")
    thumb = add_cylinder(f"Thumb_{suffix}", (side * 0.70, -0.06, 0.78), (0.3, -side * 0.55, 0), 0.017, 0.07, mat_dark)
    parent_to_bone(thumb, f"Hand_{suffix}")
    for i, fx in enumerate((-0.042, -0.014, 0.014, 0.042)):
        finger = add_cylinder(f"Finger_{suffix}_{i}", (side * 0.76 + fx, -0.05, 0.70), (0, 0, 0), 0.014, 0.075, mat_dark)
        parent_to_bone(finger, f"Hand_{suffix}")

# Build Legs & Chunky Futuristic Boots
for side, suffix in ((1, "L"), (-1, "R")):
    hip = add_sphere(f"Hip_{suffix}", (side * 0.27, 0, 0.82), (1, 1, 1), 0.13, mat_dark)
    parent_to_bone(hip, f"Leg_{suffix}")
    thigh = add_cylinder(f"Thigh_{suffix}", (side * 0.27, 0, 0.58), (0, 0, 0), 0.12, 0.42, mat_purple)
    parent_to_bone(thigh, f"Leg_{suffix}")
    knee = add_sphere(f"Knee_{suffix}", (side * 0.27, 0, 0.36), (1, 1, 1), 0.11, mat_dark)
    parent_to_bone(knee, f"Leg_{suffix}")
    kguard = add_box(f"KneeGuard_{suffix}", (side * 0.27, -0.10, 0.37), (0, 0, 0), (0.12, 0.06, 0.14), mat_silver)
    parent_to_bone(kguard, f"Leg_{suffix}")
    shin = add_cylinder(f"Shin_{suffix}", (side * 0.27, -0.01, 0.16), (0, 0, 0), 0.135, 0.36, mat_indigo)
    parent_to_bone(shin, f"Leg_{suffix}")
    ankle = add_cylinder(f"Ankle_{suffix}", (side * 0.41, 0, 0.08), (0, math.pi / 2, 0), 0.075, 0.05, mat_silver)
    parent_to_bone(ankle, f"Leg_{suffix}")
    boot = add_box(f"Boot_{suffix}", (side * 0.27, -0.06, 0.03), (0, 0, 0), (0.25, 0.36, 0.13), mat_purple)
    parent_to_bone(boot, f"Leg_{suffix}")
    toe_glow = add_box(f"ToeGlow_{suffix}", (side * 0.27, -0.24, 0.01), (0, 0, 0), (0.20, 0.02, 0.025), mat_cyan)
    parent_to_bone(toe_glow, f"Leg_{suffix}")

out_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "public", "models"))
os.makedirs(out_dir, exist_ok=True)
out_path = os.path.join(out_dir, "autobot.glb")

bpy.ops.export_scene.gltf(
    filepath=out_path,
    export_format="GLB",
    export_apply=True,
    export_animations=False,
)
print(f"Exported rigged AutoBot GLB to: {out_path}")
