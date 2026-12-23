// [giro 1536 · PO-1763] settimana d'apertura col testo al 200%: il passo «Presentazione del mercato» (arrivi e partenze) e' piu' alto
// dello schermo e «Benvenuti ai nuovi» stava in fondo alla finestra, da scorrere (trovato giocando la carriera a 412x915). Ora il gruppo
// dei tasti resta attaccato al fondo della finestra. Salvataggio vero (st. 5 sett. 1, apertura al passo 4): Continua → «Avvia stagione»
// → il tasto del passo e' a vista e scoperto senza scorrere (A, 200%) e col testo normale sta dove stava (B, 100%: stessa posizione del
// rosso). Rosso CPM_ROSSO=1 (__CPM_NO_G1536): A fuori schermo.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1536-apertura-mercato.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
async function caso(scala, rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, sc, r]) => { window.__CPM_GLB = false; window.__CPM_G1253 = 1; if (r) window.__CPM_NO_G1536 = 1;
    if (sc !== 100) document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${sc}%!important;text-size-adjust:${sc}%!important}`; document.head.appendChild(st); });
    try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } } catch (e) {} }, [SAVE, scala, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  await page.waitForFunction(() => !!document.querySelector('[data-cpm="prossima-v2"]'), null, { timeout: 60000 }); await sleep(2500);
  await page.evaluate(() => { const x = [...document.querySelectorAll('[data-cpm="prossima-v2"] button')].find(q => /avvia stagione/i.test(q.innerText || '')); x && x.click(); });
  await page.waitForFunction(() => /Presentazione del mercato/.test(document.body.innerText), null, { timeout: 30000 }); await sleep(1200);
  const m = await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(q => /benvenuti ai nuovi|avanti tutta/i.test(q.innerText || '')); if (!x) return null; const q = x.getBoundingClientRect();
    const su = (yy) => { const e = document.elementFromPoint(q.left + q.width / 2, yy); return !!(e && x.contains(e)); };
    return { top: Math.round(q.top), bot: Math.round(q.bottom), scoperto: q.bottom <= innerHeight && su(q.top + q.height / 2) && su(q.bottom - 4) }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/apertura-1536-${scala}-${rosso ? 'rosso' : 'verde'}.png` });
  await ctx.close(); return m;
}
const A = await caso(200, ROSSO), B = await caso(100, ROSSO), Bc = await caso(100, true);
await b.close(); srv.close();
console.log('A 200%: ' + JSON.stringify(A)); console.log('B 100%: ' + JSON.stringify(B) + ' · senza giro ' + JSON.stringify(Bc));
if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
const aOk = !!(A && A.scoperto), bOk = !!(B && Bc && B.scoperto && Math.abs(B.top - Bc.top) <= 2);
const v = aOk && bOk && !errori.length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] apertura-1536: A ${aOk ? 'ok' : 'KO'} · B ${bOk ? 'ok' : 'KO'} → ${v ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? ((!aOk && A && bOk) ? 0 : 1) : (v ? 0 : 1));
