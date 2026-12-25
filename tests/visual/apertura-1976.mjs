// [giro 1976 PO-2203] L'HIGHLIGHT SI APRE SULL'EROE DA VICINO. Scene forzate a passo fisso (film-1700.mjs con CPM_GI, corpi accesi, 384x758), camera DISEGNATA.
// Verde: nella presentazione (0,1-0,7 s: dal giro 2178 il primo piano dura meno di un secondo) l'eroe e' intero, alto almeno il 38% del quadro e mai coperto per piu' di 0,2 s; a 1,9 s la camera e' gia' quella della regia
//        (peso 0); con un tocco anticipato (presentazione di 0,6 s) la camera torna alla regia entro 0,4 s. Rosso (__CPM_NO_G1976): eroe sotto il 20% (misurato 4-8%;
// sulla rimessa gi83 la regia era gia' piu' vicina, 28%: per questo non sta fra le scene del rosso).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SCENE = ['0', '6', '13', '31', '52', '138'];
const film = (flags) => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ap1976-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: SCENE.join(','), CPM_AZ: 0, CPM_OGNI: 0, CPM_SEC: 3.5,
    CPM_W: 384, CPM_H: 758, CPM_ARRAY: '__CPM_W1976', CPM_FLAGS: flags } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const K = []; for (const q of S || []) { const u = K[K.length - 1]; if (!u || u[0].k !== q.k) K.push([q]); else u.push(q); } ok(K); });
});
const med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
const alt = q => (q.h[1] - q.f[1]) / 2, intero = q => q.f[2] && q.h[2] && [q.f, q.h].every(p => Math.abs(p[0]) <= 0.95 && Math.abs(p[1]) <= 0.95);
let ko = 0, rossi = 0; const no = m => { console.log('✗ ' + m); ko++; };
const [V, R, T] = await Promise.all([film('__CPM_FORCE_INTRO_MS=2500'), film('__CPM_FORCE_INTRO_MS=2500,__CPM_NO_G1976'), film('__CPM_FORCE_INTRO_MS=600')]);
SCENE.forEach((gi, i) => {
  const f = (V[i] || []).filter(q => q.t >= 0.1 && q.t <= 0.7), r = (R[i] || []).filter(q => q.t >= 0.1 && q.t <= 0.7), t = T[i] || [];
  if (f.length < 15 || r.length < 15 || t.length < 10) return no(`gi${gi}: non giudicato (${f.length}/${r.length}/${t.length} fotogrammi)`);
  const h = med(f.map(alt)), hr = med(r.map(alt)), fuori = f.filter(q => !intero(q)).length, cop = f.filter(q => q.cop > 0.3).length, fine = (V[i].filter(q => q.t >= 1.9)[0] || {}).w;
  const c = t.findIndex(q => q.ph !== 'hl_intro'), rit = c < 0 ? null : +(t[t.length - 1].t - t[c].t).toFixed(2), wT = t[t.length - 1].w;
  console.log(`  gi${gi} altezza eroe: verde ${(h * 100).toFixed(0)}% · rosso ${(hr * 100).toFixed(0)}% · fuori ${fuori} · coperto ${cop} · peso a 1,9 s ${fine} · tocco: ritorno in ${rit} s (peso ${wT})`);
  if (h < 0.38) no(`gi${gi}: eroe alto solo ${(h * 100).toFixed(0)}%`); if (fuori) no(`gi${gi}: eroe tagliato per ${fuori} fotogrammi`); if (cop > 6) no(`gi${gi}: eroe coperto per ${cop} fotogrammi`);
  if (!(fine <= 0.005)) no(`gi${gi}: a 1,9 s la camera non e' tornata alla regia`); if (rit == null || rit > 0.4 || wT > 0.1) no(`gi${gi}: dopo il tocco la camera non torna in tempo`);
  if (hr < 0.2) rossi++;
});
if (rossi < SCENE.length) no(`il rosso cade solo su ${rossi} scene`);
console.log(ko ? '❌ apertura-1976 ROSSO' : '✅ apertura-1976 verde');
process.exit(ko ? 1 : 0);
