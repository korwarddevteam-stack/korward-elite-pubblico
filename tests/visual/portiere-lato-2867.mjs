#!/usr/bin/env node
/* [giro 2867 · PO-3094] PRIMA DEL TIRO IL PORTIERE STA DAL LATO DI CHI CALCIA. Il difetto nasceva cosi': il posto preso sul cross (_x715) restava valido nella costruzione della scena dopo.
   [giro 3564] prima erano due partite vere (semi 841 e 861): cambiato il gioco, in una il cross prima del tiro non c'era piu' e il rosso non mostrava niente. Ora la sequenza e' PROVOCATA:
   cross a gol (gi46), tiro (gi3), cross (gi46), tiro (gi3) sulla stessa pagina, a passo fisso.
   [giro 3856 · PO-4083] i punti sono scelti: il tiro parte dal lato OPPOSTO al cross, una volta per lato. Prima i tiri partivano quasi dal centro e il rosso arrivava a 1,2 u;
   la linea ideale si ferma a 2,9 u come nel gioco (da posizione molto stretta il portiere sta gia' sul palo). Misurato: verde 1,32 · rosso 3,80, uguale sui due lati.
   Testimone __CPM_V2867: dall'inizio del gesto al contatto, distanza di lato del portiere dalla linea fra l'eroe e il centro della porta.
   Verde: mai oltre 1,7 u nei due tiri. Rosso (__CPM_NO_G2867): oltre 3 u in tutt'e due. Meno di due tiri misurati = non giudicato = rosso.   (~1 minuto) */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gv2867-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: '3', CPM_GI: '46,3,46,3', CPM_POS: '80,85;74,32;80,15;74,68', CPM_AZ: '0', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '4', CPM_W: '256', CPM_H: '505', CPM_DSF: '0.5',
    CPM_INIT: 'window.__CPM_V2867=[]', CPM_ARRAY: '__CPM_V2867', CPM_FLAGS: rosso ? '__CPM_NO_G2867' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const T = {}; for (const r of A) (T[r[0]] ??= []).push(Math.abs(r[1])); fine(Object.values(T).filter(v => v.length >= 5).map(v => Math.max(...v))); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]), g = [], s = a => a.map(x => x.toFixed(2)).join(' · ') || 'nessun tiro';
console.log(`verde  ${s(v)}\nrosso  ${s(r)}`);
if (v.length < 2 || r.length < 2) g.push('non giudicato: servono due tiri per braccio');
else { if (v.some(x => x > 1.7)) g.push(`verde, portiere a ${Math.max(...v)} u dalla linea del tiro`); if (r.some(x => x < 3)) g.push(`il rosso non mostra il difetto (${Math.min(...r)} u)`); }
console.log(g.length ? '❌ portiere-lato-2867 ROSSO: ' + g.join(' · ') : '✅ portiere-lato-2867: il portiere copre il lato di chi tira'); process.exit(g.length ? 1 : 0);
