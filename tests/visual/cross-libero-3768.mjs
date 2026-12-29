#!/usr/bin/env node
/* [giro 3768 · PO-3995] IL CROSS NON ATTRAVERSA UN DIFENSORE. Scene forzate a passo fisso, corpi accesi, cross riuscito: gi14 e gi15 az.0 (punizione, cross basso accanto alla barriera), gi84 az.0 (cross a rientrare; le prime tre scene servono solo a mettere gli uomini dove il difetto si vede).
   Misura: distanza minima fra il tratto percorso dal pallone nel fotogramma (sopra 18 u/s, prima di quota porta x 40) e le ossa degli avversari disegnati.
   Verde: almeno 0,4 u in tutte e tre. Rosso (__CPM_NO_G3768): sotto 0,35 u in tutte e tre. Meno di 5 fotogrammi di volo con un avversario entro 3,5 u = non giudicato = rosso. ~1 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__CL68=[];let sc=0,pf='',t0=0,pb=null,pn=0;const T=window.requestAnimationFrame,V=new Map();window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_result')sc++;t0=n;pf=ph;pb=null;}
if(ph==='hl_result'&&n!==pn&&n-t0<4600){const b=window.__CPM_G96().bw;const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root&&!q.proc._isHero&&q.root.visible!==false);
let m=9,w='',ti=0;if(pb){for(const q of L){if(Math.hypot(q.root.position.x-b[0],q.root.position.z-b[2])>3.5)continue;let B=V.get(q);if(!B){B=[];q.root.traverse(o=>{if(o.isBone&&/hips|spine|neck|head|leg|foot|arm|hand$/i.test(o.name))B.push(o);});V.set(q,B);}
for(const o of B){const e=o.matrixWorld.elements,x=e[12],y=e[13],z=e[14],dx=b[0]-pb[0],dy=b[1]-pb[1],dz=b[2]-pb[2],l=dx*dx+dy*dy+dz*dz,u=l>1e-6?Math.max(0,Math.min(1,((x-pb[0])*dx+(y-pb[1])*dy+(z-pb[2])*dz)/l)):0,d=Math.hypot(x-pb[0]-u*dx,y-pb[1]-u*dy,z-pb[2]-u*dz);if(d<m){m=d;w=(q._team||'?')+' '+o.name;ti=L.indexOf(q);}}}
const v=Math.hypot(b[0]-pb[0],b[1]-pb[1],b[2]-pb[2])/((n-pn)/1000);if(m<9)window.__CL68.push([sc,+((n-t0)/1000).toFixed(2),+m.toFixed(2),w,ti,+v.toFixed(0),+b[0].toFixed(1),+b[1].toFixed(1),+b[2].toFixed(1),(window.__CPM_G2322||{}).k||'']);}
pb=[b[0],b[1],b[2]];pn=n;}}catch(e){window.__CL68E=String(e);}return r;});})();`;
const GI = [50, 84, 82, 84, 14, 15], CONTA = [84, 14, 15];
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cl3768-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '1', CPM_POLITICA: '7', CPM_GI: GI.join(','), CPM_AZ: '0', CPM_CASO: '1', CPM_ESITO: 'success', CPM_SEC: '3.4', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__CL68', CPM_FLAGS: rosso ? '__CPM_NO_G3768' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    fine(CONTA.map(g => { const i = GI.lastIndexOf(g); const S = A.filter(a => a[0] === i + 1 && a[5] > 18 && a[6] < 40 && a[3].startsWith('away')); return { gi: g, n: S.length, min: S.length ? Math.min(...S.map(a => a[2])) : null }; })); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; v.forEach((q, i) => { const k = r[i]; if (q.n < 5 || k.n < 5) return g.push(`gi${q.gi} non giudicato`); if (q.min < 0.4) g.push(`gi${q.gi}: pallone a ${q.min} u da un difensore`); if (k.min >= 0.35) g.push(`gi${q.gi}: il rosso non separa`); });
console.log(g.length ? '❌ cross-libero-3768 ROSSO: ' + g.join(' · ') : '✅ cross-libero-3768: il cross non attraversa nessun difensore'); process.exit(g.length ? 1 : 0);
