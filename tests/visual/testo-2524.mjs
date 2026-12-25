#!/usr/bin/env node
/* [giri 2524-2525 · PO-2751/2752] GUARDIANO testo-2524 — `npm run testo-2524`.
   Le scene a schermo intero della Nazionale e delle finali di coppa (convocazione, vigilia, chiusura) su un telefono stretto
   (360x758) col testo al 200%: a scena ferma (fuori dalle entrate animate) il tasto finale sta nello schermo, il corpo non sale
   sopra il titolo, nessun nome e' tagliato coi puntini, nessuna parola esce dallo schermo, e sotto «Fine del <torneo>» il
   torneo non e' ripetuto. Lancia i guardiani della scena (chiusura-2464, convocati-2461) con CPM_GRANDE=1.
   VERDE: chiusura G (Mondiale vinto), H (Mondiale perso) e Y (Coppa persa) · convocazione A (Mondiale), B (prima chiamata) · vigilia E (Nazionale), V (Coppa).
   ROSSO: __CPM_NO_G2524 (impaginazione di prima) su H e A deve cadere; __CPM_NO_G2525 (riga ripetuta) su G deve cadere.
   «Non giudicato» = rosso. Uso: cd tests/visual && node testo-2524.mjs   (CPM_PARTE=verde|rosso) */
import { spawnSync } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const PARTE = process.env.CPM_PARTE || 'tutto';
const gira = (script, solo, extra) => { const r = spawnSync('node', [script], { encoding: 'utf8', env: { ...process.env, CPM_GRANDE: '1', CPM_PARTE: 'verde', CPM_SOLO: solo, CPM_FOTO: '', ...extra }, timeout: 900000 });
  const out = (r.stdout || '') + (r.stderr || ''); const g = out.split('\n').filter(l => /G2524/.test(l)); return { code: r.status, g, ok: r.status === 0 && g.length === solo.split(',').length && g.every(l => /G2524 ok/.test(l)) }; };
let verde = null, rosso = null;
if (PARTE !== 'rosso') {
  const a = gira('chiusura-2464.mjs', 'G,H,Y', {}), b = gira('convocati-2461.mjs', 'A,B,E,V', {});
  [...a.g, ...b.g].forEach(l => console.log('  verde' + l));
  verde = a.ok && b.ok;
}
if (PARTE !== 'verde') {
  const a = gira('chiusura-2464.mjs', 'H', { CPM_NO2524: '1' }), b = gira('convocati-2461.mjs', 'A', { CPM_NO2524: '1' }), c = gira('chiusura-2464.mjs', 'G', { CPM_NO2525: '1' });
  const cade = (x, re) => x.g.length > 0 && x.g.some(l => /G2524 NO/.test(l) && re.test(l));
  [...a.g, ...b.g].forEach(l => console.log('  rosso 2524' + l)); c.g.forEach(l => console.log('  rosso 2525' + l));
  rosso = cade(a, /(fuori schermo [1-9]|(titolo schiacciato o corpo fuori) [1-9]\d|tagli [1-9])/) && cade(b, /tagli [1-9]/) && cade(c, /ripetuto [1-9]/);
}
if (verde !== null) console.log(`VERDE: ${verde ? 'PASSA (scene della Nazionale e delle finali leggibili a 360 px col testo al 200%, nessuna riga ripetuta)' : 'NON PASSA'}`);
if (rosso !== null) console.log(`ROSSO: ${rosso ? 'CADE come deve (__CPM_NO_G2524 impaginazione di prima · __CPM_NO_G2525 riga ripetuta)' : 'NON CADE come deve — il guardiano e\' cieco'}`);
process.exit((verde === null || verde) && (rosso === null || rosso) ? 0 : 1);
