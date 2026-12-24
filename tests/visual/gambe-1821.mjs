#!/usr/bin/env node
/* [giro 1821 · PO-2048, Antonio 23/12 «alle scene 3D, al movimento del braccio e relativa posizione umana»]
   GUARDIANO: CHI STA IN PIEDI FERMO NON STA A GAMBE LARGHE. Medico in infermeria, mister a bordo campo e nello spogliatoio, orologio a passi.
   VERDE caviglie a non piu' di 38 cm, bacino e caviglie alla stessa quota all'inizio e alla fine (la regola si toglie e si rimette a ogni fotogramma:
   se si sommasse il corpo salirebbe) · ROSSO __CPM_NO_G1821 caviglie oltre 40 cm. Si misura sulle ossa dei corpi disegnati, in metri veri. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const conta = (x, z) => `const P=window.__P1610,S=window.__B80;if(!P.s||!S.on)return;const D=S.g1821=S.g1821||{n:0,l:[],b:[],c:[]};if(++D.n<30||D.n%10)return;const T=THREE;P.s.updateMatrixWorld(true);const vis=new Set(),p=b=>new T.Vector3().setFromMatrixPosition(b.matrixWorld);
P.s.traverseVisible(o=>{if(!o.isSkinnedMesh||vis.has(o.skeleton))return;vis.add(o.skeleton);const B={};for(const b of o.skeleton.bones)B[b.name]=b;if(!B.foot_l||!B.thigh_l||!B.pelvis)return;const c=p(B.pelvis);if(Math.hypot(c.x-(${x}),c.z-(${z}))>0.35)return;
const q=p(B.thigh_l).sub(p(B.thigh_r));q.y=0;q.normalize();const a=p(B.foot_l),b=p(B.foot_r);D.l.push(Math.abs(a.clone().sub(b).dot(q)));D.b.push(c.y);D.c.push(Math.min(a.y,b.y));});`;
const SCENE = [['infermeria', 7, 0.8, 0.4], ['bordocampo', 7, 0, 0], ['spogliatoio', 14, -1.6, 0.6]];
const srv = await startServer(), b = await launchBrowser(); const why = []; const ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
const med = a => a.slice().sort((x, y) => x - y)[a.length >> 1] ?? 9;
for (const [n, sec, x, z] of SCENE) {
  const [V, R] = await Promise.all([['v', []], ['r', ['__CPM_NO_G1821']]].map(async ([e, flag]) => { const r = await apri(b, srv.address().port, n, { sec, eti: '-g1821' + e, flag, conta: conta(x, z) }); const g = r.g1821 || { l: [], b: [], c: [] };
    return { n: g.l.length, gambe: +med(g.l).toFixed(3), apre: g.l.length ? +(Math.max(...g.l) - Math.min(...g.l)).toFixed(3) : 9, sale: g.b.length > 3 ? +Math.abs(med(g.b.slice(-3)) - med(g.b.slice(0, 3))).toFixed(3) : 9, caviglia: +med(g.c).toFixed(3), pe: (r.pe || []).length }; }));
  console.log(`  ${n} verde ${JSON.stringify(V)} rosso ${JSON.stringify(R)}`);
  ok(V.n >= 8 && R.n >= 8 && !V.pe, `${n} giudicato: letture ${V.n}/${R.n}, errori ${V.pe}`);
  ok(V.gambe <= 0.38, `${n} VERDE caviglie a ${V.gambe} m (<= 0,38)`);
  ok(V.apre <= 0.05, `${n} VERDE i piedi non si aprono e chiudono (attesa e gesti): ${V.apre} m (<= 0,05)`);
  ok(V.sale <= 0.02 && Math.abs(V.caviglia - R.caviglia) <= 0.02, `${n} VERDE il corpo non sale: bacino ${V.sale} m, caviglia ${V.caviglia} contro ${R.caviglia}`);
  ok(R.gambe > 0.4, `${n} ROSSO __CPM_NO_G1821 caviglie a ${R.gambe} m (> 0,40)`);
}
await b.close(); srv.close();
console.log(why.length ? '\n❌ GAMBE-1821: FALLITO' : '\n✅ GAMBE-1821: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0);
