#!/usr/bin/env node
/* [giri 2726-2727 PO-2953/2954] GUARDIANO: DOPO LA PARATA IN TUFFO COL PALLONE VIVO IL PORTIERE NON RESTA DISTESO, E IL SUO NOME GLI STA SOPRA.
   Scene gi53, gi62 e gi55 (azione 0) forzate a passo fisso con film-1700 (33 ms a fotogramma), esito parata. Misure sul bacino del portiere avversario:
   A secondi col bacino sotto 0,6 u: verde <= 0,9 sulla mediana delle tre (misurati 0,79-0,96), rosso (__CPM_NO_G2726) almeno 0,2 in piu' (1,09).
   B distanza massima in pianta fra il nome e il bacino quando il nome si vede: verde <= 0,3 u, rosso (__CPM_NO_G2727) >= 1,5.
   Nessun tuffo o nome mai visto = non giudicata = rosso (una ripetizione). ~40 s. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const INIT = `window.__PL=[];setInterval(()=>{try{if(!window.__CPM_AV1029||window.__CPM_PHASE()!=='hl_result')return;const g=window.__CPM_AV1029().filter(a=>a&&a._isGk&&a.proc).sort((x,y)=>y.root.position.x-x.root.position.x)[0];
let b=null;(g.visualRoot||g.root).traverseVisible(o=>{if(!b&&o.isSkinnedMesh)b=o.skeleton.bones.find(z=>/pelvis/.test(z.name))});const v=b.getWorldPosition(new window.THREE.Vector3()),n=window.__CPM_G2727;window.__CPM_G2727=null;window.__PL.push([(window.__CPM_CURSIT()||{}).gi,performance.now(),g._gName||'',v.y,n?Math.hypot(n[0]-v.x,n[1]-v.z):null]);}catch(e){}},33);`;
const FILA = [53, 62, 55];/* [giro 3761] gi58 oggi ha un tuffo corto (0,53-0,69 s) che non arriva al punto dove la regola 2726 lavora: i due bracci erano uguali. Qui verde 0,79 · rosso 1,09, nome a 3,4-3,9 u col rosso. Il tuffo piu' lungo sta a terra un po' di piu' (gi62 0,79 o 0,96, il rosso con lui 1,09 o 1,22): il limite 0,9 si legge sulla mediana, e in cambio il rosso deve separare in tutte e tre */
const unaVolta = rosso => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'r2726-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: path.dirname(new URL(import.meta.url).pathname), stdio: 'ignore', env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__PL', CPM_GI: FILA.join(','), CPM_AZ: '0', CPM_SEC: '4', CPM_SEME: '2', CPM_ESITO: 'fail', CPM_OGNI: '0', CPM_OUT: out, CPM_FLAGS: '__CPM_FORCE_KIND=saved' + (rosso ? ',__CPM_NO_G2726,__CPM_NO_G2727' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {}
      const r = FILA.map(gi => { const Q = A.filter(q => q[0] === gi).map(q => q.slice(1)), G = Q.filter(q => q[2] < 0.6), N = Q.filter(q => q[3] != null).map(q => q[3]);
        return Q.some(q => q[1] === 'dive') && G.length && N.length > 5 ? { giu: (G.at(-1)[0] - G[0][0]) / 1000, nome: Math.max(...N) } : null; }); fs.rmSync(out, { recursive: true, force: true }); ok(r); }); });
const scena = async x => { const a = await unaVolta(x); return a.every(Boolean) ? a : await unaVolta(x); };
const [V, R] = await Promise.all([scena(false), scena(true)]);
const d = x => x ? `a terra ${x.giu.toFixed(2)} s, nome a ${x.nome.toFixed(2)} u` : 'non letta'; FILA.forEach((g, i) => console.log(`gi${g} · verde: ${d(V[i])} · rosso: ${d(R[i])}`));
const tutte = V.every(Boolean) && R.every(Boolean), med = tutte ? V.map(v => v.giu).sort((a, b) => a - b)[1] : 9, okV = tutte && med <= 0.9 && V.every(v => v.nome <= 0.3), cade = tutte ? R.filter((r, i) => r.giu - V[i].giu >= 0.2 && r.nome >= 1.5).length : 0, ok = okV && cade >= 3;
console.log(ok ? '✓ rialzata-2726' : `✗ rialzata-2726: ${tutte ? (okV ? '' : 'il portiere resta a terra o il nome si stacca; ') + `rosso in ${cade} scene, ne servono 3` : 'scena non giudicata'}`); process.exit(ok ? 0 : 1);
