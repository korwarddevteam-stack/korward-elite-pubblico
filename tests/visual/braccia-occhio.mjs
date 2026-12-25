#!/usr/bin/env node
/* SONDA (non guardiano): gomiti, polsi e verso delle braccia di ogni corpo visibile in un componente 3D qualsiasi, con le foto ingrandite dalla camera vera.
secondo occhio: node occhio.mjs <Componente> <nome> '<props>' ; CPM_FOTO, CPM_SEC, CPM_ZOOM */
import { SCENE } from './zfight-scene-1241.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const [comp, nome, pr = '{}'] = process.argv.slice(2), E = process.env, CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const P = JSON.parse(pr); if (P.club) P.club = CLUB; if (P.player) P.player = { name: 'Marco Ferrante', nation: 'Italia', avatarId: 3, season: 6, week: 6, age: 24, club: CLUB, beni24: [], jerseyNum: 9, life: { stage: 'genitore', name: 'Giulia', since: { s: 6, w: 1 } }, teammates: [{ name: 'Luca Bassani', position: 'Difensore' }, { name: 'Tiago Moreira', position: 'Centrocampista' }, { name: 'Jonas Keller', position: 'Attaccante' }], ...P.player };
if (comp !== '-') SCENE[nome] = [comp, P, +(E.CPM_ALTO || 915)]; /* '-' = scena del censimento zfight-1241 */
const conta = `const P=window.__P1610;if(!P||!P.s)return;const O=window.__OCC=window.__OCC||{t0:P.t,m:{}};P.nn=(P.nn||0)+1;if(P.nn%3)return;const t=(P.t-O.t0)/1000,V=()=>new THREE.Vector3();P.s.updateMatrixWorld(true);
const visti=new Set();let n=0;P.s.traverseVisible(o=>{if(!o.isSkinnedMesh)return;const sk=o.skeleton;const b={};for(const x of sk.bones)b[x.name.toLowerCase().replace(/^mixamorig:?/,'')]=x;const id=(sk._b80&&sk._b80.id);const key=b.hand_r||b.righthand;if(!key||visti.has(key))return;visti.add(key);
 const g=(x)=>{const v=V();x.getWorldPosition(v);return v;};const nome=id==null?'n'+n:'c'+id;n++;
 for(const l of ['l','r']){const U=b['upperarm_'+l],F=b['lowerarm_'+l],H=b['hand_'+l],M=b['middle_01_'+l],fo=b['foot_'+l],to=b['ball_'+l];if(!U||!F||!H||!M)continue;const u=g(U),f=g(F),h=g(H),m=g(M),a=f.clone().sub(u),c=h.clone().sub(f),d=m.clone().sub(h);
  const polso=c.angleTo(d)*57.3,gom=180-a.angleTo(c)*57.3;let av=0;if(fo&&to){const w=g(to).sub(g(fo));w.y=0;w.normalize();const nn=a.clone().normalize().cross(c.clone().normalize());av=c.clone().normalize().sub(a.clone().normalize()).dot(w);}
  const k=nome+l,R=O.m[k]||(O.m[k]={polso:0,gmin:999,gmax:0,su:-9,av:9});if(polso>R.polso){R.polso=polso;R.tp=t;}if(gom<R.gmin){R.gmin=gom;R.tg=t;}R.gmax=Math.max(R.gmax,gom);const s=f.y-u.y;if(s>R.su){R.su=s;R.ts=t;}if(gom<165&&av<R.av){R.av=av;R.ta=t;}}});
window.__B80.occ=O.m;`;
const srv = await startServer(), b = await launchBrowser(); const r = await apri(b, srv.address().port, nome, { sec: +(E.CPM_SEC || 7), foto: (E.CPM_FOTO || '3').split(',').map(Number), zoom: (E.CPM_ZOOM || '-').split(',').map(x => x === '-' ? null : +x), dsf: +(E.CPM_DSF || 2), conta, flag: (E.CPM_FLAG || '').split(',').filter(Boolean), eti: E.CPM_ETI || '' });
console.log(nome, 'su', r.su, r.mont === true ? '' : r.mont, 'disegni', r.fot, r.pe.join('|'), r.err1610 || '', r.files.join(' '));
for (const [k, m] of Object.entries(r.occ || {})) console.log(`${k} polso ${m.polso.toFixed(0)}@${(m.tp||0).toFixed(1)} gomito ${m.gmin.toFixed(0)}-${m.gmax.toFixed(0)}@${(m.tg||0).toFixed(1)} gomito-spalla ${(m.su*100).toFixed(0)}cm@${(m.ts||0).toFixed(1)} avanti ${m.av.toFixed(2)}@${(m.ta||0).toFixed(1)}${m.polso>50||m.av<-0.15||m.gmin<45?'  <<<':''}`);
await b.close(); srv.close();
