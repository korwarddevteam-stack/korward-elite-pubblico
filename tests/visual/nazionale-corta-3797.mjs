#!/usr/bin/env node
/* [giro 3797 · PO-4024] LA NAZIONALE GIOCATA, CORTA PER OGNI RILASCIO: la finale (braccio F del 793, spesso fino ai rigori) e la qualificazione nella sosta (braccio Q del 768),
   insieme. Quarti, girone e Coppa delle Nazioni restano nelle due prove intere del treno grande. Uso: npm run nazionale-corta-3797 */
import { spawn } from 'node:child_process';
const T0 = Date.now(), gira = (f, arms) => new Promise(ok => { let o = ''; const c = spawn(process.execPath, [new URL(f, import.meta.url).pathname], { env: { ...process.env, CPM_ARMS: arms, CPM_RED: '' } });
  c.stdout.on('data', d => { o += d; }); c.stderr.on('data', d => { o += d; }); c.on('close', k => ok({ k, o })); });
const R = await Promise.all([gira('./nazionale-ko-793.mjs', 'F'), gira('./nazionale-giocata-768.mjs', 'Q')]);
for (const r of R) console.log(r.o.trim().split('\n').filter(x => !/ fase .* min /.test(x)).slice(-5).join('\n'));
const ok = R.every(r => r.k === 0); console.log(`${ok ? 'PASS' : 'FAIL'} finale e qualificazione della Nazionale giocate dal vivo, ${Math.round((Date.now() - T0) / 1000)} s`); process.exit(ok ? 0 : 1);
