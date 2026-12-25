// [giro 1703 PO-1930] LA CAMERA CHIUDE SUL TIRO DELL'EROE. Partite vere filmate a passo fisso (film-1700.mjs, corpi accesi, 412 px): due gol e una parata.
// Misura (registro __CPM_G1703W, camera disegnata, dal contatto alla fine del volo): larghezza della porta e altezza dell'eroe in quote del quadro.
// Verde: nella seconda meta' del volo eroe, pallone e pali dentro il quadro in ogni fotogramma, porta larga almeno 1,2 volte il rosso, freccia spenta.
// «tiro da vicino»: li' la porta riempie gia' il quadro ma la regia taglia un palo: il verde deve averli tutti dentro, il rosso no.
// Rosso (__CPM_NO_G1703): la regia di prima (nessuna chiusura, freccia accesa).
// [giro 2493] il 2253 (scene distribuite nella partita) spento nei DUE bracci: col 2253 acceso il quinto highlight del seme 2 e' un'altra scena, dove il rosso non taglia nessun palo. Soglie invariate.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const CASI = [['gol', 2, 1, 'success'], ['tiro da vicino', 2, 5, 'success'], ['tiro fallito', 2, 1, 'fail']];
const film = (c, rosso) => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'volo1703-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: c[1], CPM_HL: c[2], CPM_ESITO: c[3],
    CPM_TOD: 'night', CPM_OGNI: 50, CPM_ARRAY: '__CPM_G1703W', CPM_FLAGS: '__CPM_NO_G2253' + (rosso ? ',__CPM_NO_G1703' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); if (!Array.isArray(A)) A = A.__CPM_G1703W || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const u = A[A.length - 1], R = A.filter(q => u && q.k === u.k && q.t >= u.d / 2), med = k => { const s = R.map(q => +q[k]).sort((a, b) => a - b); return s[s.length >> 1]; };
    ok({ c: c[0], n: R.length, porta: med('porta'), eroe: med('eroe'), fuori: R.filter(q => !(q.pd && q.ed && q.bd)).length, freccia: R.filter(q => q.fr).length, w: med('w') }); });
});
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
for (const c of CASI) {
  const v = await film(c, false), r = await film(c, true);
  console.log(`  verde ${JSON.stringify(v)}\n  rosso ${JSON.stringify(r)}`);
  if (v.n < 5 || r.n < 5) { no('non giudicato: tiro non volato (' + c[0] + ')'); continue; }
  if (v.fuori) no(`${c[0]}: ${v.fuori} fotogrammi con eroe, pallone o porta fuori`);
  if (c[0] === 'tiro da vicino' ? !(r.fuori > 0) : !(v.porta >= 1.2 * r.porta)) no(`${c[0]}: porta ${v.porta} contro ${r.porta}`);
  if (v.freccia) no(c[0] + ': freccia accesa'); if (r.w || !r.freccia) no(c[0] + ': il rosso non cade');
}
console.log(ko ? '❌ volo-1703 ROSSO' : '✅ volo-1703 verde');
process.exit(ko ? 1 : 0);
