#!/usr/bin/env node
// [giro 3255 PO-3482] DOPO IL CALCIO NESSUNO PASSA DENTRO L'EROE. Partite vere a passo fisso (film-1700.mjs): seme 428, secondo highlight (filtrante) e seme 429, terzo (tiro murato), corpi accesi, 384x758.
// Testimone __CPM_D3255: a pallone partito, distanza fra il corpo disegnato dell'eroe e quello piu' vicino senza gesto (un passo del gioco = un numero; il passo finto di film-1700 vale 1/30 s).
// [giro 3647] Dal 3630, dopo il tiro murato, l'eroe rincorre chi raccoglie e nell'ultimo tratto (dal passo 170 del seme 429) gli arriva a 0,95-1 u di proposito: li' il verde chiede almeno 0,9 u, prima sempre 1,1.
// Misurato prima: 0,55-0,62 u in tutte e due. Verde: mai sotto 1,1 u. Rosso (__CPM_NO_G3255): sotto 0,8 u in almeno una (il seme 428 una volta su quattro ha dato 1,0: chi passa dipende da dove lo coglie il calcio). Meno di 20 passi o nessuno entro 3 u = «non giudicato» = rosso. [giro 3582] il rosso spegne anche il 3582, che da solo gia' allarga i corpi disegnati.
// [giro 3882] terza scena: seme 436, quarto highlight. Dopo le regole nuove sulla corsa, nel braccio rosso le altre due davano 0,91 e 1,0 u (difetto non piu' prodotto li'); la 436 da' 0,62. Partenza dell'orologio fissa (CPM_CASO 1). Soglie invariate.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = (seme, hl, pol, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'le3255-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { CPM_CASO: '1', ...process.env, CPM_OUT: d, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: pol, CPM_OGNI: '9999', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__CPM_D3255', CPM_FLAGS: '__CPM_CONTA2178=1' + (rosso ? ',__CPM_NO_G3255,__CPM_NO_G3582,__CPM_NO_G3647,__CPM_NO_G3402' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')) || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok({ n: A.length, min: A.length ? Math.min(...A) : null, prima: A.length ? Math.min(...A.slice(0, 170)) : null }); }); });
/* [giro 3681] il rosso spegne anche 3647 e 3402: dopo il 3647 da sole tenevano i compagni a 0,88 u e il rosso non provava piu' niente */
let ko = 0, rossi = 0; for (const [s, h, p] of [['428', '2', 'seeded'], ['429', '3', 'last'], ['436', '4', 'last']]) { const [V, R] = await Promise.all([film(s, h, p, 0), film(s, h, p, 1)]);
  const g = x => x.n >= 20 && x.min != null && x.min < 3, okV = g(V) && V.prima >= 1.1 && V.min >= 0.9, okR = g(R) && R.min < 0.8; if (!okV || !g(R)) ko++; if (okR) rossi++;
  console.log(`${okV ? '✓' : '✗'} seme ${s} verde ${JSON.stringify(V)}\n${okR ? '✓' : '✗'} seme ${s} rosso ${JSON.stringify(R)}`); }
if (!rossi) ko++;
console.log(ko ? '❌ largo-eroe-3255 ROSSO' : '✅ largo-eroe-3255 verde'); process.exit(ko ? 1 : 0);
