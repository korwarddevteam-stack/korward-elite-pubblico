#!/usr/bin/env node
/* [giro 2966 · PO-3193] GUARDIANO: IL COMPAGNO NON COLPISCE DI TESTA VERSO LA PORTA DA 41 METRI. Visto in partita vera (seme 910, azione 3): passaggio dell'eroe, sponda, conclusione parata.
   [giro 3366] Quella partita non dava piu' il caso: ora lo stesso caso (passaggio riuscito, occasione sprecata, terzo uomo oltre 26 u) si provoca su due scene forzate giocate a centrocampo.
   Testimone __CPM_G1892 (fotogramma della conclusione): dp = metri dalla porta, d = distanza fra pallone e uomo, tiro = calcia.
   Verde: calcia entro 28 m, col pallone entro 1,3 u da lui, oppure e' arrivato in area e colpisce di testa entro 22 m; almeno un calcio. Rosso (__CPM_NO_G2966): in tutte colpisce di testa, da oltre 28 m (misurati 33-37). Scena senza testimone = non giudicata = rosso.
   Orologio finto di film-1700: il risultato non dipende dal carico. CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const SCENE = [['29', '0', '40,50'], ['29', '0', '45,50']];/* scena, azione, punto del campo */
const gira = ([gi, az, pos], flag) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tl2966-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: gi, CPM_AZ: az, CPM_POS: pos, CPM_ESITO: 'success', CPM_SEC: '8', CPM_OGNI: '0', CPM_W: '256', CPM_H: '505', CPM_ARRAY: '__CPM_G1892', CPM_FLAGS: ['__CPM_FORCE_KIND=chance', '__CPM_NO_G3653'/* [giro 3653] adesso avanza e tira chi riceve: qui si prova la strada del terzo uomo, che resta sui cambi di gioco */, flag].filter(Boolean).join(',') } });
  const t = setTimeout(() => p.kill(), 300000);
  p.on('exit', () => { clearTimeout(t); let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine(A.length ? (A.find(r => r.tiro) || A[0]) : null); }); });
const una = async br => { const R = []; for (const s of SCENE) R.push(await gira(s, br === 'rosso' ? '__CPM_NO_G2966' : ''));
  const ok = R.every(Boolean) && (br === 'verde' ? R.every(r => r.tiro ? r.dp <= 28 && r.d <= 1.3 : r.dp <= 22) && R.some(r => r.tiro) : R.every(r => !r.tiro) && R.filter(r => r.dp > 28).length >= 2);
  console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}: ` + R.map((r, i) => `gi${SCENE[i][0]} ` + (r ? `${r.tiro ? 'calcia' : 'testa'} da ${r.dp} m, pallone a ${r.d} u` : 'non giudicata')).join(' · ')); return ok; };
const E = await Promise.all((process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']).map(una)), ko = !E.every(Boolean);
console.log(ko ? '❌ testa-lontana-2966 ROSSO' : '✅ testa-lontana-2966: il compagno calcia vicino alla porta, col pallone sul piede'); process.exit(ko ? 1 : 0);
