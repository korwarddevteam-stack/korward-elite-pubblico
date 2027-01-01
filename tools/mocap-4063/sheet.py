import sys;from bvh import *;from PIL import Image,ImageDraw
def strip(p,a,b,n,w=150,h=170,sc=None,vista=None):
    m=B(p);a=int(a/m.dt);b=min(len(m.P)-1,int(b/m.dt));o=Image.new('RGB',(w*n,h),'white');d=ImageDraw.Draw(o)
    P=m.P;fl=P[:,:,1].min();sc=sc or (h-20)/32
    for k,f in enumerate(np.linspace(a,b,n).astype(int)):
        q=P[f]-[P[f,0,0],fl,P[f,0,2]];
        th=vista if vista is not None else 0;x=q[:,0]*np.cos(th)+q[:,2]*np.sin(th)
        for j,pa in enumerate(m.par):
            if pa<0:continue
            c='red' if 'Right' in m.n[j] else 'blue' if 'Left' in m.n[j] else 'black'
            d.line([w*k+w/2+x[pa]*sc,h-8-q[pa,1]*sc,w*k+w/2+x[j]*sc,h-8-q[j,1]*sc],fill=c,width=2)
        d.text((w*k+3,2),f"{f*m.dt:.1f}",fill='gray')
    return o
if __name__=='__main__':
    R=[]
    for p in sys.argv[2:]:
        m=B(p);r=strip(p,0,99,14,136,130);ImageDraw.Draw(r).text((40,2),p[4:]+f" {len(m.P)*m.dt:.0f}s",fill='green');R.append(r)
    o=Image.new('RGB',(R[0].width,sum(r.height for r in R)),'white');y=0
    for r in R:o.paste(r,(0,y));y+=r.height
    o.save(sys.argv[1])
