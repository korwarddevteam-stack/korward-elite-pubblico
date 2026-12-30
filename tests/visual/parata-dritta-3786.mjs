#!/usr/bin/env node
/* [giro 3786 · PO-4013] DOPO UNA PARATA LA CAMERA NON SCAPPA DI LATO PER POI TORNARE.
   Misurato (partite vere, seme 451 hl 5 e 7): all'inizio del finale lo sguardo andava tutto sull'eroe, la porta usciva per meta' dal bordo e mezzo secondo dopo rientrava.
   Misura sulla camera DISEGNATA, a passo fisso (film-1700, highlight normale, 412x915), da 0,6 s dopo l'inizio dell'esito alla fine: dove sta il palo piu' lontano dal centro (1 = bordo dello schermo).
   GIUDICA: verde mai oltre 1,00 in nessuna scena, ed eroe sempre dentro · rosso (__CPM_NO_G3786) oltre 1,05 in almeno 2 scene su 3.
   USO: node parata-dritta-3786.mjs   USCITA 0 verde · 1 rosso o non giudicato. ~30 s, due browser. CPM_CASO=2, 3… cambia la partenza dell'orologio. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const G = ['7', '10', '6'], TELA = 412 / (915 * 0.86), giu = a => Math.atan2(Math.sin(a), Math.cos(a));
const film = fl => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'pd3786-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: G.join(','), CPM_AZ: '0', CPM_SEME: '52', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_CASO: process.env.CPM_CASO || '1',
    CPM_W: '412', CPM_H: '915', CPM_INIT: "window.__CPM_FORCE_KIND='saved'", CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + fl } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok(G.map(g => { const T = (S[g] || []).filter(f => f.ph === 'hl_result' && f.c && f.dir && f.hh).slice(18);
      const nx = (f, z) => { const e = giu(Math.atan2(z - f.c[2], 48.6 - f.c[0]) - Math.atan2(f.dir[1], f.dir[0])); return Math.abs(e) > 1.5 ? 9 : Math.abs(Math.tan(e) / (Math.tan(f.fov * Math.PI / 360) * TELA)); };
      return { g, n: T.length, palo: +Math.max(0, ...T.map(f => Math.max(nx(f, -3.66), nx(f, 3.66)))).toFixed(2), eroe: +Math.max(0, ...T.map(f => Math.abs(f.hh[0]))).toFixed(2) }; })); }); });
const [V, R] = await Promise.all([film(''), film(',__CPM_NO_G3786')]), ko = [];
for (const [n, A] of [['verde', V], ['rosso', R]]) console.log(n + ': ' + A.map(a => `gi${a.g} palo ${a.palo} eroe ${a.eroe} (${a.n})`).join(' · '));
if ([...V, ...R].some(a => a.n < 90)) ko.push('non giudicato: scena troppo corta');
else { for (const a of V) { if (a.palo > 1) ko.push(`gi${a.g}: la porta esce di lato`); if (a.eroe > 0.9) ko.push(`gi${a.g}: eroe sul bordo`); } if (R.filter(a => a.palo > 1.05).length < 2) ko.push('il rosso non cade'); }
console.log(ko.length ? '❌ parata-dritta-3786: ' + ko.join(' · ') : '✅ parata-dritta-3786'); process.exit(ko.length ? 1 : 0);
