#!/usr/bin/env node
/* [Voce nuova · Antonio 02/01/2027 «Occhio che le mani attraversano i corpi dei due compagni»] GUARDIANO: NELLA LITE LE MANI DELL'EROE NON ENTRANO NEI COMPAGNI.
   La sonda misura-mani-lite.mjs legge la superficie del busto dai vertici disegnati e misura quanto polso, nocche e punte dell'eroe ci stanno dentro.
   Verde: «Mi metto in mezzo» con due rose e due eroi di corporatura diversa, e «Sto con…»: al massimo 1,5 cm (stoffa). Rosso __CPM_NO_GLM4162 (posa di prima): almeno 8 cm.
   Misurato: prima 16,6 cm (in mezzo) e 15 cm (sulla spalla), dopo fra -0,3 e 0,9 cm. */
import { spawn } from 'node:child_process';
const giro = (nome, env) => new Promise(ok => { const p = spawn(process.execPath, ['misura-mani-lite.mjs'], { cwd: new URL('.', import.meta.url).pathname, env: { ...process.env, CPM_SEC: '7', CPM_T1: '2', CPM_ZITTO: '1', CPM_ETI: '-g' + nome, ...env } }); let o = ''; p.stdout.on('data', d => o += d); p.stderr.on('data', d => o += d);
  p.on('close', () => { const m = o.match(/RIS (\{.*\})/); ok({ nome, r: m ? JSON.parse(m[1]) : null, o }); }); });
const B = [['mezzo-a', { CPM_S: '0', CPM_AV: '3', CPM_NOMI: 'Compagno A|Compagno B|Compagno C|Compagno D' }, 'v'], ['mezzo-b', { CPM_S: '0', CPM_AV: '7', CPM_NOMI: 'Compagno Z|Compagno Q|Compagno R|Compagno S' }, 'v'],
  ['spalla', { CPM_S: '1', CPM_AV: '11', CPM_NOMI: 'Compagno A|Compagno B|Compagno C|Compagno D' }, 'v'], ['rosso', { CPM_S: '0', CPM_AV: '3', CPM_NOMI: 'Compagno A|Compagno B|Compagno C|Compagno D', CPM_FLAG: '__CPM_NO_GLM4162' }, 'r']];
const R = await Promise.all(B.map(([n, e]) => giro(n, e))); let ko = 0;
for (const [i, { nome, r, o }] of R.entries()) { const v = B[i][2] === 'v', g = !!r && r.fot >= 50 && !r.err && (v ? r.eroeMax <= 0.015 : r.eroeMax >= 0.08); if (!g) ko++;
  console.log(`${g ? '  ok   ' : '  ROSSO '}${nome}: ${r ? `mani dell'eroe al massimo ${(r.eroeMax * 100).toFixed(1)} cm dentro, ${r.fot} fotogrammi, errori ${r.err}` : 'nessuna misura ' + o.slice(-300)}${v ? ' (verde, <= 1,5)' : ' (braccio rosso, >= 8)'}`); }
console.log(ko ? `ROSSO lite-mani-dentro (${ko})` : 'VERDE lite-mani-dentro'); process.exit(ko ? 1 : 0);
