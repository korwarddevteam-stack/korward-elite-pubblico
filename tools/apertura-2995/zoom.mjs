/* inquadratura verticale: ritaglio a piena risoluzione che segue l'eroe, senza toccare la camera del gioco */
export const ZOOM=()=>{const S={x:0,y:0,z:1,k:0};
 window.__ZT=()=>{const R=window.__R,G=window.__CPM_G96&&window.__CPM_G96();if(!R||!G)return null;const T=window.THREE;const c=R.cam;c.updateMatrixWorld(true);
  const h=G.hw;if(!h)return null;const hx=h.x??h[0],hz=h.z??h[2]??h[1];const cam=c.clone();cam.aspect=1/2;cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
  const a=new T.Vector3(hx,0,hz).project(cam),b=new T.Vector3(hx,1.9,hz).project(cam);let hh=Math.abs(b.y-a.y)/2;let tx=(a.x+b.x)/2,ty=(a.y+b.y)/2+0.10;
  const bw=G.bw;if(bw){const q=new T.Vector3(bw.x??bw[0],bw.y??bw[1],bw.z??bw[2]).project(cam);if(Math.abs(q.x)<1.1&&Math.abs(q.y)<1.1){const w=window.__BW||0.2;tx=tx*(1-w)+q.x*w;ty=ty*(1-w)+q.y*w;}}
  const tz=Math.min(window.__ZMAX||2.6,Math.max(1,(window.__ZT0||0.26)/Math.max(0.02,hh)));const d=Math.hypot(tx-S.x,ty-S.y);
  const cut=window.__ZR||!S.p||c.position.distanceTo(S.p)>6;window.__ZR=0;S.p=c.position.clone();const e=cut?1:0.10;S.x+=(tx-S.x)*e;S.y+=(ty-S.y)*e;S.z+=(tz-S.z)*(cut?1:0.05);
  const m=1-1/S.z;S.cx=Math.max(-m,Math.min(m,S.x));S.cy=Math.max(-m,Math.min(m,S.y));return S;};
 window.__GZ=(W,H,q)=>{const R=window.__R;if(!R)return null;const s=window.__ZT();const sv=window.__SALTA;window.__SALTA=false;const c=R.cam.clone();c.aspect=W/H;
  if(s){const fw=W*s.z,fh=H*s.z;c.setViewOffset(fw,fh,(s.cx+1)/2*fw-W/2,(1-(s.cy+1)/2)*fh-H/2,W,H);}c.updateProjectionMatrix();
  const z=new window.THREE.Vector2();R.rr.getSize(z);const pr=R.rr.getPixelRatio();R.rr.setPixelRatio(1);R.rr.setSize(W,H,false);R.r0(R.sc,c);const u=R.rr.domElement.toDataURL('image/jpeg',q);R.rr.setPixelRatio(pr);R.rr.setSize(z.x,z.y,false);window.__SALTA=sv;return u;};};
