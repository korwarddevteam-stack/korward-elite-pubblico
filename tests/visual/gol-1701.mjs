// [giri 1701-1702 PO-1928/1929] IL MOMENTO DEL GOL. Gol di partita vera filmati a passo fisso (film-1700.mjs, corpi accesi, 412 px), uno per tempo:
// alla ripresa lo stadio gira di 180 gradi e la rete dell'attacco e' l'altra.
// Verde 1701: la rete si piega (massimo meno minimo >= 0,3 e <= 1,1 u), il pallone la spinge oltre 49,6 e torna dentro la porta (48,8-49,6, a terra);
//             scia viva e almeno 15 zolle al calcio.
// Verde 1702: nessun velo bianco sul gol, luce sul prato <= 0,5, almeno 100 lampi e i coriandoli di carta.
// Rosso (__CPM_NO_G1701 + __CPM_NO_G1702): rete rigida (piega 0), pallone mai a 49,4, velo bianco presente, luce sopra 2.
// [giro 2275] il giro 2253 distribuisce diversamente le scene dell'eroe: qui e' spento nei due bracci, cosi' il seme ritrova la stessa azione.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const CASI = [['primo tempo', 2, 1], ['secondo tempo', 2, 5]];
const film = (c, rosso) => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'gol1701-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: c[1], CPM_HL: c[2], CPM_ESITO: 'success',
    CPM_TOD: 'night', CPM_OGNI: 2, CPM_LEGGI: '__CPM_FX1701', CPM_ARRAY: '__CPM_G1701W,__CPM_G1702A', CPM_FLAGS: '__CPM_NO_G2253' + (rosso ? ',__CPM_NO_G1701,__CPM_NO_G1702' : '') } });
  p.on('exit', () => { let A = {}, I = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); I = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const R = A.__CPM_G1701W || [], B = A.__CPM_G1702A || [], F = I.map(q => q.v.__CPM_FX1701 || {}), mx = (L, k) => L.reduce((m, q) => Math.max(m, +q[k] || 0), 0), u = R[R.length - 1] || {};
    ok({ c: c[0], n: R.length, m: B.length, half: u.half, piega: mx(R, 'piega'), fondo: mx(R, 'bx'), fx: u.bx, fy: u.by, scia: mx(F, 'scia'), zolle: mx(F, 'zolle'), velo: mx(B, 'velo'), luce: mx(B, 'luce'), lampi: mx(B, 'lampi'), carta: mx(B, 'carta') }); });
});
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
for (const rosso of [false, true]) for (const c of CASI) {
  const r = await film(c, rosso); console.log(`  ${rosso ? 'rosso' : 'verde'} ${JSON.stringify(r)}`);
  if (r.n < 10 || r.m < 10) { no('non giudicato: il gol non e\' passato dalla rete (' + r.c + ')'); continue; }
  if (!rosso) {
    if (c[2] > 1 && r.half !== 2) no('il secondo caso non e\' nella ripresa');
    if (!(r.piega >= 0.3 && r.piega <= 1.1)) no('rete: piega ' + r.piega); if (!(r.fondo >= 49.6 && r.fx >= 48.8 && r.fx <= 49.6 && r.fy <= 0.5)) no('pallone in rete');
    if (!(r.scia >= 3)) no('scia'); if (!(r.zolle >= 15)) no('zolle'); if (r.velo) no('velo bianco sul gol'); if (r.luce > 0.5) no('luce sul prato'); if (r.lampi < 100 || r.carta < 50) no('lampi o coriandoli');
  } else if (!(r.piega === 0 && r.fondo < 49.4 && r.velo === 1 && r.luce > 2)) no('il rosso non cade (' + r.c + ')');
}
console.log(ko ? '❌ gol-1701 ROSSO' : '✅ gol-1701 verde');
process.exit(ko ? 1 : 0);
