/* [giro 1354] Sonda: partite vere (provino, autoplay seminato, nomi diversi = partite diverse, partita ferma sulla scheda) e ogni riga di
   cronaca entrata nel banner (__CPM_CRO802, col minuto) accanto al tabellone e al minuto letti ogni 150 ms (__CPM_SCORE,
   __CPM_CLOCK), ai gol del registro (__CPM_EV) e al testo della schermata finale. Scrive OUT (JSON). Env: CPM_PARTITE, OUT. */
import fs from 'fs';
import { startServer, launchBrowser, apriPartita780 } from './lib/harness.mjs';
const N = +(process.env.CPM_PARTITE || 4), OUT = process.env.OUT || '/tmp/cr1354.json', PAR = +(process.env.CPM_PAR || 2);
const srv = await startServer(process.env.MROOT || undefined);/* [giro 1426] MROOT = pagina coi testi composti registrati (lib/testi-1426.mjs, con CPM_BABEL_BROWSER=1) */ const port = srv.address().port; const b = await launchBrowser();
const NOMI = ['Marco Ferri', 'Luca Benassi', 'Paolo Arcuri', 'Dario Velli', 'Enzo Moretti', 'Sandro Galli', 'Nicola Ruggeri', 'Tito Lanza', 'Ugo Ferrante', 'Remo Castelli'];
async function partita(i) {
  const errs = []; let page;
  const prepara = async p => { p.on('pageerror', e => errs.push(String(e.message).slice(0, 110)));
    await p.addInitScript((FLAG2003) => { window.__CPM_GLB = false; window.__CPM_REC = 1; window.__CPM_CRO802 = []; window.__CPM_SCFREEZE_TEST = 1; window.__CPM_NO_ORD18 = 1; window.__CPM_SCMS681 = 3000; for (const k of (FLAG2003 || '').split(',').filter(Boolean)) window[k] = 1; }, process.env.FLAG || '');/* [giro 2003] FLAG = interruttori rossi separati da virgola *//* partita ferma sulla scheda come nel gioco vero (giro 618) */ };
  page = (await apriPartita780(b, port, { skipLoadAll: true, name: NOMI[i % NOMI.length] }, { viewport: { width: 412, height: 915 }, prepara })).page;
  await page.evaluate(s => { window.__TL1354 = []; window.__I1354 = setInterval(() => { try { const s = window.__CPM_SCORE(), c = window.__CPM_CLOCK(), ph = window.__CPM_PHASE && window.__CPM_PHASE();
    const l = window.__TL1354, u = l[l.length - 1]; if (!u || u.c !== c || u.h !== s.home || u.a !== s.away || u.ph !== ph) l.push({ c, h: s.home, a: s.away, ph, n: (window.__CPM_CRO802 || []).length }); } catch (e) {} }, 150);
    window.__CPM_AUTOPLAY(true, { seed: s, policy: 'seeded', tickMs: 250 }); }, 7100 + i * 31);
  try { await page.waitForFunction(() => { const p = window.__CPM_PHASE && window.__CPM_PHASE(); return p === 'ended' || p === 'ceremony'; }, null, { timeout: 420000, polling: 500 }); await page.waitForTimeout(2500); }
  catch (e) { errs.push('attesa ' + String(e.message).slice(0, 80)); }
  const d = await page.evaluate(() => ({ cro: window.__CPM_CRO802 || [], c1390: window.__CPM_C1390 || null, tl: window.__TL1354, ev: ((typeof window.__CPM_EV === "function" ? window.__CPM_EV() : window.__CPM_EV) || []).filter(e => e && /gol|goal|fine|rosso|espuls|infort|rigore/i.test(String(e.k || e.type || e.tipo || ''))).slice(0, 80),
    fine: document.body.innerText.slice(0, 3000), t1426: window.__T1426S || null }));
  await page.close(); return { i, errs, ...d };
}
const tutte = [];
for (let k = 0; k < N; k += PAR) { const r = await Promise.all([...Array(Math.min(PAR, N - k)).keys()].map(j => partita(k + j))); tutte.push(...r); r.forEach(x => console.log('partita', x.i, 'righe', x.cro.length, 'finale', JSON.stringify(x.tl[x.tl.length - 1]), 'errori', x.errs.length)); }
fs.writeFileSync(OUT, JSON.stringify(tutte)); await b.close(); srv.close();
