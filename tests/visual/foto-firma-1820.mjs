#!/usr/bin/env node
/* [giro 1820 · PO-2047, Antonio 23/12 «al movimento del braccio e relativa posizione umana»]
   GUARDIANO DELLA FOTO DELLA FIRMA, CORPI: chi sta in piedi fermo per la foto non ha le gambe larghe (caviglie a non piu' di 36 cm sul fianco
   del corpo) e la mano libera del presidente pende accanto all'anca (non piu' di 32 cm dal bacino, di lato).
   VERDE i due composti · ROSSO __CPM_NO_G1820 caviglie oltre 45 cm e mano oltre 40 cm. Si misura sulle ossa dei corpi disegnati. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const CONTA = `const P=window.__P1610,S=window.__B80;if(!P.s||!S.on)return;let sc=null;P.s.traverseVisible(o=>{if(o.userData.sciarpa1019)sc=o;});if(!sc)return;const D=S.g1820=S.g1820||{n:0,let:0,gambe:[],mani:[],suole:[]};if(++D.n<20||D.n%10)return;D.let++;
const T=THREE;P.s.updateMatrixWorld(true);const vis=new Set(),p=b=>new T.Vector3().setFromMatrixPosition(b.matrixWorld);
P.s.traverseVisible(o=>{if(!o.isSkinnedMesh||vis.has(o.skeleton))return;vis.add(o.skeleton);const B={};for(const b of o.skeleton.bones)B[b.name]=b;if(!B.foot_l||!B.foot_r||!B.pelvis)return;
const q=p(B.thigh_l).sub(p(B.thigh_r));q.y=0;q.normalize();D.gambe.push(Math.abs(p(B.foot_l).sub(p(B.foot_r)).dot(q)));D.suole.push(Math.min(p(B.foot_l).y,p(B.foot_r).y));
const m=['l','r'].map(l=>p(B['hand_'+l]).sub(p(B.pelvis))).filter(v=>v.y<0.12);for(const v of m)D.mani.push(Math.abs(v.dot(q)));});`;
const srv = await startServer(), b = await launchBrowser();
const leggi = r => { const g = r.g1820 || { let: 0, gambe: [], mani: [], suole: [] }; return { let: g.let, corpi: g.gambe.length / Math.max(1, g.let), gambe: +Math.max(0, ...g.gambe).toFixed(3), mano: +Math.max(0, ...g.mani).toFixed(3), nMani: g.mani.length, caviglia: +Math.min(9, ...g.suole).toFixed(3), pe: (r.pe || []).length }; };
const [V, R] = (await Promise.all([['v', []], ['r', ['__CPM_NO_G1820']]].map(([e, flag]) => apri(b, srv.address().port, 'firma', { sec: 14, eti: '-g1820' + e, flag, conta: CONTA })))).map(leggi); await b.close(); srv.close();
console.log('  verde: ' + JSON.stringify(V)); console.log('  rosso: ' + JSON.stringify(R));
const why = []; const ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
ok(V.let >= 8 && V.corpi === 2 && V.nMani >= 8 && !V.pe, `VERDE giudicato: letture ${V.let}, corpi ${V.corpi}, mani libere ${V.nMani}, errori ${V.pe}`);
ok(V.gambe <= 0.36, `VERDE caviglie a ${V.gambe} m (<= 0,36)`);
ok(V.mano <= 0.32, `VERDE mano libera a ${V.mano} m dal bacino (<= 0,32)`);
ok(Math.abs(V.caviglia - R.caviglia) < 0.02, `VERDE caviglie alla quota di prima: ${V.caviglia} contro ${R.caviglia} m`);
ok(R.gambe > 0.45, `ROSSO __CPM_NO_G1820 caviglie a ${R.gambe} m (> 0,45)`);
ok(R.mano > 0.4, `ROSSO __CPM_NO_G1820 mano a ${R.mano} m (> 0,40)`);
console.log(why.length ? '\n❌ FOTO-FIRMA-1820: FALLITO' : '\n✅ FOTO-FIRMA-1820: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0);
