#!/usr/bin/env node
// [giro 2086 PO-2313] ESULTANZA A RIDOSSO DELLA LINEA DI FONDO: la camera tiene la distanza. Il limite del campo schiacciava la camera a 2 u dall'eroe e la testa usciva dal quadro.
// [giro 3136] prima si giocava il seme 31 (gol a x 46,8); dopo i giri 2749 e 2762 si tira da piu' lontano e quel seme esulta a x 39: su 17 semi nessun gol oltre x 38.
// Ora il caso si provoca: scene del catalogo 0 e 9 riuscite (film-1700, corpi accesi, 384x758) e, nel primo piano dell'esultanza, eroe tenuto a x >= 46,8.
// Testimone __CPM_G96 (fotogramma disegnato), solo nel primo piano (pp), tolti i primi 32 fotogrammi (arrivo della camera). Misurato: verde 4,1 u, rosso (__CPM_NO_G2086) 2,2-2,4.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = [0, 9], TIENI = `(function(){function st(){requestAnimationFrame(st);try{if(window.__CPM_PHASE()!=='hl_result')return;const g=window.__CPM_G96&&window.__CPM_G96();if(!g||!g.pp)return;
  const h=window.__CPM_AV1029().find(a=>a&&a.proc&&a.proc._isHero);if(h&&h.proc.position.x<46.8)h.proc.position.x=46.8;}catch(e){}}requestAnimationFrame(st);})();`;
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'te2086-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '1', CPM_GI: GI.join(','), CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '8', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.5', CPM_INIT: TIENI, CPM_FLAGS: rosso ? '__CPM_NO_G2086' : '' } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok(GI.map(gi => { const v = (S[gi] || []).filter(g => g.pp && g.hw && g.hw[0] > 45).slice(32); return v.length < 60 ? null : { gi, n: v.length, minima: +Math.min(...v.map(g => Math.hypot(g.c[0] - g.hw[0], g.c[2] - g.hw[1]))).toFixed(2) }; })); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.every(x => x && x.minima >= 3.4), okR = R.every(x => x && x.minima <= 2.6);
console.log((okV ? '✓' : '✗') + ' verde, distanza minima della camera ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ testa-2086 verde' : '❌ testa-2086 ROSSO')); process.exit(okV && okR ? 0 : 1);
