// [giro 1547 · PO-1774] barra delle schede in basso col testo grande: a 360 px con il testo di sistema al 130% e il testo grande del
// gioco (o col 200% di sistema) le sei voci stavano dentro la barra ma ATTACCATE (0-1 px fra «Carriera», «Agente» e «Ufficio»), e si
// leggevano come una parola sola. Ora lo zoom delle scritte lascia almeno 8 px fra una voce e l'altra. Tre casi a 360x640:
// A sistema 130% + testo grande 30 · B sistema 200% · C testo normale (nessuno zoom, spazio come prima). Verde: A e B spazio minimo fra
// due scritte >= 6 px e tutte le voci dentro la barra; C senza zoom. Senza barra = non giudicato (rosso). Rosso CPM_ROSSO=1 (__CPM_NO_G1547).
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1534-apertura-fatta.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
async function caso(sc, tg) {
  const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r, sc, tg]) => { window.__CPM_GLB = false; window.__CPM_G1253 = 1; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G1547 = 1;
    if (sc !== 100) document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${sc}%!important;text-size-adjust:${sc}%!important}`; document.head.appendChild(st); });
    try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); if (tg) localStorage.setItem('cpm-testo-grande', tg); sessionStorage.setItem('g', '1'); } } catch (e) {} }, [SAVE, ROSSO, sc, tg]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  let m = null;
  try { await page.waitForSelector('.cpm-nav-tabs button', { timeout: 30000 }); await sleep(2500);
    m = await page.evaluate(() => { const bar = [...document.querySelectorAll('.cpm-nav-tabs')].find(e => e.querySelector('button') && e.getBoundingClientRect().height > 0); if (!bar) return null;
      const br = bar.getBoundingClientRect(); const bt = [...bar.querySelectorAll('button')];
      const t = bt.map(x => { const d = x.querySelector('div') || x; const rg = document.createRange(); rg.selectNodeContents(d); const q = rg.getBoundingClientRect(); return [q.left, q.right]; });
      const gap = Math.min(...t.slice(1).map((q, i) => q[0] - t[i][1]));
      const fuori = bt.filter(x => { const q = x.getBoundingClientRect(); return q.left < br.left - 1 || q.right > br.right + 1 || q.right > innerWidth; }).map(x => (x.innerText || '').trim());
      return { voci: bt.length, gap: Math.round(gap * 10) / 10, k: bar.style.getPropertyValue('--k1538') || '', fuori }; });
  } catch (e) {}
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${process.env.CPM_FOTO}/barra-1547-${sc}-${tg || 0}-${ROSSO ? 'rosso' : 'verde'}.png` });
  await ctx.close(); return m;
}
const A = await caso(130, '30'), B = await caso(200, ''), C = await caso(100, '');
await b.close(); srv.close();
console.log(`A 130%+30 ${JSON.stringify(A)} · B 200% ${JSON.stringify(B)} · C 100% ${JSON.stringify(C)}`); if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
const giud = !!(A && B && C && A.voci >= 5 && B.voci >= 5 && C.voci >= 5);
const okA = giud && A.gap >= 6 && !A.fuori.length, okB = giud && B.gap >= 6 && !B.fuori.length, okC = giud && !C.k && C.gap >= 8;
const v = okA && okB && okC && !errori.length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] barra-1547: ${giud ? `A ${okA ? 'staccate' : 'attaccate (' + A.gap + ' px)'} · B ${okB ? 'staccate' : 'attaccate (' + B.gap + ' px)'} · C ${okC ? 'invariata' : 'cambiata'}` : 'NON GIUDICATO'} → ${v ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? ((giud && (!okA || !okB)) ? 0 : 1) : (v ? 0 : 1));
