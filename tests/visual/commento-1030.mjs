#!/usr/bin/env node
/* [giro 1030 · PO-1220] NESSUN COMMENTO NUDO FRA I FIGLI DI UN TAG JSX (lezione 7.529, tornata col giro 1019).
   Un commento messo come figlio JSX senza graffe non e' un commento: Babel lo rende come TESTO IN PAGINA
   (la 7.999.381 mostrava un commento di codice in chiaro in cima a ogni schermata di carriera).
   Metodo: si traduce il blocco JSX con lo stesso Babel del sito e si cercano i figli-stringa che iniziano
   per «/*» o «//» dentro una createElement. Verde = zero; rosso (CPM_PROVA_ROSSO=1 o __CPM_NO_G1030=1) = si inietta
   un commento nudo nel sorgente di prova e la sonda DEVE trovarlo. Statico, ~3 s, niente browser. */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const __d = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const Babel = require(path.join(__d, 'node_modules', '@babel', 'standalone'));
const html = fs.readFileSync(path.join(__d, '..', '..', 'CARRIER-MANAGER-AV.html'), 'utf8');
const TAG = '<script type="text/babel" data-presets="react">';
const a = html.indexOf(TAG) + TAG.length, b = html.lastIndexOf('</script>');
let src = html.slice(a, b);
const rosso = process.env.CPM_PROVA_ROSSO === '1' || process.env.__CPM_NO_G1030 === '1';
if (rosso) {
  const k = 'ReactDOM.createRoot';
  const i = src.lastIndexOf(k);
  if (i < 0) { console.log('ROSSO non preparabile: ancora non trovata'); process.exit(3); }
  src = src.slice(0, i) + 'const __p1030=<div>x</div>;const __q1030=<div><span>y</span>/* commento nudo */</div>;\n' + src.slice(i);
}
const code = Babel.transform(src, { presets: ['react'], compact: false, comments: false }).code;
const rx = /(?:,\s*|\(\s*)"\s*(\/\*|\/\/)[^"\n]{0,160}"/g;
const trovati = []; let m;
while ((m = rx.exec(code))) {
  const riga = code.slice(0, m.index).split('\n').length;
  /* solo figli di createElement: la riga precedente o la stessa deve contenere createElement */
  const ctx = code.slice(Math.max(0, m.index - 400), m.index);
  if (/createElement\(/.test(ctx) && !/(["'`]\s*\+|:\s*"[^"]*$)/.test(ctx.slice(-40))) trovati.push(m[0].replace(/\s+/g, ' ').slice(0, 120));
}
console.log(`commento-1030: figli JSX che sono un commento nudo = ${trovati.length}${rosso ? ' (braccio rosso)' : ''}`);
trovati.slice(0, 10).forEach(t => console.log('  ·', t));
if (rosso) { if (trovati.length >= 1) { console.log('ROSSO: la sonda vede il difetto iniettato (esito atteso)'); process.exit(0); } console.log('ROSSO CIECO: la sonda non vede il difetto iniettato'); process.exit(1); }
process.exit(trovati.length === 0 ? 0 : 1);
