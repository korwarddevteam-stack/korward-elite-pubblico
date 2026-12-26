#!/usr/bin/env node
/* [giro 2955 · PO-3182] GUARDIANO: LA PUNIZIONE RESPINTA SBATTE SULLA BARRIERA, NON NEL VUOTO. In partita vera (semi 890-898) 4 punizioni dirette su 6 rimbalzavano a 3,4-4,9 u
   dall'uomo piu' vicino. Scene forzate (gi13: a giro e rasoterra, esito respinto), corpi accesi, passo fisso (film-1700). Si misura, nel fotogramma in cui il pallone smette di
   avanzare, la distanza dalle ossa disegnate degli avversari. Verde: entro 0,6 u, ad almeno 7 u da chi calcia. Rosso (__CPM_NO_G2955): oltre 2 u. «Non giudicato» = rosso. CPM_CASI=gi:az,… */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const CASI = (process.env.CPM_CASI || '13:0,13:1').split(',').map(x => x.split(':'));
const SONDA = `window.__BR=[];(()=>{const g=()=>{requestAnimationFrame(g);try{if(!window.__CPM_PHASE||window.__CPM_PHASE()!=='hl_result')return;const B=window.__CPM_BALL(),bx=B.x-50,bz=(B.y-50)*.68,by=B.worldY;let m=9,chi='';
for(const q of window.__CPM_AV1029()){if(!q||!q.root||!q.root.visible||!q.proc||q.proc._isGk||q.proc._isHero||q.proc._squadra1861!=='away'||Math.hypot(bx-q.root.position.x,bz-q.root.position.z)>7)continue;
if(!q._o63||q._r63!==(q.visualRoot||q.root)){q._r63=q.visualRoot||q.root;q._o63=[];q._r63.traverse(o=>{if(o.isBone&&o.parent&&o.parent.isBone&&!/finger|thumb|index|middle|ring|pinky|hair|root|twist|^ik_/i.test(o.name))q._o63.push(o);});}
for(const o of q._o63){const e=o.matrixWorld.elements,p=o.parent.matrixWorld.elements,dx=p[12]-e[12],dy=p[13]-e[13],dz=p[14]-e[14],l=dx*dx+dy*dy+dz*dz;if(l>1.2)continue;const t=l?Math.max(0,Math.min(1,((bx-e[12])*dx+(by-e[13])*dy+(bz-e[14])*dz)/l)):0,d=Math.hypot(bx-e[12]-dx*t,by-e[13]-dy*t,bz-e[14]-dz*t);if(d<m){m=d;chi=o.name;}}}
window.__BR.push([bx,bz,by,m,chi,window.__CPM_SCENET]);}catch(e){}};requestAnimationFrame(g);})();`;
const film = ([gi, az], rosso) => new Promise(ok => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'br2955-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: gi, CPM_AZ: az, CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_TOD: 'day', CPM_INIT: SONDA, CPM_ARRAY: '__BR',
    CPM_FLAGS: '__CPM_NO_G628,__CPM_FORCE_KIND=blocked' + (rosso ? ',__CPM_NO_G2955' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (process.env.CPM_DUMP) fs.writeFileSync(`/tmp/br-${gi}-${az}-${rosso}.json`, JSON.stringify(A));
    let i0 = -1; for (let i = 1; i < A.length; i++) { const dt = A[i][5] - A[i - 1][5]; if (dt > 1e-3 && (A[i][0] - A[i - 1][0]) / dt > 8) { i0 = i; break; } }
    if (i0 < 0) return ok(null); let f = i0; while (f + 1 < A.length && A[f + 1][0] > A[f][0] + .02) f++;/* il pallone smette di avanzare */
    const Q = A.slice(Math.max(i0, f - 1), f + 2).reduce((m, r) => r[3] < m[3] ? r : m); ok({ strada: +Math.hypot(A[f][0] - A[i0 - 1][0], A[f][1] - A[i0 - 1][1]).toFixed(1), d: +Q[3].toFixed(2), osso: Q[4], y: +A[f][2].toFixed(2), s: +(A[f][5] - A[i0 - 1][5]).toFixed(2) }); }); });
const g = [];
for (const c of CASI) { const [v, r] = await Promise.all([film(c, 0), film(c, 1)]);
  console.log(`scena ${c.join(':')} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) g.push(`${c}: non giudicato`); else { if (v.d > .6 || v.strada < 7) g.push(`${c}: verde, rimbalza a ${v.d} u da un corpo dopo ${v.strada} u`); if (r.d < 2) g.push(`${c}: il rosso non mostra il difetto`); } }
console.log(g.length ? '❌ barriera-respinge-2955 ROSSO: ' + g.join(' · ') : '✅ barriera-respinge-2955: la punizione respinta sbatte sulla barriera'); process.exit(g.length ? 1 : 0);
