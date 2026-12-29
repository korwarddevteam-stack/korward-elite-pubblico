#!/usr/bin/env node
/* [giro 2145, PO-2372] GUARDIANO — SUL CONTRASTO PERSO IL PORTATORE CORRE COL PALLONE.
   Visto in partita vera (film-1700, seme 4, scena 1 «MITCHELL ti punta a centrocampo: fermalo!», «Chiusura immediata» fallita):
   l'avversario restava fermo in piedi e il pallone partiva da solo, 4-5 u oltre l'eroe in 0,4 s, con lui che partiva da fermo dietro.
   Ora il portatore spinge il pallone e gli corre dietro.
   [giro 3366 PO-3593] La partita vera del seme 4 usciva diversa a ogni corsa: sei duelli persi forzati a passo fisso, i due bracci insieme, un minuto.
   Misura, dal primo fotogramma in cui il pallone si muove a quando si ferma: per quanto il pallone corre e la distanza massima fra il pallone e il portatore
   (l'avversario piu' vicino al pallone prima del tocco). Verde, ogni scena: il pallone corre con lui almeno 1,2 s e non gli scappa oltre 2,7 u (misurati 2,2-2,6 s e 1,6-2,4 u).
   Rosso (__CPM_NO_G2145): il pallone parte da solo e si ferma entro 0,6 s in ogni scena (misurati 0,4) e in almeno 4 su 6 oltre 3,2 u. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const FILA = (process.env.CPM_GI || '130,138,139,155,183,189').split(',').map(Number);
const INIT = `window.__P45=[];(()=>{let u=-1;setInterval(()=>{try{if(window.__CPM_PHASE()!=="hl_result")return;const t=window.__CPM_SCENET||0;if(t===u)return;u=t;const B=window.__CPM_BALL();
window.__P45.push([(window.__CPM_CURSIT()||{}).gi,t,B.x-50,(B.y-50)*0.6,(window.__CPM_AV1029()||[]).map((a,i)=>a&&a.proc&&!a._isGk&&a._team==="away"?[i,a.proc.position.x,a.proc.position.z]:0).filter(Boolean)]);}catch(e){}},8)})();`;
const braccio = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'p2145-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__P45', CPM_SEME: '42', CPM_GI: FILA.join(','), CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '3', CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.4', CPM_OUT: out, CPM_FLAGS: flag } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok(FILA.map(gi => ({ gi, ...misura(A.filter(q => q[0] === gi)) }))); }); });
function misura(R) {
  const passo = i => Math.hypot(R[i][2] - R[i - 1][2], R[i][3] - R[i - 1][3]); let i0 = 1; while (i0 < R.length && passo(i0) <= 0.05) i0++;
  if (R.length < 60 || i0 >= R.length) return { corsa: null, max: null };
  const b = R[i0 - 1], c = b[4].slice().sort((p, q) => Math.hypot(p[1] - b[2], p[2] - b[3]) - Math.hypot(q[1] - b[2], q[2] - b[3]))[0]; let max = 0, i = i0;
  for (; i < R.length; i++) { if (passo(i) < 0.017 && i - i0 > 4) break; const m = R[i][4].find(x => x[0] === c[0]); if (m) max = Math.max(max, Math.hypot(m[1] - R[i][2], m[2] - R[i][3])); }
  return { corsa: +(R[i - 1][1] - b[1]).toFixed(2), max: +max.toFixed(2) };
}
const [V, R] = await Promise.all([braccio(''), braccio('__CPM_NO_G2145')]); let ok = true;
for (const q of V) { const p = q.corsa != null && q.corsa >= 1.2 && q.max <= 2.7; ok = ok && p; console.log(`${p ? '✅' : '❌'} verde gi${q.gi}: ${q.corsa == null ? 'non giudicata' : `pallone in corsa ${q.corsa} s · distanza massima dal portatore ${q.max} u`}`); }
for (const q of R) console.log(`· rosso gi${q.gi}: ${q.corsa == null ? 'non giudicata' : `pallone in corsa ${q.corsa} s · distanza massima ${q.max} u`}`);
const okR = R.every(q => q.corsa != null && q.corsa <= 0.6) && R.filter(q => q.max >= 3.2).length >= 4;
console.log(ok && okR ? '✅ portatore-2145 VERDE: sul contrasto perso il portatore corre col pallone' : `❌ portatore-2145 ROSSO${okR ? '' : ' (il braccio rosso non separa)'}`); process.exit(ok && okR ? 0 : 1);
