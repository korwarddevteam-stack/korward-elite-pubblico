#!/usr/bin/env node
/* [giro 1822 · PO-2049, Antonio 23/12 «al movimento del braccio e relativa posizione umana»]
   GUARDIANO: IL MISTER CHE PARLA ALLA SQUADRA APPLAUDE DAVANTI AL PETTO. Spogliatoio, orologio a passi, primi 9 s: quota delle mani contro la base del collo.
   VERDE le mani salgono almeno all'altezza della pancia (il gesto c'e') e mai sopra il collo · ROSSO __CPM_NO_G1822 mani sopra la testa. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const CONTA = `const P=window.__P1610,S=window.__B80;if(!P.s||!S.on)return;const D=S.g1822=S.g1822||{n:0,su:[],vicine:9};if(++D.n<20||D.n%2)return;const T=THREE;P.s.updateMatrixWorld(true);const vis=new Set(),p=b=>new T.Vector3().setFromMatrixPosition(b.matrixWorld);
P.s.traverseVisible(o=>{if(!o.isSkinnedMesh||vis.has(o.skeleton))return;vis.add(o.skeleton);const B={};for(const b of o.skeleton.bones)B[b.name]=b;if(!B.hand_l||!B.neck_01||!B.pelvis)return;const c=p(B.pelvis);if(Math.hypot(c.x+1.6,c.z-0.6)>0.35)return;
const l=p(B.hand_l),r=p(B.hand_r),k=p(B.neck_01).y;D.su.push(Math.max(l.y,r.y)-k);D.pancia=Math.max(D.pancia||-9,Math.min(l.y,r.y)-c.y);D.vicine=Math.min(D.vicine,l.distanceTo(r));});`;
const srv = await startServer(), b = await launchBrowser();
const [V, R] = (await Promise.all([['v', []], ['r', ['__CPM_NO_G1822']]].map(([e, flag]) => apri(b, srv.address().port, 'spogliatoio', { sec: 9, eti: '-g1822' + e, flag, conta: CONTA })))).map(r => { const g = r.g1822 || { su: [] }; return { n: g.su.length, sopraCollo: +Math.max(-9, ...g.su).toFixed(3), pancia: +(+g.pancia).toFixed(3), vicine: +(+g.vicine).toFixed(3), pe: (r.pe || []).length }; }); await b.close(); srv.close();
console.log('  verde: ' + JSON.stringify(V)); console.log('  rosso: ' + JSON.stringify(R));
const why = []; const ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
ok(V.n >= 60 && R.n >= 60 && !V.pe, `giudicato: letture ${V.n}/${R.n}, errori ${V.pe}`);
ok(V.pancia > 0.1 && V.vicine < 0.22, `VERDE il gesto c'e': mani ${V.pancia} m sopra il bacino (> 0,10), a ${V.vicine} m l'una dall'altra (< 0,22)`);
ok(V.sopraCollo < 0, `VERDE mani mai sopra il collo: ${V.sopraCollo} m (< 0)`);
ok(R.sopraCollo > 0.15, `ROSSO __CPM_NO_G1822 mani ${R.sopraCollo} m sopra il collo (> 0,15)`);
console.log(why.length ? '\n❌ FORZA-MISTER-1822: FALLITO' : '\n✅ FORZA-MISTER-1822: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0);
