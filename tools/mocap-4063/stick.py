from cuoci import *
from PIL import Image,ImageDraw
f,a,b,st=sys.argv[1],*map(int,sys.argv[2:5]);c=leggi(f'bvh/{f}.bvh');P=c.p;h=c.h
L=[('pelvis','spine_03'),('spine_03','head'),('spine_03','upperarm_l'),('upperarm_l','lowerarm_l'),('lowerarm_l','hand_l'),('spine_03','upperarm_r'),('upperarm_r','lowerarm_r'),('lowerarm_r','hand_r'),('pelvis','thigh_l'),('thigh_l','calf_l'),('calf_l','foot_l'),('foot_l','ball_l'),('pelvis','thigh_r'),('thigh_r','calf_r'),('calf_r','foot_r'),('foot_r','ball_r')]
F=list(range(a,min(b,len(P)),st));n=len(F);W=16;R=-(-n//W);CW,CH=118,170;im=Image.new('RGB',(W*CW,R*CH),'white');d=ImageDraw.Draw(im)
for k,i in enumerate(F):
    q=c.q[i,0];fx,fz=2*(q[0]*q[2]+q[3]*q[1]),1-2*(q[0]**2+q[1]**2);m=np.hypot(fx,fz);fx/=m;fz/=m
    A=np.radians(35);ux,uz=fx*np.sin(A)+fz*np.cos(A),fz*np.sin(A)-fx*np.cos(A);X,Y=(k%W)*CW+CW/2,(k//W)*CH+CH-12
    for p,r in L:
        d.line([(X+(v[0]*ux+v[2]*uz)*25,Y-(v[1]+P[i,1])*25) for v in (h[p][i],h[r][i])],fill='blue' if r.endswith('_l') else 'red' if r.endswith('_r') else 'black',width=3)
    d.line([(X-50,Y),(X+50,Y)],fill='green');d.text((X-50,Y-CH+14),str(i),fill='black')
im.save(sys.argv[5] if len(sys.argv)>5 else '/tmp/st.png')
