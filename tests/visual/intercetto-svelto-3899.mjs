#!/usr/bin/env node
/* GUARDIANO intercetto-svelto-3899 (giro 3899 PO-4126): passaggio intercettato, la camera va subito dal lato di chi ha preso il pallone. Partita vera (seme 503 hl 2, uno-due) a passo fisso.
   Si contano i fotogrammi di fila, dopo il tocco dell'avversario, col pallone fuori dallo schermo (fotogramma disegnato, stacchi neri esclusi; fino a 1,06 del bordo se ne vede ancora un pezzo).
   Verde: al massimo 22 di fila (misurato 17: per girare dietro l'eroe serve mezzo secondo), pallone nel quadro negli ultimi 45 e testa dell'eroe sempre dentro. Rosso (__CPM_NO_G3899): 30 o piu' (misurato 41). Scena mancante = rosso. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const INIT = "(function(){function s(){requestAnimationFrame(s);try{if(!window.__W3899)return;if(window.__CPM_PHASE()!=='hl_result')return;const g=window.__CPM_G96();if(g&&g.b)window.__W3899.push([window.__CPM_CUTLIVE()?1:0,g.b.slice(),g.hh?g.hh.slice():null]);}catch(e){}}requestAnimationFrame(s);})();";
const d = p => p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
const film = rosso => new Promise(ok => { const o = fs.mkdtempSync(path.join(os.tmpdir(), 'is3899-'));
  spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { CPM_CASO: '1', ...process.env, CPM_OUT: o, CPM_SEME: '503', CPM_POLITICA: 'dribble', CPM_RUOLO: 'Attaccante', CPM_HL: '2', CPM_W: '412', CPM_H: '915', CPM_OGNI: '9999', CPM_MAXF: '520', CPM_TETTO: '200000', CPM_INIT: INIT, CPM_ARRAY: '__W3899', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + (rosso ? ',__CPM_NO_G3899' : '') } })
    .on('exit', () => { let W = []; try { W = JSON.parse(fs.readFileSync(o + '/array.json')); } catch (e) {} fs.rmSync(o, { recursive: true, force: true });
      let c = 0, fuori = 0; for (const [cut, b] of W) { if (cut) { c = 0; continue; } c = b && b[2] < 1 && Math.abs(b[0]) <= 1.06 && Math.abs(b[1]) <= 1.02 ? 0 : c + 1; fuori = Math.max(fuori, c); }
      const F = W.slice(-45); ok({ n: W.length, fuori, fine: +(F.filter(q => d(q[1])).length / 45).toFixed(2), eroe: +(W.filter(q => q[0] || d(q[2])).length / (W.length || 1)).toFixed(2) }); }); });
const [V, R] = await Promise.all([film(0), film(1)]);
const v = V.n >= 90 && V.fuori <= 22 && V.fine >= 0.95 && V.eroe >= 0.95, r = R.n >= 90 && R.fuori >= 30;
console.log(v ? '✓' : '✗', 'verde', JSON.stringify(V)); console.log(r ? '✓' : '✗', 'rosso', JSON.stringify(R));
console.log(v && r ? '✅ intercetto-svelto-3899' : '❌ intercetto-svelto-3899 ROSSO'); process.exit(v && r ? 0 : 1);
