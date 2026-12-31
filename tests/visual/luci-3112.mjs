#!/usr/bin/env node
/* [bug 31/12] GUARDIANO luci-3112 (statico, ~1 s). In una partita giocata dal vivo e' uscito l'errore di pagina
   «_lu1676.applica is not a function». Causa (src/12): allo smontaggio della partita la pulizia della memoria del giro 2482b
   (_spoglia2482 su window.__CPM_LUCE1676) toglie all'oggetto delle luci del giro 1676 tutte le funzioni (applica, veste, gira) e i
   valori non semplici; chi lo chiama DOPO (la precompilazione in ritardo del giro 714, la foto del prato bagnato del giro 1678, gli arredi
   nati tardi, il ciclo che gira lo stadio) trova l'oggetto svuotato. VERDE: ogni chiamata a _lu1676.applica/veste/gira nel codice di src/12
   controlla prima che la funzione ci sia (typeof … === 'function'). ROSSO (CPM_ROSSO=1): lo stesso controllo sul src/12 di prima della
   correzione (git, commit a5368bb7) deve trovare chiamate senza controllo. Uso: cd tests/visual && node luci-3112.mjs */
import fs from 'node:fs';
import { execSync } from 'node:child_process';
const ROSSO = process.env.CPM_ROSSO === '1';
const radice = new URL('../../', import.meta.url).pathname;
const src = ROSSO ? execSync('git show a5368bb7:src/12-three-match-view.jsx', { cwd: radice, maxBuffer: 1 << 28 }).toString() : fs.readFileSync(radice + 'src/12-three-match-view.jsx', 'utf8');
const re = /((?:sr\.current\.)?_lu1676)\.(applica|veste|gira)\(/g; let m, tot = 0; const senza = [];
while ((m = re.exec(src))) { tot++; const prima = src.slice(Math.max(0, m.index - 260), m.index);
  const ok = prima.includes(`typeof ${m[1]}.${m[2]}==='function'`) || /_lu1676=luce1676\([^;]*\);$/.test(prima)/* appena creato: le funzioni ci sono */;
  if (!ok) { const riga = src.slice(0, m.index).split('\n').length; senza.push(`riga ${riga}: ${m[1]}.${m[2]}(`); } }
const html = fs.readFileSync(radice + 'CARRIER-MANAGER-AV.html', 'utf8'); const nelSito = (html.match(/__CPM_NO_GLUCI3112/g) || []).length;
console.log(`  chiamate alle luci ${tot} · senza controllo ${senza.length}${senza.length ? ' (' + senza.join(' · ') + ')' : ''}${ROSSO ? '' : ' · controllo nel file del gioco ' + nelSito}`);
const pass = ROSSO ? senza.length > 0 : (tot >= 5 && senza.length === 0 && nelSito >= 5);
console.log(`${pass ? '✅ PASS' : '❌ FAIL'} luci-3112 [${ROSSO ? 'rosso' : 'verde'}]`);
process.exit(pass ? 0 : 1);
