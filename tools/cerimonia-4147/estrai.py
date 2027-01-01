# legge gli FBX con Blender e salva numpy: corpo (vertici, pesi, uv) e movimenti (rotazioni nel mondo rispetto al riposo)
import bpy,sys,numpy as np,pickle
from mathutils import Matrix
G=np.array([[1,0,0],[0,0,1],[0,-1,0]],float) # Blender z su -> glTF y su
def pulito(): bpy.ops.wm.read_factory_settings(use_empty=True)
def corpo(p,usc):
    pulito();bpy.ops.import_scene.fbx(filepath=p);ar=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
    bones={b.name:dict(t=(G@np.array(ar.matrix_world@b.matrix_local.translation)).tolist(),q=G@np.array((ar.matrix_world@b.matrix_local).to_3x3().normalized()),p=b.parent.name if b.parent else None) for b in ar.data.bones}
    out=[]
    for o in bpy.data.objects:
        if o.type!='MESH':continue
        m=o.data;m.calc_loop_triangles();M=o.matrix_world;V=np.array([G@np.array(M@v.co) for v in m.vertices]);vg=[g.name for g in o.vertex_groups]
        W=[[(vg[g.group],g.weight) for g in v.groups] for v in m.vertices];uv=m.uv_layers[0].data
        N=[G@np.array((M.to_3x3()@n.vector).normalized()) for n in m.corner_normals]
        T=[(t.material_index,[(m.loops[l].vertex_index,tuple(uv[l].uv),tuple(N[l])) for l in t.loops]) for t in m.loop_triangles]
        out.append(dict(V=V,W=W,T=T,mat=[x.name for x in m.materials],nome=o.name))
    pickle.dump(dict(bones=bones,mesh=out),open(usc,'wb'));print(usc,[(k['nome'],len(k['V']),len(k['T']),k['mat']) for k in out])
def moto(p,usc):
    pulito();bpy.ops.import_scene.fbx(filepath=p);ar=[o for o in bpy.data.objects if o.type=='ARMATURE'][0];s=bpy.context.scene
    act=ar.animation_data.action;a,b=map(int,act.frame_range);n=[x.name for x in ar.data.bones]
    R0=np.array([G@np.array((ar.matrix_world@ar.data.bones[k].matrix_local).to_3x3().normalized()) for k in n]);T0=np.array([G@np.array(ar.matrix_world@ar.data.bones[k].matrix_local.translation) for k in n])
    R=[];T=[]
    for f in range(a,b+1):
        s.frame_set(f);R.append([np.array((ar.matrix_world@ar.pose.bones[k].matrix).to_3x3().normalized()) for k in n]);T.append([np.array(ar.matrix_world@ar.pose.bones[k].matrix.translation) for k in n])
    R=np.einsum('ab,ftbc->ftac',G,np.array(R));T=np.array(T)@G.T
    pickle.dump(dict(n=n,R0=R0,T0=T0,R=R,T=T,fps=s.render.fps/s.render.fps_base),open(usc,'wb'));i=n.index([k for k in n if k.endswith('Hips') or k.endswith('Pelvis')][0]);print(usc,R.shape,'bacino',T[::60,i].round(2).tolist(),'riposo',T0[i].round(2))
for a in sys.argv[1:]:
    k,p,u=a.split('|');(corpo if k=='c' else moto)(p,u)
