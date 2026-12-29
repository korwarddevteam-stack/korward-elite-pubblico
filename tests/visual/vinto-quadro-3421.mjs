#!/usr/bin/env node
/* [giro 3421 · PO-3648] CONTRASTO VINTO E PALLONE CHE SCHIZZA VIA: L'EROE NON STA SUL BORDO COL PRATO VUOTO AL CENTRO.
   Lo sguardo si metteva a meta' fra eroe e pallone anche quando i due non ci stavano nello schermo: eroe schiacciato sul bordo e pallone fuori lo stesso.
   Banco (film-1700 a passo fisso), gi138 riuscita. Testimone __CPM_NDC3421: busto dell'eroe sul fotogramma DISEGNATO (regola 241).
   bordo = secondi con l'eroe oltre 0,6 del semiquadro, nel finale «dietro l'eroe» (g06). Verde <= 0,4 s, rosso (__CPM_NO_G3421) >= 0,9 s.
   La scena ha due versioni secondo il carico (il pallone puo' restare al piede): se il finale g06 non scatta si ripete, al massimo 4 volte a braccio; mai scattato = non giudicato = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'vq3421-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: '138', CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '5', CPM_OGNI: '900', CPM_W: '206', CPM_H: '458', CPM_TOD: 'night',
    CPM_ARRAY: '__CPM_NDC3421', CPM_INIT: 'window.__CPM_NDC3421=[]', CPM_FLAGS: '__CPM_CINE=1' + (rosso ? ',__CPM_NO_G3421=1,__CPM_NO_G3640=1'/* il 3640 copre da solo il difetto */ : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const F = A.filter(a => a[4] && a[5]); let bordo = 0; for (let i = 1; i < F.length; i++) { const dt = F[i][0] - F[i - 1][0]; if (Math.abs(F[i][1]) > 0.6 && dt < 0.2) bordo += dt; }
    ok({ n: F.length, lontano: Math.max(0, ...F.map(f => f[6])), bordo: +bordo.toFixed(2) }); }); });
const braccio = async rosso => { for (let i = 0; i < 4; i++) { const r = await film(rosso); console.log(`${rosso ? 'rosso' : 'verde'} ${JSON.stringify(r)}`); if (r.n >= 40 && r.lontano >= 5) return r; } return null; };
const [v, r] = await Promise.all([braccio(0), braccio(1)]), g = [];
if (!v || !r) g.push('non giudicato: il pallone non e\' mai schizzato via');
else { if (v.bordo > 0.4) g.push(`verde: eroe sul bordo ${v.bordo} s`); if (r.bordo < 0.9) g.push(`il rosso non separa: ${r.bordo} s`); }
console.log(g.length ? '❌ vinto-quadro-3421 ROSSO: ' + g.join(' · ') : '✅ vinto-quadro-3421: contrasto vinto, l\'eroe resta nel quadro'); process.exit(g.length ? 1 : 0);
