#!/usr/bin/env node
// [giro 2274 PO-2501] IL COLPO DEL COMPAGNO ESCE: LA CAMERA TORNA SU DI LUI E SULLA PORTA. Passo fisso (film-1700.mjs, corpi accesi, 384x758, highlight normale), due strade:
//   cross dell'eroe al banco (gi16, 17, 46, «fuori» provocato con __CPM_SPRECA174; testimone __CPM_W1281) e punizione in area in partita vera (seme 91, terzo saliente; testimone __CPM_W1807).
// negli ultimi 24 fotogrammi della scena (l'esito e' a schermo) chi ha colpito e almeno un palo devono stare dentro il quadro disegnato.
// Verde: almeno il 90% in ogni scena. Rosso (__CPM_NO_G2274): meno del 20% in ogni scena. Una scena senza 24 fotogrammi = «non giudicato» = rosso.
// [giro 2780] dalla 7.999.722 il colpo della punizione (seme 91) finisce vicino a chi colpisce e il difetto li' non nasce piu', nemmeno col rosso (provato anche a 2779 e 2780 spenti): quella scena vale solo per il verde.
// [giro 2275] il giro 2253 distribuisce diversamente le scene dell'eroe: qui e' spento nei due bracci, cosi' il seme ritrova la stessa azione.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const dentro = q => !!q && q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1;
const voto = (L, corpo) => { const F = L.slice(-24); return { n: F.length, bene: +(F.filter(f => { const c = f[corpo]; return c && c.every(dentro) && (f.p || f.porta).some(dentro); }).length / Math.max(1, F.length)).toFixed(2) }; };
const film = (env, flags, file, leggi) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2274-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_W: '384', CPM_H: '758', ...env, CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2253,' + flags } });
  p.on('exit', () => { let D = null; try { D = JSON.parse(fs.readFileSync(d + '/' + file)); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); let r = {}; try { r = leggi(D || []); } catch (e) {} ok(r); }); });
const braccio = async rosso => { const no = rosso ? ',__CPM_NO_G2274' : '';
  const [banco, vera] = await Promise.all([
    film({ CPM_GI: '16,17,46', CPM_ESITO: 'fail', CPM_SEC: '6', CPM_OGNI: '0', CPM_ARRAY: '__CPM_W1281' }, '__CPM_REC1281,__CPM_SPRECA174=wide' + no, 'array.json', A => { const K = {}; for (const x of A) (K[x.k] = K[x.k] || []).push(x); return Object.fromEntries(Object.values(K).map((v, i) => ['cross' + (i + 1), voto(v, 'r8')])); }),
    film({ CPM_SEME: '91', CPM_NOME: '91', CPM_HL: '3', CPM_ESITO: 'fail', CPM_POLITICA: 'dribble', CPM_OGNI: '10', CPM_INIT: 'window.__CPM_W1807=[]', CPM_LEGGI: '__CPM_W1807' }, '__CPM_REC=1' + no, 'indice.json', I => ({ punizione: voto(I.map(x => (x.v && x.v.__CPM_W1807) || []).reduce((a, b) => b.length > a.length ? b : a, []).filter(f => f.on), 'm') }))]);
  return { ...banco, ...vera }; };
const V = await braccio(0), R = await braccio(1), tutte = (X, f) => Object.keys(X).length === 4 && Object.values(X).every(x => x.n === 24 && f(x.bene));
const okV = tutte(V, b => b >= 0.9), okR = Object.keys(R).length === 4 && Object.entries(R).every(([k, x]) => x.n === 24 && (k === 'punizione' || x.bene < 0.2));
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ testa-fuori-2274 verde' : '❌ testa-fuori-2274 ROSSO')); process.exit(okV && okR ? 0 : 1);
