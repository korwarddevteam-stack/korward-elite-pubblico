#!/usr/bin/env node
// [giro 2273 PO-2500] TIRO DEL COMPAGNO SUL PALO: LA CAMERA RESTA SU DI LUI E SULLA PORTA. Banco a passo fisso (film-1700.mjs, gi28, gi29 e gi108, palo del compagno provocato con __CPM_SPRECA174=post, highlight normale, corpi accesi, 384x758).
// [giro 2819] prima era la partita vera seme 85: dalla 7.999.734 il rimbalzo resta vicino a chi tira e il difetto li' non nasce piu', nemmeno col rosso.
// Testimone __CPM_W1807 (fotogramma disegnato): dopo il rimbalzo («deflect») il corpo di chi ha tirato e almeno un palo devono stare dentro il quadro.
// La camera torna da lui in circa 0,3 s: si giudica dal decimo fotogramma dopo il rimbalzo. Braccio rosso: __CPM_NO_G2273. Meno di 89 fotogrammi dopo il rimbalzo = «non giudicato» = rosso.
// [giro 3159] riparato: la ripresa finiva 18 fotogrammi dopo il rimbalzo (gia' prima del 3159). Ora dura 9 s.
// [giro 3269] 8 s a scena: con 9 il gi108, che dipende da quanto dura la scena prima, col rosso non mostra piu' il caso.
// [giro 3879] riparato: il braccio rosso sembrava cieco (14 su 14) ma il difetto c'e', piu' tardi: ora il pallone respinto esce dal lato e lo sguardo lo segue da 0,8-1,4 s
//   dopo il legno, oltre i 14 fotogrammi giudicati (0,3-0,8 s). Si giudicano 80 fotogrammi dal decimo (0,3-2,9 s). Verde: tutti, in ogni scena. Rosso: almeno 25 fuori in almeno
//   due scene su tre (misurato 38 e 55; in gi108 il pallone resta vicino alla porta). Partenza fissa (CPM_CASO).
// [giro 3859] il pallone dal palo ora ricade in area e la regola non servirebbe piu': in ENTRAMBI i bracci si toglie la 3859 (pallone lontano).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2273-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: '28,29,108', CPM_ESITO: 'fail', CPM_SEC: '8', CPM_CASO: '1',
    CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_W1807', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G3859=1,__CPM_SPRECA174=post' + (rosso ? ',__CPM_NO_G2273' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const dentro = q => q && q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1, K = {}; for (const f of A) (K[f.k] = K[f.k] || []).push(f);
    ok(Object.values(K).map(L => { const i = L.findIndex(f => f.pa === 'deflect'), F = i < 0 ? [] : L.slice(i), u = F.slice(9, 89); return { n: F.length, bene: u.filter(f => f.on && f.m && f.m.every(dentro) && f.p.some(dentro)).length }; })); }); });
const [V, R] = await Promise.all([film(0), film(1)]), pieni = L => L.length === 3 && L.every(g => g.n >= 89);
const okV = pieni(V) && V.every(g => g.bene === 80), okR = pieni(R) && R.filter(g => g.bene <= 55).length >= 2;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ palo-compagno-2273 verde' : '❌ palo-compagno-2273 ROSSO')); process.exit(okV && okR ? 0 : 1);
