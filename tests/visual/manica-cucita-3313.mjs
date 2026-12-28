#!/usr/bin/env node
/* [giro 3313 · PO-3540] GUARDIANO: LA MANICA LUNGA E' CUCITA ALLA MAGLIA. Ufficio (mister seduto, braccia avanti), spogliatoio (mister che parla) e beneficenza (microfono in mano). Per ogni corpo con la manica
   lunga, in posa: i punti dell'anello del tubo (userData.maniche2014.cuciti) coincidono con punti della maglia (scarto <= 0,2 mm su 1,80), almeno 40 per braccio, due braccia su due; e dal polso si arriva al collo
   camminando sui triangoli della stessa stoffa (punti saldati a 0,2 mm). Rosso (__CPM_NO_G3313): nessuna cucitura, dal polso al collo non si arriva. Uso: node manica-cucita-3313.mjs · CPM_SOLO=verde|rosso */
import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const conta = K9 => `const P=window.__P1610;if(!P||!P.s)return;const S0=window.__B80;S0.k9=(S0.k9||0)+1;if(S0.k9!==${K9})return;const R=S0.g3313=[];P.s.updateMatrixWorld(true);const V=THREE.Vector3,seen=new Set();
P.s.traverseVisible(o=>{const u=o.isSkinnedMesh&&o.geometry.userData&&o.geometry.userData.maniche2014;if(!u||seen.has(o.skeleton))return;seen.add(o.skeleton);const g=o.geometry,p=g.attributes.position,I=g.index,B=n=>new V().setFromMatrixPosition(o.skeleton.bones.find(q=>q.name===n).matrixWorld);
 const mm=B('head').distanceTo(B('pelvis'))*1.75/1800,Q=[];for(let i=0;i<p.count;i++){const v=new V().fromBufferAttribute(p,i);o.boneTransform(i,v);Q.push(v.applyMatrix4(o.matrixWorld));}
 const C=u.cuciti||[],nel=i=>C.some(c=>i>=c[0]&&i<c[0]+c[1]);const usati=new Set();for(let t=0;t<I.count;t+=3){const a=I.getX(t),b=I.getX(t+1),c=I.getX(t+2);if(a!==b&&b!==c&&a!==c){usati.add(a);usati.add(b);usati.add(c);}}
 const U=[...usati],maglia=U.filter(i=>!nel(i));let peggio=0;const per={};for(const [d,n,l] of C)for(let i=d;i<d+n;i++){let m=1e9;for(const j of maglia){const e=Q[i].distanceToSquared(Q[j]);if(e<m)m=e;}peggio=Math.max(peggio,Math.sqrt(m)/mm);per[l]=(per[l]||0)+1;}
 /* saldatura e cammino */const pa=p.count?[...Array(p.count).keys()]:[],f=i=>{while(pa[i]!==i){pa[i]=pa[pa[i]];i=pa[i];}return i;},un=(a,b)=>{pa[f(a)]=f(b);};const gr=new Map(),q=i=>[Q[i].x,Q[i].y,Q[i].z].map(x=>Math.floor(x/(mm*2)));
 for(const i of U){const c=q(i);for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++)for(const j of gr.get((c[0]+x)+','+(c[1]+y)+','+(c[2]+z))||[])if(Q[i].distanceTo(Q[j])<=mm*.2)un(i,j);const k=c.join();if(!gr.has(k))gr.set(k,[]);gr.get(k).push(i);}
 for(let t=0;t<I.count;t+=3){const a=I.getX(t),b=I.getX(t+1),c=I.getX(t+2);if(a!==b&&b!==c&&a!==c){un(a,b);un(b,c);}}
 const vic=b=>{const w=B(b);let m=1e9,r=0;for(const i of U){const e=Q[i].distanceToSquared(w);if(e<m){m=e;r=i;}}return r;},collo=f(vic('spine_03')),unite=['hand_l','hand_r'].filter(h=>f(vic(h))===collo).length;R.push([per['1']||0,per['-1']||0,+peggio.toFixed(3),unite]);});`;
const srv = await startServer(), b = await launchBrowser(), KO = [];
for (const br of ['verde', 'rosso'].filter(x => !process.env.CPM_SOLO || process.env.CPM_SOLO === x)) for (const [sc, sec] of [['ufficio', 4], ['spogliatoio', 3], ['beneficenza', 3]]) {
  const r = await apri(b, srv.address().port, sc, { flag: br === 'rosso' ? ['__CPM_NO_G3313'] : [], sec: sec + .1, conta: conta(sec * 30) }), g = r.g3313 || [];
  const ok = !(r.pe || []).length && g.length >= 1 && g.every(x => br === 'verde' ? x[0] >= 40 && x[1] >= 40 && x[2] <= 0.2 && x[3] === 2 : !x[0] && !x[1] && x[3] === 0);
  console.log(`${br} ${sc} ${ok ? 'ok' : 'KO'}: [punti cuciti a sinistra, a destra, scarto mm, braccia unite al collo] ${JSON.stringify(g)} ${(r.pe || []).join(' ')}`); if (!ok) KO.push(br + ' ' + sc); }
await b.close(); srv.close(); console.log(KO.length ? `❌ manica-cucita-3313: ${KO.join(', ')}` : '✅ manica-cucita-3313: maglia e manica sono una stoffa sola (rosso confermato)'); process.exit(KO.length ? 1 : 0);
