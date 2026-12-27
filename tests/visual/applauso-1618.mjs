#!/usr/bin/env node
/* [giro 1618 · PO-1845, Antonio 23/12 «al movimento del braccio e relativa posizione umana, in molte scene sembrano contorcersi»]
   GUARDIANO DELL'APPLAUSO NELLA SERATA DI PRESENTAZIONE (sonda a passi braccia-passi-1610.mjs, battito 3, il chiamato applaude la tribuna).
   Mentre le mani sono vicine (nocche sotto 0,9 larghezze di spalle) si misura: altezza delle mani contro le spalle (oltre 0,1 larghezze = mani sul
   volto), distanza fra le nocche (il punto piu' stretto e quanto si aprono: 5 e 95 percentile, in cm), polso.
   VERDE: mani sotto il viso e battito che si vede. ROSSO __CPM_NO_G1618: mani davanti alla bocca, aperte e quasi ferme. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const CONTA = `const P=window.__P1610,S=window.__B80;if(!P.s||!S.on)return;const T=THREE,D=S.g1618=S.g1618||{r:[],n:0};D.n++;P.s.updateMatrixWorld(true);const vis=new Set(),p=x=>new T.Vector3().setFromMatrixPosition(x.matrixWorld);
P.s.traverseVisible(o=>{if(!o.isSkinnedMesh)return;const k=o.skeleton,id=k._b80&&k._b80.id;if(id==null||vis.has(id))return;vis.add(id);const B=k._bb||(k._bb=Object.fromEntries(k.bones.map(b=>[b.name,b])));if(!B.hand_l||!B.middle_01_l||!B.upperarm_l)return;
 const a=p(B.upperarm_l),b=p(B.upperarm_r),hl=p(B.hand_l),hr=p(B.hand_r),ml=p(B.middle_01_l),mr=p(B.middle_01_r),sw=a.distanceTo(b),w=(q,h,m)=>m.clone().sub(h).angleTo(h.clone().sub(p(q)))*57.2958,d=ml.distanceTo(mr);if(d/sw<0.9)D.r.push([id,D.n,(hl.y+hr.y-a.y-b.y)/2/sw,d*100,Math.max(w(B.lowerarm_l,hl,ml),w(B.lowerarm_r,hr,mr))]);});`;
const srv = await startServer(), b = await launchBrowser();
const [V, R] = (await Promise.all([['v', []], ['r', ['__CPM_NO_G1618', '__CPM_NO_G2977']]].map(([e, flag]) => apri(b, srv.address().port, 'presentazione', { sec: 5, eti: '-g1618' + e, flag, props: { beat: 3 }, conta: CONTA })))).map(r => { const A = (r.g1618 || { r: [] }).r, c = {}; A.forEach(x => c[x[0]] = (c[x[0]] || 0) + 1); const id = Object.keys(c).sort((x, y) => c[y] - c[x])[0], q = A.filter(x => String(x[0]) === id).slice(12, -8), d = q.map(x => x[3]).sort((x, y) => x - y), pc = z => +(d[Math.round(z * (d.length - 1))] || 0).toFixed(1);
  return { n: q.length, volto: q.filter(x => x[2] > 0.1).length, chiuse: pc(.05), aperte: pc(.95), polso: Math.round(Math.max(0, ...q.map(x => x[4]))), pe: (r.pe || []).length }; }); await b.close(); srv.close();
console.log('  verde: ' + JSON.stringify(V)); console.log('  rosso: ' + JSON.stringify(R));
const why = []; const ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
ok(V.n >= 30 && R.n >= 30 && !V.pe, `giudicati: passi ${V.n} e ${R.n}, errori ${V.pe}`);
ok(V.volto === 0, `VERDE mani sotto il viso: sul volto ${V.volto} (0)`);
ok(V.chiuse >= 3 && V.chiuse <= 10, `VERDE le mani si toccano: ${V.chiuse} cm fra le nocche (3-10)`);
ok(V.aperte - V.chiuse >= 12, `VERDE il battito si vede: apertura ${(V.aperte - V.chiuse).toFixed(1)} cm (>= 12)`);
ok(V.polso < 100, `VERDE polso ${V.polso} gradi (< 100)`);
ok(R.volto >= 20, `ROSSO __CPM_NO_G1618 mani sul volto: ${R.volto} (>= 20)`);
ok(R.aperte - R.chiuse < 10, `ROSSO __CPM_NO_G1618 battito quasi fermo: ${(R.aperte - R.chiuse).toFixed(1)} cm (< 10)`);
console.log(why.length ? '\n❌ APPLAUSO-1618: FALLITO' : '\n✅ APPLAUSO-1618: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0);
