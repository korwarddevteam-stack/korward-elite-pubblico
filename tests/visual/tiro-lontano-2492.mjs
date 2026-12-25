// [giro 2492 PO-2719] IL TIRO LARGO DA LONTANO SI VEDE DA DIETRO L'EROE, CON LA PORTA DAVANTI. Partita vera a passo fisso (film-1700.mjs, seme 115, highlight 3, tiro sbagliato, momento normale, 384x758).
// Misurato: eroe largo a 45 u dalla porta, la camera del giro 1805 valeva solo sotto le 34 u: per un secondo eroe piccolo in alto, pallone sul bordo e solo prato.
// Misura, nelle foto col pallone in volo sul tiro dell'eroe (dalla terza): altezza della testa dell'eroe nel quadro (1 = bordo alto) e quota di quadro sopra l'orizzonte (porta, pubblico).
// Verde: mediana della testa sotto 0,3 e orizzonte sopra 0,08. Rosso (__CPM_NO_G2492): testa sopra 0,35 e orizzonte sotto 0,05. Meno di quattro foto, o eroe a meno di 34 u dalla porta: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = rosso => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'tl2492-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '115', CPM_NOME: '115', CPM_HL: '3', CPM_ESITO: 'fail',
    CPM_POLITICA: 'shot', CPM_W: '384', CPM_H: '758', CPM_OGNI: '6', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2253' + (rosso ? ',__CPM_NO_G2492' : '') } });
  p.on('exit', () => { let I = []; try { I = JSON.parse(fs.readFileSync(path.join(d, 'indice.json'))); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok(I.map(e => e.v && e.v.__CPM_G96).filter(q => q && q.ph === 'hl_result' && q.arc && q.hh && q.hw)); });
});
const med = a => +[...a].sort((x, y) => x - y)[a.length >> 1].toFixed(3);
const misura = F => { const T = F.slice(2); return T.length < 4 ? null : { foto: T.length, lontano: +Math.hypot(48.6 - T[0].hw[0], T[0].hw[1]).toFixed(1), testa: med(T.map(q => q.hh[1])), orizzonte: med(T.map(q => q.oriz)) }; };
const [v, r] = (await Promise.all([film(false), film(true)])).map(misura);
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
if (!v || !r || !(v.lontano > 34) || !(r.lontano > 34)) no('non giudicato');
else { if (!(v.testa < 0.3 && v.orizzonte > 0.08)) no('verde: eroe in cima e solo prato'); if (!(r.testa > 0.35 && r.orizzonte < 0.05)) no('il rosso non cade'); }
console.log(`  verde ${JSON.stringify(v)}\n  rosso ${JSON.stringify(r)}`);
console.log(ko ? '❌ tiro-lontano-2492 ROSSO' : '✅ tiro-lontano-2492 verde');
process.exit(ko ? 1 : 0);
