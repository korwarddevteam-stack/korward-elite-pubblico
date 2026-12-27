#!/usr/bin/env node
/* [giro 3123 · PO-3350] GUARDIANO di chi sta seduto a parlare (colloquio col mental coach, tre livelli dello studio), misurato sulle ossa disegnate dopo 3 secondi di scena:
   A ginocchio entro 8 gradi dal davanti del corpo · B piede entro 10 gradi in fuori · C mani sulla propria coscia (entro 20 cm dal segmento anca-ginocchio, mai oltre il ginocchio).
   Rosso __CPM_NO_G3123: gambe spalancate della clip (14 gradi) e piede girato di 25. */
import { SCENE } from './zfight-scene-1241.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const player = { name: 'Marco Ferrante', nation: 'Italia', avatarId: 3, season: 6, week: 6, age: 24, club: { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' }, jerseyNum: 9 };
for (const l of [1, 2, 3]) SCENE['mental' + l] = ['StaffScena2576', { sc: { tipo: 'mental', liv: l }, player }, 915];
const conta = `const P=window.__P1610;if(!P.s)return;const N=window.__n31=(window.__n31||0)+1;if(N!==90)return;const T=THREE,O=[];P.s.updateMatrixWorld(true);const visti=new Set();
P.s.traverse(o=>{if(!o.isBone||o.name!=='pelvis'||visti.has(o))return;visti.add(o);let r=o;while(r.parent&&r.parent!==P.s)r=r.parent;const B={};r.traverse(q=>{if(q.isBone&&!B[q.name])B[q.name]=q;});const p=n=>new T.Vector3().setFromMatrixPosition(B[n].matrixWorld),Z=new T.Vector3(0,0,1).transformDirection(r.matrixWorld),X=new T.Vector3(1,0,0).transformDirection(r.matrixWorld);
const via=(a,b,s)=>{const d=p(b).sub(p(a));return Math.atan2(s*d.dot(X),d.dot(Z))*57.29578;},R={};for(const l of ['l','r']){const s=l==='l'?1:-1,a=p('thigh_'+l),g=p('calf_'+l),m=p('hand_'+l),c=g.clone().sub(a),L=c.length();c.normalize();const u=m.clone().sub(a).dot(c);R[l]={gin:via('thigh_'+l,'calf_'+l,s),piede:via('foot_'+l,'ball_'+l,s),mano:m.distanceTo(a.addScaledVector(c,Math.max(0,Math.min(L,u)))),lungo:u/L};}O.push(R);});window.__M31=O;`;
const srv = await startServer(), b = await launchBrowser(); let ko = 0; const dice = [];
for (const [sc, rosso] of [['mental1'], ['mental2'], ['mental3'], ['mental1', '__CPM_NO_G3123']]) { let R = null;
  const r = await apri(b, srv.address().port, sc, { sec: 4, eti: 'g3123' + (rosso ? 'r' : ''), conta, flag: rosso ? [rosso] : [], pagina: p => { const c = p.context(), z = c.close.bind(c); c.close = async () => { R = await p.evaluate(() => window.__M31 || null).catch(() => null); return z(); }; } });
  if (!R || R.length < 2) { ko++; dice.push(`${sc} non giudicato ${r.pe.join('|')}`); continue; }
  const G = R.flatMap(x => [x.l, x.r]), M = k => Math.max(...G.map(x => x[k])), A = M('gin') <= 8, B = M('piede') <= 10, C = M('mano') <= 0.20 && M('lungo') <= 1, ok = rosso ? !A && !B : A && B && C && !r.pe.length; if (!ok) ko++;
  dice.push(`${rosso ? 'ROSSO' : 'VERDE'} ${ok ? 'ok' : 'KO'} ${sc}: ginocchio in fuori ${M('gin').toFixed(1)} · piede ${M('piede').toFixed(1)} gradi · mano a ${(M('mano') * 100).toFixed(0)} cm dalla coscia, al ${(M('lungo') * 100).toFixed(0)}%`); }
await b.close(); srv.close(); console.log(dice.join('\n')); console.log(ko ? '✗ gambe-sedute-3123' : '✓ gambe-sedute-3123'); process.exit(ko ? 1 : 0);
