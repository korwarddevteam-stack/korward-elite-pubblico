#!/usr/bin/env node
/* [giro 2967 · PO-3194] GUARDIANO: IL TIRO FUORI NON SI INCEPPA SULLA LINEA DI FONDO. Partite vere: seme 891 azione 6 e seme 882 azione 1, tiri fuori dell'eroe. Testimone
   __CPM_G2958 (velocita' vista del pallone a ogni fotogramma da 33 ms): nel fotogramma in cui finisce il volo il pallone tiene la velocita' del fotogramma prima.
   Verde: almeno il 90% in tutte (misurato 102-103%). Rosso (__CPM_NO_G2967): meno del 75% in tutte (dipende da dove cade il fotogramma: misurato 15-72%). Scena non trovata = non giudicato = rosso.
   Orologio finto di film-1700: il risultato non dipende dal carico. CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const gira = (seme, hl, flag) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lc2967-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_G2958', CPM_FLAGS: flag } });
  const t = setTimeout(() => p.kill(), 300000);
  p.on('exit', () => { clearTimeout(t); let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const k = A.length ? A[A.length - 1][0] : null; A = A.filter(r => r[0] === k); const i = A.findIndex((r, j) => j && A[j - 1][6] > 0 && !r[6]);
    fine(i > 1 && A[i - 1][4] > 8 ? { prima: A[i - 1][4], linea: A[i][4] } : null); }); });
const CASI = [['891', '6'], ['882', '1']];
const una = async br => { const R = []; for (const [s, h] of CASI) R.push(await gira(s, h, br === 'rosso' ? '__CPM_NO_G2967' : ''));
  const ok = R.every(r => r && (br === 'verde' ? r.linea >= 0.9 * r.prima : r.linea < 0.75 * r.prima));
  console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}: ` + CASI.map(([s, h], i) => `${s}:${h} ` + (R[i] ? `da ${R[i].prima} a ${R[i].linea} u/s` : 'non giudicato')).join(' · ')); return ok; };
const E = await Promise.all((process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']).map(una)), ko = !E.every(Boolean);
console.log(ko ? '❌ linea-continua-2967 ROSSO' : '✅ linea-continua-2967: il tiro fuori passa la linea senza fermarsi'); process.exit(ko ? 1 : 0);
