#!/usr/bin/env node
/* [giro 1891, PO-2118] GUARDIANO — LO STOP DEL COMPAGNO SULL'ASSIST E' SUL SUO PIEDE, E IL PALLONE NON CI SALTA.
   Coordinatore 24/12, dalla richiesta di Antonio sulle chiusure e sui compagni: «pallone che non tocca il piede».
   MISURATO (misura-1887, 16 assist riusciti, corpi accesi): nel beat di controllo (src/12, _rcvCtl) il pallone veniva messo a 0,7 u in +x
   dalla radice logica. All'apertura dello stop era ancora a ~2 u: saltava in un fotogramma di 1,0-2,6 u (7 scene su 8); e col compagno
   che arriva di corsa di lato il pallone gli restava accanto, a 0,7-0,9 u dal piede piu' vicino a fine stop (gi187, gi52, gi188).
   Ora il pallone rotola fino al piede piu' vicino del corpo disegnato (al piu' 14 u/s rispetto a lui) e quando parte il calcio resta
   dov'e' rispetto alla radice.
   Misure per scena: passo del pallone nel primo fotogramma dello stop; distanza piede-pallone nell'ultimo fotogramma dello stop.
   Verde: in ogni scena passo <= 0,7 u e piede-pallone <= 0,45 u (almeno 5 scene con lo stop).
   Rosso CPM_ROSSO=1 (__CPM_NO_G1891 + 2708 + 2710): almeno 4 scene fuori dalle soglie del verde (dal giro 2708 il pallone arriva piu' piano e lo scarto senza correzione e' 0,8-1,1 u). ~4 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/stop-1891' + (ROSSO ? '-rosso' : '');
const r = spawnSync(process.execPath, ['misura-1887.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_LISTA: process.env.CPM_LISTA || '187:0,52:2,188:1,111:0,141:2,113:2', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '5', CPM_FLAGS: ROSSO ? '__CPM_NO_G1891,__CPM_NO_G2708,__CPM_NO_G2710,__CPM_NO_G3914' : '__CPM_NO_G3914' /* [giro 3914] chi e' di spalle ora gira col pallone invece dello stop: spento nei due bracci */ } });
if (r.status !== 0 || !fs.existsSync(OUT + '/scene.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const d = JSON.parse(fs.readFileSync(OUT + '/scene.json', 'utf8'));
const pos = b => [b.x - 50, (b.y - 50) * 0.68];
let scene = 0, male = 0, brutte = 0; const righe = [];
for (const [gk, fr] of Object.entries(d)) {
  let prev = null, salto = null, fine = null;
  for (const f of fr) { if (!f.ball) continue; const p = pos(f.ball), st = (f.mate || []).find(m => m.gn === 'receive');
    if (st) { if (salto == null && prev) salto = Math.hypot(p[0] - prev[0], p[1] - prev[1]); if (st.pd != null) fine = st.pd; }
    prev = p; }
  if (salto == null || fine == null) { righe.push(`gi${gk}: nessuno stop`); continue; }
  scene++; if (salto > 0.7 || fine > 0.45) male++; if (salto > 0.9 || fine > 0.6) brutte++;
  righe.push(`gi${gk}: passo ${salto.toFixed(2)} u, piede-pallone ${fine.toFixed(2)} u`);
}
console.log((ROSSO ? '[rosso] ' : '[verde] ') + 'stop del compagno: ' + righe.join(' · ') + ` → scene con lo stop ${scene}, fuori soglia ${male}, brutte ${brutte}`);
if (scene < 5) { console.log('❌ NON GIUDICATO: meno di 5 scene con lo stop del compagno'); process.exit(2); }
if (ROSSO) { if (male >= 4) { console.log('✅ prova del rosso riuscita: senza la correzione il pallone salta sul compagno o gli resta accanto'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (male) { console.log('❌ lo stop del compagno non e\' sul suo piede'); process.exit(2); }
console.log('✅ lo stop del compagno e\' sul suo piede e il pallone ci rotola');
