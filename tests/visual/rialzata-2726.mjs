#!/usr/bin/env node
/* [giri 2726-2727 PO-2953/2954] GUARDIANO: DOPO LA PARATA IN TUFFO COL PALLONE VIVO IL PORTIERE NON RESTA DISTESO, E IL SUO NOME GLI STA SOPRA.
   Scena gi58 (volee, azione 0) forzata a passo fisso con film-1700 (33 ms a fotogramma), esito parata. Misure sul bacino del portiere avversario:
   A secondi col bacino sotto 0,6 u: verde <= 0,9 (misurato 0,79), rosso (__CPM_NO_G2726) almeno 0,2 in piu' (1,09).
   B distanza massima in pianta fra il nome e il bacino quando il nome si vede: verde <= 0,3 u, rosso (__CPM_NO_G2727) >= 1,5.
   Nessun tuffo o nome mai visto = non giudicata = rosso (una ripetizione). ~40 s. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const INIT = `window.__PL=[];setInterval(()=>{try{if(!window.__CPM_AV1029||window.__CPM_PHASE()!=='hl_result')return;const g=window.__CPM_AV1029().filter(a=>a&&a._isGk&&a.proc).sort((x,y)=>y.root.position.x-x.root.position.x)[0];
let b=null;(g.visualRoot||g.root).traverseVisible(o=>{if(!b&&o.isSkinnedMesh)b=o.skeleton.bones.find(z=>/pelvis/.test(z.name))});const v=b.getWorldPosition(new window.THREE.Vector3()),n=window.__CPM_G2727;window.__CPM_G2727=null;window.__PL.push([performance.now(),g._gName||'',v.y,n?Math.hypot(n[0]-v.x,n[1]-v.z):null]);}catch(e){}},33);`;
const unaVolta = rosso => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'r2726-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: path.dirname(new URL(import.meta.url).pathname), stdio: 'ignore', env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__PL', CPM_GI: '58', CPM_AZ: '0', CPM_SEC: '4', CPM_SEME: '2', CPM_ESITO: 'fail', CPM_OGNI: '0', CPM_OUT: out, CPM_FLAGS: '__CPM_FORCE_KIND=saved' + (rosso ? ',__CPM_NO_G2726,__CPM_NO_G2727' : '') } });
  p.on('exit', () => { let r = null; try { const A = JSON.parse(fs.readFileSync(out + '/array.json')), G = A.filter(q => q[2] < 0.6), N = A.filter(q => q[3] != null).map(q => q[3]);
      if (A.some(q => q[1] === 'dive') && G.length && N.length > 5) r = { giu: (G.at(-1)[0] - G[0][0]) / 1000, nome: Math.max(...N) }; } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok(r); }); });
const scena = async x => (await unaVolta(x)) ?? await unaVolta(x);
const [V, R] = await Promise.all([scena(false), scena(true)]);
const d = x => x ? `a terra ${x.giu.toFixed(2)} s, nome a ${x.nome.toFixed(2)} u` : 'non letta'; console.log(`verde: ${d(V)} · rosso: ${d(R)}`);
const ok = V && R && V.giu <= 0.9 && R.giu - V.giu >= 0.2 && V.nome <= 0.3 && R.nome >= 1.5;
console.log(ok ? '✓ rialzata-2726' : '✗ rialzata-2726' + (V && R ? '' : ': scena non giudicata')); process.exit(ok ? 0 : 1);
