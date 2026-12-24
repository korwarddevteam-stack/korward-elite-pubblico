#!/usr/bin/env node
/* [giro 1877 · PO-2104, Antonio 24/12 «alla naturalezza dei gesti, in particolare delle braccia»] GUARDIANO DEGLI AUTOGRAFI: TELEFONO, FOTO, VOLTI.
   Sonda a passi di 1/30 s (braccia-passi-1610.mjs), scena intera. A ogni passo:
   - TELEFONO: distanza fra il centro del telefono e il centro della presa (nocca e punta del medio, pollice). Deve stare nella mano.
   - FOTO: pendenza delle braccia dell'eroe (dalla spalla alla mano, sotto l'orizzontale): niente braccia a T.
   - VOLTI: quante volte, dalla camera vera, una mano passa davanti a un viso (suo o di un altro).
   ROSSO __CPM_NO_G1877: telefono per aria, braccia tese in orizzontale, mani davanti ai visi. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const CONTA = `const P=window.__P1610,S=window.__B80;if(!P.s||!S.on)return;const A=window.__CPM_AUT883;if(!A)return;const T=THREE,D=S.g1877=S.g1877||{n:0,foto:0,volti:0,tel:[],br:[]};D.n++;const p=o=>new T.Vector3().setFromMatrixPosition(o.matrixWorld);
P.s.updateMatrixWorld(true);const cam=P.c,C=[],visti=new Set(),tel=[];
P.s.traverseVisible(o=>{if(o.isMesh&&o.geometry.type==='BoxGeometry'&&Math.abs(o.geometry.parameters.height-0.15)<1e-6&&Math.abs(o.geometry.parameters.width-0.075)<1e-6){tel.push(o);return;}
 if(!o.isSkinnedMesh)return;const k=o.skeleton;if(visti.has(k))return;visti.add(k);const B=k._bb||(k._bb=Object.fromEntries(k.bones.map(b=>[b.name,b])));if(!B.upperarm_l||!B.hand_l||!B.head||!B.middle_01_l)return;let ruolo='';for(let q=o;q;q=q.parent)if(q.userData&&q.userData.chi240)ruolo=q.userData.chi240.ruolo||'';C.push({B,ruolo,h:p(B.head)});});
for(const t of tel){let q=t;while(q&&q.name!=='hand_r')q=q.parent;if(!q)continue;const n=x=>q.getObjectByName(x)||C.map(c=>c.B).filter(b=>b.hand_r===q).map(b=>b[x])[0];const a=n('middle_01_r'),b=n('middle_03_r'),c=n('thumb_03_r');if(!a||!b||!c)continue;const m=p(a).add(p(b)).add(p(c)).multiplyScalar(1/3);D.tel.push(p(t).distanceTo(m));}
if(A.fase!=='foto')return;D.foto++;const ap=cam.aspect,f=1/Math.tan(cam.fov*Math.PI/360);C.forEach(x=>{x.h.y+=0.09;x.sx=x.h.clone().project(cam);x.d=x.h.distanceTo(cam.position);});
C.forEach(x=>{if(x.ruolo==='eroe')for(const l of ['l','r']){const u=p(x.B['upperarm_'+l]),m=p(x.B['hand_'+l]).sub(u);D.br.push(Math.asin(-m.y/m.length())*57.2958);}
 for(const l of ['l','r']){const m=p(x.B['middle_01_'+l]),dm=m.distanceTo(cam.position),q=m.project(cam);for(const y of C){if(dm>y.d)continue;const dx=(q.x-y.sx.x)*ap/f*y.d,dy=(q.y-y.sx.y)/f*y.d;if(Math.hypot(dx,dy)<0.17)D.volti++;}}});`;
const srv = await startServer(), b = await launchBrowser();
const [V, R] = await Promise.all([[], ['__CPM_NO_G1877']].map((flag, i) => apri(b, srv.address().port, 'autografi', { sec: 13, eti: '-g1877' + i, flag, conta: CONTA }))); await b.close(); srv.close();
const q = (a, k) => { const s = [...a].sort((x, y) => x - y); return s.length ? +s[Math.min(s.length - 1, Math.floor(s.length * k))].toFixed(3) : null; };
const g = r => { const D = r.g1877 || { n: 0, foto: 0, volti: 0, tel: [], br: [] }; return { passi: D.n, foto: D.foto, telN: D.tel.length, telMed: q(D.tel, 0.5), telMax: q(D.tel, 1), brN: D.br.length, brMin: q(D.br, 0), brMed: q(D.br, 0.5), voltiPc: +(100 * D.volti / Math.max(1, D.foto)).toFixed(1), pe: (r.pe || []).length }; };
const v = g(V), r = g(R); console.log('  verde: ' + JSON.stringify(v)); console.log('  rosso: ' + JSON.stringify(r));
const why = [], ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
ok(v.passi >= 300 && v.foto >= 120 && r.foto >= 120 && v.telN >= 600 && v.brN >= 240 && !v.pe, `VERDE giudicato: passi ${v.passi}, nella foto ${v.foto}, telefoni ${v.telN}, braccia ${v.brN}, errori ${v.pe}`);
ok(v.telMax <= 0.06, `VERDE telefono nella mano: il piu' lontano ${v.telMax} m dal centro della presa (<= 0,06)`);
ok(v.brMin >= 12, `VERDE braccia dell'eroe in discesa: la meno inclinata ${v.brMin} gradi (>= 12)`);
ok(v.voltiPc <= 10, `VERDE mani davanti ai visi: ${v.voltiPc} ogni 100 fotogrammi (<= 10)`);
ok(r.telMed >= 0.07, `ROSSO __CPM_NO_G1877 telefono per aria: ${r.telMed} m (>= 0,07)`);
ok(r.brMed <= 8, `ROSSO __CPM_NO_G1877 braccia a T: ${r.brMed} gradi (<= 8)`);
ok(r.voltiPc >= 60, `ROSSO __CPM_NO_G1877 mani davanti ai visi: ${r.voltiPc} ogni 100 (>= 60)`);
console.log(why.length ? '\n❌ AUTOGRAFI-1877: FALLITO' : '\n✅ AUTOGRAFI-1877: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`); process.exit(why.length ? 1 : 0);
