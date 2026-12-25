#!/usr/bin/env node
/* [giro 2237 · PO-2464] GUARDIANO «la notizia della settimana, aperta, dice cosa e' cambiato».
   Test critico 24/12: «tocco la notizia della mixed zone in Home e non si apre niente, cambia solo SETTIMANA 3». Misurato: il riquadro
   settimana1265 si apre al tocco, ma aperto aggiungeva solo l'etichetta: la popolarita' che la notizia racconta non compariva.
   A 360x640 col testo al 130% apre «In mixed zone» (__CPM_CAREER.vita395), tocca il riquadro col dito e pretende:
   il tocco arriva al riquadro (niente sopra) · si apre · mostra «Morale +2» e «Popolarità in salita».
   Verde: tutto. Rosso (--rosso, __CPM_NO_G2237): manca la popolarita', il guardiano deve cadere. CPM_FOTO=<png> foto da aperto. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
const ROSSO = process.argv.includes('--rosso');
const [w, h, pc] = [360, 640, 130];
const srv = await startServer(); const b = await launchBrowser(); const errori = [];
const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }); const page = await ctx.newPage();
await installCdnRoutes(page);
await page.addInitScript((r) => { window.__CPM_G1253 = 1; if (r) window.__CPM_NO_G2237 = 1; }, ROSSO);
await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
page.on('pageerror', e => errori.push(e.message));
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }, pc);
await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); await sleep(900);
const id = await page.evaluate(() => window.__CPM_CAREER.vita395('vita_mixed_zone')); await sleep(1200);
const st = () => page.evaluate(() => { const s = document.querySelector('[data-cpm="settimana1265"]'); return s ? { ap: s.dataset.aperta, t: s.innerText.replace(/\s+/g, ' ') } : null; });
const bx = await page.locator('[data-cpm="settimana1265-apri"]').boundingBox().catch(() => null);
let sotto = null, m = null;
if (bx) {
  const x = bx.x + bx.width / 2, y = bx.y + bx.height / 2;
  sotto = await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? (e.closest('[data-cpm]')?.getAttribute('data-cpm') || e.tagName) : null; }, [x, y]);
  await page.touchscreen.tap(x, y); await sleep(800); m = await st();
  if (process.env.CPM_FOTO) await page.screenshot({ path: process.env.CPM_FOTO });
}
await b.close(); srv.close();
const ok = id === true && sotto === 'settimana1265-apri' && m && m.ap === '1' && /Morale \+2/.test(m.t) && /Popolarità in salita/.test(m.t) && !errori.length;
console.log(`evento ${id} · sotto il dito ${sotto} · aperto ${m ? m.ap : '-'} · «${m ? m.t.slice(0, 160) : ''}»${errori.length ? ' · errori ' + errori.slice(0, 2).join(' | ') : ''}`);
console.log(`[${ROSSO ? 'rosso' : 'verde'}] zona-2237: ${ok ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (ok ? 1 : 0) : (ok ? 0 : 1));
