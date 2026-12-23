// [giro 1540 · PO-1767] card «Prossima» della Home: col testo al 200% la pillola «SETT. N · TRASFERTA» stringeva l'etichetta
// «PROSSIMA · LIGA … · 27ª GIORNATA» a una parola per riga e il nome della lega le finiva sotto (trovato giocando la carriera a
// 412x915, partita chiave della sett. 30). Ora la pillola va a capo quando non c'e' posto. Due casi: A testo 200% (etichetta e
// pillola non si toccano, nessuna parola esce dall'etichetta) · B testo 100% (pillola ancora accanto all'etichetta). Senza card =
// non giudicato (rosso). Rosso CPM_ROSSO=1 (__CPM_NO_G1540): A si sovrappone.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
async function caso(sc) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r, sc]) => { window.__CPM_GLB = false; window.__CPM_G1253 = 1; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G1540 = 1;
    if (sc !== 100) document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${sc}%!important;text-size-adjust:${sc}%!important}`; document.head.appendChild(st); });
    try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } } catch (e) {} }, [SAVE, ROSSO, sc]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  let m = null;
  try { await page.waitForSelector('[data-cpm="prossima-etichetta1540"]', { timeout: 30000 }); await sleep(2500);
    m = await page.evaluate(() => { const et = document.querySelector('[data-cpm="prossima-etichetta1540"]'); const pil = et.nextElementSibling; if (!pil) return null;
      const a = et.getBoundingClientRect(), p = pil.getBoundingClientRect();
      // parole fuori dall'etichetta: un Range per parola, il bordo destro della parola oltre il bordo dell'etichetta
      let fuori = 0; const tw = document.createTreeWalker(et, NodeFilter.SHOW_TEXT); let n;
      while ((n = tw.nextNode())) { const re = /\S+/g; let mm; while ((mm = re.exec(n.data))) { const r = document.createRange(); r.setStart(n, mm.index); r.setEnd(n, mm.index + mm[0].length); const q = r.getBoundingClientRect(); if (q.right > a.right + 1 || q.right > p.left + 1 && q.top < p.bottom && q.bottom > p.top) fuori++; } }
      const tocca = !(a.right <= p.left || p.bottom <= a.top + 1 || p.top >= a.bottom - 1);
      return { et: [Math.round(a.left), Math.round(a.top), Math.round(a.right), Math.round(a.bottom)], pil: [Math.round(p.left), Math.round(p.top), Math.round(p.right), Math.round(p.bottom)], fuori, tocca, accanto: p.top < a.bottom - 1 }; });
  } catch (e) {}
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/testa-1540-${sc}-${ROSSO ? 'rosso' : 'verde'}.png` });
  await ctx.close(); return m;
}
const A = await caso(200), B = await caso(100);
await b.close(); srv.close();
console.log(`A 200% ${JSON.stringify(A)} · B 100% ${JSON.stringify(B)}`); if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
const giud = !!(A && B);
const okA = giud && !A.tocca && !A.fuori, okB = giud && B.accanto && !B.fuori;
const v = okA && okB && !errori.length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] testa-1540: ${giud ? `A ${okA ? 'pulita' : 'sovrapposta'} · B ${okB ? 'affiancata' : 'cambiata'}` : 'NON GIUDICATO'} → ${v ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? ((giud && !okA) ? 0 : 1) : (v ? 0 : 1));
