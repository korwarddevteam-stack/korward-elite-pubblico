#!/usr/bin/env node
/* [giro 2868 · PO-3095] GUARDIANO: chi riceve da solo la casa, l'auto o il ristorante non sta sull'attenti a testa china.
   Dalle ossa disegnate: con le chiavi in mano a 1,2 s le guarda (viso in giu'), a 4,5 s il viso e' alto (pendenza <= 15 gradi, il vecchio era a 25) ·
   il braccio libero ha il gomito fra 140 e 170 gradi · le caviglie sono entro 24 cm. Rosso __CPM_NO_G2868: testa china, braccia tese, gambe larghe. */
import { SCENE } from './zfight-scene-1241.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const player = { name: 'Marco Ferrante', nation: 'Italia', avatarId: 3, season: 6, week: 6, age: 24, club: { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' }, beni24: [], jerseyNum: 9, life: {}, teammates: [] };
SCENE.chiaviauto = ['AcquistoStage2573', { k: 'auto2', player }, 915]; SCENE.chiaviristo = ['AcquistoStage2573', { k: 'ristorante', player }, 915];
const conta = `const P=window.__P1610;if(!P.s)return;const A=window.__A28=window.__A28||{T:[1.2,4.5],R:[]},T=THREE;let av=null;P.s.traverse(o=>{const c=o.userData.chi240;if(c&&c.ruolo==='eroe')av=o;});if(!av)return;if(A.t0==null)A.t0=P.t;if(!A.T.length||(P.t-A.t0)/1000<A.T[0])return;A.T.shift();
 P.s.updateMatrixWorld(true);const B={};let sm=null;av.traverse(o=>{if(o.isBone&&!B[o.name])B[o.name]=o;if(!sm&&o.isSkinnedMesh&&o.skeleton&&o.skeleton.bones.some(b=>b.name==='head'))sm=o;});const g=n=>B[n].getWorldPosition(new T.Vector3());
 const M=sm.skeleton.boneInverses[sm.skeleton.bones.indexOf(B.head)].clone().multiply(sm.bindMatrixInverse.clone().multiply(sm.bindMatrix)),f=new T.Vector3(0,0,1).transformDirection(M).transformDirection(B.head.matrixWorld);
 const go=l=>{const u=g('upperarm_'+l),e=g('lowerarm_'+l),h=g('hand_'+l);return Math.round(u.sub(e).angleTo(h.sub(e))*180/Math.PI);};A.R.push({giu:Math.round(-Math.asin(f.y)*180/Math.PI),l:go('l'),r:go('r'),piedi:Math.round(Math.hypot(g('foot_l').x-g('foot_r').x,g('foot_l').z-g('foot_r').z)*100)});`;
const srv = await startServer(), b = await launchBrowser(); let ko = 0; const dice = [];
for (const [sc, rosso] of [['chiaviauto'], ['chiaviristo'], ['chiaviauto', 1], ['chiaviristo', 1]]) { let R = [];
  const r = await apri(b, srv.address().port, sc, { sec: 6, senzaCorpi: false, eti: 'g2868' + (rosso ? 'r' : ''), conta, flag: rosso ? ['__CPM_NO_G2868'] : [], pagina: p => { const c = p.context(), z = c.close.bind(c); c.close = async () => { R = await p.evaluate(() => (window.__A28 || {}).R || []).catch(() => []); return z(); }; } });
  if (R.length < 2) { ko++; dice.push(`${sc} non giudicato ${r.pe.join('|')}`); continue; } const [i, f] = R, auto = sc === 'chiaviauto', viso = f.giu <= 15, gom = f.r >= 140 && f.r <= 170 && (auto || f.l >= 140 && f.l <= 170), pie = f.piedi <= 24, chi = !auto || i.giu >= f.giu + 8;
  const ok = rosso ? !viso && !gom && !pie : viso && gom && pie && chi && !r.pe.length; if (!ok) ko++;
  dice.push(`${rosso ? 'ROSSO' : 'VERDE'} ${ok ? 'ok' : 'KO'} ${sc}: viso in giu' ${i.giu}° poi ${f.giu}° · gomiti ${f.l}/${f.r}° · caviglie ${f.piedi} cm`); }
await b.close(); srv.close(); console.log(dice.join('\n')); console.log(ko ? '✗ chiavi-solo-2868' : '✓ chiavi-solo-2868'); process.exit(ko ? 1 : 0);
