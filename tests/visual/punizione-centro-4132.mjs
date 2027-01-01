#!/usr/bin/env node
/* GUARDIANO giro 4132: LA PUNIZIONE COL PALLONE SULL'ASSE DEL CAMPO. Con il pallone a z 0 esatto lo zero valeva «manca» e la rincorsa si ancorava all'eroe stesso: lui scivolava di lato fuori dal
   campo per centinaia di metri e la camera lo seguiva dentro i cartelloni. Punizione gi78 forzata, a passo fisso (film-1700, CPM_CASO=1): semi 51 e 52 col pallone sull'asse, 63 col pallone di lato
   (controllo). Prima della scelta si legge la distanza in pianta fra il corpo dell'eroe e il pallone. Verde: mai oltre 8 u (da 0,6 s di scena, prima c'e' l'apertura). Rosso __CPM_NO_G4132: oltre 30 u
   sui due semi sull'asse. Se sul seme il pallone non e' sull'asse la prova non vale ed esce rossa. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const INIT = `(function(){window.__PC=[];function f(){requestAnimationFrame(f);try{if(!/^hl_(intro|move|choose)/.test(window.__CPM_PHASE()))return;const h=window.__CPM_AV1029().find(x=>x&&x.proc&&x.proc._isHero);const q=window.__CPM_BALL();
window.__PC.push([+(+window.__CPM_SCENET||0).toFixed(2),+h.proc.position.x.toFixed(2),+h.proc.position.z.toFixed(2),+(q.x-50).toFixed(2),+((q.y-50)*0.68).toFixed(2)]);}catch(e){}}requestAnimationFrame(f);})();`;
const film = (seme, flag) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'pc4132-'));
  spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_CASO: '1', CPM_OUT: d, CPM_SEME: String(seme), CPM_GI: '78', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '5', CPM_INIT: INIT, CPM_ARRAY: '__PC', CPM_FLAGS: flag } })
    .on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')) || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(A.filter(r => r[0] >= 0.6)); }); });
const lavori = [51, 52, 63].flatMap(s => [[s, ''], [s, '__CPM_NO_G4132']]), R = [];
const uno = async () => { for (let j; (j = lavori.shift());) R.push([...j, await film(...j)]); }; await Promise.all([uno(), uno()]);
let ko = 0; for (const [s, flag, A] of R.sort((a, b) => a[0] - b[0] || a[1].length - b[1].length)) { const asse = s !== 63, d = Math.max(0, ...A.map(r => Math.hypot(r[1] - r[3], r[2] - r[4]))), z = A.length ? A.at(-1)[4] : NaN;
  const ok = A.length >= 20 && (asse ? z === 0 : Math.abs(z) > 1) && (flag && asse ? d > 30 : d <= 8); if (!ok) ko++;
  console.log(`${ok ? '✓' : '✗'} seme ${s} ${flag ? 'rosso' : 'verde'}: ${A.length} fotogrammi · pallone a z ${z} · eroe al massimo a ${d.toFixed(1)} u dal pallone`); }
console.log(ko ? '❌ punizione-centro-4132 ROSSO' : '✅ punizione-centro-4132'); process.exit(ko ? 1 : 0);
