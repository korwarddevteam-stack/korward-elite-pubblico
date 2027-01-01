#!/usr/bin/env node
/* [giro 1281 PO-1508] GUARDIANO «stacco sull'area dopo il tuo cross».
   [giro 4073 PO-4300] I cross si PROVOCANO (film-1700.mjs a passo fisso, corpi accesi, 412 px: gi16, gi17 e gi46, cross riuscito dell'eroe). Prima si giocava una partita vera col seme 7: nove minuti, e su GitHub
   (corsa 53085542953) nessun cross arrivava, cioe' «non giudicato». Le soglie sono quelle di prima.
   Il testimone __CPM_W1281 (src/12, in entrambi i bracci) annota per fotogramma, dal cross partito alla fine della scena, pallone e compagno che attacca il cross nel fotogramma DISEGNATO.
   Verde: uno stacco per scena (__CPM_C1281), pallone nel quadro >= 90% dei fotogrammi, compagno nel quadro >= 85%, altezza mediana del compagno >= 0,07, eroe mai oltre 0,40 dello schermo.
   Rosso (__CPM_NO_G1281), nella stessa corsa: nessuno stacco, e almeno una delle tre misure deve cadere. Uso: npm run cross-area-1281 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SCENE = (process.env.CPM_GI || '16,17,46').split(',');
const film = (gi, rosso) => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ca1281-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: 0, CPM_ESITO: 'success', CPM_OGNI: 0, CPM_SEC: '6',
    CPM_ARRAY: '__CPM_W1281,__CPM_C1281', CPM_FLAGS: '__CPM_REC1281' + (rosso ? ',__CPM_NO_G1281' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok({ gi, W: S.__CPM_W1281 || [], c: S.__CPM_C1281 | 0 }); });
});
const dentro = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 0.95 && Math.abs(p[1]) <= 0.95;
/* il compagno si giudica dal cross fino a un secondo (30 fotogrammi) dopo il suo colpo: poi la camera segue il pallone in rete e lui esce (misurato 58 fotogrammi dopo, uguale con e senza il giro 4071) */
const misura = ({ gi, W, c }) => { let q = 0; for (let i = 1; i < W.length; i++) { if (W[i].d < W[q].d) q = i; else if (W[q].d < 2 && W[i].d > W[q].d + 0.3) break; }
  const R = W.slice(0, q + 31).filter(w => w.r), h = R.filter(w => dentro(w.r)).map(w => w.h).sort((a, b) => a - b);
  return { scena: 'gi' + gi, n: W.length, conR: R.length, stacchi: c, pallone: W.length ? +(W.filter(w => dentro(w.b)).length / W.length).toFixed(2) : 0, compagno: R.length ? +(R.filter(w => dentro(w.r)).length / R.length).toFixed(2) : 0,
    alto: h.length ? +h[h.length >> 1].toFixed(3) : 0, eroe: +Math.max(0, ...W.filter(w => w.e != null).map(w => w.e)).toFixed(3) }; };
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const M = { verde: [], rosso: [] };
for (const r of [false, true]) M[r ? 'rosso' : 'verde'] = (await Promise.all(SCENE.map(g => film(g, r)))).map(misura);
for (const b of ['verde', 'rosso']) for (const s of M[b]) { console.log(`  ${b} ${JSON.stringify(s)}`); if (s.n < 20 || s.conR < 8) no(`${b} ${s.scena}: non giudicato (${s.n} fotogrammi, ${s.conR} col compagno)`); }
for (const s of M.verde) { if (s.stacchi < 1) no(`${s.scena}: nessuno stacco`); if (s.pallone < 0.9) no(`${s.scena}: pallone nel quadro ${s.pallone}`); if (s.compagno < 0.85) no(`${s.scena}: compagno nel quadro ${s.compagno}`);
  if (s.alto < 0.07) no(`${s.scena}: compagno piccolo ${s.alto}`); if (s.eroe > 0.4) no(`${s.scena}: eroe gigante in primo piano ${s.eroe}`); }
for (const s of M.rosso) { if (s.stacchi) no(`rosso ${s.scena}: c'e' ancora lo stacco`); if (s.pallone >= 0.9 && s.compagno >= 0.85 && s.alto >= 0.07) no(`rosso ${s.scena}: non mostra il difetto`); }
console.log(ko ? '❌ cross-area-1281 ROSSO' : '✅ cross-area-1281 verde');
process.exit(ko ? 1 : 0);
