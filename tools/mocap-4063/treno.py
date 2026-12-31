from cuoci import *
c=leggi('bvh/133_01.bvh');A0,LA,LB,A1=84,172,206,342
Q,P=monta(c,[(A0,LB),(LA,LB),(LA,LB),(LA,A1)]);Q=liscia(Q,.8);Q/=np.linalg.norm(Q,axis=-1,keepdims=True);P=liscia(P,.8)
Q,P=gira(Q,P,-np.pi/2);P[:,[0,2]]-=P[0,[0,2]]
g=(140-A0)*c.dt;su=(A1-A0+2*34+34-0)*0+ (LB-A0+34+34+(232-LA))*c.dt
s=lambda x,a,b:(lambda u:u*u*(3-2*u))(min(1,max(0,(x-a)/(b-a))))
r=lambda t:1.75+(1.45-1.75)*s(t,g-.3,g+.1)+(1.6-1.45)*s(t,su-.2,su+.2)
S,q,p,T=tempo(Q,P,c.dt,r)
k=lambda t:float(np.interp(t,np.arange(len(T))*c.dt,T))
print('durata',S[-1],'giu',k(g),'su',k(su),'in piedi',k((LB-A0+68+(266-LA))*c.dt),'ciclo',34*c.dt/1.45,'passo',8.75/c.leg,'strada crawl/s',8.75/c.leg/(34*c.dt/1.45),'hip',p[0],p[-1])
glb('/tmp/cmu/mocap-treno.glb',{'treno':(S,q,p)},c.names)
