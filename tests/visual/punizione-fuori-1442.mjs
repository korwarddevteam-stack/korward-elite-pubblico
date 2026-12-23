#!/usr/bin/env node
/* [giro 1442 PO-1669 — rosso __CPM_NO_G1442] GUARDIANO «LA PUNIZIONE FUORI NON SI ALLARGA DOPO L'ARCO».
   punizione-746 era rosso sul treno grande dal giro 1165: sulla punizione a giro fuori l'arco si chiude prima della linea (x 45-46) e la
   corsa del 1165 fino al cartellone ci aggiungeva la velocita' di lato del volo (pallone spinto 0,6-0,94 m oltre il punto deciso). Ora
   dall'arco alla linea la z va al punto deciso al calcio (src/12, blocco _w1165, W.zT).
   Strumento: il braccio verde di punizione-746 (gi13/78/81 forzate «fuori», due volte, corpi accesi, un browser per tiro).
   VERDE: punizione-746 braccio verde passa (nessuna spinta oltre 0,35 m, fuori fra 0,5 e 1,5 m dal palo).
   ROSSO (__CPM_NO_G1442, la corsa del 1165 di prima): il braccio verde di punizione-746 cade per spinta «(3)».
   I due bracci girano uno dopo l'altro (~3 minuti l'uno). Verde e rosso stampati per ultimi. */
import { spawn } from 'node:child_process';
const gira = (bnd) => new Promise((fine) => { const env = { ...process.env, CPM_SOLO: 'verde' }; if (bnd) env.CPM_BANDIERA = bnd; else delete env.CPM_BANDIERA;
  const p = spawn('node', ['punizione-746.mjs'], { env, stdio: ['ignore', 'pipe', 'pipe'] }); let log = '';
  p.stdout.on('data', d => { log += d; }); p.stderr.on('data', d => { log += d; });
  p.on('close', () => fine(log)); });
const V = await gira(''), R = await gira('__CPM_NO_G1442');
const riga = (L) => (L.split('\n').find(r => /braccio verde/.test(r)) || 'braccio verde: nessuna riga').slice(0, 400);
const okV = /✓ braccio verde/.test(V), okR = /✗ braccio verde/.test(R) && /\(3\) spinto/.test(R);
console.log(`${okR ? '✓' : '✗'} rosso __CPM_NO_G1442: ${riga(R)}`);
console.log(`${okV ? '✓' : '✗'} verde: ${riga(V)}`);
console.log(okV && okR ? '✅ punizione-fuori-1442 verde (e il rosso si vede)' : '❌ punizione-fuori-1442 rosso');
process.exit(okV && okR ? 0 : 1);
