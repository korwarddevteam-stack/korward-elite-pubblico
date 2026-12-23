// [giro 1538 · PO-1765] barra delle schede in basso: col testo al 200% le sei voci chiedevano 418 px su 342 e «Ufficio» stava fuori,
// raggiungibile solo scorrendo la barra di lato senza nessun segno (trovato giocando la carriera a 412x915). Ora le etichette si
// rimpiccioliscono quanto serve e stanno tutte a vista. Due casi: A testo 200% (tutte le voci dentro la barra e scoperte, nessuno
// scorrimento) · B testo 100% (nessun rimpicciolimento). Senza barra = non giudicato (rosso). Rosso CPM_ROSSO=1 (__CPM_NO_G1538).
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1534-apertura-fatta.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
async function caso(sc) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r, sc]) => { window.__CPM_GLB = false; window.__CPM_G1253 = 1; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G1538 = 1;
    if (sc !== 100) document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${sc}%!important;text-size-adjust:${sc}%!important}`; document.head.appendChild(st); });
    try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } } catch (e) {} }, [SAVE, ROSSO, sc]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  let m = null;
  try { await page.waitForSelector('.cpm-nav-tabs button', { timeout: 30000 }); await sleep(2500);
    m = await page.evaluate(() => { const bar = [...document.querySelectorAll('.cpm-nav-tabs')].find(e => e.querySelector('button') && e.getBoundingClientRect().height > 0); if (!bar) return null;
      const br = bar.getBoundingClientRect(); const bt = [...bar.querySelectorAll('button')];
      const fuori = bt.filter(x => { const q = x.getBoundingClientRect(); if (q.left < br.left - 1 || q.right > br.right + 1 || q.right > innerWidth) return true;
        const e = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return !(e && x.contains(e)); }).map(x => (x.innerText || '').trim());
      return { voci: bt.length, sw: bar.scrollWidth, cw: bar.clientWidth, k: bar.style.getPropertyValue('--k1538') || '', fuori }; });
  } catch (e) {}
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/barra-1538-${sc}-${ROSSO ? 'rosso' : 'verde'}.png` });
  await ctx.close(); return m;
}
const A = await caso(200), B = await caso(100);
await b.close(); srv.close();
console.log(`A 200% ${JSON.stringify(A)} · B 100% ${JSON.stringify(B)}`); if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
const giud = !!(A && B && A.voci >= 5 && B.voci >= 5);
const okA = giud && !A.fuori.length && A.sw <= A.cw + 1, okB = giud && !B.fuori.length && !B.k;
const v = okA && okB && !errori.length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] barra-1538: ${giud ? `A ${okA ? 'tutte a vista' : 'voci fuori ' + A.fuori.join(',')} · B ${okB ? 'invariata' : 'cambiata'}` : 'NON GIUDICATO'} → ${v ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? ((giud && !okA) ? 0 : 1) : (v ? 0 : 1));
