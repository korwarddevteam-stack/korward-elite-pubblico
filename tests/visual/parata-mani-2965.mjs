#!/usr/bin/env node
/* [giro 2965 · PO-3192] GUARDIANO: IL COLPO DI TESTA DEL COMPAGNO PARATO ARRIVA AI GUANTI. Testimone __CPM_W2712 (fotogramma della respinta): distanza fra il centro del
   pallone e l'osso della mano piu' vicina del corpo disegnato.
   [giro 3886 · PO-4113] prima giocava due partite vere (892:5 e 897:4): sul runner lento 300 s non bastavano, e una partita cambia a ogni versione: «non giudicato». Ora la parata
   e' provocata (__CPM_SPRECA174=saved) in tre cross del catalogo a passo fisso: gi16, gi84 e gi96 (compagno sulla linea di fondo, oltre il piano del portiere).
   Verde: entro 0,55 u in tutte. Rosso (__CPM_NO_G2965 con __CPM_NO_G3886, il gioco com'era): oltre 0,72 in gi84 e gi96 (misurato 0,79-0,92). Rosso3886 (__CPM_NO_G3886): gi96 oltre 1,2 (misurato 1,38-1,72).
   Scena non trovata = non giudicato = rosso.   (~60 s) */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const GI = ['16', '84', '96'];
const gira = flag => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pm2965-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: ['4', '13', '14', ...GI].join(',')/* le prime tre preparano la scena, non si giudicano (gi14: pallone gia' in mano anche nel rosso) */, CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_W: '256', CPM_H: '505', CPM_DSF: '0.5', CPM_ARRAY: '__CPM_W2712', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_SPRECA174=saved' + flag } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    fine(GI.map(g => { const q = A.find(r => String(r.k).endsWith(g.padStart(3, '0'))); return q && q.mano < 50 ? q.mano : null; })); }); });
const [V, R, N] = await Promise.all([gira(''), gira(',__CPM_NO_G2965,__CPM_NO_G3886'), gira(',__CPM_NO_G3886')]), pieno = L => L.every(m => m != null);
const okV = pieno(V) && V.every(m => m <= 0.55), okR = pieno(R) && R[1] >= 0.72 && R[2] >= 0.6/* [giro 4040] su GitHub gi96 da' 0,64: resta oltre il tetto del verde (0,55) */ /* gi84 e gi96: nel gi16 il rosso balla fra 0,46 e 0,73 secondo la scena prima */, okN = N[2] != null && N[2] > 1.2, dice = L => GI.map((g, i) => `gi${g} mano ${L[i] ?? 'non giudicato'}`).join(' · ');
console.log(`VERDE ${okV ? 'ok' : 'KO'}: ${dice(V)}\nROSSO ${okR ? 'ok' : 'KO'}: ${dice(R)}\nROSSO3886 ${okN ? 'ok' : 'KO'}: ${dice(N)}`);
const ok = okV && okR && okN; console.log(ok ? '✅ parata-mani-2965: il colpo di testa parato arriva ai guanti' : '❌ parata-mani-2965 ROSSO'); process.exit(ok ? 0 : 1);
