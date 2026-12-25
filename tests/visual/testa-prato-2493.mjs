// [giro 2493 PO-2720] TIRO E TESTA DA VICINO: QUANDO L'OTTICA SI APRE L'EROE NON SALE IN CIMA. Scena forzata a passo fisso (film-1700.mjs, gi39 terza azione, sola, corpi accesi, 384x758).
// Misurato (partita vera seme 122, colpo di testa): camera bassa e ottica aperta per tenere la porta; il limite sugli spalti inclinava il quadro in giu', eroe e porta in cima e mezzo schermo di prato.
// Misura, coi fotogrammi del pallone in volo dall'ottavo: altezza massima della testa dell'eroe nel quadro (1 = bordo alto).
// Verde: sotto 0,42 (misurato 0,34). Rosso (__CPM_NO_G2493): sopra 0,52 (misurato 0,60). Meno di 25 fotogrammi, o ottica mai aperta oltre 52 gradi: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = ['39'];
const film = rosso => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'tp2493-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: GI.join(','), CPM_AZ: '2', CPM_ESITO: 'fail',
    CPM_W: '384', CPM_H: '758', CPM_OGNI: '0', CPM_SEC: '1.7', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2493' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(path.join(d, 'scene.json'))); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); });
});
const misura = F => { const T = (F || []).slice(8).filter(q => q.arc && q.hh); if (T.length < 25) return null;
  return { n: T.length, alti: T.filter(q => q.hh[1] > 0.42).length, massima: +Math.max(...T.map(q => q.hh[1])).toFixed(2), ottica: +Math.max(...T.map(q => q.fov)).toFixed(0) }; };
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const [V, R] = await Promise.all([film(false), film(true)]);
for (const g of GI) { const v = misura(V[g]), r = misura(R[g]); console.log(`  gi${g} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r || !(v.ottica > 52) || !(r.ottica > 52)) { no(`gi${g}: non giudicato`); continue; }
  if (!(v.massima < 0.42)) no(`gi${g}: eroe in cima al quadro per ${v.alti} fotogrammi`); if (!(r.massima > 0.52)) no(`gi${g}: il rosso non cade`); }
console.log(ko ? '❌ testa-prato-2493 ROSSO' : '✅ testa-prato-2493 verde');
process.exit(ko ? 1 : 0);
