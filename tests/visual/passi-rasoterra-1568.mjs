// [giro 1568 PO-1795] «Il passaggio corto va rasoterra»: nella costruzione (uno-due, triangolo, appoggio) ogni passaggio o restituzione
// aveva la stessa gobba di 1,0 u (pallone a 1,22 u, all'altezza del petto) anche a 8-12 u. Misura: per ogni beat pass/give, quota
// massima del pallone disegnato e strada fatta. Verde: almeno 5 passaggi corti (<12 u di strada; la gobba del gioco si decide sulla lunghezza del piano, che puo' superare la strada) giudicati, nessuno sopra 0,5 u.
// Rosso (CPM_ROSSO=1 → __CPM_NO_G1568): almeno meta' dei passaggi corti sopra 0,5 u.
// [giro 3680] Film a passo fisso (film-1700): a orologio, col banco carico, meta' dei passaggi andava persa (3 invece di 8).
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const ROSSO = process.env.CPM_ROSSO === '1', GI = (process.env.CPM_GI || '25:1,148:1,164:1,165:1').split(','); // azioni RIUSCITE con appoggio o scambio (censimento di 119 azioni)
const SONDA = `window.__C15=[];window.__CPM_BU43=[];(()=>{let n=0;const g=()=>{requestAnimationFrame(g);try{if(window.__CPM_PHASE()!=='hl_result')return;const G=window.__CPM_G96(),B=window.__CPM_BU43,l=B[B.length-1];const v=B.length!==n;n=B.length;window.__C15.push([G.sk,v?l[3]:'',v?l[1]:-1,...G.bw]);}catch(e){}};requestAnimationFrame(g);})();`;
const ALT = [];
for (const s of GI) { const [gi, az] = s.split(':'), out = fs.mkdtempSync(path.join(os.tmpdir(), 'g1568-'));
  try { execFileSync('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), stdio: 'ignore', timeout: 90000, env: { ...process.env, CPM_OUT: out, CPM_SEME: '7', CPM_GI: gi, CPM_AZ: az || '0', CPM_ESITO: 'success', CPM_SEC: '4', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_INIT: SONDA, CPM_ARRAY: '__C15,__CPM_BU43', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + (ROSSO ? ',__CPM_NO_G1568=1' : '') } }); } catch (e) {}
  let F = []; try { F = JSON.parse(fs.readFileSync(out + '/array.json')).__C15; } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  let cur = null;
  for (const [sk, k, i, x, y, z] of F.concat([['', '', -9, 0, 0, 0]])) {
    if (!cur || cur.i !== i || cur.sk !== sk) { if (cur && /^(pass|give)$/.test(cur.k)) ALT.push({ gi, k: cur.k, y: +cur.y.toFixed(2), d: +Math.hypot(cur.x1 - cur.x0, cur.z1 - cur.z0).toFixed(1) }); cur = { sk, k, i, y: 0, x0: x, z0: z }; }
    cur.y = Math.max(cur.y, y); cur.x1 = x; cur.z1 = z; }
}
const c = ALT.filter(a => a.d < 12), alti = c.filter(a => a.y > 0.5);
console.log(JSON.stringify(ALT));
console.log(`braccio ${ROSSO ? 'ROSSO (__CPM_NO_G1568)' : 'verde'}: passaggi corti ${c.length}, sopra 0,5 u ${alti.length}, quota max ${Math.max(0, ...c.map(a => a.y))} u`);
if (c.length < 5) { console.log('NON GIUDICATO: meno di 5 passaggi corti'); process.exit(2); }
const pass = ROSSO ? alti.length * 2 >= c.length : alti.length === 0;
console.log(pass ? 'OK' : 'ROSSO'); process.exit(pass ? 0 : 1);
