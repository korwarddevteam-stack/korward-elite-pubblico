#!/usr/bin/env node
/* [giro 3880 · PO-4107] CAMBIO DI GIOCO CON SPONDA: DOPO IL GOL LA CAMERA RESTA SU CHI HA SEGNATO, ED E' LUI CHE ESULTA.
   Il pallone va dall'eroe a un compagno, che crossa, e un secondo compagno segna. Finito il volo la camera tornava sul primo, a decine di metri, attraversando il prato vuoto, e a braccia alzate c'era lui: il marcatore restava fermo.
   Film a passo fisso (film-1700, gi181 riuscita, highlight normale, partenza fissa), un braccio verde e uno rosso (__CPM_NO_G3880). Testimoni __CPM_W1807 (uomo inquadrato) e __CPM_MAR3423 (peso delle braccia al cielo di chi ha segnato).
   salto = spostamento piu' grande, fra due fotogrammi, dell'uomo inquadrato dopo l'ingresso in rete (un uomo che corre sta sotto 0,5 u). braccia = peso piu' alto.
   Verde: salto <= 1 u e braccia >= 0,8. Rosso: salto >= 5 u e braccia <= 0,2. Meno di 100 fotogrammi dopo il gol o nessuna festa del compagno = non giudicato = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'cs3880-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: '181', CPM_CASO: process.env.CPM_CASO || '1', CPM_ESITO: 'success', CPM_SEC: '11', CPM_OGNI: '0',
    CPM_INIT: 'window.__CPM_MAR3423=[]', CPM_ARRAY: '__CPM_W1807,__CPM_MAR3423', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G3880' : '') } });
  p.on('exit', () => { let J = {}; try { J = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const W = J.__CPM_W1807 || [], F = J.__CPM_MAR3423 || [], i = W.findIndex(f => f.pa === 'in_net'), L = i < 0 ? [] : W.slice(i); let salto = 0;
    for (let k = 1; k < L.length; k++) salto = Math.max(salto, Math.hypot(L[k].mx[0] - L[k - 1].mx[0], L[k].mx[1] - L[k - 1].mx[1]));
    const r = L.length < 100 || F.length < 20 ? null : { fotogrammi: L.length, salto: +salto.toFixed(1), braccia: Math.max(...F.map(a => a[3])) }; ok(r); }); });
const [v, r] = await Promise.all([film(0), film(1)]), g = []; console.log('verde ' + JSON.stringify(v) + '\nrosso ' + JSON.stringify(r));
if (!v || !r) g.push('non giudicato'); else { if (v.salto > 1) g.push(`verde: la camera lascia chi ha segnato (${v.salto} u)`); if (v.braccia < 0.8) g.push(`verde: chi ha segnato non esulta (${v.braccia})`); if (r.salto < 5 || r.braccia > 0.2) g.push('il rosso non separa'); }
console.log(g.length ? '❌ chi-segna-3880 ROSSO: ' + g.join(' · ') : '✅ chi-segna-3880'); process.exit(g.length ? 1 : 0);
