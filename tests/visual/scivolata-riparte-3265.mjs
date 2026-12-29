#!/usr/bin/env node
/* [giro 3265 · PO-3492] VINTO IL PALLONE L'EROE RIPARTE, COI PIEDI PER TERRA. Partita vera, seme 442 hl 2, «Scivolata netta» riuscita, pallone al compagno a 10 u.
   Testimone __CPM_G3265 per fotogramma: posizione dell'eroe e quota sul prato. Misurato prima: 0 u di strada dopo la scivolata e corpo a 0,30 u da terra per 1,6 s
   (saltello del vecchio corpo procedurale). Verde: fra 0,8 e 2,6 s almeno 3 u di strada, quota massima sotto 0,02. Rosso (__CPM_NO_G3265): strada sotto 1 e quota oltre 0,2.
   Meno di 30 passi = «non giudicato» = rosso. CPM_CASI=seme:hl,… Due bracci insieme, ~2 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const CASI = (process.env.CPM_CASI || '442:2').split(',').map(x => x.split(':'));
const gira = ([seme, hl], rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr3265-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'last', CPM_OGNI: '9999', CPM_ARRAY: '__CPM_G3265', CPM_FLAGS: rosso ? '__CPM_NO_G3265' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (A.length) A = A.filter(r => r[0] === A[A.length - 1][0]);/* solo l'highlight chiesto */
    let t = 0; const F = A.map(r => [t += r[1], ...r.slice(2)]).filter(r => r[0] >= 0.8 && r[0] <= 2.6);
    fine({ n: F.length, strada: F.length ? +Math.hypot(F.at(-1)[1] - F[0][1], F.at(-1)[2] - F[0][2]).toFixed(1) : 0, quota: F.length ? Math.max(...F.map(r => r[3])) : 0 }); }); });
const g = [];
for (const c of CASI) { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]);
  console.log(`seme ${c[0]} hl ${c[1]} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 30 || r.n < 30) { g.push(`${c}: non giudicato`); continue; }
  if (v.strada < 3) g.push(`${c}: verde, ${v.strada} u di strada`); if (v.quota > 0.02) g.push(`${c}: verde, corpo a ${v.quota} u da terra`);
  if (r.strada > 1 || r.quota < 0.2) g.push(`${c}: il rosso non separa`); }
console.log(g.length ? '❌ scivolata-riparte-3265 ROSSO: ' + g.join(' · ') : "✅ scivolata-riparte-3265: l'eroe riparte coi piedi per terra"); process.exit(g.length ? 1 : 0);
