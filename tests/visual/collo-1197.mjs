#!/usr/bin/env node
/* [giro 1197 · PO-1423] GUARDIANO NON-gate: nella serata di presentazione la testa dell'eroe sta sopra le spalle IN OGNI MOMENTO del respiro.
   Metro di spalle-146 (nuca = base della testa davanti alle teste degli omeri, frazione di H), nove momenti in ~11 s di scena.
   Prima (giro 1194): nuca media +0,0048, fra +0,0035 e +0,0062, sopra la soglia 0,005 del giro 146b quasi meta' del tempo.
   Verde: OGNI momento <= NUCA. Rosso __CPM_NO_G1197 (collo com'era): la mediana sale di almeno SALTO rispetto al verde.
   Misurato: verde media 0,0027 (max 0,0038), rosso 0,0048 (max 0,0062). «Non giudicato» = rosso. Uso: node collo-1197.mjs */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const M = await import('./spalle-146-scene.mjs');
fs.mkdirSync('out/g146', { recursive: true });
const NUCA = 0.005, SALTO = 0.0012, NK = 9;
const srv = await M.startServer(), port = srv.address().port, browser = await M.launchBrowser();
const med = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : null; };
async function braccio(rosso) {
  const S = await M.scenaPresentazione(browser, port, { width: 360, height: 800 }, rosso, 'collo1197' + (rosso ? '-rosso' : ''), NK);
  const E = S.filter(x => !x.errore && x.chi === 'eroe' && x.nuca != null).map(x => x.nuca);
  return { n: E.length, errori: S.filter(x => x.errore).map(x => x.errore), med: med(E), max: E.length ? Math.max(...E) : null, nuca: E };
}
const V = await braccio(false), R = await braccio('__CPM_NO_G1197');
await browser.close(); srv.close();
const ko = [];
if (V.errori.length || V.n < NK - 1) ko.push(`verde non giudicato: momenti ${V.n} ${V.errori.join(' · ')}`);
else if (!(V.max <= NUCA)) ko.push(`verde: testa davanti alle spalle in un momento (nuca ${V.max} > ${NUCA})`);
if (R.errori.length || R.n < NK - 1) ko.push(`rosso non giudicato: momenti ${R.n} ${R.errori.join(' · ')}`);
else if (!(R.med - V.med >= SALTO)) ko.push(`il rosso __CPM_NO_G1197 non cade: mediana ${R.med} contro verde ${V.med} (salto < ${SALTO})`);
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
console.log(ko.length ? '✗ collo-1197: ' + ko.join(' | ') : `✓ collo-1197: verde max ${V.max} <= ${NUCA}, rosso mediana ${R.med} contro ${V.med}`);
process.exit(ko.length ? 1 : 0);
