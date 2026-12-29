#!/usr/bin/env node
/* [giro 3653 · PO-3880] GUARDIANO: IL COMPAGNO NON TIRA DA CENTROCAMPO. Antonio 29/12: «azione assurda con colpo di testa a centrocampo con assist al compagno che tira da 45 metri almeno e pure male».
   Otto assist nati lontano (tre di testa, cinque di piede) con l'occasione sprecata: il testimone __CPM_G3653 dice da quanti metri parte ogni fase, tiro del compagno compreso (assist_shot).
   Verde: tutti gli otto tiri partono da 27,5 metri o meno e la scena arriva al tiro. Rosso (__CPM_NO_G3653): almeno tre da oltre 27,5 e uno da oltre 40 (misurati 28-52). Scena senza tiro = non giudicata: si rifa' una volta, poi e' rossa.
   Orologio finto di film-1700: il risultato non dipende dal carico. CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const LIM = 27.5, GRUPPI = [['0', '124,126,108,79'], ['1', '30,118,37,148']];
const gira = (az, gi, flag) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tc3653-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: gi, CPM_AZ: az, CPM_ESITO: 'success', CPM_SEC: '9', CPM_OGNI: '0', CPM_W: '256', CPM_H: '505', CPM_ARRAY: '__CPM_G3653', CPM_FLAGS: ['__CPM_FORCE_KIND=chance', flag].filter(Boolean).join(',') } });
  const t = setTimeout(() => p.kill(), 420000);
  p.on('exit', () => { clearTimeout(t); let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    fine(gi.split(',').map(g => { const r = A.filter(q => q.k.endsWith(g.padStart(4, '0')) && q.f === 'assist_shot').pop(); return { g, az, m: r ? r.m : null }; })); }); });
const una = async br => { const fl = br === 'rosso' ? '__CPM_NO_G3653' : ''; let R = (await Promise.all(GRUPPI.map(([a, g]) => gira(a, g, fl)))).flat();
  for (const q of R.filter(r => r.m == null)) q.m = (await gira(q.az, q.g, fl))[0].m;
  const lont = R.filter(r => r.m > LIM).length, ng = R.filter(r => r.m == null).length, ok = br === 'verde' ? !lont && !ng : lont >= 3 && R.some(r => r.m > 40);
  console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}: ${lont} tiri da oltre ${LIM} m, ${ng} non giudicati · ` + R.map(r => `gi${r.g}:${r.az} ${r.m == null ? 'non giudicata' : r.m + ' m'}`).join(' · ')); return ok; };
const E = await Promise.all((process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']).map(una)), ko = !E.every(Boolean);
console.log(ko ? '❌ tiro-centrocampo-3653 ROSSO' : '✅ tiro-centrocampo-3653: il compagno porta avanti il pallone prima di tirare'); process.exit(ko ? 1 : 0);
