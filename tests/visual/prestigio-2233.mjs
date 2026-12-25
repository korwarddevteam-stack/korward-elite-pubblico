// [giro 2233 · PO-2460] test critico A2. Offerte dopo i provini: niente «tu 65, la rosa 23» (il 23 era il prestigio del club, non la forza
// della squadra). Home, carta «Prossima»: «Prestigio: loro N · voi M», con M uguale al prestigio scritto nell'offerta scelta.
// Verde + rosso (CPM_ROSSO=1 → __CPM_NO_G2233: le scritte di prima, deve cadere).
// Primo avvio (provini finiti → offerte → «Scegli»), 360x740 al 130%.
import { startServer, launchBrowser, sleep, SAVE, TRIALPROG, apriPagina, entraInCarriera } from './c178-graf-lib.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const caso of ['primo-avvio']) {
  const init = caso === 'banco' ? { save: SAVE, tema: 'scuro' } : { trial: TRIALPROG, tema: 'scuro' };
  if (ROSSO) init.rossi = ['__CPM_NO_G2233'];
  const { ctx, page } = await apriPagina(b, port, { k: 'tel', w: 360, h: 740, touch: true }, init, caso === 'banco' ? '?cpmtest=1' : '', errori);
  await page.addStyleTag({ content: 'html{-webkit-text-size-adjust:130%!important;text-size-adjust:130%!important}' });
  if (caso === 'banco') await entraInCarriera(page, errori);
  let offerta = null; if (caso !== 'banco') { await page.waitForFunction(() => /Consigliata|Prestigio/.test(document.body.innerText), null, { timeout: 30000 }).catch(() => {}); await sleep(800);
    offerta = await page.evaluate(() => { const T = document.body.innerText; const b = [...document.querySelectorAll('button')].find(y => /Scegli/i.test(y.innerText)); const card = b && b.closest('.cpm-offers > *'); const ct = card ? card.innerText : ''; const p = (ct.match(/Prestigio\s*(\d+)/) || [])[1]; return { rosa: /la rosa \d+/.test(T), prest: p ? +p : null }; }); }
  if (caso !== "banco") { await sleep(2500); await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(y => /Scegli/i.test(y.innerText)); x && x.click(); }); await sleep(3500); await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(y => /^Salta$/i.test((y.innerText || '').trim())); x && x.click(); }); await sleep(800); }
  await page.waitForFunction(() => /\d+\/99|Prestigio: loro/.test(document.body.innerText), null, { timeout: 20000 }).catch(() => {});
  const t = await page.evaluate(() => { const m = document.body.innerText.match(/(Avversario|Forza) \d+\/99[^\n]*|Prestigio: loro \d+ · voi \d+/); return m ? m[0] : ''; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: process.env.CPM_FOTO });
  const mm = t.match(/^Prestigio: loro (\d+) · voi (\d+)$/);
  const ok = !!offerta && !offerta.rosa && !!mm && offerta.prest != null && +mm[2] === offerta.prest;
  if (!ok) tutteVerdi = false;
  righe.push(`${caso}: offerte ${offerta ? (offerta.rosa ? 'con «la rosa N»' : 'senza «la rosa N»') + ', prestigio ' + offerta.prest : 'non lette'} · Home «${t || 'riga non trovata'}» · ${ok ? 'VERDE' : 'ROSSO'}`);
  await ctx.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] prestigio-2233: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
