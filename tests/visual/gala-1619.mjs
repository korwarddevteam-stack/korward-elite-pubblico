#!/usr/bin/env node
/* [giro 1619 · PO-1846, Antonio 23/12 «al movimento del braccio e relativa posizione umana, in molte scene sembrano contorcersi»]
   GUARDIANO DEI PRESENTATORI DEL GALA' (sonda a passi braccia-passi-1610.mjs, scena gala, beat 0 = busta e beat 3 = vincitore, presenta la donna).
   Misure in larghezze di spalle, nel sistema del corpo: busta di lato dal centro del petto, distanza delle due mani dalla busta (chi presenta);
   distanza fra le mani di chi applaude (punto piu' stretto e apertura) e quota sotto le spalle; salto della mano fra due passi (cm).
   VERDE: busta davanti al petto fra le due mani, l'altro applaude. ROSSO __CPM_NO_G1619: busta di lato a una mano, l'altro fermo. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const CONTA = `const P=window.__P1610,S=window.__B80;if(!P.s||!S.on)return;const T=THREE,D=S.g1619=S.g1619||{r:[],n:0};D.n++;P.s.updateMatrixWorld(true);const p=o=>new T.Vector3().setFromMatrixPosition(o.matrixWorld);
let env=null;const R=[];P.s.traverse(o=>{if(o.isMesh&&o.geometry.type==='BoxGeometry'&&Math.abs(o.geometry.parameters.width-0.2)<1e-6&&Math.abs(o.geometry.parameters.height-0.13)<1e-6)env=o;if(o.isBone&&/Bip01[ _]?L[ _]?UpperArm$/i.test(o.name))R.push(o);});if(!env||R.length<2)return;const e=p(env);
R.forEach(U=>{let k=U;while(k.parent&&k.parent.isBone)k=k.parent;const B={};k.traverse(o=>{if(o.isBone)B[o.name.replace(/[^a-zA-Z0-9]/g,'').toLowerCase().replace('bip01','')]=o;});const a=p(B.lupperarm),b=p(B.rupperarm),m=a.clone().add(b).multiplyScalar(0.5),x=a.clone().sub(b),sw=x.length();x.divideScalar(sw);
 const l=p(B.lhand),r=p(B.rhand),v=e.clone().sub(m);D.r.push([m.x<0?'f':'m',D.n,v.dot(x)/sw,Math.max(l.distanceTo(e),r.distanceTo(e))/sw,l.distanceTo(r)/sw,((l.y+r.y)/2-m.y)/sw,l.x,l.y,l.z,r.x,r.y,r.z]);});`;
const srv = await startServer(), b = await launchBrowser(), port = srv.address().port, R = {};
for (const [e, flag] of [['v', []], ['r', ['__CPM_NO_G1619']]]) { const [B0, B3] = await Promise.all([0, 3].map(beat => apri(b, port, 'gala', { sec: 6, eti: `-g1619${e}${beat}`, flag, props: { beat, act: 0 }, conta: CONTA })));
  const pe = (B0.pe || []).length + (B3.pe || []).length, A = q => ((q.g1619 || {}).r || []), nm = A(B3).length ? Math.max(...A(B3).map(x => x[1])) : 0;
  const bu = A(B0).filter(x => x[0] === 'f').slice(30), ap = A(B3).filter(x => x[0] === 'm' && x[1] > nm - 75), md = A(B3).filter(x => x[0] === 'm').slice(5); let salto = 0; for (let i = 1; i < md.length; i++) for (const o of [6, 9]) salto = Math.max(salto, 100 * Math.hypot(md[i][o] - md[i - 1][o], md[i][o + 1] - md[i - 1][o + 1], md[i][o + 2] - md[i - 1][o + 2]));
  const d = ap.map(x => x[4]).sort((x, y) => x - y), pc = z => +(d[Math.round(z * (d.length - 1))] || 0).toFixed(2), mx = i => +Math.max(0, ...bu.map(x => Math.abs(x[i]))).toFixed(2);
  R[e] = { n: Math.min(bu.length, ap.length), lato: mx(2), mani: mx(3), chiuse: pc(.03), aperte: pc(.97), quota: +(ap.reduce((s, x) => s + x[5], 0) / (ap.length || 1)).toFixed(2), salto: +salto.toFixed(1), pe }; }
await b.close(); srv.close(); const V = R.v, Q = R.r; console.log('  verde: ' + JSON.stringify(V)); console.log('  rosso: ' + JSON.stringify(Q));
const why = []; const ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
ok(V.n >= 40 && Q.n >= 40 && !V.pe, `giudicati: passi ${V.n} e ${Q.n}, errori ${V.pe}`);
ok(V.lato <= 0.2, `VERDE busta davanti al petto: di lato ${V.lato} larghezze di spalle (<= 0,2)`);
ok(V.mani <= 0.75, `VERDE busta fra le due mani: la piu' lontana a ${V.mani} (<= 0,75)`);
ok(V.chiuse <= 0.45 && V.aperte - V.chiuse >= 0.3, `VERDE applauso: polsi da ${V.chiuse} a ${V.aperte} (si chiudono <= 0,45, si aprono di almeno 0,3)`);
ok(V.quota < -0.4 && V.quota > -1.1, `VERDE applauso davanti al petto: mani a ${V.quota} sotto le spalle (fra -1,1 e -0,4)`);
ok(V.salto <= 6, `VERDE nessuno scatto: la mano fa al massimo ${V.salto} cm in un passo di 1/30 s (<= 6)`);
ok(Q.lato > 0.5, `ROSSO __CPM_NO_G1619 busta di lato: ${Q.lato} (> 0,5)`);
ok(Q.aperte - Q.chiuse < 0.05, `ROSSO __CPM_NO_G1619 nessun applauso: ${(Q.aperte - Q.chiuse).toFixed(2)} (< 0,05)`);
console.log(why.length ? '\n❌ GALA-1619: FALLITO' : '\n✅ GALA-1619: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0);
