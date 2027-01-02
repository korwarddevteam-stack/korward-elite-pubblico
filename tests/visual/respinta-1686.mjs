#!/usr/bin/env node
/* [giro 1686 PO-1913 · Antonio 23/12 «le parate dei portieri» irreali e sbilenche; seconda parte: cosa succede subito dopo la parata]
   GUARDIANO «sulla respinta del portiere il difensore va subito sul pallone».
   Misura: secondi di scena fra la respinta (il pallone smette di andare verso la porta) e il primo tocco del difensore che lo raccoglie
   (testimone __CPM_R1263, il pallone passa al suo piede). Prima aspettava che il portiere si fosse rialzato: 2,2-3,2 s col pallone fermo a terra.
   [giro 3366 PO-3593] Prima girava in tempo vero: la stessa scena dava 0,85 e 1,97 s e i due bracci non erano la stessa respinta. Ora scene forzate a passo
   fisso (film-1700), corpi accesi, circa un minuto.
   Verde: ogni respinta in tuffo <= 2,1 (misurati 0,59-1,75) e il difensore scelto parte subito (<= 0,15 s). Rosso (__CPM_NO_G1686): il difensore scelto resta
   fermo almeno 0,5 s, fino a portiere rialzato, in 3 scene su 4. [giro 3760] Prima i bracci si confrontavano sull'arrivo, che dipende anche da quanta strada c'e':
   sul runner la differenza scendeva a 0,47-0,66 e il rosso taceva. La partenza e' proprio cio' che la regola cambia (testimone __CPM_COL618).
   [giro 4142] Nei due bracci __CPM_NO_G4142: il difensore non si ferma piu' sul pallone, lo gioca di prima (respinta-4142); qui si giudica la partenza.
   Nei due bracci __CPM_NO_G2660: il pallone lo va a prendere il portiere se arriva primo, qui si giudica la partenza del difensore. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const FILA = (process.env.CPM_GI || '3,53,55,62').split(',').map(Number);
const INIT = `window.__V86=[];(()=>{let u=-1;setInterval(()=>{try{window.__CPM_FORCE_KIND='saved';const f=window.__CPM_PHASE();if(f==='hl_choose'){window.__CPM_R1263=null;window.__CPM_COL618={};}if(f!=='hl_result')return;const t=window.__CPM_SCENET||0;if(t===u)return;u=t;
const B=window.__CPM_BALL(),a=(window.__CPM_AV1029()||[]).filter(q=>q&&q._isGk&&q.proc).sort((x,y)=>y.root.position.x-x.root.position.x)[0];
window.__V86.push([(window.__CPM_CURSIT()||{}).gi,t,B.x,a&&a._gName||'',window.__CPM_R1263?1:0,(window.__CPM_COL618||{}).km|0,(window.__CPM_COL618||{}).drv|0]);}catch(e){}},8)})();`;
const braccio = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'r1686-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__V86', CPM_SEME: '42', CPM_GI: FILA.join(','), CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.4', CPM_OUT: out, CPM_FLAGS: '__CPM_NO_G2660,__CPM_NO_G4142' + flag } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok(FILA.map(gi => misura(A.filter(q => q[0] === gi)))); }); });
/* null = non giudicata (nessun tuffo); 9 = mai raccolto */
function misura(R) { const g = R.find(q => /dive|block|catch/.test(q[3])); if (!g || g[3] !== 'dive') return null;
  const i = R.reduce((m, q, j) => q[2] > R[m][2] ? j : m, 0), p = R.slice(i).find(q => q[4]); const s = R.find(q => q[5]), v = s && R.find(q => q[1] >= s[1] && q[6]); return { t: p ? +(p[1] - R[i][1]).toFixed(2) : 9, a: s ? (v ? +(v[1] - s[1]).toFixed(2) : 9) : null }; }
const [V, R] = await Promise.all([braccio(''), braccio(',__CPM_NO_G1686')]);
const dice = m => m ? `parte dopo ${m.a ?? '?'} s, sul pallone dopo ${m.t}` : 'non giudicata';
FILA.forEach((gi, i) => console.log(`gi${gi}: ${dice(V[i])} | col rosso ${dice(R[i])}`));
const okV = V.every(v => v && v.t <= 2.1 && v.a != null && v.a <= 0.15), cade = R.filter(r => r && r.a >= 0.5).length, okR = cade >= 3;
console.log(okV && okR ? '✅ respinta-1686 VERDE' : `❌ respinta-1686 ROSSO (${okV ? '' : 'il pallone respinto resta solo o scena non giudicata; '}${okR ? '' : `il rosso aspetta in ${cade} scene, ne servono 3`})`);
process.exit(okV && okR ? 0 : 1);
