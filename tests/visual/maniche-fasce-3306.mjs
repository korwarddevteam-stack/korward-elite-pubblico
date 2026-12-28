#!/usr/bin/env node
/* [giro 3306, PO-3533] MAGLIA A FASCE DEI BAMBINI: LE FASCE GIRANO ATTORNO ALLA MANICA. Prima il disegno si stendeva di fronte: le fasce correvano lungo il braccio e sulla spalla
   restavano una macchia scura e una bianca. Misura, sulla manica di ogni bambino della scuola calcio con un club a fasce: a pari distanza dalla spalla (fette da 1 cm) di quanti cm
   cambia l'altezza letta nel disegno girando attorno al braccio (una fascia e' alta 6 cm). Verde: mediana entro 2 cm. Rosso __CPM_NO_G3306: oltre 6 cm. Uso: node maniche-fasce-3306.mjs */
import { SCENE } from './zfight-scene-1241.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const conta = `const P=window.__P1610;if(!P||!P.s||window.__M3306)return;const O=[];P.s.traverse(o=>{if(!o.isSkinnedMesh||!/MainShirt/.test(([].concat(o.material)[0]||{}).name||''))return;const S=o.skeleton,g=o.geometry.attributes,p=g.position,J=g.skinIndex,W=g.skinWeight,pos=n=>{const i=S.bones.findIndex(b=>b.name===n);return new THREE.Vector3().setFromMatrixPosition(S.boneInverses[i].clone().invert());},q=['getX','getY','getZ','getW'],v=new THREE.Vector3(),D=[];
for(const l of ['L','R']){const a=pos(l+'_Upperarm'),u=pos(l+'_ElbowShareBone').sub(a).normalize(),F={};for(let i=0;i<p.count;i++){let w=0;for(const f of q)if(new RegExp('^'+l+'_(Upperarm|Forearm|Elbow)').test((S.bones[J[f](i)]||{}).name||''))w+=W[f](i);if(w<0.98)continue;const k=Math.floor(v.fromBufferAttribute(p,i).sub(a).dot(u)),y=45+90*g.uv.getY(i);const f=F[k]=F[k]||{n:0,a:1e9,b:-1e9};f.n++;f.a=Math.min(f.a,y);f.b=Math.max(f.b,y);}for(const f of Object.values(F))if(f.n>=6)D.push(f.b-f.a);}
D.sort((a,b)=>a-b);O.push({fette:D.length,mediana:D.length?+D[D.length>>1].toFixed(1):null});});if(O.length>=4)window.__M3306=O;`;
const srv = await startServer(), b = await launchBrowser(); let male = 0; const [comp, pr, cam] = SCENE.scuola;
SCENE.m3306 = [comp, { ...pr, club: { ...pr.club, c: '#ffffff', c2: '#111827', n: 'Real Candia', a: 'CAN', id: 'can1' } }, cam];
const braccio = async (eti, flag) => { let R = null; await apri(b, srv.address().port, 'm3306', { sec: 5, conta, foto: [], dsf: 1, flag: ['__CPM_NO_TESTE496', ...flag], eti, pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { R = await p.evaluate(() => window.__M3306).catch(() => null); return k(); }; } }); return R || []; };
const [v, r] = await Promise.all([braccio('v', []), braccio('r', ['__CPM_NO_G3306'])]);
const dillo = (n, R, ok) => { console.log(`${ok ? '✓' : '✗'} ${n}: ${R.length} bambini, giro della manica ${R.map(g => `${g.mediana} cm (${g.fette} fette)`).join(' · ')}`); if (!ok) male++; };
const piene = R => R.length >= 4 && R.every(g => g.fette >= 8);
dillo('verde', v, piene(v) && v.every(g => g.mediana <= 2)); dillo('rosso', r, piene(r) && r.every(g => g.mediana > 6));
await b.close(); srv.close(); console.log(male ? 'ROSSO' : 'VERDE'); process.exit(male ? 1 : 0);
