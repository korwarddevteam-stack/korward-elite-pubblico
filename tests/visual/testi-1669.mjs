#!/usr/bin/env node
/* [giro 1669] GUARDIANO testi-1669 (statico) — la Coppa delle Nazioni si chiama cosi' anche nel diario («🌍 Nations Cup: 2-1 vs …»)
   e nell'avviso fra una gara e l'altra del girone («🌍 Nations Cup: Partita 2/3 …»), visti in una carriera di 4 stagioni. Verde:
   in src/ la scritta «Nations Cup» compare solo nei commenti e nei rami del rosso window.__CPM_NO_G1669, e la regola inglese di
   testi-1665 la riconosce (rosso: la frase di prima viene segnalata). */
import fs from 'node:fs'; import path from 'node:path';
const dir = new URL('../../src/', import.meta.url).pathname; const dif = []; let righe = 0, rossi = 0;
for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.jsx'))) {
  fs.readFileSync(path.join(dir, f), 'utf8').split('\n').forEach((l, i) => {
    const senza = l.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/, '');
    if (!/Nations Cup/.test(senza)) return; righe++;
    if (/__CPM_NO_G1669\)\?"(🌍 )?Nations Cup"/.test(senza)) { rossi++; return; }
    dif.push(`${f}:${i + 1} «Nations Cup» visibile`);
  });
}
const EN = fs.readFileSync(new URL('./testi-1665.mjs', import.meta.url), 'utf8').match(/^const EN = (\/.*\/i);/m);
const re = EN ? eval(EN[1]) : null;
const vede = !!(re && re.test('🌍 Nations Cup: Partita 2/3 del girone completata'));
console.log(`righe con «Nations Cup» fuori dai commenti: ${righe} · nei rami del rosso: ${rossi} · la regola inglese di testi-1665 la vede: ${vede ? 'si' : 'NO'}`);
if (rossi < 2) dif.push('i due rami del rosso non ci sono (non giudicato)');
if (!vede) dif.push('rosso: la regola inglese di testi-1665 non riconosce «Nations Cup»');
if (dif.length) { for (const d of dif) console.log('✗ ' + d); console.log('❌ testi-1669'); process.exit(1); }
console.log('✅ testi-1669 VERDE'); process.exit(0);
