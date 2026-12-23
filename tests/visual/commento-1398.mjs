#!/usr/bin/env node
/* [giro 1398, coordinatore 23/12 «le ripetizioni»] GUARDIANO: IL MAZZO DELLA SECONDA VOCE BASTA PER UNA STAGIONE.
   Misura di partenza (8 partite vere, sonda misura-cronaca-1354): 20 commenti tecnici a partita da 6 frasi per zona = ogni frase
   ~21 volte in una stagione. Qui, sulla pagina vera (COMMENTO_TECNICO di src/04):
   (A) ogni zona ha almeno 16 frasi, tutte diverse (anche fra zone);
   (B) le frasi neutre di ogni zona sono almeno 12 (la voce non resta mai senza niente da dire, regola 7.885);
   (C) ogni `se` e' un gesto che la cronaca racconta davvero (shot/save/cross/pass/tackle);
   (D) stima della stagione: 20 commenti a partita x 38 gare / frasi = volte che si risente la stessa frase, sotto 9;
   (R) rosso window.__CPM_NO_G1398 (prima del caricamento): tornano 6 frasi per zona e il guardiano deve vederlo. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function leggi(rosso) {
  const page = await b.newPage(); await installCdnRoutes(page); const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1398 = 1; });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof COMMENTO_TECNICO !== 'undefined', null, { timeout: 150000 });
  const r = await page.evaluate(() => { const out = {}; for (const [k, v] of Object.entries(COMMENTO_TECNICO)) out[k] = v.map(f => (f && typeof f === 'object') ? { t: f.t, se: f.se } : { t: f }); return out; });
  await page.close(); return { r, pe };
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await leggi(false), R = await leggi(true);
  if (V.pe.length) no('errori di pagina: ' + V.pe[0]);
  const tutte = new Map(); let tot = 0;
  for (const [k, v] of Object.entries(V.r)) {
    const neutre = v.filter(f => !f.se).length; tot += v.length;
    console.log(`${k}: ${v.length} frasi, ${neutre} neutre (rosso: ${(R.r[k] || []).length})`);
    if (v.length < 16) no(`A ${k}: solo ${v.length} frasi`);
    if (neutre < 12) no(`B ${k}: solo ${neutre} frasi neutre`);
    for (const f of v) { if (f.se && !['shot', 'save', 'cross', 'pass', 'tackle'].includes(f.se)) no(`C ${k}: gesto sconosciuto «${f.se}» in «${f.t}»`);
      if (tutte.has(f.t)) no(`A doppione: «${f.t}» in ${tutte.get(f.t)} e ${k}`); tutte.set(f.t, k); }
  }
  const zone = Object.keys(V.r).length, stima = 20 * 38 / tot, stimaR = 20 * 38 / Object.values(R.r).reduce((s, v) => s + v.length, 0);
  console.log(`stima stagione: ogni frase ${stima.toFixed(1)} volte (rosso ${stimaR.toFixed(1)}), ${tot} frasi in ${zone} zone`);
  if (stima >= 9) no(`D: ogni frase tornerebbe ${stima.toFixed(1)} volte in una stagione`);
  if (!Object.values(R.r).every(v => v.length === 6)) no('R rosso: col vecchio mazzo dovevano esserci 6 frasi per zona: il guardiano non separa');
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'commento-1398: VERDE' : 'commento-1398: ROSSO'); process.exit(ok ? 0 : 1);
