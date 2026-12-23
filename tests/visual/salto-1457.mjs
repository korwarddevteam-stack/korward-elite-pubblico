// [giro 1457 · PO-1684] Partita chiave nella settimana stessa: dopo la fermata la Home teneva acceso «Vai al prossimo momento
// importante · stop alla partita chiave, sett. 5» e il pannello offriva «Simula fino alla sett. 5» con 0 partite simulate: il tocco
// non faceva niente (trovato giocando una carriera nuova a 412 px, salvataggio preso li': Primavera, sett. 5, sfida alla capolista).
// Ora il tasto e' spento e sotto c'e' il perche' («la partita chiave è questa settimana: giocala qui sotto»), e il tasto «Gioca» della
// settimana resta acceso. Verde + rosso (__CPM_NO_G1457: tasto acceso e pannello che gira a vuoto).
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1457-sett5-chiave.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = []; let ok = false; let riga = '';
const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
await installCdnRoutes(page);
page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1457 = 1; try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-hl-tips', '9'); } catch (e) {} }, [SAVE, ROSSO]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
await page.waitForFunction(() => !!document.querySelector('[data-cpm="salta163-tasto"]'), null, { timeout: 40000 }).catch(() => {}); await sleep(2500);
for (let k = 0; k < 6; k++) { const chiuso = await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(q => q.offsetParent && /^(Avanti|Salta|Chiudi|Ho capito)/i.test((q.innerText || '').trim())); if (x) { x.click(); return false; } return true; }); if (chiuso) break; await sleep(700); }
const r = await page.evaluate(() => { const t = document.querySelector('[data-cpm="salta163-tasto"]'); const m = document.querySelector('[data-cpm="salta163-motivo"]');
  const sett = (document.body.innerText.match(/Sett\.\s*(\d+)/i) || [])[1];
  return { c: !!t, spento: !!t && (t.disabled || t.getAttribute('aria-disabled') === 'true'), dove: ((document.querySelector('[data-cpm="salta163-dove"]') || {}).innerText || '').trim(), motivo: m ? m.innerText.trim() : '', sett,
    vivi: [...document.querySelectorAll('button')].some(x => x.offsetParent && /^\W*(gioca|vivi la settimana)/i.test((x.innerText || '').trim()) && !x.disabled) }; });
let giro = '';
if (r.c && !r.spento) { await page.evaluate(() => document.querySelector('[data-cpm="salta163-tasto"]').click()); await sleep(800);
  giro = await page.evaluate(() => ((document.querySelector('[data-cpm="salta163-prossima"]') || {}).innerText || '').trim()); }
if (process.env.CPM_FOTO) await page.screenshot({ path: `out/salto-1457-${ROSSO ? 'rosso' : 'verde'}.png` });
ok = r.c && r.spento && /questa settimana/.test(r.motivo) && r.vivi && r.sett === '5';
riga = `sett. ${r.sett} · tasto ${r.c ? (r.spento ? 'spento' : 'acceso') : 'assente'} · motivo «${r.motivo}» · riga «${r.dove}» · tasto Gioca ${r.vivi ? 'acceso' : 'NO'}${giro ? ' · pannello: «' + giro + '»' : ''}`;
await b.close(); srv.close();
console.log(riga); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); ok = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] salto-1457: ${ok ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (ok ? 1 : 0) : (ok ? 0 : 1));
