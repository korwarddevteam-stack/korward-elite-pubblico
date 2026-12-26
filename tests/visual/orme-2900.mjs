#!/usr/bin/env node
/* [giro 2900, PO-3127] OGNI SCARPA APPOGGIATA HA LA SUA OMBRA: chi era seduto o a gambe larghe aveva i piedi senza ombra e sembrava sospeso. In ogni scena, per ogni piede fermo a terra dentro il
   quadro si cerca la macchia di `orme2900`: entro 8 cm dalla scarpa e SOPRA il pavimento che si vede (non coperta dal tappeto). Rosso __CPM_NO_G2900.
   Uso: node orme-2900.mjs [scena,scena] [--censimento] */
import { SCENE } from './zfight-scene-1241.mjs'; import { CLUB } from './corpo-2629.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const st = tipo => ['StaffStage2576', { tipo, liv: 1, nome: 'Marco Ferrante', avatarId: 3, heroNum: 9, club: CLUB, val: {} }, 915];
const TUTTE = { ...SCENE, mental: st('mental'), inv: st('inv'), notte2804: st('notte2804'), mercato2805: st('mercato2805') };
const conta = `const P=window.__P1610;if(!P||!P.s||!P.c)return;const W=window.__K2900=window.__K2900||{n:0,E:{}};if(++W.n%40)return;const S=P.s,v=new THREE.Vector3(),a=new THREE.Vector3(),M=new THREE.Matrix4();S.updateMatrixWorld(true);P.c.updateMatrixWorld(true);
const fr=new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(P.c.projectionMatrix,P.c.matrixWorldInverse)),F=[],O=[],visti=new Set(),R=new THREE.Raycaster();
S.traverseVisible(o=>{if(o.name==='orme2900'){for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);O.push(new THREE.Vector3().setFromMatrixPosition(M).applyMatrix4(o.matrixWorld));}return;}if(o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&o.geometry.attributes.position&&!(o.material&&o.material.transparent)){let q=o,b=0;while(q){if(q.isBone)b=1;q=q.parent;}if(!b)F.push(o);}});
S.traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton)return;for(const l of ['l','r']){const f=o.skeleton.bones.find(q=>q.name==='foot_'+l),b=o.skeleton.bones.find(q=>q.name==='ball_'+l);if(!f||!b||visti.has(f))continue;visti.add(f);f.getWorldPosition(a);b.getWorldPosition(v);if(!fr.containsPoint(v)||v.distanceTo(P.c.position)>9)continue;
R.set(v.clone().setY(v.y+0.1),new THREE.Vector3(0,-1,0));R.far=0.25;const h=R.intersectObjects(F,false)[0];if(!h||v.y-h.point.y>0.05)continue;W.E.piedi=(W.E.piedi||0)+1;const c=a.lerp(v,0.55),q=O.filter(z=>Math.hypot(z.x-c.x,z.z-c.z)<0.08)[0];if(!q)W.E.senza=(W.E.senza||0)+1;else if(q.y<h.point.y-0.001)W.E.sotto=(W.E.sotto||0)+1;}});`;
const arg = process.argv.slice(2), cens = arg.includes('--censimento'), nomi = arg.filter(x => !x.startsWith('--'))[0], K = nomi ? nomi.split(',') : cens ? Object.keys(TUTTE) : ['mental', 'festa', 'ospedale', 'autografi'];
const srv = await startServer(), b = await launchBrowser(); let male = 0;
async function prova(k, flag) { let W = null; await apri(b, srv.address().port, k, { sec: 7, conta, foto: [], dsf: 1, flag, eti: '-o', pagina: async p => { const c = p.context(), q = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__K2900 && window.__K2900.E).catch(() => null); return q(); }; } }); return W || {}; }
for (const k in TUTTE) SCENE[k] = TUTTE[k];
for (const k of K) { const v = await prova(k, []).catch(e => ({ err: String(e.message).slice(0, 80) })), q = v.piedi || 0, ko = (v.senza || 0) + (v.sotto || 0), ok = q >= 4 && ko <= q * 0.1; if (!ok) male++; console.log(ok ? '✅' : q || !cens ? '❌' : '·', k, `piedi a terra ${q} · senza ombra ${v.senza || 0} · coperta dal pavimento ${v.sotto || 0}`, v.err || ''); }
if (!cens) { const v = await prova('mental', ['__CPM_NO_G2900']), ok = v.piedi >= 4 && v.senza === v.piedi; if (!ok) male++; console.log(ok ? '✅' : '❌', `rosso: senza ombra ${v.senza || 0} su ${v.piedi || 0}`); }
await b.close(); srv.close(); console.log(male ? '❌ orme-2900' : '✅ orme-2900'); process.exit(male && !cens ? 1 : 0);
