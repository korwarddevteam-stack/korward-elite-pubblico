#!/usr/bin/env node
// [giri 3253-3254, PO-3480 e PO-3481] CHI HA IL PALLONE FRA I PIEDI LO GIOCA DA LI'. Banco a passo fisso (film-1700.mjs, 30 fotogrammi al secondo), pallone ed eroe letti dalle mesh.
// Misurato (partite vere semi 423 e 426): il pallone lasciava i piedi a 32 u/s senza un calcio, andava a un compagno e tornava; nel passaggio l'eroe era 0,4-0,6 u oltre il pallone al calcio.
// Verde: il pallone parte una volta sola entro 0,6 s (gi25) e al calcio l'eroe e' al massimo 0,25 u oltre. Rosso: gi25 senza il 3254 il pallone va indietro, gi105 senza il 3253 l'eroe e' oltre 0,35 u.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = (gi, az, es, flags) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'pp3253-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: az, CPM_ESITO: es, CPM_SEC: '1.8', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: flags } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const F = (S[gi] || []).filter(f => f.ph === 'hl_result' && f.bw && f.hw); if (F.length < 30) return ok(null);
    const v = i => Math.hypot(F[i].bw[0] - F[i - 1].bw[0], F[i].bw[2] - F[i - 1].bw[2]) * 30; let k = 1; while (k < F.length && v(k) < 6) k++; if (k > F.length - 6) return ok({ n: F.length, via: null });
    const a = F[k - 1], b = F[k + 4], x = b.bw[0] - a.bw[0], z = b.bw[2] - a.bw[2], l = Math.hypot(x, z) || 1, hz = a.hw.length > 2 ? a.hw[2] : a.hw[1];
    ok({ n: F.length, via: +(k / 30).toFixed(2), oltre: +(((a.hw[0] - a.bw[0]) * x + (hz - a.bw[2]) * z) / l).toFixed(2), indietro: +(F[0].bw[0] - Math.min(...F.map(f => f.bw[0]))).toFixed(1) }); }); });
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const [v25, r25] = await Promise.all([film('25', '0', 'fail', ''), film('25', '0', 'fail', '__CPM_NO_G3254')]), [v105, r105] = await Promise.all([film('105', '2', 'success', ''), film('105', '2', 'success', '__CPM_NO_G3295,__CPM_NO_G3253')]);
for (const [g, v, r] of [['25', v25, r25], ['105', v105, r105]]) { console.log(`  gi${g} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r || v.via == null || r.via == null) { no(`gi${g}: non giudicato`); continue; }
  if (!(v.via <= 0.6)) no(`gi${g}: il pallone parte a ${v.via} s`); if (!(v.oltre <= 0.25)) no(`gi${g}: eroe ${v.oltre} u oltre il pallone`); if (!(v.indietro < 1)) no(`gi${g}: il pallone va indietro di ${v.indietro} u`);
  if (g === '25' ? !(r.indietro > 4) : !(r.oltre >= 0.35)) no(`gi${g}: il rosso non cade`); }
console.log(ko ? '❌ passaggio-piedi-3253 ROSSO' : '✅ passaggio-piedi-3253 verde'); process.exit(ko ? 1 : 0);
