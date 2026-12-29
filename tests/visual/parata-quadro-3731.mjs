#!/usr/bin/env node
/* [giro 3731 · PO-3958] TIRO PARATO: PORTA INTERA, EROE E PALLONE NELLO STESSO QUADRO.
   Misurato (partite vere semi 401 e 403; banco, 16 tiri parati): l'eroe stava al centro esatto, un palo usciva dal bordo e il pallone restava fuori fino a fine scena.
   Misura sulla camera DISEGNATA, a passo fisso (film-1700, highlight normale, 412x915), ultimi 30 fotogrammi dell'esito, per scena: quota di fotogrammi coi due pali dentro, col pallone dentro, con l'eroe dentro;
   e quante volte la camera cambia verso mentre gira (sopra 0,3 rad/s).
   GIUDICA: verde pali >= 0,90 in ogni scena, eroe >= 0,95 in ogni scena, pallone dentro in almeno 4 scene su 6, inversioni al massimo 2 per scena · rosso (__CPM_NO_G3731) pali <= 0,30 in almeno 4 scene su 6.
   USO: node parata-quadro-3731.mjs   USCITA 0 verde · 1 rosso o non giudicato. ~60 s, due browser. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const G = ['7', '10', '12', '20', '61', '6'], TELA = 412 / (915 * 0.86);
const film = fl => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'pq3731-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: G.join(','), CPM_AZ: '0', CPM_SEME: '52', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0',
    CPM_W: '412', CPM_H: '915', CPM_INIT: "window.__CPM_FORCE_KIND='saved'", CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + fl } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok(G.map(g => { const T = (S[g] || []).filter(f => f.ph === 'hl_result' && f.c && f.dir && f.hf && f.hh), F = T.slice(-30);
      const giu = a => Math.atan2(Math.sin(a), Math.cos(a)), nx = (f, z) => { const e = giu(Math.atan2(z - f.c[2], 48.6 - f.c[0]) - Math.atan2(f.dir[1], f.dir[0])); return Math.abs(e) > 1.5 ? 9 : Math.tan(e) / (Math.tan(f.fov * Math.PI / 360) * TELA); };
      const q = fn => +(F.filter(fn).length / Math.max(1, F.length)).toFixed(2), den = p => p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
      let inv = 0, u = 0; for (let k = 1; k < T.length; k++) { const v = giu(Math.atan2(T[k].dir[1], T[k].dir[0]) - Math.atan2(T[k - 1].dir[1], T[k - 1].dir[0])) * 30; if (Math.abs(v) < 0.3 || Math.abs(v) > 20) continue; if (u && Math.sign(v) !== u) inv++; u = Math.sign(v); }
      return { g, n: F.length, pali: q(f => Math.abs(nx(f, -3.66)) <= 1 && Math.abs(nx(f, 3.66)) <= 1), palla: q(f => den(f.b)), eroe: q(f => den(f.hf) && den(f.hh)), inv }; })); }); });
const [V, R] = await Promise.all([film(''), film(',__CPM_NO_G3731')]); let ko = [];
const riga = (n, A) => console.log(n + A.map(a => `gi${a.g} pali ${a.pali} pallone ${a.palla} eroe ${a.eroe} inv ${a.inv}`).join(' · '));
riga('verde: ', V); riga('rosso: ', R);
if ([...V, ...R].some(a => a.n < 30)) ko.push('non giudicato: scena troppo corta');
else { for (const a of V) { if (a.pali < 0.9) ko.push(`gi${a.g}: porta tagliata`); if (a.eroe < 0.95) ko.push(`gi${a.g}: eroe fuori`); if (a.inv > 2) ko.push(`gi${a.g}: camera avanti e indietro`); }
  if (V.filter(a => a.palla >= 0.8).length < 4) ko.push('pallone fuori dal quadro'); if (R.filter(a => a.pali <= 0.3).length < 4) ko.push('il rosso non cade'); }
console.log(ko.length ? '❌ parata-quadro-3731: ' + ko.join(' · ') : '✅ parata-quadro-3731'); process.exit(ko.length ? 1 : 0);
