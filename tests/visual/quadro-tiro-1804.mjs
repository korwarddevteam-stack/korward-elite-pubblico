// [giro 1804 PO-2031] SUL TIRO L'EROE RESTA NEL QUADRO ANCHE QUANDO LA PORTA E' LONTANA. Scene forzate a passo fisso (film-1700.mjs con CPM_GI, corpi accesi, 412 px), camera DISEGNATA.
// Tiro sul palo gi55 e gi77, gol gi77: lo zoom del giro 1703, quando eroe e porta non stavano insieme nell'apertura massima, centrava il riquadro e tagliava l'eroe durante il tocco.
// Verde, nei primi 3 s dell'esito: eroe tagliato (piedi o testa fuori) in al massimo 2 fotogrammi da 33 ms, mai spostato di oltre 0,3 di quadro in un fotogramma.
// Rosso (__CPM_NO_G1804): eroe tagliato in almeno 10 fotogrammi, in ogni scena.
// [giro 2115 PO-2342] Dal giro 1859 una seconda rete tiene l'eroe nel quadro sui tiri da lontano: col solo 1804 spento il rosso non cadeva piu'. Qui si prova il 1804 da solo, quindi il 1859 e' spento in tutti e due i bracci.
// [giro 3651] sul palo di gi77 il difetto vecchio dura ormai 8 fotogrammi: per il rosso conta gi86 (21, scelta fra 14 scene); gi77 resta giudicata nel verde.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GRUPPI = [['fail', '55,77,86'], ['success', '77']];
const film = (esito, gi, rosso) => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'qt1804-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: 0,
    CPM_ESITO: esito, CPM_OGNI: 0, CPM_SEC: 3.2, CPM_FLAGS: ['__CPM_NO_G1805,__CPM_NO_G1859' /* il giro 1805 sposta la camera dietro l'eroe: qui si prova la rete di sotto, da sola */, esito === 'fail' ? '__CPM_FORCE_KIND=post' : '', rosso ? '__CPM_NO_G1804,__CPM_NO_G2819' /* il 2819 tiene dentro l'eroe da solo */ : ''].filter(Boolean).join(',') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); });
});
const dentro = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
const misura = F => { F = (F || []).filter(f => f.ph === 'hl_result' && f.hf && f.hh).slice(0, 90); if (F.length < 80) return null;
  let salto = 0; for (let i = 3; i < F.length; i++) salto = Math.max(salto, Math.hypot(F[i].hf[0] - F[i - 1].hf[0], F[i].hf[1] - F[i - 1].hf[1]));
  return { n: F.length, tagliato: F.filter(f => !dentro(f.hf) || !dentro(f.hh)).length, salto: +salto.toFixed(2) }; };
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const R = await Promise.all(GRUPPI.flatMap(([e, g]) => [film(e, g, false), film(e, g, true)]));
GRUPPI.forEach(([e, g], i) => { for (const gi of g.split(',')) { const v = misura(R[i * 2][gi]), r = misura(R[i * 2 + 1][gi]), nome = `gi${gi} ${e === 'fail' ? 'palo' : 'gol'}`;
  console.log(`  ${nome} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) { no(`${nome}: non giudicato`); continue; }
  if (v.tagliato > 2) no(`${nome}: eroe tagliato per ${v.tagliato} fotogrammi`); if (v.salto > 0.3) no(`${nome}: l'eroe salta nel quadro di ${v.salto}`);
  if (r.tagliato < 10 && nome !== 'gi77 palo') no(`${nome}: il rosso non cade`); } });
console.log(ko ? '❌ quadro-tiro-1804 ROSSO' : '✅ quadro-tiro-1804 verde');
process.exit(ko ? 1 : 0);
