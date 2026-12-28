#!/usr/bin/env node
/* GUARDIANO scivolata-1497 — giro 1497, PO-1724.
   Sul tiro dell'eroe il difensore della reazione di reparto (7.519, gesto «tackle» del canale _mateFx) prendeva la mira latchata del 7.517, che punta la porta: scivolava con le
   spalle al pallone (141 gradi al contatto). Ora la mira e' il punto della linea di tiro piu' vicino a lui, o l'eroe se ci sta sopra (src/12, prima di _fin415).
   Testimone __CPM_G1497 {chiave: {chi, a0 (angolo corpo-mira al primo fotogramma), amax, amed (dopo 0,3 s di gesto), n, gesto}}.
   [giro 3302] Tiri del catalogo forzati (film-1700, gi4, gi9, gi65, tiro sbagliato): prima era la partita vera seme 119, dove la scivolata non capita piu' (non giudicato).
   VERDE: ogni scivolata giudicata (n >= 3) ha amed <= 35 gradi (misurato 1-3). ROSSO (__CPM_NO_G1497): almeno una ha amed >= 90 (misurato 61-141). Meno di 2 scene giudicate = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'sf-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '1', CPM_GI: '4,9,65', CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0',
    CPM_W: '384', CPM_H: '600', CPM_DSF: '0.4', CPM_ARRAY: '__Z', CPM_INIT: 'window.__CPM_REC1497=1;window.__Z=[];setInterval(()=>{window.__Z[0]=window.__CPM_G1497||null},100)', CPM_FLAGS: rosso ? '__CPM_NO_G1497' : '' } });
  p.on('exit', () => { let W = {}; try { W = JSON.parse(fs.readFileSync(d + '/array.json'))[0] || {}; } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(Object.values(W).filter(e => e.n >= 3 && e.amed != null)); }); });
const [V, R] = await Promise.all([braccio(false), braccio(true)]), N = 3;
const okV = V.length >= 2 && V.every(e => e.amed <= 35), okR = R.length >= 2 && R.some(e => e.amed >= 90);
console.log(`${okV ? '✓' : '✗'} verde: angolo della scivolata (gradi) ${V.map(e => e.amed).join(' · ') || 'niente'} (${V.length} scene su ${N})\n${okR ? '✓' : '✗'} rosso: angolo della scivolata (gradi) ${R.map(e => e.amed).join(' · ') || 'niente'} (${R.length} scene su ${N})`);
console.log(okV && okR ? '✅ scivolata-1497 VERDE (verde col verde, rosso col rosso)' : '❌ scivolata-1497 ROSSO'); process.exit(okV && okR ? 0 : 1);
