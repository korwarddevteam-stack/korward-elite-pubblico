#!/usr/bin/env node
/* [giro 1288 PO-1515 · Antonio 21/12 «alle scene 3D aumenta e migliora i dettagli, devono essere di qualita', credibili e realistici»]
   GUARDIANO «il difensore saltato rincorre». Partita vera seme 101, «Roulette e tiro» al 62': dopo la finta il difensore del duello
   (_du226, src/12) si piantava sul punto dell'abbocco e restava li' per tutto lo scatto e il tiro, 8-9 u dietro l'eroe arrivato sul
   fondo, statua in primo piano fra la camera e l'azione. Ora appena l'eroe lo ha superato di 1 u si gira e lo insegue (bersaglio
   1,4 u dietro l'eroe, col suo modello di corsa). Banco, corpi accesi, tre scene di dribbling con tiro (gi112 riuscita, gi21 riuscita
   e sbagliata): testimone __CPM_G1288.max = distanza massima eroe-difensore del duello dopo la finta, finche' dura la costruzione.
   Verde: tutte <= 5,5 u. Rosso (__CPM_NO_G1288 = difensore piantato): almeno due >= 6,5 u. Misurato: verde 3,6-4,0 · rosso 7,1-7,9.
   [giro 3123 PO-3350] Dal giro 2762 l'eroe calcia da piu' lontano: lo scatto dopo la finta e' piu' corto, gi21 finisce a 3-4 u dal difensore in
   tutti e due i bracci e non dice nulla. Rimisurate le 33 azioni di finta con tiro del catalogo: scatto lungo in gi23, gi92, gi95, gi112. Li' il
   difensore ha solo 0,5-0,7 s fra il sorpasso e il calcio: si gira e parte (misurato 1,3 m verso la porta), quindi resta a 5,8-6,2 u; piantato
   arriva a 7,2-7,6 u. Verde: tutte <= 6,6 u e rincorsa partita (c=1). Rosso: almeno 3 su 4 >= 7 u, mai partita la rincorsa. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const SCENE = [[23, 2, 'success'], [92, 0, 'success'], [95, 0, 'success'], [112, 0, 'success']];
async function braccio(flag) {
  const prepara = async p => { await p.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = 'day'; if (f) window[f] = 1; }, flag); };
  const { page } = await apriPartita780(b, port, { name: 'Saltato1288' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 0.5 }, prepara });
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
  const out = [];
  for (const [gi, ai, fo] of SCENE) {
    await page.evaluate(f => { window.__CPM_FORCE_OUTCOME = f; window.__CPM_G1288 = null; }, fo);
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
    /* subito dopo la forzatura la fase e' ancora quella della scena prima: si aspetta l'intro di QUESTA scena */
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_intro', null, { timeout: 10000 }).catch(() => {});
    await sleep(1500); await page.mouse.click(206, 560).catch(() => {});
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 15000 }).catch(() => {});
    await sleep(500); await page.evaluate(a => window.__CPM_RESOLVE && window.__CPM_RESOLVE(a), ai).catch(() => {});
    /* si attende la fine della costruzione: il testimone smette di crescere (n fermo per 1,5 s) o 12 s */
    let n0 = -1, fermo = 0;
    for (let i = 0; i < 48 && fermo < 6; i++) { await sleep(250); const n = await page.evaluate(() => (window.__CPM_G1288 && window.__CPM_G1288.n) | 0); if (n > 0 && n === n0) fermo++; else fermo = 0; n0 = n; }
    const W = await page.evaluate(() => window.__CPM_G1288 ? { max: window.__CPM_G1288.max, n: window.__CPM_G1288.n, c: window.__CPM_G1288.c, no: window.__CPM_G1288.no } : null);
    out.push({ gi, fo, ...(W || { err: 'testimone vuoto' }) });
  }
  await page.close().catch(() => {}); console.log(`  ${flag || 'verde'}: ${JSON.stringify(out)}`); return out;
}
const V = await braccio(''), R = await braccio('__CPM_NO_G1288');
await b.close(); srv.close();
const giud = x => x.every(s => !s.err && s.n >= 5);
const okV = giud(V) && V.every(s => s.max <= 6.6 && s.c === 1);
const okR = giud(R) && R.every(s => !s.c) && R.filter(s => s.max >= 7).length >= 3;
console.log(okV && okR ? 'SALTATO-1288 VERDE' : `SALTATO-1288 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
