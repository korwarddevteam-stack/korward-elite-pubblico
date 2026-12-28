#!/usr/bin/env node
/* [giro 3422 · PO-3649] «CHIUSURA IMMEDIATA» PERSA: L'AVVERSARIO RIPARTE MENTRE L'EROE SI ALLUNGA.
   Pallone e avversario aspettavano un tocco del piede che non arrivava mai: fermi fino alla fine della clip, mezzo secondo a gesto gia' finito.
   Partite vere a passo fisso (film-1700, semi 491 e 492, momento 2). Testimone __CPM_G605: `w` = secondi di attesa del pallone oltre la partenza prevista, `via` = perche' e' partito.
   Verde <= 0,35 s, rosso (__CPM_NO_G3422) >= 0,55 s. Scena senza attesa del piede = non giudicata; ne deve restare almeno una per braccio. */
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const film = (seme, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ps3422-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: seme, CPM_HL: '2', CPM_POLITICA: '7', CPM_OGNI: '9999', CPM_W: '206', CPM_H: '400', CPM_TETTO: '200000',
    CPM_ARRAY: '__CPM_G605', CPM_INIT: 'window.__CPM_G605=[]', CPM_FLAGS: '__CPM_REC=1' + (rosso ? ',__CPM_NO_G3422=1' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const r = A[A.length - 1] || null; console.log(`${rosso ? 'rosso' : 'verde'} ${seme} ${JSON.stringify(r)}`); ok(r); }); });
const g = [], due = async seme => { const [v, r] = await Promise.all([film(seme, 0), film(seme, 1)]); return { v, r }; };
const T = [await due('491'), await due('492')], V = T.map(t => t.v).filter(Boolean), R = T.map(t => t.r).filter(Boolean);
if (!V.length || !R.length) g.push('non giudicato: nessuna scena con l\'attesa del piede');
else { for (const v of V) if (v.w > 0.35) g.push(`verde: pallone fermo altri ${v.w} s`); if (Math.max(...R.map(r => r.w)) < 0.55) g.push('il rosso non separa'); }
console.log(g.length ? '❌ perso-subito-3422 ROSSO: ' + g.join(' · ') : '✅ perso-subito-3422: intervento perso, l\'avversario riparte subito'); process.exit(g.length ? 1 : 0);
