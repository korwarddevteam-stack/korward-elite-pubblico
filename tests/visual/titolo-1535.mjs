// [giro 1535 · PO-1762] schermata d'avvio col testo grande: a 412x915 e testo al 200% la testata col logo cresceva fino a ~700 px e
// «Continua» stava SOTTO la barra in basso (845-898, barra da 847). Ora, se il tasto principale non e' a vista e scoperto, la testata si
// stringe. Casi: A 200% con un salvataggio (Continua a vista e scoperto), B 200% senza salvataggi (prima «Nuova carriera» a vista),
// C 100% con un salvataggio (testata come prima: niente data-stretto1535). Rosso CPM_ROSSO=1 (__CPM_NO_G1535): A coperto.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1535-carriera.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
async function caso(scala, conSalvataggio, re) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, sc, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1535 = window.__CPM_NO_G4153 = 1;/* [giro 4153] la testata che si stringe vive nella schermata di prima: il rosso la rimette */
    if (sc !== 100) document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${sc}%!important;text-size-adjust:${sc}%!important}`; document.head.appendChild(st); });
    try { if (s && !sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } } catch (e) {} }, [conSalvataggio ? SAVE : null, scala, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction((src) => [...document.querySelectorAll('button')].some(x => new RegExp(src, 'i').test(x.textContent || '')), re, { timeout: 90000 }); await sleep(3000);
  const m = await page.evaluate((src) => { const x = [...document.querySelectorAll('button')].find(q => new RegExp(src, 'i').test(q.textContent || '')); const q = x.getBoundingClientRect();
    const su = (yy) => { const e = document.elementFromPoint(q.left + q.width / 2, yy); return !!(e && x.contains(e)); };
    return { top: Math.round(q.top), bot: Math.round(q.bottom), scoperto: su(q.top + q.height / 2) && su(q.bottom - 4), stretto: !!document.querySelector("[data-stretto1535]") }; }, re);
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/titolo-1535-${scala}-${conSalvataggio ? 's' : 'v'}-${ROSSO ? 'rosso' : 'verde'}.png` });
  await ctx.close(); return m;
}
const A = await caso(200, true, 'continua'), B = await caso(200, false, 'nuova carriera'), C = await caso(100, true, 'continua');
await b.close(); srv.close();
console.log('A 200% salvataggio: ' + JSON.stringify(A)); console.log('B 200% vuoto:       ' + JSON.stringify(B)); console.log('C 100% salvataggio: ' + JSON.stringify(C));
if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
const aOk = A.scoperto, bOk = B.scoperto, cOk = C.scoperto && !C.stretto;
const v = aOk && bOk && cOk && !errori.length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] titolo-1535: A ${aOk ? 'ok' : 'KO'} · B ${bOk ? 'ok' : 'KO'} · C ${cOk ? 'ok' : 'KO'} → ${v ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? ((!aOk && cOk) ? 0 : 1) : (v ? 0 : 1));
