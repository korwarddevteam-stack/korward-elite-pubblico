#!/usr/bin/env node
/* [giro 2828 · PO-3055, Antonio 26/12 «2/3 cose fondamentali ci devono essere per città»] GUARDIANO: I MONUMENTI VERI LUNGO LA PARATA, IN OGNI CITTA'.
   (A) ogni citta' di CITTA2508 ha due monumenti diversi in MONU2758 (dove un lato e' solo mare ne basta uno, se gli altri della citta' sono nel panorama); ognuno si costruisce, ha 80-4.000 triangoli, base a terra (scogli e colli fino a -3), altezza
   entro 32 u e larghezza entro 43 u (i ponti; gli altri 30), nessun numero rotto. (B) parata vera di Verona e di Cagliari (sul mare), 32 s con l'orologio a passi: i due monumenti entrano nel
   quadro, mai due copie dello stesso insieme, nessuno che sparisce da un fotogramma all'altro mentre e' nel quadro (e il giro ne avrebbe davvero avute due: la prova morde). (C) i pali alti delle luminarie: la camera va a 8 u da tre pali e
   nessuno e' largo piu' del 3% del quadro.
   Senza argomenti gioca verde e rosso (__CPM_NO_MONU2758 + __CPM_NO_G2757) e pretende che nel rosso falliscano (A), (B) e (C); --verde / --rosso un braccio solo. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs'); const { apri } = await import('./braccia-passi-1610.mjs');
const A = process.argv.slice(2), BR = A.includes('--rosso') ? [1] : A.includes('--verde') ? [0] : [0, 1], srv = await startServer(), porta = srv.address().port, b = await launchBrowser();
const FLAG = ['__CPM_NO_MONU2758', '__CPM_NO_G2757'];
async function catalogo(r) { const ctx = await b.newContext(), p = await ctx.newPage(); await installCdnRoutes(p); if (r) await p.addInitScript(f => { for (const k of f) window[k] = 1; }, FLAG);
  await p.goto(`http://localhost:${porta}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(400);
  const R = await p.evaluate(() => { const CI = eval('CITTA2508'), FO = eval('FORME2758'), AL = eval('ALTRE2758'), mo = eval('monu2758'), mu = eval('_mura2758'), out = [], visti = {};
    for (const id in CI) { const M = mo(CI[id]); const Q = eval('CITTA2817'), C17 = Q[Object.keys(Q).find(k => CI[k] === CI[id])] || []; if (!M || !(M.sx && M.dx || (M.sx || M.dx) && C17.length > 1) || M.sx === M.dx) { out.push(id + ': ' + JSON.stringify(M)); continue; }
      for (const l of ['sx', 'dx']) { const n = M[l]; if (!n || visti[n]) continue; let g; try { if (FO[n]) { const m = mu(); FO[n](m); g = m.mesh(THREE); } else { const e = AL[n](THREE, l === 'sx' ? 16 : 28, 30, 1.65); e.updateMatrix(); g = e.geometry.clone(); g.applyMatrix4(e.matrix); } } catch (e) { out.push(`${id} ${n}: ${e.message}`); visti[n] = 1; continue; }
        g.computeBoundingBox(); const B = g.boundingBox, q = visti[n] = { tri: (g.index ? g.index.count : g.attributes.position.count) / 3, h: +B.max.y.toFixed(1), y0: +B.min.y.toFixed(1), w: +(B.max.x - B.min.x).toFixed(1) }; if (g.attributes.position.array.some(v => !Number.isFinite(v))) q.rotto = 1;
        if (q.rotto || q.tri < 80 || q.tri > 4000 || q.h > 32 || q.h < 3 || q.w > 43 || q.y0 < -3 || q.y0 > 0.6) out.push(`${id} ${n}: ${JSON.stringify(q)}`); } }
    return { citta: Object.keys(CI).length, forme: Object.keys(visti).length, tri: Math.max(0, ...Object.values(visti).map(v => v.tri || 0)), out }; }).catch(e => ({ out: [String(e).slice(0, 200)] })); await ctx.close(); return R; }
const CONTA = `const P=window.__P1610,O=window.__B80,X=O.x28=O.x28||{n:0,q:0,due:0,avrebbe:0,visti:{},pali:[],np:0};X.n++;if(!P.s||!P.c)return;
 /* ogni fotogramma: un monumento che nel fotogramma prima stava nel quadro non sparisce (copia sbagliata nel cambio di ripresa: 0,5 s senza Stazione Marittima, visto nel video di Salerno) */
 try{P.m28=P.m28&&P.m28.length?P.m28:(()=>{const L=[];P.s.traverse(o=>{if(o.name==='monumento2758')L.push(o);});return L;})();P.c.updateMatrixWorld(true);const w=new THREE.Vector3(),u=new THREE.Vector3(),ora=[];X.spariti=X.spariti||0;
  for(const o of P.m28){if(!o.visible)continue;o.updateWorldMatrix(true,false);o.geometry.boundingSphere||o.geometry.computeBoundingSphere();w.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld);ora.push([o.userData.r2828[2],w.clone()]);}
  for(const [n,q] of P.prima28||[]){u.copy(q).project(P.c);if(u.z<1&&Math.abs(u.x)<.8&&Math.abs(u.y)<.9&&q.distanceTo(P.c.position)<130&&!ora.some(a=>a[0]===n&&a[1].distanceTo(q)<3))X.spariti++;}P.prima28=ora;}catch(e){O.e28=String(e&&e.stack||e).slice(0,300);}
 if(X.n%12)return;try{const G=P.r,g=G.getContext(),W=g.drawingBufferWidth,H=g.drawingBufferHeight,v=new THREE.Vector3(),M={},T={},L=[];
 P.c.updateMatrixWorld(true);P.s.updateMatrixWorld(true);P.s.traverse(o=>{if(o.name==='pali2828')L.push(o);if(o.name!=='monumento2758')return;const n=(o.userData.r2828||[])[2];v.set(0,0,0);o.geometry.boundingSphere||o.geometry.computeBoundingSphere();v.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld);v.project(P.c);if(v.z<1&&Math.abs(v.x)<0.95&&Math.abs(v.y)<1){T[n]=(T[n]|0)+1;if(o.visible)M[n]=(M[n]|0)+1;}});
 X.q++;for(const n in M){X.visti[n]=(X.visti[n]|0)+1;if(M[n]>1)X.due++;}for(const n in T)if(T[n]>1)X.avrebbe++;X.np=L.length;
 if(L.length&&X.pali.length<3&&X.q>4){const on=O.on;O.on=false;P.salta=false;const c=P.c.clone(),p=L[0].geometry.attributes.position,k=Math.floor(p.count*(X.pali.length+1)/4);v.fromBufferAttribute(p,k);L[0].localToWorld(v);c.position.set(v.x+(v.x<0?7:-7),3.3,v.z+4);c.lookAt(v.x,5,v.z);c.updateMatrixWorld(true);
  const px=()=>{G.render(P.s,c);const a=new Uint8Array(W*H*4);g.readPixels(0,0,W,H,g.RGBA,g.UNSIGNED_BYTE,a);return a;},a=px();L.forEach(o=>o.visible=false);const z=px();L.forEach(o=>o.visible=true);let m=0,run=0;for(let i=0;i<a.length;i+=4){if(i%(W*4)===0)run=0;if(Math.abs(a[i]-z[i])+Math.abs(a[i+1]-z[i+1])+Math.abs(a[i+2]-z[i+2])>24){if(++run>m)m=run;}else run=0;}X.pali.push(+(m/W).toFixed(4));P.salta=true;O.on=on;}
 }catch(e){O.e28=String(e&&e.stack||e).slice(0,300);}`;
async function parata(id, r) { const club = { ver: { id: 'ver', n: 'FC Scaligero', a: 'SCA', c: '#f08a24', c2: '#1b2f9c', nat: '🇮🇹', lg: 'Serie B', p: 60 }, cag: { id: 'cag', n: 'FC Sardo', a: 'SAR', c: '#c01832', c2: '#1b2f7c', nat: '🇮🇹', lg: 'Serie A', p: 66 } }[id];
  const R = await apri(b, porta, 'parata', { sec: 32, props: { club }, eti: '-m2828' + id + (r ? 'r' : ''), flag: r ? FLAG : [], conta: CONTA, pagina: p => p.setViewportSize({ width: 384, height: 758 }) }), X = R.x28 || {}; return { id, ...X, err: R.pe[0] || R.e28 || R.err1610 || null }; }
const guai = [], esiti = [];
for (const r of BR) { const [C, ...P] = await Promise.all([catalogo(r), parata('ver', r), parata('cag', r)]), g = {};
  g.A = C.out.length === 0 && C.citta >= 49; g.B = P.every(X => !X.err && X.q > 60 && Object.keys(X.visti).length === 2 && X.due === 0 && X.spariti === 0 && X.avrebbe > 0); g.C = P.every(X => X.np > 0 && X.pali.length === 3 && Math.max(...X.pali) <= 0.03);
  console.log((r ? 'ROSSO ' : 'VERDE ') + JSON.stringify({ g, C: { ...C, out: C.out.slice(0, 8) }, P }));
  for (const k of ['A', 'B', 'C']) if (r ? BR.length > 1 && g[k] : !g[k]) guai.push(r ? `col rosso la prova ${k} passa lo stesso` : `prova ${k} fallita`); if (r && BR.length === 1) guai.push('braccio rosso: ' + Object.keys(g).filter(k => !g[k]).join(', ')); for (const X of P) if (X.err) guai.push(`${X.id} non giudicato: ${X.err}`); }
await b.close(); srv.close(); console.log(`\nmonumenti-2828: ${guai.length ? 'ROSSO\n - ' + guai.join('\n - ') : 'VERDE'}`); process.exit(guai.length ? 1 : 0);
