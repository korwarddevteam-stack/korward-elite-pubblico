#!/usr/bin/env node
// [giro 3898] partenza dell'orologio fissa (CPM_CASO 1): con l'ora vera il braccio rosso cambiava da un giro all'altro.
// [giro 2275 PO-2502] TIRO DEL COMPAGNO PARATO CON RESPINTA LUNGA: RESTA NEL QUADRO CHI HA TIRATO. Partita vera a passo fisso (film-1700.mjs, corpi accesi, 384x758, highlight normale), seme 99, quarto saliente:
// «Cross sul primo palo» parato, il pallone rotola verso il lato. Testimone __CPM_W1281 (fotogramma disegnato), fotogrammi dopo la parata (pa = deflect).
// Verde: compagno intero nel quadro almeno il 90%. Rosso (__CPM_NO_G2275): meno del 50%. Meno di 20 fotogrammi = «non giudicato» = rosso.
// [giro 2275] il giro 2253 distribuisce diversamente le scene dell'eroe: qui e' spento nei due bracci, cosi' il seme ritrova la stessa azione.
// [giro 2721] l'ottica che si apre sul tiro parato tiene gia' insieme compagno e pallone: il braccio rosso spegne anche quello, altrimenti la vecchia fuga dello sguardo non si vede piu'.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const dentro = q => !!q && q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1;
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2275-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { CPM_CASO: '1', ...process.env, CPM_OUT: d, CPM_W: '384', CPM_H: '758', CPM_SEME: '99', CPM_NOME: '99', CPM_HL: '4', CPM_ESITO: 'fail', CPM_POLITICA: 'last',
    CPM_OGNI: '10', CPM_INIT: 'window.__CPM_W1281=[]', CPM_LEGGI: '__CPM_W1281', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2253,__CPM_REC1281' + (rosso ? ',__CPM_NO_G2275,__CPM_NO_G2658,__CPM_NO_G2721'/* [giro 2658] il primo piano del portiere, ripetuto sulla camera del cross, copre in parte lo stesso difetto */ : '') } });
  p.on('exit', () => { let I = []; try { I = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const W = I.map(x => (x.v && x.v.__CPM_W1281) || []).reduce((a, b) => b.length > a.length ? b : a, []), F = W.filter(f => W.length && f.k === W[W.length - 1].k && f.pa === 'deflect');
    ok({ n: F.length, bene: +(F.filter(f => f.r8 && f.r8.every(dentro)).length / Math.max(1, F.length)).toFixed(2) }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]), okV = V.n >= 20 && V.bene >= 0.9, okR = R.n >= 20 && R.bene < 0.5;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ respinta-lunga-2275 verde' : '❌ respinta-lunga-2275 ROSSO')); process.exit(okV && okR ? 0 : 1);
