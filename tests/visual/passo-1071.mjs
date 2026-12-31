#!/usr/bin/env node
/* [giro 1071 — PO-1301, numeri provvisori] GUARDIANO passo-1071 (statico, ~0 s): il passo di «Vai al prossimo momento» sul telefono
   e' quello del banco. Misura (sonda attese-1071.mjs, CPU 4x): ogni settimana la corsa fa 4 passi (vivi la settimana, chiudi la
   finestra, prepara la partita, simula); fra un passo e l'altro aspettava 320 ms fuori dal banco e 220 sul banco, dove girano TUTTI i
   guardiani della corsa. Ora 220 anche sul telefono: -0,4 s a settimana, ~15 s a stagione, comportamento gia' collaudato.
   Legge l'espressione del ritardo in src/18 e la valuta nei tre casi: telefono (deve dare 220), banco (220), rosso __CPM_NO_G1071 (320).
   Prova del rosso: CPM_PROVA_ROSSO=1 valuta il telefono COL rosso acceso e deve vedere 320. Uscita 0 verde (o rosso riuscito), 1 rosso, 2 non giudicato. */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const src = fs.readFileSync(path.join(ROOT, 'src/18-career-app.jsx'), 'utf8');
/* [giro rossi 30/12] dal giro 3449/3456 il ritardo e' la variabile _ms, calcolata dalla riga «let _ms=…» subito sopra: si valuta quella espressione */
const m = src.match(/let _ms=(\(typeof window!=="undefined"&&window\.__CPM_SALTA_MS\).+?);\n/);
if (!m) { console.log('[passo-1071] NON GIUDICATO: ritardo della corsa non trovato in src/18'); process.exit(2); }
const val = (test, rosso) => { const window = rosso ? { __CPM_NO_G1071: true } : {}; const _CPM_TEST = test; const _g3456 = () => true; return eval(m[1]); };/* eslint-disable-line no-eval */
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const tel = val(false, ROSSO), banco = val(true, false), rosso = val(false, true);
console.log(`ritardo fra due passi: telefono ${tel} ms · banco ${banco} ms · telefono col rosso ${rosso} ms`);
const ok = tel === banco && tel <= 220 && rosso === 320;
if (ROSSO) { console.log(tel === 320 ? '[passo-1071] PROVA DEL ROSSO RIUSCITA: col rosso il telefono torna a 320 ms' : '[passo-1071] PROVA DEL ROSSO FALLITA'); process.exit(tel === 320 ? 0 : 1); }
console.log(ok ? '[passo-1071] VERDE' : '[passo-1071] ROSSO'); process.exit(ok ? 0 : 1);
