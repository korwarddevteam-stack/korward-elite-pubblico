// [giro 1576 · PO-1803] L'avviso «Partita importante: scrivi un post per i tuoi seguaci, lo trovi qui nella Home sotto la Prossima partita»
// usciva a ogni apertura dell'app finche' il post restava in sospeso, anche quando il post non c'era piu' (postAperto853: stessa stagione,
// al massimo 3 settimane). Riprodotto a fine stagione (sett. 39, post di una partita di Coppa della sett. 18): avviso sopra la classifica e
// nessuna «Prossima» sotto cui cercarlo. Ora l'avviso segue il post.
// Verde: post scaduto -> nessun avviso; post fresco (partita della settimana prima) -> avviso e card del post nella Home.
// Rosso CPM_ROSSO=1 (__CPM_NO_G1576): col post scaduto l'avviso esce lo stesso.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const BASE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1533-fine-st3.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
async function caso(save, nome, inCima = false) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r, tardi]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1576 = 1; if (!tardi) window.__CPM_NO_G2758 = 1; window.__AVV1576 = [];
    new MutationObserver(() => { const t = document.body && document.body.innerText || ''; if (/scrivi un post per i tuoi seguaci/.test(t) && !window.__AVV1576.length) window.__AVV1576.push(Date.now()); }).observe(document, { childList: true, subtree: true, characterData: true });
    try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } } catch (e) {} }, [save, ROSSO, inCima]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  await page.waitForSelector('.cpm-nav-tabs button', { timeout: 30000 }); await sleep(5000); await attendiSalvataggio543(page, { motivo: 'post della settimana' });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${process.env.CPM_FOTO}/post-1576-${nome}-${ROSSO ? 'rosso' : 'verde'}.png` });
  const r = await page.evaluate(() => ({ avviso: window.__AVV1576.length > 0, pend: (() => { try { const p = JSON.parse(localStorage.getItem('cpm-v3')); const q = (p.player || p).social; return q && q.pend ? q.pend.wk : null; } catch (e) { return 'x'; } })(), riga: /post/i.test(([...document.querySelectorAll('[data-cpm="scelte199"]')].map(x => x.innerText).join(' '))) }));
  await ctx.close(); return r;
}
const p0 = BASE.player || BASE;
const scaduto = await caso(BASE, 'scaduto');
const fresco = JSON.parse(JSON.stringify(BASE)); const pf = fresco.player || fresco;
pf.week = 20; pf.social = { ...(pf.social || {}), pend: { ...p0.social.pend, wk: 19, sn: pf.season } };
const f = await caso(fresco, 'fresco');
/* [giro 3060 PO-3287] dal giro 2758 (Antonio 25/12 «Tutti gli eventi da decidere devono essere messi in testa») l'avviso non esce piu' da solo: il post
   sta in «Da decidere», in cima alla Home. I due casi sopra provano ancora la regola del 1576 col 2758 spento; qui il gioco com'e'. */
const cima = await caso(fresco, 'in-cima', true), cimaVecchio = await caso(BASE, 'in-cima-scaduto', true);
console.log('in cima: fresco', JSON.stringify(cima), 'scaduto', JSON.stringify(cimaVecchio));
console.log('post scaduto (sett.', p0.week, 'post sett.', p0.social.pend.wk + ')', JSON.stringify(scaduto));
console.log('post fresco (sett. 20, post sett. 19)', JSON.stringify(f));
await b.close(); srv.close();
const prob = [];
if (scaduto.avviso) prob.push('avviso per un post che non c\'e\' piu\'');
if (!ROSSO && !f.avviso) prob.push('post fresco senza avviso (non giudicato: l\'avviso non deve sparire)');
if (!ROSSO && !cima.riga) prob.push('post fresco assente da «Da decidere»');
if (!ROSSO && cimaVecchio.riga) prob.push('post scaduto ancora in «Da decidere»');
if (errori.length) prob.push('errori: ' + errori.join(' | '));
const ok = !prob.length;
console.log(ROSSO ? 'braccio ROSSO (__CPM_NO_G1576)' : 'braccio VERDE', ok ? 'nessun problema' : prob.join(' ; '));
if (ROSSO) { if (ok) { console.log('ROSSO NON VISTO'); process.exit(1); } console.log('OK rosso visto'); process.exit(0); }
process.exit(ok ? 0 : 1);
