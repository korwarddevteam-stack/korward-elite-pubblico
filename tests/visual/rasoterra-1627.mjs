#!/usr/bin/env node
/* GUARDIANO giro 1627 (PO-1854) — UN TIRO «RASOTERRA» NON ESCE MAI SOPRA LA TRAVERSA. Senza browser: prende altoFuori1165 dal sorgente (src/05) e la
   chiama con ogni pulsante delle situazioni che dice «rasoterra», come tiro, punizione, rigore e testa, su 1000 semi. VERDE: 0 alti; gli altri tiri di
   potenza restano alti fra il 45 e il 65%. ROSSO (__CPM_NO_G1627): almeno il 10% alti. ~1 s.   node rasoterra-1627.mjs */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const SRC = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'src'), leggi = n => fs.readFileSync(path.join(SRC, fs.readdirSync(SRC).find(f => f.startsWith(n + '-'))), 'utf8');
const s = leggi('05'), i = s.indexOf('function altoFuori1165('), corpo = s.slice(i, s.indexOf('\n}\n', i) + 2);
const crea = rosso => new Function('window', '_CPM_TEST', corpo + ';return altoFuori1165;')(rosso ? { __CPM_NO_G1627: 1 } : {}, false);
const nomi = [...new Set([...leggi('04').matchAll(/"([^"]{3,60})"/g)].map(m => m[1]).filter(x => /raso ?terra/i.test(x) && x.length < 40))];
const quota = (f, tipo, v, l) => { let n = 0; for (let k = 0; k < 1000; k++) if (f(tipo, v, l, k)) n++; return n / 1000; };
const motivi = [], TIPI = [['shot', 'shot_power'], ['freekick', 'freekick_direct'], ['penalty', ''], ['header', '']], verde = crea(false), rosso = crea(true);
if (nomi.length < 2) motivi.push(`non giudicato: ${nomi.length} pulsanti rasoterra trovati`);
let peggio = 0; for (const l of nomi) for (const [t, v] of TIPI) { const q = quota(verde, t, v, l); if (q > 0) motivi.push(`«${l}» ${t}: ${q * 100}% alti`); peggio = Math.max(peggio, quota(rosso, t, v, l)); }
const pot = quota(verde, 'shot', 'shot_power', 'Tiro di potenza'); if (pot < 0.45 || pot > 0.65) motivi.push(`tiro di potenza alto ${pot * 100}%`);
if (peggio < 0.1) motivi.push('il rosso non riproduce');
console.log(`  pulsanti rasoterra: ${nomi.join(' · ')}\n  senza la correzione fino al ${peggio * 100}% alti · tiro di potenza ${pot * 100}% alti`); motivi.forEach(m => console.log('  · ' + m));
console.log(motivi.length ? '❌ rasoterra-1627 ROSSO' : '✅ rasoterra-1627 VERDE (verde + rosso)'); process.exit(motivi.length ? 1 : 0);
