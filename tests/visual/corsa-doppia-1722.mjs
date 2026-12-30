#!/usr/bin/env node
// Giro 1722 / PO-1949 — chi recita nella costruzione dell'azione ha UNA guida sola.
// Misura sui corpi disegnati (radici dei corpi GLB), in tempo di scena: per ogni giocatore di movimento la strada coperta in 0,8 s divisa per il tempo, sulle
// finestre che cominciano nei primi 2,5 s dell'esito (la costruzione). Un giocatore vero sta sotto i 10 u/s (punta di corsa 7,1-10). Prima del giro 1722 l'attore
// della costruzione riceveva due spinte nello stesso fotogramma e arrivava a 13-16 u/s.
// [giro 3366 PO-3593] Prima misurava in tempo di parete, con la velocita' della macchina dentro (verde 14,1 sul banco, rosso 3,6 su GitHub): ora scene forzate
// a passo fisso (film-1700), i due bracci insieme, circa un minuto e mezzo.
// [giro 3825 PO-4052] altre regole nate dopo (2210, 3366) frenano quasi tutti i casi del rosso; il difetto si rivede in gi18 (13,2) e gi19 (12,8): gi18 al posto di gi61.
// Verde, ogni scena: massimo <= 11,5 u/s (misurati 8,0-10,1). Rosso (__CPM_NO_G1722): almeno due scene oltre il limite del verde e 2,5 u/s sopra il verde della stessa scena (misurati 14,0 in gi0, 13,1 in gi3, 12,7 in gi19, 13-14,6 in gi37, 11,7-13,9 in gi180).
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const FILA = (process.env.CASI || '0,3,18,19,37,180').split(',').map(Number);
const INIT = `window.__CD=[];(()=>{let u=-1;setInterval(()=>{try{if(window.__CPM_PHASE()!=="hl_result")return;const t=window.__CPM_SCENET||0;if(t===u)return;u=t;
window.__CD.push([(window.__CPM_CURSIT()||{}).gi,t,(window.__CPM_AV1029()||[]).map((a,i)=>a&&a.proc&&!a.proc._isHero&&!a._isGk&&a.root?[i,a.root.position.x,a.root.position.z]:0).filter(Boolean)]);}catch(e){}},8)})();`;
const braccio = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'c1722-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__CD', CPM_SEME: '42', CPM_GI: FILA.join(','), CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '4', CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.4', CPM_OUT: out, CPM_FLAGS: flag } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok(FILA.map(gi => ({ gi, ...misura(A.filter(q => q[0] === gi)) }))); }); });
function misura(R) { if (R.length < 60) return { n: R.length, v: null }; let best = 0;
  for (const i of new Set(R.flatMap(q => q[2].map(p => p[0])))) { const T = R.map(q => [q[1], q[2].find(p => p[0] === i)]).filter(q => q[1]);
    for (let s = 0; s < T.length && T[s][0] - R[0][1] <= 2.5; s++) { let L = 0; for (let k = s + 1; k < T.length; k++) { const d = Math.hypot(T[k][1][1] - T[k - 1][1][1], T[k][1][2] - T[k - 1][1][2]); if (d > 4) break;/* stacco di scena */ L += d; const w = T[k][0] - T[s][0]; if (w >= 0.8) { best = Math.max(best, L / w); break; } } } }
  return { n: R.length, v: +best.toFixed(1) }; }
const [V, R] = await Promise.all([braccio(''), braccio('__CPM_NO_G1722=1,__CPM_NO_G3366')]); let ok = true;
for (const q of V) { const p = q.v != null && q.v <= 11.5; ok = ok && p; console.log(`${p ? '✅' : '❌'} verde gi${q.gi}: ${q.v == null ? `non giudicata (${q.n} fotogrammi)` : `il piu' veloce a ${q.v} u/s`}`); }
for (const q of R) console.log(`· rosso gi${q.gi}: ${q.v ?? 'non giudicata'} u/s`);
const okR = R.filter((q, i) => q.v > 11.5 && V[i].v != null && q.v - V[i].v >= 2.5).length >= 2;/* [giro 3856] il difetto deve superare lo STESSO limite del verde, e di almeno 2,5 u/s sulla stessa scena: il vecchio 12,5 cadeva in mezzo ai casi veri (12,3-12,8) */ console.log(ok && okR ? '✅ PASS corsa-doppia-1722' : `❌ FAIL corsa-doppia-1722${okR ? '' : ': il rosso non si vede'}`); process.exit(ok && okR ? 0 : 1);
