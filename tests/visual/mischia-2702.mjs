#!/usr/bin/env node
/* [giro 2702, PO-2929] GUARDIANO — NELLA MISCHIA IN AREA IL PALLONE NON RESTA LI' DAVANTI A CHI L'HA MANCATO.
   Banco gi14 «Cross basso teso», esito riuscito «mischia in area» (seme 42, film-1700 a passo fisso, corpi accesi, 384x758). Prima: dopo il tocco
   mancato l'attaccante (corpo 7, 16 Russell) restava accanto al pallone che rotolava piano finche' non arrivava il difensore, armato mezzo secondo dopo.
   Misura (scene.json): fotogrammi col pallone a terra, nessuno entro 0,9 u e l'attaccante entro 2,5 u. Verde <= 8 (misurato 4). Rosso CPM_ROSSO=1
   (__CPM_NO_G2702) >= 12 (misurato 18). ~1 minuto a braccio. */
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
let n = 0;
for (const f of fr.slice(83)/* la rincorsa del giro 3211 sposta il cross di 1,1 s */) { const b = f.bw; if (b[1] > 0.4) continue;
  const d = (f.corpi || []).map(c => [c[2], Math.hypot(c[0] - b[0], c[1] - b[2])]); const a = d.find(x => x[0] === 7);
  if (d.length && Math.min(...d.map(x => x[1])) > 0.9 && a && a[1] < 2.5) n++; }
console.log(`${ROSSO ? '[rosso]' : '[verde]'} pallone libero accanto a chi l'ha mancato: ${n} fotogrammi`);
if (ROSSO) { if (n >= 12) { console.log('✅ prova del rosso riuscita: senza la correzione il pallone resta li\''); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (n > 8) { console.log('❌ il pallone resta davanti a chi l\'ha mancato'); process.exit(2); }
console.log('✅ il difensore parte al tocco mancato e il pallone non resta li\'');
