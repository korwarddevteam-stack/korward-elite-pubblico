#!/usr/bin/env node
/* [giro 2702, PO-2929] GUARDIANO — NELLA MISCHIA IN AREA IL PALLONE NON RESTA LI' DAVANTI A CHI L'HA MANCATO.
   Banco gi14 «Cross basso teso», esito riuscito «mischia in area» (seme 42, film-1700 a passo fisso, corpi accesi, 384x758). Prima: dopo il tocco
   mancato l'attaccante (corpo 7, 16 Russell) restava accanto al pallone che rotolava piano finche' non arrivava il difensore, armato mezzo secondo dopo.
   Misura (scene.json): fotogrammi dal tocco mancato al difensore sul pallone. Verde <= 23. Rosso CPM_ROSSO=1 (__CPM_NO_G2702) >= 28. ~1 minuto a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO;
const OUT = `out/mischia-2702${ROSSO ? '-rosso' : ''}`;
fs.rmSync(OUT, { recursive: true, force: true });
const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'ignore', env: { ...process.env, CPM_OUT: OUT, CPM_SEME: '42', CPM_GI: '14', CPM_ESITO: 'success', CPM_SEC: '6.1', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: ROSSO ? '__CPM_NO_G2702' : '' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/scene.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const fr = ((JSON.parse(fs.readFileSync(OUT + '/scene.json', 'utf8'))['14']) || []).filter(f => f.ph === 'hl_result' && f.bw);
if (fr.length < 120 || !fr.some(f => (f.corpi || []).some(c => c[2] === 7))) { console.log(`❌ NON GIUDICATO: ${fr.length} fotogrammi d'esito, attaccante ${fr.some(f => (f.corpi || []).some(c => c[2] === 7)) ? 'visto' : 'mai visto'}`); process.exit(2); }
/* [giro 3269] prima si contavano i fotogrammi col pallone libero (nessuno entro 0,9 u): adesso l'attaccante gli resta piu' vicino e il rosso scendeva a 11.
   Si misura la cosa che il 2702 cambia davvero: quanto passa dal tocco mancato (attaccante a meno di 0,6 u) a quando un altro arriva sul pallone (0,7 u). */
const vicino = (f, si) => Math.min(9, ...(f.corpi || []).filter(c => si(c[2])).map(c => Math.hypot(c[0] - f.bw[0], c[1] - f.bw[2])));
const tocco = fr.findIndex(f => vicino(f, c => c === 7) < 0.6), arrivo = tocco < 0 ? -1 : fr.findIndex((f, i) => i > tocco && f.bw[1] < 0.4 && vicino(f, c => c !== 7) < 0.7);
if (tocco < 0) { console.log('❌ NON GIUDICATO: l\'attaccante non arriva sul pallone'); process.exit(2); }
const n = arrivo < 0 ? 999 : arrivo - tocco;
console.log(`${ROSSO ? '[rosso]' : '[verde]'} dal tocco mancato al difensore sul pallone: ${n} fotogrammi`);
if (ROSSO) { if (n >= 28) { console.log('✅ prova del rosso riuscita: senza la correzione il pallone resta li\''); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (n > 23) { console.log('❌ il pallone resta davanti a chi l\'ha mancato'); process.exit(2); }
console.log('✅ il difensore parte al tocco mancato e il pallone non resta li\'');
