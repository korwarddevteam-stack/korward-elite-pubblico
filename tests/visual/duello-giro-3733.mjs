#!/usr/bin/env node
/* [giro 3733 · PO-3960] DUELLO PERSO, HIGHLIGHT NORMALE: LA CAMERA PASSA DIETRO L'EROE SENZA FRUSTATA.
   Misurato (partite vere semi 421-424): mezzo giro in 0,6 s, lo sguardo a 230-300 gradi al secondo.
   Film a passo fisso (film-1700, 412x915, azione fallita, 4 s), camera DISEGNATA. Per scena: il giro piu' veloce dello sguardo su tre fotogrammi (0,1 s di scena; gli stacchi, oltre 400 gradi/s, non contano)
   e i fotogrammi col pallone fuori dal quadro.
   GIUDICA: verde al massimo 215 gradi/s in ogni scena e pallone fuori non piu' che nel rosso (+3 fotogrammi in tutto) · rosso (__CPM_NO_G3733) sopra 225 in almeno 3 scene.
   USO: node duello-giro-3733.mjs   USCITA 0 verde · 1 rosso o non giudicato. ~50 s, due browser. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const G = (process.env.GI || '155,138,130,139,30').split(',');
const film = fl => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'dg3733-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: G.join(','), CPM_SEME: '61', CPM_CASO: '1', CPM_ESITO: 'fail', CPM_SEC: '4', CPM_OGNI: '0', CPM_W: '412', CPM_H: '915', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + fl } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok(G.map(g => { const F = (S[g] || []).filter(f => f.ph === 'hl_result' && f.c && f.dir); let v = 0, q = 0; const an = k => Math.atan2(F[k].dir[1], F[k].dir[0]), gi = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) * 57.3;
      for (let k = 6; k < F.length; k++) { let st = 0; for (let j = k - 2; j <= k; j++) if (gi(an(j), an(j - 1)) > 13.3) st = 1; const w = gi(an(k), an(k - 3)) / 0.1; if (!st && w > v) { v = w; q = k; } }
      return { g, n: F.length, v: Math.round(v), q, fuori: F.filter(f => !(f.b && f.b[2] < 1 && Math.abs(f.b[0]) <= 1 && Math.abs(f.b[1]) <= 1)).length }; })); }); });
const [V, R] = await Promise.all([film(''), film(',__CPM_NO_G3733')]); const ko = [];
const riga = (n, A) => console.log(n + A.map(a => `gi${a.g} ${a.v} gradi/s @${a.q} pallone fuori ${a.fuori}/${a.n}`).join(' · '));
riga('verde: ', V); riga('rosso: ', R);
if ([...V, ...R].some(a => a.n < 90)) ko.push('non giudicato: scena troppo corta');
else { for (const a of V) if (a.v > 215) ko.push(`gi${a.g}: la camera frusta`); const f = A => A.reduce((s, a) => s + a.fuori, 0); if (f(V) > f(R) + 3) ko.push('pallone fuori dal quadro piu\' di prima'); if (R.filter(a => a.v > 225).length < 3) ko.push('il rosso non cade'); }
console.log(ko.length ? '❌ duello-giro-3733: ' + ko.join(' · ') : '✅ duello-giro-3733'); process.exit(ko.length ? 1 : 0);
