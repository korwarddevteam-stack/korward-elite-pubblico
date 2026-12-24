/* [giro 1431 · PO-1658] Intervista: su un telefono basso (360x640 col testo al 130%) le tre risposte stanno tutte nello schermo
   senza scorrere (prima a 640 se ne vedeva una sola). Controllo anche 360x740/130 e 412x915. Verde + rosso (CPM_ROSSO=1 → __CPM_NO_G1431).
   CPM_FOTO=1 → out/intervista-1431/. */
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'node:fs';
const ROSSO = !!process.env.CPM_ROSSO; const OUT = 'out/intervista-1431'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const errori = [];
let tutteVerdi = true; const righe = [];
for (const [W, H, PC] of [[360, 640, 130], [360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true });
  await installCdnRoutes(page); await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(([pc, r]) => { if (r) window.__CPM_NO_G1431 = 1; const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, [PC, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 });
  await entraInCarriera(page, errori); await sleep(800);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.forceInterview('win'); }); await sleep(2000);
  const r = await page.evaluate(() => { const bt = [...document.querySelectorAll('[data-cpm="risposta24"]')].filter(x => x.offsetParent); if (bt.length < 2) return null;
    const c = document.querySelector('[data-cpm="intervista231"] .cpm-pan150'); const cr = c ? c.getBoundingClientRect() : null;
    return { n: bt.length, fondo: Math.round(bt[bt.length - 1].getBoundingClientRect().bottom), vh: innerHeight, primo: Math.round(bt[0].getBoundingClientRect().bottom),
      scorre: !!c && c.scrollHeight > c.clientHeight + 2 && cr.bottom <= innerHeight + 1 && getComputedStyle(c).overflowY !== 'hidden' }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${W}x${H}.png` });
  /* [giro 1577 · Antonio 23/12 «Scena 3d coperta»] il foglio non sale piu' sopra la sala: sui telefoni bassi col testo grande le risposte
     restano raggiungibili scorrendo DENTRO il foglio (che finisce nello schermo), con la prima a vista. Col rosso del 1577 torna la regola di prima. */
  const ok = !!r && (r.fondo <= r.vh || (!ROSSO && r.scorre && r.primo <= r.vh));
  if (!ok) tutteVerdi = false;
  righe.push(`${W}x${H}/${PC}%: ${r ? r.n : '?'} risposte, l'ultima finisce a ${r ? r.fondo : '?'} su ${r ? r.vh : '?'} → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await b.close(); srv.close();
console.log(righe.join('\n')); console.log(`[${ROSSO ? 'rosso' : 'verde'}] intervista-1431: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
