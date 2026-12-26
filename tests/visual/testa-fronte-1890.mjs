#!/usr/bin/env node
/* [giro 1890, PO-2117] GUARDIANO — IL PALLONE DELL'INCORNATA DEL COMPAGNO PARTE DALLA FRONTE.
   Coordinatore 24/12, dalla richiesta di Antonio sulle conclusioni dei compagni: «guarda i colpi di testa a figura intera».
   MISURATO (misura-1887 campo «ph», corpi accesi, 30 cross d'assist riusciti): durante la sospensione dell'incornata il pallone stava
   fermo a quota 1,57 e 0,6 u davanti al corpo logico, mentre la clip di testa alzava la fronte fino a 1,8-1,9: al distacco la testa era
   a 0,65-0,75 u dal pallone (13 scene su 13), cioe' il pallone partiva dal mento. Meta' dello scarto era il richiamo a terra «y rest 0.22».
   Ora il pallone segue la fronte del corpo disegnato (src/12, sospensione _cgHold) e il richiamo a terra lo salta.
   Misura: distanza fra l'osso della testa e il pallone nell'ultimo fotogramma prima che il pallone si stacchi (al fotogramma dopo la
   distanza cresce di oltre 0,3 u).
   Verde: in ogni scena con l'incornata la distanza e' <= 0,5 u (almeno 5 scene).
   Rosso CPM_ROSSO=1 (__CPM_NO_G1890 e, dal giro 2969, __CPM_NO_G2969: il gesto armato in volo porta gia' il pallone sulla fronte): almeno 4 scene oltre 0,6 u. ~6 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/testa-fronte-1890' + (ROSSO ? '-rosso' : '');
const r = spawnSync(process.execPath, ['misura-1887.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_LISTA: process.env.CPM_LISTA || '46:0,67:2,100:0,101:1,177:1,176:1', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '7', CPM_FLAGS: ROSSO ? '__CPM_NO_G1890,__CPM_NO_G2969' : '' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/scene.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const d = JSON.parse(fs.readFileSync(OUT + '/scene.json', 'utf8'));
let scene = 0, lontani = 0, oltre = 0; const righe = [];
for (const [gk, fr] of Object.entries(d)) {
  const rows = [];
  for (const f of fr) for (const m of (f.mate || [])) if (m.gn === 'header' && m.gw >= 0.3 && m.ph && f.ball) rows.push({ ph: m.ph, b: f.ball });
  let dep = null;
  for (let j = 1; j < rows.length; j++) if (rows[j].ph[0] - rows[j - 1].ph[0] > 0.3) { dep = rows[j - 1]; break; } /* il distacco: il fotogramma dopo il pallone si allontana dalla testa di colpo */
  if (!dep) { righe.push(`gi${gk}: nessuna incornata`); continue; }
  scene++; const dd = dep.ph[0]; if (dd > 0.5) lontani++; if (dd > 0.6) oltre++; righe.push(`gi${gk}: ${dd.toFixed(2)} u (testa ${dep.ph[1]}, pallone ${dep.ph[2]})`);
}
console.log((ROSSO ? '[rosso] ' : '[verde] ') + 'testa-pallone al distacco: ' + righe.join(' · ') + ` → scene con l'incornata ${scene}, oltre 0,5 u ${lontani}, oltre 0,6 u ${oltre}`);
if (scene < 5) { console.log('❌ NON GIUDICATO: meno di 5 scene con l\'incornata del compagno'); process.exit(2); }
if (ROSSO) { if (oltre >= 4) { console.log('✅ prova del rosso riuscita: senza la correzione il pallone parte dal mento'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (lontani) { console.log('❌ il pallone dell\'incornata parte lontano dalla testa'); process.exit(2); }
console.log('✅ il pallone dell\'incornata parte dalla fronte del compagno');
