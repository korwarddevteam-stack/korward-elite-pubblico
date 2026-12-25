#!/usr/bin/env node
/* [giro 2145, PO-2372] GUARDIANO — SUL CONTRASTO PERSO IL PORTATORE CORRE COL PALLONE.
   Visto in partita vera (film-1700, seme 4, scena 1 «MITCHELL ti punta a centrocampo: fermalo!», «Chiusura immediata» fallita):
   l'avversario restava fermo in piedi e il pallone partiva da solo, 4-5 u oltre l'eroe in 0,4 s, con lui che partiva da fermo dietro.
   Ora il portatore spinge il pallone e gli corre dietro.
   Misura: nell'esito, dal primo fotogramma in cui il pallone si muove a quando si ferma, distanza massima fra il pallone e il portatore
   (l'avversario piu' vicino al pallone prima del tocco). Verde <= 2,2 u. Rosso CPM_ROSSO=1 (__CPM_NO_G2145): >= 3,5 u. ~1 minuto a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/portatore-2145' + (ROSSO ? '-rosso' : '');
const INIT = `window.__R2145=()=>{try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const r=[];AV.forEach((a,i)=>{if(!a||!a.proc||a._isGk)return;const p=a.proc.position;r.push([i,+p.x.toFixed(2),+p.z.toFixed(2),a._team||'']);});return r;}catch(e){return null}};`;
const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_SEME: '4', CPM_HL: '1', CPM_OGNI: '3', CPM_INIT: INIT, CPM_LEGGI: '__R2145,__CPM_BALL', CPM_FLAGS: ROSSO ? '__CPM_NO_G2145' : '' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const I = (JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || []).filter(f => f.ph === 'hl_result' && f.v && Array.isArray(f.v.__R2145) && f.v.__CPM_BALL);
const B = f => [f.v.__CPM_BALL.x - 50, (f.v.__CPM_BALL.y - 50) * 0.68];
let i0 = -1; for (let i = 1; i < I.length; i++) { const a = B(I[i - 1]), b = B(I[i]); if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 0.15) { i0 = i; break; } }
if (i0 < 0) { console.log('❌ NON GIUDICATO: il pallone non parte'); process.exit(2); }
const b0 = B(I[i0 - 1]); const c = I[i0 - 1].v.__R2145.filter(a => a[3] === 'away').sort((p, q) => Math.hypot(p[1] - b0[0], p[2] - b0[1]) - Math.hypot(q[1] - b0[0], q[2] - b0[1]))[0];
let max = 0, n = 0; for (let i = i0; i < I.length; i++) { const a = B(I[i - 1]), b = B(I[i]); if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.05) break; const m = I[i].v.__R2145.find(x => x[0] === c[0]); if (!m) continue; n++; max = Math.max(max, Math.hypot(m[1] - b[0], m[2] - b[1])); }
console.log((ROSSO ? '[rosso] ' : '[verde] ') + `portatore ${c[0]} · fotogrammi col pallone in corsa ${n} · distanza massima pallone-portatore ${max.toFixed(2)} u`);
if (n < 5) { console.log('❌ NON GIUDICATO: troppo pochi fotogrammi'); process.exit(2); }
if (ROSSO) { if (max >= 3.5) { console.log('✅ prova del rosso riuscita: senza la correzione il pallone scappa al portatore'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (max > 2.2) { console.log('❌ il pallone scappa al portatore'); process.exit(2); }
console.log('✅ sul contrasto perso il portatore corre col pallone');
