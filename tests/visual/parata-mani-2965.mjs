#!/usr/bin/env node
/* [giro 2965 · PO-3192] GUARDIANO: IL COLPO DI TESTA DEL COMPAGNO PARATO ARRIVA AI GUANTI. Partite vere (caccia-2543): seme 892 azione 5 e seme 897 azione 4, cross dell'eroe,
   testa del compagno, parata. Testimone __CPM_W2712 (fotogramma della respinta): distanza fra il centro del pallone e l'osso della mano piu' vicina del corpo disegnato.
   Verde: entro 0,55 u in tutte. Rosso (__CPM_NO_G2965): oltre 0,72 in tutte (misurato 0,8-0,9). Scena non trovata = non giudicato = rosso. Orologio finto di film-1700:
   il risultato non dipende dal carico. CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const gira = (seme, hl, flag) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pm2965-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_W2712', CPM_FLAGS: flag } });
  const t = setTimeout(() => p.kill(), 300000);
  p.on('exit', () => { clearTimeout(t); let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine(A.length ? A[A.length - 1] : null); }); });
const CASI = [['892', '5'], ['897', '4']];
const una = async br => { const R = await Promise.all(CASI.map(([s, h]) => gira(s, h, br === 'rosso' ? '__CPM_NO_G2965' : ''))), giud = R.every(r => r && r.mano < 50);
  const ok = giud && R.every(r => br === 'verde' ? r.mano <= 0.55 : r.mano >= 0.72);
  console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}: ` + CASI.map(([s, h], i) => `${s}:${h} ` + (R[i] ? `mano ${R[i].mano} u, quota ${R[i].y}` : 'non giudicato')).join(' · ')); return ok; };
const E = await Promise.all((process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']).map(una)), ko = !E.every(Boolean);
console.log(ko ? '❌ parata-mani-2965 ROSSO' : '✅ parata-mani-2965: il colpo di testa parato arriva ai guanti'); process.exit(ko ? 1 : 0);
