// [giro 1806 PO-2033] NESSUNO DAVANTI ALL'OBIETTIVO NEL PRIMO PIANO DELL'ESULTANZA. Scene forzate a passo fisso (film-1700.mjs, corpi accesi, 412 px, esito gol, 9 s): sei gol di fila sulla stessa partita,
// lo stesso ordine nei due bracci (le posizioni di partenza dipendono dalla scena prima). In ogni fotogramma del primo piano, quota di 15 punti dell'eroe coperta da un altro corpo disegnato (cilindro 0,34 u, alto 1,85).
// Dal giro 1978 il passaggio si provoca (__CPM_OST1806: un avversario attraversa la vista a ogni gol), prima il rosso dipendeva dal caso. Verde: fotogrammi coperti almeno per il 30% <= 4% del totale (misurato 1,6-2%). Rosso (__CPM_NO_G1806): >= 7% (misurato 10-12%).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
// [giro 3433] gi82 non da' piu' il primo piano dell'eroe (0 fotogrammi nei due bracci): al suo posto gi45, gi88 e gi0, in coda. Con piu' scene il rosso misura 7-8%, a pari del vecchio limite del 7%:
// ora il rosso deve violare la regola del verde (oltre il 4%, con un margine: 5,5%) e valere almeno 3 volte il verde. Il limite del verde non cambia. Verde misurato 1,2-1,3%.
const SCENE = ['76', '80', '109', '117', '142', '45', '88', '0'];
const film = (gi, rosso) => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'fl1806-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: 0,
    CPM_ESITO: 'success', CPM_OGNI: 0, CPM_SEC: '9', CPM_FLAGS: '__CPM_VG1977=0,__CPM_NO_G2204,__CPM_OST1806' + (rosso ? ',__CPM_NO_G1806,__CPM_NO_G3472' : '') /* [giro 3942] il corridoio della camera (3472) oggi scosta anche il passante provocato: nel rosso e' spento */ /* giro 1977: ripresa fissa, qui si giudica solo il corridoio; giro 2204: spento nei due bracci, scavalca dall'alto il passante provocato e da solo dimezza il rosso */ } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); });
});
const dentro = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
const coperta = (c, h, corpi) => { const dx0 = h[0] - c[0], dz0 = h[1] - c[2], d0 = Math.hypot(dx0, dz0) || 1, ux = -dz0 / d0, uz = dx0 / d0; let n = 0;
  for (const q of [-1, 0, 1]) { const dx = h[0] + ux * 0.22 * q - c[0], dz = h[1] + uz * 0.22 * q - c[2], dd = dx * dx + dz * dz;
    for (let k = 0; k < 5; k++) { const py = 0.15 + k * 0.39;
      if (corpi.some(b => { const s = ((b[0] - c[0]) * dx + (b[1] - c[2]) * dz) / dd; if (s <= 0 || s >= 1 - 0.25 / Math.sqrt(dd) || Math.hypot(c[0] + dx * s - b[0], c[2] + dz * s - b[1]) > 0.34) return false; const y = c[1] + (py - c[1]) * s; return y > 0 && y < 1.85; })) n++; } }
  return n / 15; };
const misura = D => { let n = 0, cop = 0; const per = {}; for (const gi of SCENE) { const P = (D[gi] || []).filter(f => f.pp && f.hw && f.corpi); let c = 0; for (const f of P) if (coperta(f.c, [f.hw[0], f.hw[f.hw.length - 1]], f.corpi.filter(b => b[2] !== 'E')) >= 0.3) c++; per['gi' + gi] = c + '/' + P.length; n += P.length; cop += c; } return { n, cop, quota: n ? +(cop / n).toFixed(3) : null, per }; };
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const [V, R] = (await Promise.all([film(SCENE.join(','), false), film(SCENE.join(','), true)])).map(misura);
console.log('  verde ' + JSON.stringify(V)); console.log('  rosso ' + JSON.stringify(R));
if (V.n < 600 || R.n < 600) no('non giudicato: troppo pochi fotogrammi di primo piano');
else { if (V.quota > 0.04) no(`eroe coperto nel ${(V.quota * 100).toFixed(1)}% del primo piano`); if (R.quota < 0.055 || R.quota < 3 * V.quota) no('il rosso non cade');
  for (const D of [V, R]) for (const g in D.per) if (+D.per[g].split('/')[1] < 60) no('non giudicato: ' + g + ' senza primo piano'); }
console.log(ko ? '❌ festa-libera-1806 ROSSO' : '✅ festa-libera-1806 verde');
process.exit(ko ? 1 : 0);
