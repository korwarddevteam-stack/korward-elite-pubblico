// [giro 1534 · PO-1761] Home di inizio stagione con l'apertura da fare e UNA scelta in sospeso (offerta di sponsor): la scelta aperta
// spingeva il tasto «Avvia stagione» sotto la striscia in basso (trovato giocando una carriera nuova a 412x915). Ora la scelta sola
// diventa una riga chiusa finche' l'apertura non e' fatta. Caso A (st. 4 sett. 1, apertura da fare): il tasto e' tutto a vista e non
// coperto (elementFromPoint al centro e al bordo basso). Caso B (stessa settimana, apertura fatta): la scelta sola resta aperta come
// prima. Rosso CPM_ROSSO=1 (__CPM_NO_G1534): caso A coperto.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
async function caso(file, re) {
  const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/' + file, import.meta.url)));
  const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_G1253 = 1; if (r) window.__CPM_NO_G1534 = 1; try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } } catch (e) {} }, [SAVE, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  await page.waitForFunction(() => !!document.querySelector('[data-cpm="prossima-v2"]'), null, { timeout: 60000 }); await sleep(2500);
  await page.evaluate(() => { const s = document.querySelector('.cpm-scroll'); if (s) s.scrollTop = 0; }); await sleep(600);
  const m = await page.evaluate((src) => {
    const R = new RegExp(src, 'i'); const x = [...document.querySelectorAll('[data-cpm="prossima-v2"] button')].find(q => R.test(q.innerText || ''));
    const el = document.querySelector('[data-cpm="elenco1253"]'); const sc = [...document.querySelectorAll('[data-cpm^="scelta199-"]')].length;
    if (!x) return { tasto: null, elenco: !!el, scelte: sc };
    const r = x.getBoundingClientRect(); const su = (yy) => { const e = document.elementFromPoint(r.left + r.width / 2, yy); return !!(e && x.contains(e)); };
    return { tasto: (x.innerText || '').trim().split('\n')[0], top: Math.round(r.top), bot: Math.round(r.bottom), centro: su(r.top + r.height / 2), basso: su(r.bottom - 6), elenco: !!el, scelte: sc };
  }, re);
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/avvia-1534-${file.slice(10, 15)}-${ROSSO ? 'rosso' : 'verde'}.png` });
  await page.close(); return m;
}
const A = await caso('save-1534-inizio-st4.json', 'avvia stagione');
const B = await caso('save-1534-apertura-fatta.json', 'vivi la settimana|gioca');
await b.close(); srv.close();
console.log('A apertura da fare: ' + JSON.stringify(A)); console.log('B apertura fatta:   ' + JSON.stringify(B));
if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
const aOk = !!(A.tasto && A.centro && A.basso && A.elenco);
const bOk = !!(B.tasto && !B.elenco);
const v = aOk && bOk && !errori.length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] avvia-1534: A ${aOk ? 'ok' : 'KO'} · B ${bOk ? 'ok' : 'KO'} → ${v ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? ((!aOk && A.tasto && bOk) ? 0 : 1) : (v ? 0 : 1));
