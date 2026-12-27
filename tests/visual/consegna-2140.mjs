#!/usr/bin/env node
/* [giro 2140, PO-2367] GUARDIANO — NELL'ASSIST DI TESTA LA SECONDA CONSEGNA NON SI FERMA DAVANTI AL PORTIERE.
   Segnalato dal thread della camera (gi108, gi126: assist di testa riuscito). MISURATO (misura-1887, esito riuscito, 9 s): il compagno che
   riceve dall'eroe serve il terzo uomo (consegna cross_goal); il pallone avanzava a scatti (avvicinamento esponenziale) e poi restava
   quasi fermo ~2 s davanti al portiere aspettando l'uomo, che partiva con la velocita' della corsa di prima puntata all'indietro e col
   bersaglio commesso in ritardo (correva 2 s nel verso sbagliato), e a volte scendeva sotto il prato (quota -0,6).
   Ora l'uomo ha una sola guida e parte verso il punto d'incontro, il pallone avanza col suo avanzamento (passo massimo per fotogramma) e
   la parabola segue lo stesso avanzamento.
   Per scena (fotogrammi dell'esito, dal pallone oltre x 20 al pallone oltre x 44): fermata piu' lunga = fotogrammi consecutivi in cui il
   pallone avanza meno di 0,6 u nei 12 fotogrammi dopo; verde <= 12 fotogrammi, quota minima >= 0,15, pallone in porta (x >= 48).
   Rosso CPM_ROSSO=1 (__CPM_NO_G2140): almeno una scena bocciata. ~2 minuti a braccio. */
/* [giro 3169] nei due bracci il 3169 e' spento: col giro acceso chi riceve porta avanti il pallone e tira lui, la seconda consegna resta per lo scarico sulla fascia e per chi non arriva */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/consegna-2140' + (ROSSO ? '-rosso' : '');
const LISTA = process.env.CPM_LISTA || '108:0,126:0';
const r = spawnSync(process.execPath, ['misura-1887.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_LISTA: LISTA, CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '9', CPM_FLAGS: ROSSO ? '__CPM_NO_G3169,__CPM_NO_G2140' : '__CPM_NO_G3169' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/scene.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const S = JSON.parse(fs.readFileSync(OUT + '/scene.json', 'utf8')) || {};
const esiti = [];
for (const [nome, fr] of Object.entries(S)) {
  const R = (fr || []).filter(f => f && f.ph === 'hl_result' && f.bw);
  if (R.length < 40) continue;
  const i0 = R.findIndex(f => f.bw[0] > 20); let i1 = R.findIndex(f => f.bw[0] > 44);
  if (i0 < 0) continue; if (i1 < 0) i1 = R.length - 1;
  let run = 0, fermo = 0;
  for (let i = i0; i < i1; i++) { const j = Math.min(R.length - 1, i + 12); if (R[j].bw[0] - R[i].bw[0] < 0.6) { run++; fermo = Math.max(fermo, run); } else run = 0; }
  const ymin = Math.min(...R.map(f => f.bw[1])), xmax = Math.max(...R.map(f => f.bw[0]));
  const ok = fermo <= 12 && ymin >= 0.15 && xmax >= 48;
  esiti.push({ nome, fermo, ymin: +ymin.toFixed(2), xmax: +xmax.toFixed(1), ok });
}
console.log((ROSSO ? '[rosso] ' : '[verde] ') + esiti.map(e => `${e.nome}: fermata piu' lunga ${e.fermo} fotogrammi, quota minima ${e.ymin}, pallone fino a x ${e.xmax} ${e.ok ? 'ok' : 'NO'}`).join(' · '));
if (esiti.length < 2) { console.log('❌ NON GIUDICATO: meno di 2 scene misurate'); process.exit(2); }
const bocciate = esiti.filter(e => !e.ok).length;
if (ROSSO) { if (bocciate >= 1) { console.log('✅ prova del rosso riuscita: senza la correzione il pallone aspetta il compagno'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (bocciate) { console.log('❌ in ' + bocciate + ' scene il pallone si ferma o scende sotto il prato'); process.exit(2); }
console.log('✅ la seconda consegna arriva al compagno senza fermarsi');
