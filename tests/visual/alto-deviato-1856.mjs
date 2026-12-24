#!/usr/bin/env node
/* [giro 1856 · PO-2083] GUARDIANO «il tiro deviato sopra la traversa non e' colpa di chi tira» — `npm run alto-deviato-1856`.
   MISURATO: quando il motore decide che un difensore devia il tiro (giro 796) e il tiro fuori esce alto (giro 1165), il riquadro diceva
   «Troppo sotto il pallone: vola sopra la traversa» e subito sotto «Deviato da NUNES: calcio d'angolo».
   Partite vere di carriera (corpi spenti, 2x, pilota seedato), provocate: tiro fuori sempre alto (__CPM_ALTO1165=1) e deviazione del motore
   su una fascia larga (__CPM_DEV804_LARGO). Testimone __CPM_G1856 = la riga dell'esito di ogni tiro alto che il motore ha deviato.
   VERDE: almeno 2 casi, e ogni riga nomina la deviazione. ROSSO (__CPM_NO_G1856): almeno 2 casi, e nessuna riga la nomina.
   «Non giudicato» (meno di 2 casi, partita non arrivata al minuto, errori di pagina) = rosso.
   Uso: CPM_CHROME=… node alto-deviato-1856.mjs · CPM_SOLO=verde|rosso · CPM_NOMI=a,b */
import { apriCarriera166, apriPrompt166, gioca166 } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const NOMI = (process.env.CPM_NOMI || 'Collaudo Salienti,Paolo Riva').split(','), FERMA = +(process.env.CPM_FERMA || 85);
const DEV = /deviazion|deviat|tocco del difensore/i;
async function partita(nome, rosso, k) {
  const init = { __CPM_ALTO1165: 1, __CPM_DEV804_LARGO: 30, __CPM_G1856: [], __CPM_REC: 1 }; if (rosso) init.__CPM_NO_G1856 = true;
  const A = await apriCarriera166({ init, nome, vel: '2', glb: false, reseed: 1000 + 77 * k }); const o = { nome, casi: [], min: 0, dev: [] };
  try {
    if (!A.W) throw new Error('nessuna settimana con giornata di lega');
    await apriPrompt166(A.page);
    o.min = (await gioca166(A.page, 'intera', { seme: 7300, tetto: 480000, fermaAlMinuto: FERMA })).minMax || 0;
    Object.assign(o, await A.page.evaluate(() => ({ casi: window.__CPM_G1856 || [], dev: (window.__CPM_DEV796 || []).filter(x => x.dev).map(x => x.min + "' " + x.es) })));
  } catch (e) { o.err = String(e.message).slice(0, 160); }
  if (A.errs.length) o.err = (o.err || '') + ' ' + A.errs.slice(0, 2).join(' '); await A.b.close(); A.srv.close(); return o;
}
let ok = true; const fin = [];
for (const br of process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']) {
  const P = await Promise.all(NOMI.map((n, k) => partita(n.trim(), br === 'rosso', k)));
  const C = P.flatMap(p => p.casi), detti = C.filter(c => DEV.test(c.txt)).length, giud = C.length >= 2 && P.every(p => p.min >= FERMA && !p.err);
  for (const p of P) console.log(`  ${br} «${p.nome}» fino al ${p.min}' · deviazioni ${JSON.stringify(p.dev)} · tiri alti deviati ${JSON.stringify(p.casi)}${p.err ? ' · ' + p.err : ''}`);
  const v = giud && (br === 'verde' ? detti === C.length : detti === 0); ok = ok && v;
  fin.push(`${br.toUpperCase()} ${v ? 'ok' : giud ? 'KO' : 'NON GIUDICATO'}: ${detti} righe su ${C.length} raccontano la deviazione (attese ${br === 'verde' ? 'tutte' : 'nessuna'})`);
}
console.log(fin.join('\n')); console.log(ok ? '✅ alto-deviato-1856 VERDE' : '❌ alto-deviato-1856 ROSSO'); process.exit(ok ? 0 : 1);
