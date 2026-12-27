#!/usr/bin/env node
/* [giro 1876 · PO-2103] GUARDIANO: LE MANI HANNO IL COLORE DEGLI AVAMBRACCI.
   La trama del pacchetto dei corpi dipinge mani piu' scure e rosse dell'avambraccio (181,117,96 contro 212,152,122): da vicino sembravano guanti.
   Come si misura: festa, corpi accesi (il mister no: ha le maniche); un corpo alla volta si ridisegna da solo con la sola luce d'ambiente (il colore non dipende dalla posa)
   e una seconda passata con gli stessi vertici dice quali pixel sono mano e quali avambraccio nudo. Si confrontano le mediane (scarto RGB).
   Soglie del giro 1876: verde <= 11 e nessuno oltre 22, rosso __CPM_NO_G1876 >= 16 e peggiore >= 26 (oggi: vedi giro 3071).
   [giro 2148] il peggiore del rosso era 32: dal giro 1879 anche le braccia prendono il colore del viso e il rosso misura 28 (due giri); il verde resta <= 22 (misura 11).
   [giro 3071] la trama delle mani nel pacchetto dei corpi e' gia' piu' vicina all'avambraccio: senza la correzione lo scarto e' 10 (peggiore 11-12), con la correzione 4 (peggiore 5).
   Soglie strette attorno alla misura nuova: verde <= 7 e <= 8 (prima 11 e 22), rosso >= 9 e >= 10. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
export const CONTA = `const P=window.__P1610,B=window.__B80;if(!P.s||!P.r||!P.c||B.g1876)return;B.n76=(B.n76||0)+1;if(B.n76<40)return;const T=THREE,G=B.g1876={c:[]};
const sal=P.salta;P.salta=false;const R=P.r,S=P.s,CM=P.c,vis=[],luci=[];const av=new Map();S.updateMatrixWorld(true);
S.traverseVisible(o=>{if(o.isSkinnedMesh&&o.geometry.attributes.skinIndex){let q=o;while(q.parent&&q.parent!==S)q=q.parent;let m=null;for(let z=o;z;z=z.parent)if(z.userData&&z.userData.chi240){m=z;break;}if(!m||m.userData.chi240.ruolo==='mister')return;if(!av.has(m))av.set(m,[]);av.get(m).push(o);}});
S.traverse(o=>{if(o.isLight)luci.push([o,o.visible]);else if(o.isMesh||o.isSprite||o.isPoints||o.isLine)vis.push([o,o.visible]);});
const bg=S.background,en=S.environment,fg=S.fog;S.background=null;S.environment=null;S.fog=null;for(const l of luci)l[0].visible=false;const amb=new T.AmbientLight(0xffffff,0.5);S.add(amb);
const W=360,H=480,rt=new T.WebGLRenderTarget(W,H);rt.texture.encoding=T.sRGBEncoding;const rz=new T.WebGLRenderTarget(W,H);const cam=new T.PerspectiveCamera(20,W/H,0.1,60),v=new T.Vector3();
const cc=new T.Color();R.getClearColor(cc);const ca=R.getClearAlpha();R.setClearColor(0,0);const zona=new T.MeshBasicMaterial({vertexColors:true,skinning:true,side:T.DoubleSide});const tm=R.toneMapping;R.toneMapping=T.NoToneMapping;zona.toneMapped=false;
try{for(const [m,L] of av){const k=L[0].skeleton,O=Object.fromEntries(k.bones.map(b=>[b.name,b]));if(!O.hand_l||!O.lowerarm_l)continue;const A=[[],[]];
 for(const o of L){const g=o.geometry;if(!g._z76){const si=g.attributes.skinIndex,sw=g.attributes.skinWeight,c=new Float32Array(si.count*3);for(let i=0;i<si.count;i++){let h=0,f=0;[[si.getX(i),sw.getX(i)],[si.getY(i),sw.getY(i)],[si.getZ(i),sw.getZ(i)],[si.getW(i),sw.getW(i)]].forEach(([b,w])=>{const n=(o.skeleton.bones[b]||{name:''}).name;if(/^(hand|index|middle|ring|pinky|thumb)/.test(n))h+=w;else if(/^lowerarm/.test(n))f+=w;});c[i*3]=h>0.95?1:0;c[i*3+1]=f>0.95?1:0;}g._z76=new T.BufferAttribute(c,3);}}
 for(const l of ['l','r'])for(const lato of [1,-1]){const h=v.setFromMatrixPosition(O['hand_'+l].matrixWorld).clone(),e=new T.Vector3().setFromMatrixPosition(O['lowerarm_'+l].matrixWorld),c=h.clone().lerp(e,0.4);const d=CM.position.clone().sub(c).setY(0).normalize().multiplyScalar(2.2*lato);cam.position.copy(c).add(d);cam.lookAt(c);cam.updateMatrixWorld(true);
  for(const x of vis)x[0].visible=false;for(const o of L){let q=o;while(q){q.visible=true;q=q.parent;}}
  R.setRenderTarget(rt);R.clear();R.render(S,cam);const a=new Uint8Array(W*H*4);R.readRenderTargetPixels(rt,0,0,W,H,a);
  const old=L.map(o=>[o,o.material,o.geometry.attributes.color]);for(const o of L){o.geometry.setAttribute('color',o.geometry._z76);o.material=Array.isArray(o.material)?o.material.map(()=>zona):zona;}
  R.setRenderTarget(rz);R.clear();R.render(S,cam);const z=new Uint8Array(W*H*4);R.readRenderTargetPixels(rz,0,0,W,H,z);for(const [o,mt,cl] of old){o.material=mt;if(cl)o.geometry.setAttribute('color',cl);else o.geometry.deleteAttribute('color');}
  for(let i=0;i<z.length;i+=4){if(z[i]>250)A[0].push([a[i],a[i+1],a[i+2]]);else if(z[i+1]>250&&z[i]<5)A[1].push([a[i],a[i+1],a[i+2]]);}}
 const med=q=>[0,1,2].map(j=>{const s=q.map(x=>x[j]).sort((x,y)=>x-y);return s[s.length>>1];});if(A[0].length>150&&A[1].length>150)G.c.push([(m.userData.chi240.ruolo||'')+' '+(m.userData.chi240.nome||''),A[0].length,A[1].length,med(A[0]),med(A[1])]);}
}catch(e){G.err=String(e&&e.stack||e).slice(0,300);}
R.setRenderTarget(null);R.toneMapping=tm;R.setClearColor(cc,ca);S.remove(amb);S.background=bg;S.environment=en;S.fog=fg;for(const x of vis)x[0].visible=x[1];for(const l of luci)l[0].visible=l[1];P.salta=sal;P.r=R;P.s=S;P.c=CM;G.av=av.size;`;
const srv = await startServer(), b = await launchBrowser(), nome = process.argv[2] || 'festa';
const [V, R] = await Promise.all([[], ['__CPM_NO_G1876']].map((flag, i) => apri(b, srv.address().port, nome, { sec: 2.5, eti: '-g1876' + i, flag, conta: CONTA }))); await b.close(); srv.close();
const g = r => { const C = ((r.g1876 || {}).c || []).map(x => [...x, Math.round(Math.hypot(...x[3].map((q, i) => q - x[4][i])))]); if (process.env.TUTTI) for (const x of C) console.log(JSON.stringify(x)); const s = C.map(x => x[5]).sort((a, c) => a - c); return { corpi: C.length, med: s[s.length >> 1], max: s[s.length - 1], min: s[0], av: (r.g1876 || {}).av, err: (r.g1876 || {}).err || r.err1610 || null, pe: (r.pe || []).length }; };
const v = g(V), r = g(R); console.log('  verde: ' + JSON.stringify(v)); console.log('  rosso: ' + JSON.stringify(r));
const why = [], ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
ok(v.corpi >= 5 && r.corpi >= 5 && !v.err && !r.err && !v.pe, `giudicato: corpi ${v.corpi}/${r.corpi} (>= 5), errori ${v.pe}`);
ok(v.med <= 7 && v.max <= 8, `VERDE mani come gli avambracci: scarto mediano ${v.med} (<= 7), peggiore ${v.max} (<= 8)`);
ok(r.med >= 9 && r.max >= 10, `ROSSO __CPM_NO_G1876: scarto mediano ${r.med} (>= 9), peggiore ${r.max} (>= 10)`);
console.log(why.length ? '\n❌ MANI-1876: FALLITO' : '\n✅ MANI-1876: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`); process.exit(why.length ? 1 : 0);
