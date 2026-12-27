#!/usr/bin/env node
/* [giro 1894, PO-2121] GUARDIANO — NEL GOL A TRE TOCCHI LA CONCLUSIONE PARTE DA UNA DISTANZA CREDIBILE.
   MISURATO (testimone __CPM_G1892, assist riusciti gi28 scelta 1, gi29 scelta 0): quando il ricevente serviva il terzo uomo nessun compagno
   era in area, e la conclusione partiva da 29-30 u dalla linea di porta. Ora il terzo uomo attacca l'area gia' sul passaggio dell'eroe,
   restando in gioco (mai oltre il penultimo avversario ne' il pallone), e la seconda consegna e' un filtrante che lo trova in corsa.
   Distanza dalla porta: col tiro (assist_shot) quella del pallone al tiro, senza (incornata vicina) quella del punto d'incontro.
   Verde: ogni scena giudicata conclude entro 21 u (almeno 2 scene). Rosso CPM_ROSSO=1 (__CPM_NO_G1894 + __CPM_NO_G2138, che dal giro 2138 porta gia' un uomo in area su queste scene): almeno 2 scene oltre 25 u. ~5 minuti a braccio. */
/* [giro 3169] nei due bracci il 3169 e' spento: col giro acceso chi riceve porta avanti il pallone e tira lui, la seconda consegna resta per lo scarico sulla fascia e per chi non arriva */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/area-1894' + (ROSSO ? '-rosso' : ''), GLX = 48.6;
const r = spawnSync(process.execPath, ['misura-1887.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_LISTA: process.env.CPM_LISTA || '28:1,29:0', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '9', CPM_ARRAY: '__CPM_G1892', CPM_FLAGS: ROSSO ? '__CPM_NO_G3169,__CPM_NO_G1894,__CPM_NO_G2138' : '__CPM_NO_G3169' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/array.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const W = JSON.parse(fs.readFileSync(OUT + '/array.json', 'utf8')) || [];
const per = {};
for (const w of W) { if (!w || w.k == null) continue; if (w.tiro && w.dp != null) per[w.k] = w.dp; else if (per[w.k] == null && w.p && w.es !== 'chance') per[w.k] = +(GLX - w.p[0]).toFixed(1); }
const v = Object.entries(per), buoni = v.filter(([, d]) => d <= 21).length, lontani = v.filter(([, d]) => d > 25).length;
console.log((ROSSO ? '[rosso] ' : '[verde] ') + 'distanza dalla porta della conclusione: ' + v.map(([k, d]) => `scena ${k}: ${d} u`).join(' · ') + ` → scene ${v.length}, entro 21 u ${buoni}, oltre 25 u ${lontani}`);
if (v.length < 2) { console.log('❌ NON GIUDICATO: meno di 2 scene con la seconda consegna'); process.exit(2); }
if (ROSSO) { if (lontani >= 2) { console.log('✅ prova del rosso riuscita: senza la correzione si conclude da lontano'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (buoni < v.length) { console.log('❌ una conclusione a tre tocchi parte da troppo lontano'); process.exit(2); }
console.log('✅ nel gol a tre tocchi il terzo uomo conclude da una distanza credibile');
