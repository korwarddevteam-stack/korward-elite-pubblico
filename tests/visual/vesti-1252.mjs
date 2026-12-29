#!/usr/bin/env node
/* [giro 1252 · PO-1479] GUARDIANO: IL VESTITO DELLA PANCHINA SI FA UN PEZZO PER MAGLIA (src/12, _vesti573g percorso con yield* da _b720).
   Dal giro 1251 la scena della partita si prepara sul pre-partita, mentre il giocatore tocca: un compito lungo li' ritarda il tocco.
   Percorso vero (banco v2 412x915, processore x2, corpi accesi), pre-partita fino alla panchina pronta (__CPM_BENCH293). Due pagine:
   «nuovo» (gioco) e «riferimento» (window.__CPM_NO_G1252 = il vestito in un colpo). Si leggono i pezzi «panchina» del registro _w720 e
   l'impronta dei vestiti di mister e vice (__CPM_T1252.vesti: abito573 + trame lette a campione).
   verde: pezzo «panchina» piu' lungo del nuovo <= 0,6 x quello del riferimento; vestiti identici nei due (almeno 2 corpi); nessun errore.
   rosso (CPM_PROVA_ROSSO=1): anche il «nuovo» col vestito in un colpo, il pezzo non si accorcia e il guardiano deve cadere.
   Misurato alla nascita: 806 -> 328 ms.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node vesti-1252.mjs */
import { apriBancoV2 } from './lib/banco-v2.mjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errs = [];
async function braccio(vecchio) {
  const { ctx, page } = await apriBancoV2(b, port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  await page.evaluate((V) => { window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_PRESENT = 1; window.__CPM_SIM_NAT = 1; window.__CPM_WALKTEST74 = 1;
    window.__CPM_W720 = { n: 0, log: [] }; window.__CPM_T1252 = {}; if (V) window.__CPM_NO_G1252 = 1; }, vecchio);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 2 });
  const w = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('cpm-v3')); const p = s.player || s; const m = (p.calendar || []).filter(m => !m.played && !m.type).sort((a, b) => a.week - b.week)[0]; return m && m.week; });
  if (w) { await page.evaluate((w) => window.__CPM_CAREER.patch({ week: w, weekLived: false, playedMd: null }), w); await sleep(1500); }
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  for (let k = 0; k < 12; k++) { const r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === true) break; if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); else await page.evaluate(() => { window.__CPM_CAREER.step(); try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(1500); }
  await page.waitForFunction(() => window.__CPM_T1252 && window.__CPM_T1252.vesti, null, { timeout: 90000, polling: 250 }).catch(() => {});
  const r = await page.evaluate(() => ({ fase: window.__CPM_PHASE && window.__CPM_PHASE(), pz: (window.__CPM_W720.log || []).filter(x => x[0] === 'panchina').map(x => x[1]), vesti: window.__CPM_T1252.vesti || null }));
  await ctx.close(); return r;
}
let N = await braccio(ROSSO), V = await braccio(true);
const mx = a => a.pz.length ? Math.max(...a.pz) : null;
/* [giro 3229] i tempi risentono del carico (misurato 0,58 e 0,65 con altre prove in corso): se il pezzo non risulta corto i due bracci si ripetono una volta sola */
if (!ROSSO && !(mx(N) <= 0.6 * mx(V))) { console.log(`ripeto una volta: ${mx(N)} contro ${mx(V)} ms`); N = await braccio(ROSSO); V = await braccio(true); }
await b.close(); srv.close();
/* [giro 3229] il conto dei pezzi (abito573) si confronta a chiavi ordinate: nei due percorsi le stesse voci, coi valori uguali, sono scritte in ordine diverso e il controllo diceva «diversi» con le trame identiche */
/* [giro 3475] br3312 (giro 3312) e' l'elenco dei materiali delle braccia: ognuno ha una sigla a caso, diversa a ogni apertura. Il conto si confronta senza. La trama della testa (KorwardNativeHair) non e' un vestito e arriva quando e' pronta: fuori anche lei. Le trame dei vestiti si confrontano tutte */
const imp = a => JSON.stringify((a.vesti || []).map(v => [Object.entries(JSON.parse(v.ab) || {}).filter(x => x[0] !== 'br3312').sort((x, y) => x[0] < y[0] ? -1 : 1), v.t.split(',').filter(t => !/^KorwardNativeHair_/.test(t)).join(',')]));
const uguali = !!N.vesti && N.vesti.length >= 2 && imp(N) === imp(V);
console.log(`nuovo: fase ${N.fase} · pezzi panchina ${JSON.stringify(N.pz)} (max ${mx(N)} ms) · corpi vestiti ${N.vesti ? N.vesti.length : 0}`);
console.log(`riferimento: fase ${V.fase} · pezzi panchina ${JSON.stringify(V.pz)} (max ${mx(V)} ms)`);
console.log(`vestiti identici: ${uguali}${N.vesti ? ' · ' + N.vesti.map(v => v.t.split(',').length + ' trame').join(' / ') : ''}${errs.length ? ' · ERR ' + errs.slice(0, 3).join(' | ') : ''}`);
const corto = mx(N) != null && mx(V) != null && mx(N) <= 0.6 * mx(V);
const ok = corto && uguali && !errs.length;
if (ROSSO) { console.log(!corto ? 'braccio ROSSO · PROVA DEL ROSSO RIUSCITA: col vestito in un colpo il pezzo della panchina non si accorcia' : 'braccio ROSSO · PROVA DEL ROSSO FALLITA'); process.exit(!corto ? 0 : 1); }
console.log(`braccio VERDE · ${ok ? 'PASS' : 'FAIL'} (pezzo ${mx(N)} contro ${mx(V)} ms · identici ${uguali})`); process.exit(ok ? 0 : 1);
