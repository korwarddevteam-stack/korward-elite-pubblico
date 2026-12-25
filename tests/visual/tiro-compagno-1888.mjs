#!/usr/bin/env node
/* [giro 1888, PO-2115] GUARDIANO — IL COMPAGNO TIRA DA UN PUNTO CREDIBILE E IL TIRO VA DRITTO IN PORTA.
   Antonio 24/12: «le conclusioni dei compagni a volte sono sbilenche, non chiare».
   MISURATO (misura-1887, 211 azioni d'assist riuscite): il compagno riceveva sul fondo a 11-21 u di lato (angolo sulla porta 5-14 gradi) e
   il tiro che segna correva prima parallelo alla linea di porta (la x arrivava subito a 2 u dalla rete, la z calava piano) e poi entrava.
   Ora la palla va incontro al ricevente dentro un cono verso la porta e il tiro va dritto verso un punto dentro i pali (src/12, rosso __CPM_NO_G1888).
   Per ogni scena: punto del calcio del compagno (corpo disegnato), angolo sotto cui vede la porta e scarto massimo del pallone dalla retta
   calcio-arrivo nel primo secondo e mezzo.
   Verde: ogni tiro da meno di 10 u dalla linea di porta vede la porta sotto almeno 14 gradi e nessuno scarto supera 2,5 u (almeno 6 scene).
   Rosso CPM_ROSSO=1: almeno 3 scene fuori da una delle due regole. ~1 minuto a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/tiro-compagno-1888' + (ROSSO ? '-rosso' : '');
const r = spawnSync(process.execPath, ['misura-1887.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_LISTA: process.env.CPM_LISTA || '176:0,57:0,91:2,89:0,66:2,95:2,20:2,64:2', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '5', CPM_FLAGS: ROSSO ? '__CPM_NO_G1888' : '' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/scene.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const d = JSON.parse(fs.readFileSync(OUT + '/scene.json', 'utf8')), GX = 48.6;
let scene = 0, male = 0; const righe = [];
for (const [gk, fr] of Object.entries(d)) {
  const i0 = fr.findIndex(f => (f.mate || []).some(m => m.gn === 'kick' && m.gw >= 0.3)); if (i0 < 0) { righe.push(`gi${gk}: nessun calcio`); continue; }
  const [x, z] = fr[i0].mate.find(m => m.gn === 'kick').w;
  const P = fr.slice(i0, i0 + 45).filter(f => f.ball).map(f => [f.ball.x - 50, (f.ball.y - 50) * 0.68]);
  let e = P.findIndex(p => p[0] >= GX); if (e < 0) { e = P.findIndex((p, i) => i > 3 && P[i + 1] && P[i + 1][0] < p[0] - 0.1 && p[0] > P[0][0] + 1); if (e < 0) e = P.length - 1; } /* [giro 2543] tiro parato: la retta finisce sul portiere, il rimbalzo non e' il tiro */ const a = P[0], b = P[e], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  let dev = 0; for (const p of P.slice(0, e + 1)) dev = Math.max(dev, Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L);
  const ang = Math.abs(Math.atan2(3.35 - z, GX - x) - Math.atan2(-3.35 - z, GX - x)) * 180 / Math.PI;
  const ko = (GX - x < 10 && ang < 14) || dev > 2.5; scene++; if (ko) male++;
  righe.push(`gi${gk}: da (${x.toFixed(1)},${z.toFixed(1)}) ${ang.toFixed(1)}° scarto ${dev.toFixed(1)}${ko ? ' ✗' : ''}`);
}
console.log((ROSSO ? '[rosso] ' : '[verde] ') + righe.join(' · ') + ` → scene ${scene}, fuori regola ${male}`);
if (scene < 6) { console.log('❌ NON GIUDICATO: meno di 6 scene col tiro del compagno'); process.exit(2); }
if (ROSSO) { if (male >= 3) { console.log('✅ prova del rosso riuscita: senza la correzione il compagno tira dal fondo e il tiro fa la curva'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (male) { console.log('❌ tiro del compagno da un punto non credibile o storto'); process.exit(2); }
console.log('✅ il compagno tira da un punto credibile e il tiro va dritto in porta');
