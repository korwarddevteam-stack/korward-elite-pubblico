// [giro 1977 PO-2204] UN'INQUADRATURA DIVERSA A OGNI GOL. Cinque gol dell'eroe nella stessa partita (banco, passo fisso, corpi accesi, 384x758), sempre la stessa
// esultanza a braccia alzate: camera DISEGNATA da 1,2 s dopo l'inizio dell'esultanza.
// Verde: riprese 0,1,2,3,0 nell'ordine; 1 = camera bassa (fine <= 0,75 u); 2 = arretra (altezza dell'eroe che scende di almeno il 15%); 3 = gira attorno (almeno 0,45 rad);
//        l'eroe sempre leggibile e intero (altezza fra 0,28 e 0,75 in ogni fotogramma) e al centro.
// [giro 3301] Si misura da 1,35 s (prima 1,2): a 1,2 la camera sta ancora arrivando sull eroe (gi72: altezza 0,26 a 1,0 s, 0,30 a 1,06, poi sale).
// Rosso (__CPM_NO_G1977): una ripresa sola, mai bassa e mai che arretra. (Il rientro dopo lo stacco nero, altezza sotto 0,28, oggi e' coperto da un'altra regola: 0,280-0,345 anche nel rosso.)
import { spawn } from 'node:child_process';
// [giro 3942] Nel rosso, sul gol dopo la volee (gi55), lo stacco nero arriva a 1,68 s e la camera rientra di colpo (altezza 0,45 -> 0,21 -> 0,64 in 5 fotogrammi: e' il rientro che il 1977 toglie nel verde):
// «mai che arretra» si giudica da un terzo di secondo dopo quello stacco (calaDopo). Il verde resta com'era.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = [1, 11, 55, 61, 72], ATTESE = [0, 1, 2, 3, 0], d5 = a => Math.abs(Math.atan2(Math.sin(a), Math.cos(a)));
const film = rosso => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'gd1977-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: GI.join(','), CPM_ESITO: 'success', CPM_TOD: 'night',
    CPM_OGNI: 0, CPM_SEC: 6.5, CPM_CEL: 'arms_up', CPM_HEAT: 0, CPM_W: 384, CPM_H: 758, CPM_ARRAY: '__CPM_G1700W', CPM_FLAGS: rosso ? '__CPM_NO_G1977' : '' } });
  p.on('exit', () => { let W = []; try { W = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const S = {}; for (const q of W) if (q.t >= 1.35 && q.z && q.v != null) (S[q.sk] = S[q.sk] || []).push(q);
    ok(Object.values(S).map(f => { const u = f[f.length - 1], h = f.map(q => q.h); let giro = 0; for (const q of f) giro = Math.max(giro, d5(u.az - q.az));
      return { n: f.length, v: u.v, cy: u.cy, min: Math.min(...h), max: Math.max(...h), cala: 1 - u.h / Math.max(...h), calaDopo: 1 - u.h / Math.max(...h.slice(h.reduce((c, x, i) => i && Math.abs(x - h[i - 1]) > 0.15 ? i + 10 : c, 0)).concat(u.h)), giro, x: Math.max(...f.map(q => Math.abs(q.x))) }; })); });
});
const [V, R] = await Promise.all([film(false), film(true)]); let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
for (const [nome, L] of [['verde', V], ['rosso', R]]) L.forEach((r, i) => console.log(`  ${nome} gol ${i + 1} (gi${GI[i]}): ripresa ${r.v}, ${r.n} fotogrammi, altezza ${r.min}-${r.max}, camera a ${r.cy} u, arretra ${(r.cala * 100).toFixed(0)}%, gira ${r.giro.toFixed(2)} rad`));
if (V.length !== GI.length || R.length !== GI.length || [...V, ...R].some(r => r.n < 15)) no('non giudicato: mancano gol o fotogrammi');
else {
  if (V.map(r => r.v).join() !== ATTESE.join()) no('riprese ' + V.map(r => r.v).join() + ' invece di ' + ATTESE.join());
  V.forEach((r, i) => { if (r.min < 0.28 || r.max > 0.75 || r.x > 0.3) no(`gol ${i + 1}: eroe troppo piccolo, troppo grande o fuori centro`); });
  if (!(V[1].cy <= 0.75)) no('la ripresa da terra non e\' bassa'); if (!(V[2].cala >= 0.15)) no('la terza ripresa non arretra'); if (!(V[3].giro >= 0.45)) no('la quarta non gira');
  if (new Set(R.map(r => r.v)).size !== 1 || R.some(r => r.cy <= 0.75 || r.calaDopo >= 0.15)) no('il rosso non cade');
}
console.log(ko ? '❌ gol-diversi-1977 ROSSO' : '✅ gol-diversi-1977 verde');
process.exit(ko ? 1 : 0);
