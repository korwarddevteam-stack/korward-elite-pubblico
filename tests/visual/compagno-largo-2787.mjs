#!/usr/bin/env node
/* [giro 2787 PO-3014 · Antonio «le chiusura dei difensori» irreali] GUARDIANO «nelle scene di tiro il compagno non sta addosso all'eroe».
   Partita vera a passo fisso (film-1700, seme 611, «Conclusione di prima», tiro parato/murato), corpi accesi. Misura sui corpi disegnati (__CPM_G96) la distanza in
   pianta fra l'eroe e il compagno piu' vicino, dal primo fotogramma dell'esito al calcio.
   Verde: sempre almeno 4,5 u. Rosso (__CPM_NO_G2787): sotto 4 u, cioe' almeno mezzo metro dentro la soglia del verde.
   [27/12] La soglia del rosso era 2,5 u (misurato 1,5); oggi l'apertura della scena lascia il compagno a 3,2 u senza la regola e a 5,6 u con la regola. Se la partita del seme cambia e il rosso non mostra il compagno vicino, il guardiano esce rosso
   (non giudicato): va scelto un altro seme con CPM_SEME. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const QUI = path.dirname(fileURLToPath(import.meta.url)), SEME = process.env.CPM_SEME || '611';
const film = rosso => new Promise(ok => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'cl2787-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: QUI, stdio: 'ignore', env: { ...process.env, CPM_OUT: out, CPM_SEME: SEME, CPM_HL: '1', CPM_ESITO: 'saved', CPM_TOD: 'day', CPM_OGNI: '2', CPM_DSF: '0.3', CPM_RUOLO: 'Attaccante',
    CPM_LEGGI: '__CPM_G96', CPM_FLAGS: rosso ? '__CPM_NO_G2787' : '' } });
  p.on('exit', () => { let min = null, n = 0;
    try { for (const q of JSON.parse(fs.readFileSync(path.join(out, 'indice.json')))) { const g = q.v && q.v.__CPM_G96; if (!g || !g.hw || q.ph !== 'hl_result') continue; if (n >= 8) break; n++;
      for (const c of g.corpi) if (typeof c[2] === 'number' && c[2] <= 10) { const d = Math.hypot(c[0] - g.hw[0], c[1] - g.hw[1]); if (min == null || d < min) min = d; } } } catch (e) {}
    fs.rmSync(out, { recursive: true, force: true }); ok({ n, min: min == null ? null : +min.toFixed(2) }); });
});
const [V, R] = await Promise.all([film(false), film(true)]);
const okV = V.n >= 6 && (V.min == null || V.min >= 4.5), okR = R.n >= 6 && R.min != null && R.min < 4;
console.log(`verde: compagno piu' vicino ${V.min ?? 'fuori dal quadro'} u (${V.n} fotogrammi)\nrosso: ${R.min ?? 'fuori dal quadro'} u (${R.n} fotogrammi)`);
console.log(okV && okR ? 'COMPAGNO-LARGO-2787 VERDE' : `COMPAGNO-LARGO-2787 ROSSO (${okV ? '' : 'il compagno sta addosso all\'eroe che tira, o scena non giudicata; '}${okR ? '' : 'il braccio rosso non separa'})`);
process.exit(okV && okR ? 0 : 1);
