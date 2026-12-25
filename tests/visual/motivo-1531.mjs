// [giro 1531 · PO-1758] Il motivo sotto «Vai al prossimo momento» rimanda a un tasto che a 412x915 sta sotto la piega: a inizio
// stagione «prima avvia la stagione» (la Home apre con lo sponsor dello scarpino, «Avvia Stagione» a ~1000 px) e le fermate dei
// giri 1457/1458 («... questa settimana: gioca(la) qui sotto»). Ora il motivo e' un collegamento che porta in vista la card
// «Prossima». Tre salvataggi veri della stessa carriera (412 px). Verde: il motivo e' un tasto e dopo il tocco il tasto principale
// della card e' tutto dentro lo schermo. Rosso CPM_ROSSO=1 (__CPM_NO_G1531).
/* [giro 2547] la card del salto sta sotto la partita: il motivo dice «Salto in pausa: prima gioca questa partita ↑». */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const CASI = [['save-1531-inizio-stagione.json', /avvia la stagione/, /avvia stagione/i], ['save-1457-sett5-chiave.json', /giocala qui sotto|prima gioca questa partita/, /gioca/i], ['save-1458-chiamata.json', /gioca la partita qui sotto|prima gioca con la prima squadra/, /gioca/i]];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = []; let okTutti = true;
for (const [FIX, MOT, TASTO] of CASI) {
  const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/' + FIX, import.meta.url)));
  const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1531 = 1; try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } localStorage.setItem('cpm-hl-tips', '9'); } catch (e) {} }, [SAVE, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  await page.waitForFunction(() => !!document.querySelector('[data-cpm="salta163-motivo"]'), null, { timeout: 40000 }).catch(() => {}); await sleep(3500);
  const r = await page.evaluate(async (tre) => { const z = ms => new Promise(r => setTimeout(r, ms)); const TASTO = new RegExp(tre, 'i');
    const m = document.querySelector('[data-cpm="salta163-motivo"]'); const motivo = m ? m.innerText.trim() : '';
    const pos = () => { const c = document.querySelector('[data-cpm="prossima-v2"]'); if (!c) return null; const g = [...c.querySelectorAll('button')].find(x => TASTO.test(x.innerText || '')); if (!g) return null; const q = g.getBoundingClientRect(); return { top: Math.round(q.top), bot: Math.round(q.bottom) }; };
    const prima = pos(); const tasto = !!m && m.tagName === 'BUTTON'; if (tasto) { m.click(); await z(1500); } const dopo = pos();
    return { motivo, tasto, prima, dopo, h: innerHeight - 110 }; }, TASTO.source);
  const visto = x => x && x.top >= 0 && x.bot <= r.h;
  const ok = MOT.test(r.motivo) && r.tasto && visto(r.dopo);
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/motivo-1531-${CASI.findIndex(c => c[0] === FIX)}-${ROSSO ? 'rosso' : 'verde'}.png` });
  console.log(`${ok ? 'ok  ' : 'NO  '}${FIX}: motivo «${r.motivo}» ${r.tasto ? 'tasto' : 'testo'} · principale prima ${JSON.stringify(r.prima)} · dopo ${JSON.stringify(r.dopo)} (utile 0-${r.h})`);
  if (!ok) okTutti = false; await page.close();
}
await b.close(); srv.close();
if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); okTutti = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] motivo-1531: ${okTutti ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (okTutti ? 1 : 0) : (okTutti ? 0 : 1));
