#!/usr/bin/env node
/* [giro 2966 · PO-3193] GUARDIANO: IL COMPAGNO NON COLPISCE DI TESTA VERSO LA PORTA DA 41 METRI. Partita vera (seme 910, azione 3): passaggio dell'eroe, sponda, conclusione parata.
   Testimone __CPM_G1892 (fotogramma della conclusione): dp = metri dalla porta, d = distanza fra pallone e uomo, tiro = calcia.
   Verde: calcia entro 28 m, col pallone entro 1,3 u da lui. Rosso (__CPM_NO_G2966): non calcia, colpisce da oltre 35 m (misurato 41). Scena non trovata = non giudicato = rosso.
   Orologio finto di film-1700: il risultato non dipende dal carico. CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const gira = (seme, hl, flag) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tl2966-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_G1892', CPM_FLAGS: flag } });
  const t = setTimeout(() => p.kill(), 300000);
  p.on('exit', () => { clearTimeout(t); let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine(A.length ? (A.find(r => r.tiro) || A[0]) : null); }); });
const una = async br => { const r = await gira('910', '3', br === 'rosso' ? '__CPM_NO_G2966' : '');
  const ok = !!r && (br === 'verde' ? r.tiro === 1 && r.dp <= 28 && r.d <= 1.3 : !r.tiro && r.dp >= 35);
  console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}: ` + (r ? `${r.tiro ? 'calcia' : 'testa'} da ${r.dp} m, pallone a ${r.d} u da lui` : 'non giudicato')); return ok; };
const E = await Promise.all((process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']).map(una)), ko = !E.every(Boolean);
console.log(ko ? '❌ testa-lontana-2966 ROSSO' : '✅ testa-lontana-2966: il compagno calcia vicino alla porta, col pallone sul piede'); process.exit(ko ? 1 : 0);
