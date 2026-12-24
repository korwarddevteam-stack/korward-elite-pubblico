#!/usr/bin/env node
/* [giro 1886, PO-2113] GUARDIANO — NESSUNO SALTA DI TESTA COL PALLONE LONTANO.
   MISURATO (misura-1885, corpi accesi, banco gi16/17/46 cross riuscito): la reazione di reparto 7.519 sul cross faceva saltare di testa
   il difensore vicino al punto d'atterraggio nel fotogramma del calcio dell'eroe, col pallone a 16-21 u: 3 scene su 3.
   Verde: ogni colpo di testa di un corpo diverso dall'eroe parte col pallone entro 5 u (almeno 3 scene giudicate).
   Rosso CPM_ROSSO=1 (__CPM_NO_G1886): almeno 2 scene con un colpo di testa partito oltre 10 u. ~2 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/testa-vuoto-1886' + (ROSSO ? '-rosso' : '');
const r = spawnSync(process.execPath, ['misura-1885.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_GI: process.env.CPM_GI || '16,17,46', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '5', CPM_FLAGS: ROSSO ? '__CPM_NO_G1886' : '' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/scene.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const d = JSON.parse(fs.readFileSync(OUT + '/scene.json', 'utf8'));
let giudicate = 0, lontane = 0, oltre5 = 0; const righe = [];
for (const [gi, fr] of Object.entries(d)) {
  if (!fr.length) continue; giudicate++; let prev = false, max = 0; const inizi = [];
  for (const f of fr) { const h = (f.mate || []).find(m => m.clip === 'header'); const b = f.ball;
    if (h && !prev && b) { const dd = Math.hypot(b.x - 50 - h.w[0], (b.y - 50) * 0.68 - h.w[1]); inizi.push(dd.toFixed(1)); max = Math.max(max, dd); } prev = !!h; }
  if (max > 10) lontane++; if (max > 5) oltre5++; righe.push(`gi${gi}: [${inizi.join(', ')}]`);
}
console.log((ROSSO ? '[rosso] ' : '[verde] ') + 'distanza del pallone all\'inizio di ogni colpo di testa · ' + righe.join(' · '));
if (giudicate < 3) { console.log('❌ NON GIUDICATO: meno di 3 scene'); process.exit(2); }
if (ROSSO) { if (lontane >= 2) { console.log('✅ prova del rosso riuscita: senza la correzione si salta col pallone lontano'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (oltre5) { console.log('❌ un colpo di testa parte col pallone oltre 5 u'); process.exit(2); }
console.log('✅ nessuno salta di testa col pallone lontano');
