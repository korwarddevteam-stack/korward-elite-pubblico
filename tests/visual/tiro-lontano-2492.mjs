// [giro 2492 PO-2719] IL TIRO LARGO DA LONTANO SI VEDE DA DIETRO L'EROE, CON LA PORTA DAVANTI. Scene forzate a passo fisso (film-1700.mjs, gi16 e gi17 «Tiro a giro» dalla fascia, 39 u dalla porta, corpi accesi, 384x758).
// Misurato (partita vera seme 115 e banco): la camera del giro 1805 valeva solo sotto le 34 u: per un secondo eroe piccolo in cima al quadro, pallone sul bordo e solo prato.
// Misura, coi fotogrammi del tiro in volo dal ventesimo: altezza della testa dell'eroe nel quadro (1 = bordo alto), massima e mediana.
// Verde: massima sotto 0,45 (misurato 0,3). Rosso (__CPM_NO_G2492): eroe disegnato almeno il 10% piu' piccolo che nel verde (misurato 0,37 contro 0,47 dell'altezza): oggi altre regole di camera lo tengono comunque nel quadro, prima finiva in cima (0,8). Meno di 25 fotogrammi, o eroe a meno di 34 u dalla porta: «non giudicato» = rosso.
// [giro 2493] il rosso spegne anche il 2493, che da solo tiene la testa dell'eroe sotto 0,35 anche senza la distanza giusta: cosi' il braccio rosso resta il gioco di prima. Soglie invariate.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = ['16', '17'];
const film = rosso => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'tl2492-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: GI.join(','), CPM_AZ: '2', CPM_ESITO: 'fail',
    CPM_W: '384', CPM_H: '758', CPM_OGNI: '0', CPM_SEC: '2.4', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2492,__CPM_NO_G2493' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(path.join(d, 'scene.json'))); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); });
});
const misura = F => { const T = (F || []).slice(20).filter(q => q.arc && q.hh && q.hf && q.hw); if (T.length < 25) return null; const y = T.map(q => q.hh[1]).sort((a, b) => a - b);
  return { n: T.length, lontano: +Math.hypot(48.6 - F[0].hw[0], F[0].hw[1]).toFixed(1), mediana: +y[y.length >> 1].toFixed(2), massima: +y[y.length - 1].toFixed(2), taglia: +T.map(q => q.hh[1] - q.hf[1]).sort((a, b) => a - b)[T.length >> 1].toFixed(3) }; };
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const [V, R] = await Promise.all([film(false), film(true)]);
for (const g of GI) { const v = misura(V[g]), r = misura(R[g]); console.log(`  gi${g} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r || !(v.lontano > 34)) { no(`gi${g}: non giudicato`); continue; }
  if (!(v.massima < 0.45)) no(`gi${g}: eroe in cima al quadro (${v.massima})`); if (!(r.taglia <= 0.9 * v.taglia)) no(`gi${g}: il rosso non cade`); }
console.log(ko ? '❌ tiro-lontano-2492 ROSSO' : '✅ tiro-lontano-2492 verde');
process.exit(ko ? 1 : 0);
