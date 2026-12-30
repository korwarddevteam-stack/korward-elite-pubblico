#!/usr/bin/env node
/* GUARDIANO intercetto-testa-3901 (giro 3901 PO-4128): passaggio di testa a centrocampo intercettato, si vede chi se ne va col pallone. Banco a passo fisso (film-1700, gi108 k0 «Colpo di testa», esito imposto «intercepted»).
   Misura sugli ultimi 30 fotogrammi: quota col pallone nello schermo e quota con la testa dell'eroe nello schermo.
   Verde: pallone almeno 0,8 (misurato 0,87: i primi 4 fotogrammi sta ancora rientrando), eroe almeno 0,9 (1). Rosso (__CPM_NO_G3901): pallone al massimo 0,3 (misurato 0). Meno di 60 fotogrammi = non giudicato = rosso. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const d = p => !!p && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
const film = rosso => new Promise(ok => { const o = fs.mkdtempSync(path.join(os.tmpdir(), 'it3901-'));
  spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { CPM_CASO: '1', ...process.env, CPM_OUT: o, CPM_GI: '108', CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '2.8', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_INIT: "window.__CPM_FORCE_KIND='intercepted'", CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + (rosso ? ',__CPM_NO_G3901' : '') } })
    .on('exit', () => { let T = []; try { T = (JSON.parse(fs.readFileSync(o + '/scene.json'))['108'] || []).filter(q => q.ph === 'hl_result' && q.hh); } catch (e) {} fs.rmSync(o, { recursive: true, force: true });
      const F = T.slice(-30), q = f => +(F.filter(f).length / 30).toFixed(2); ok({ n: T.length, pallone: q(x => d(x.b)), eroe: q(x => d(x.hh)) }); }); });
const [V, R] = await Promise.all([film(0), film(1)]);
const v = V.n >= 60 && V.pallone >= 0.8 && V.eroe >= 0.9, r = R.n >= 60 && R.pallone <= 0.3;
console.log(v ? '✓' : '✗', 'verde', JSON.stringify(V)); console.log(r ? '✓' : '✗', 'rosso', JSON.stringify(R));
console.log(v && r ? '✅ intercetto-testa-3901' : '❌ intercetto-testa-3901 ROSSO'); process.exit(v && r ? 0 : 1);
