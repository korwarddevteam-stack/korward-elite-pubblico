#!/usr/bin/env node
/* [giro 1845, PO-2072] GUARDIANO — IL COMPAGNO CHE CONCLUDE CALCIA UNA VOLTA SOLA.
   Antonio 24/12: «le conclusioni dei compagni a volte sono sbilenche e fanno movimenti strani con le gambe».
   MISURATO (misura-1845, corpi accesi, banco gi16/25/26/47 esito riuscito): la richiesta del calcio del compagno (_mateFx 0,55 s) vive
   piu' della clip; finita la clip il gesto si rilasciava e veniva RIMONTATO con l'altra clip (kick~m = destro, kick = sinistro):
   due calci con due piedi diversi a pallone gia' partito, 4 scene su 4. Ora una richiesta finita e' spesa (_mfx.s1845, src/12).
   Verde: in ogni scena misurata al piu' UN montaggio di calcio del compagno (almeno 3 scene col calcio).
   Rosso CPM_ROSSO=1 (__CPM_NO_G1845): almeno 2 scene con due montaggi. ~2 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/doppio-calcio-1845' + (ROSSO ? '-rosso' : '');
const r = spawnSync(process.execPath, ['misura-1845.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_GI: process.env.CPM_GI || '47,25,26,16', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '5', CPM_FLAGS: ROSSO ? '__CPM_NO_G1845' : '' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/scene.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const d = JSON.parse(fs.readFileSync(OUT + '/scene.json', 'utf8'));
let scene = 0, doppie = 0; const righe = [];
for (const [gi, fr] of Object.entries(d)) {
  let n = 0, prec = null;
  for (const f of fr) { const k = (f.mate || []).find(m => m.gn === 'kick'); const c = k ? k.clip : null; if (c && (c !== prec)) n++; prec = c; }
  if (n) { scene++; if (n > 1) doppie++; } righe.push(`gi${gi}: ${n} calci`);
}
console.log((ROSSO ? '[rosso] ' : '[verde] ') + righe.join(' · ') + ` → scene col calcio ${scene}, con doppio calcio ${doppie}`);
if (scene < 3) { console.log('❌ NON GIUDICATO: meno di 3 scene col calcio del compagno'); process.exit(2); }
if (ROSSO) { if (doppie >= 2) { console.log('✅ prova del rosso riuscita: senza la correzione il compagno calcia due volte'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (doppie) { console.log('❌ il compagno calcia due volte nella stessa conclusione'); process.exit(2); }
console.log('✅ il compagno che conclude calcia una volta sola');
