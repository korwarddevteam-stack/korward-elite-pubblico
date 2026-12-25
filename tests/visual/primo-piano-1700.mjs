// [giro 1700 PO-1927] L'EROE CHE ESULTA IN PRIMO PIANO. Gol di partita vera filmati a passo fisso (film-1700.mjs, corpi accesi, 412 px).
// Tre esultanze imposte: braccia al cielo (gol normale), corsa sotto la curva (gol normale), scivolata con l'abbraccio (gol decisivo).
// Misura sulla camera DISEGNATA, da 1,4 s dopo l'inizio dell'esultanza: altezza apparente dell'eroe, scarto dal centro, quota camera, freccia.
// Verde: mediana dell'altezza >= 0,30; eroe entro 0,6 del semiquadro nel 90% dei fotogrammi; camera sotto 1,9 u di mediana; freccia e targhette mai.
// Rosso (__CPM_NO_G1700): altezza mediana sotto 0,25 in almeno 2 esultanze su 3.
// [giro 2275] il giro 2253 distribuisce diversamente le scene dell'eroe: qui e' spento nei due bracci, cosi' il seme ritrova la stessa azione.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const CASI = [['arms_up', 0, 1], ['run_to_crowd', 1, 1], ['knee_slide', 3, 2]];
const med = a => { const b = [...a].sort((x, y) => x - y); return b.length ? b[b.length >> 1] : null; };
const film = (c, rosso) => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'pp1700-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: c[2], CPM_HL: 1, CPM_ESITO: 'success',
    CPM_TOD: 'night', CPM_OGNI: 100000, CPM_CEL: c[0], CPM_HEAT: c[1], CPM_ARRAY: '__CPM_G1700W', CPM_FLAGS: '__CPM_NO_G2253' + (rosso ? ',__CPM_NO_G1700' : '') } });
  p.on('exit', () => { let W = []; try { W = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const f = W.filter(q => q.t >= 1.4 && q.z);
    ok({ c: c[0], n: f.length, h: med(f.map(q => q.h)), cen: f.length ? f.filter(q => Math.abs(q.x) <= 0.6).length / f.length : 0, cy: med(f.map(q => q.cy)), segni: f.filter(q => q.fr || q.tg).length }); });
});
let ko = 0;
for (const rosso of [false, true]) {
  const R = []; for (const c of CASI) { let r = await film(c, rosso); if (r.n < 15) { console.log('  ripetuto (meno di 15 fotogrammi):', c[0]); r = await film(c, rosso); } R.push(r); }
  for (const r of R) console.log(`  ${rosso ? 'rosso' : 'verde'} ${r.c}: ${r.n} fotogrammi, altezza ${r.h}, centrato ${(r.cen * 100).toFixed(0)}%, camera a ${r.cy} u, freccia o targhette in ${r.segni}`);
  if (R.some(r => r.n < 15)) { console.log('✗ non giudicato: pochi fotogrammi'); ko++; }
  else if (!rosso) { for (const r of R) if (!(r.h >= 0.30 && r.cen >= 0.9 && r.cy <= 1.9 && r.segni === 0)) { console.log('✗ verde ' + r.c); ko++; } }
  else if (R.filter(r => r.h < 0.25).length < 2) { console.log('✗ il rosso non cade'); ko++; }
}
console.log(ko ? '❌ primo-piano-1700 ROSSO' : '✅ primo-piano-1700 verde');
process.exit(ko ? 1 : 0);
