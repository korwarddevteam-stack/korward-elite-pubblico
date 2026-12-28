#!/usr/bin/env node
// [giro 2638 PO-2865] DUELLO PERSO: FINITA LA RINCORSA L'EROE SI FERMA, NON SI GIRA PER TORNARE INDIETRO. Banco a passo fisso (film-1700.mjs, gi129 azione 0 e gi135 azione 1, falliti, corpi accesi, 384x758).
// Misurato (partite vere semi 146, 149, 160, 171 hl 1): di slancio superava il limite della rincorsa, si voltava e ci tornava camminando; il finale lo riprendeva di schiena per 23-26 fotogrammi su 35.
// Misura: quanto l'eroe torna indietro, cioe' distanza fra il punto piu' lontano raggiunto e quello di fine scena. Verde: al massimo 0,3 u, e rincorsa di almeno 3 u. Rosso (__CPM_NO_G2638): almeno 0,8 u.
// [giro 3347] il rosso spegne anche il 3347: chi e' saltato ora rincorre subito e piu' a lungo, e da solo avvicina il rosso al verde.
// Meno di 100 fotogrammi: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const CASI = [['129', '0'], ['135', '1']];
const film = (gi, az, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ri2638-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: az, CPM_ESITO: 'fail', CPM_SEC: '4', CPM_OGNI: '0',
    CPM_W: '384', CPM_H: '758', CPM_FLAGS: rosso ? '__CPM_NO_G2638,__CPM_NO_G3347' : '' } });
  p.on('exit', () => { let F = []; try { F = JSON.parse(fs.readFileSync(d + '/scene.json'))[gi] || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(F); }); });
const misura = F => { const P = F.filter(q => q.ph === 'hl_result' && q.hw).map(q => q.hw); if (P.length < 100) return null; const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const lontano = P.reduce((m, q) => D(q, P[0]) > D(m, P[0]) ? q : m, P[0]); return { n: P.length, corsa: +D(lontano, P[0]).toFixed(2), torna: +D(P[P.length - 1], lontano).toFixed(2) }; };
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
for (const [gi, az] of CASI) { const [v, r] = (await Promise.all([film(gi, az, 0), film(gi, az, 1)])).map(misura); console.log(`  gi${gi} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) { no(`gi${gi}: non giudicato`); continue; }
  if (!(v.corsa >= 3 && v.torna <= 0.3)) no(`gi${gi}: corsa ${v.corsa} u, torna indietro di ${v.torna} u`); if (!(r.torna >= 0.8)) no(`gi${gi}: il rosso non cade`); }
console.log(ko ? '❌ rincorsa-2638 ROSSO' : '✅ rincorsa-2638 verde'); process.exit(ko ? 1 : 0);
