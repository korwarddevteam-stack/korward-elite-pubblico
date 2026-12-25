#!/usr/bin/env node
/* [giro 2701, PO-2928] GUARDIANO — SULLA PALLA CHE BALLA IL PORTIERE CI VA SOPRA.
   Banco gi50 «Triangolo e cross», esito riuscito «il compagno non riesce a concludere — palla che balla» (seme 42, film-1700 a passo fisso,
   corpi accesi, 384x758). Prima: il pallone moriva a 2-3 u dal portiere e a un metro dal compagno, e i due restavano fermi fino al finale.
   Misura (scene.json: pallone bw e corpi, portiere «G11»): primo fotogramma col pallone in mano al portiere (quota >= 0,8 e entro 1,2 u da lui
   in pianta) e quanto ha camminato il portiere. Verde: lo prende. Rosso CPM_ROSSO=1 (__CPM_NO_G2701): non lo prende. ~1 minuto a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO;
const OUT = `out/palla-che-balla-2701${ROSSO ? '-rosso' : ''}`;
fs.rmSync(OUT, { recursive: true, force: true });
const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'ignore', env: { ...process.env, CPM_OUT: OUT, CPM_SEME: '42', CPM_GI: '50', CPM_ESITO: 'success', CPM_SEC: '8', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: ROSSO ? '__CPM_NO_G2701' : '' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/scene.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const fr = (JSON.parse(fs.readFileSync(OUT + '/scene.json', 'utf8'))['50']) || [];
const gk = f => (f.corpi || []).find(c => c[2] === 'G11');
const vivi = fr.filter(f => f.ph === 'hl_result' && f.bw && gk(f));
if (vivi.length < 120) { console.log(`❌ NON GIUDICATO: ${vivi.length} fotogrammi d'esito col portiere`); process.exit(2); }
const g0 = gk(vivi[0]);
let presa = -1, strada = 0;
vivi.forEach((f, i) => { const g = gk(f); if (i) { const p = gk(vivi[i - 1]); strada += Math.hypot(g[0] - p[0], g[1] - p[1]); }
  if (presa < 0 && f.bw[1] >= 0.8 && Math.hypot(f.bw[0] - g[0], f.bw[2] - g[1]) < 1.2) presa = i; });
console.log(`${ROSSO ? '[rosso]' : '[verde]'} portiere da (${g0[0]}, ${g0[1]}): ${presa >= 0 ? `pallone in mano al fotogramma ${presa}` : 'pallone mai in mano'} · strada ${strada.toFixed(1)} u`);
if (ROSSO) { if (presa < 0) { console.log('✅ prova del rosso riuscita: senza la correzione il portiere guarda la palla che balla'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (presa < 0 || strada < 0.8) { console.log('❌ il portiere non va sulla palla che balla'); process.exit(2); }
console.log('✅ il portiere va sulla palla che balla e la raccoglie');
