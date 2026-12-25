// [giro 2233: accetta anche «Prestigio: loro N · voi M»] [giro 1299 · PO-1526] Home, carta «Prossima»: la forza scritta sotto i due stemmi dice di CHI e', «Avversario 55/99 · piu' debole
// di voi», non «Forza 55/99 · piu' debole» (accanto a «Pronostico: favoriti» sembrava la tua squadra). Verde + rosso (__CPM_NO_G1299).
// Primo avvio (provini finiti → offerte → «Scegli»), 360x740 al 130%.
import { startServer, launchBrowser, sleep, SAVE, TRIALPROG, apriPagina, entraInCarriera } from './c178-graf-lib.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const caso of ['primo-avvio']) {
  const init = caso === 'banco' ? { save: SAVE, tema: 'scuro' } : { trial: TRIALPROG, tema: 'scuro' };
  if (ROSSO) init.rossi = ['__CPM_NO_G1299'];
  const { ctx, page } = await apriPagina(b, port, { k: 'tel', w: 360, h: 740, touch: true }, init, caso === 'banco' ? '?cpmtest=1' : '', errori);
  await page.addStyleTag({ content: 'html{-webkit-text-size-adjust:130%!important;text-size-adjust:130%!important}' });
  if (caso === 'banco') await entraInCarriera(page, errori);
  else { await sleep(2500); await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(y => /Scegli/i.test(y.innerText)); x && x.click(); }); await sleep(3500); await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(y => /^Salta$/i.test((y.innerText || '').trim())); x && x.click(); }); await sleep(800); }
  await page.waitForFunction(() => /\d+\/99|Prestigio: loro/.test(document.body.innerText), null, { timeout: 20000 }).catch(() => {});
  const t = await page.evaluate(() => { const m = document.body.innerText.match(/(Avversario|Forza) \d+\/99[^\n]*|Prestigio: loro \d+ · voi \d+/); return m ? m[0] : ''; });
  const ok = /^Avversario \d+\/99( · (alla pari|più (forte|debole) di voi))?$/.test(t) || /^Prestigio: loro \d+ · voi \d+$/.test(t);
  if (!ok) tutteVerdi = false;
  righe.push(`${caso}: «${t || 'riga non trovata'}» · ${ok ? 'VERDE' : 'ROSSO'}`);
  await ctx.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] avversario-1299: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
