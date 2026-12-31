#!/usr/bin/env node
/* [giro 1887, PO-2114] GUARDIANO — IL PIEDE DEL COMPAGNO ARRIVA AL PALLONE QUANDO IL PALLONE PARTE.
   Antonio 24/12: «le conclusioni dei compagni a volte sono sbilenche, non chiare e fanno movimenti strani con le gambe».
   MISURATO (misura-1887, corpi accesi, 211 azioni d'assist riuscite, ossa dei piedi del corpo disegnato): la clip del calcio del compagno
   (0,458 s, contatto a meta') partiva nel fotogramma in cui partiva il pallone: al colpo il piede era a 3-10 u dal pallone, 108 calci su 164
   oltre 1,5 u. Ora la clip sta sulla fase del contatto (sr.current._p1887, src/12).
   Misura: distanza piede-pallone nel fotogramma in cui la clip del calcio e' al contatto (tempo di clip piu' vicino a meta' durata).
   Verde: in ogni scena col calcio la distanza e' <= 1,2 u (almeno 5 scene col calcio).
   Rosso CPM_ROSSO=1 (__CPM_NO_G1887): almeno 4 scene oltre 2 u. ~1 minuto a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/piede-pallone-1887' + (ROSSO ? '-rosso' : '');
const r = spawnSync(process.execPath, ['misura-1887.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_LISTA: process.env.CPM_LISTA || '47:0,29:0,64:2,25:0,19:0,37:1,56:2', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '5', CPM_FLAGS: ROSSO ? '__CPM_NO_G1887' : '' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/scene.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const d = JSON.parse(fs.readFileSync(OUT + '/scene.json', 'utf8'));
let scene = 0, lontani = 0, oltre2 = 0; const righe = [];
for (const [gk, fr] of Object.entries(d)) {
  let best = null;
  for (const f of fr) for (const m of (f.mate || [])) if (m.gn === 'kick' && m.gw >= 0.3 && m.t != null && m.dur && m.pd != null) { const e = Math.abs(m.t - (m.dur > 0.7 ? 0.43 : m.dur * 0.5)); /* [giro 3949] il tiro nuovo tocca il pallone a 0,43 s di clip, non a meta' */ if (!best || e < best.e) best = { e, pd: m.pd }; }
  if (!best) { righe.push(`gi${gk}: nessun calcio`); continue; }
  scene++; if (best.pd > 1.2) lontani++; if (best.pd > 2) oltre2++; righe.push(`gi${gk}: ${best.pd.toFixed(2)} u`);
}
console.log((ROSSO ? '[rosso] ' : '[verde] ') + 'piede-pallone al contatto: ' + righe.join(' · ') + ` → scene col calcio ${scene}, oltre 1,2 u ${lontani}, oltre 2 u ${oltre2}`);
if (scene < 5) { console.log('❌ NON GIUDICATO: meno di 5 scene col calcio del compagno'); process.exit(2); }
if (ROSSO) { if (oltre2 >= 4) { console.log('✅ prova del rosso riuscita: senza la correzione il compagno calcia col pallone gia\' partito'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (lontani) { console.log('❌ il compagno calcia col pallone lontano dal piede'); process.exit(2); }
console.log('✅ il piede del compagno arriva al pallone quando il pallone parte');
