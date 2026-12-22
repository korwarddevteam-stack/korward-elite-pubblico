// [giro 1298 · PO-1525] Offerte dopo i provini, primo avvio: la carta evidenziata (contorno pieno, tasto «Scegli» pieno) e' la
// «⭐ Consigliata», non la prima della lista. Verde + rosso (__CPM_NO_G1298). 360x740 al 130% e 412x915 al 100%, tema scuro e chiaro.
// Percorso del giocatore vero (senza ?cpmtest=1): provini finiti (cpm-trial-prog ph:'offers', come li scrive il gioco) → Offerte.
// Provini come nel guardiano primo-avvio-401 (due offerte con una consigliata; con tre a pari prestigio non ce n'e'). CPM_FOTO=1 → out/offerte-1298/.
import { startServer, launchBrowser, sleep, TRIALPROG, apriPagina } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/offerte-1298'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc, tema] of [[360, 740, 130, 'scuro'], [412, 915, 100, 'chiaro']]) {
  const { ctx, page } = await apriPagina(b, port, { k: 'tel', w, h, touch: true }, { trial: { ...TRIALPROG, res: [{ goals: 1, assists: 1, rating: 7.2 }, { goals: 2, assists: 0, rating: 7.6 }, { goals: 1, assists: 1, rating: 7.4 }] }, tema, rossi: ROSSO ? ['__CPM_NO_G1298'] : [] }, '', errori);
  await page.addStyleTag({ content: `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}` });
  await page.waitForFunction(() => /Consigliata/.test(document.body.innerText), null, { timeout: 30000 }).catch(() => {}); await sleep(800);
  const r = await page.evaluate(() => {
    const carte = [...document.querySelectorAll('.cpm-offers > *')];
    const info = carte.map(c => { const b = [...c.querySelectorAll('button')].find(x => /Scegli/i.test(x.innerText)); const bg = b ? getComputedStyle(b).backgroundColor : ''; const m = (bg.match(/\d+/g) || [0, 0, 0]).map(Number); return { cons: /Consigliata/.test(c.innerText), evid: getComputedStyle(c).outlineStyle !== 'none' && parseFloat(getComputedStyle(c).outlineWidth) > 0, luce: (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255 }; });
    return info;
  });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  const ic = r.findIndex(x => x.cons), ie = r.findIndex(x => x.evid);
  const ok = r.length >= 2 && ic >= 0 && ic >= 0 && ie === ic && r.filter(x => x.evid).length === 1;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}% ${tema}: ${r.length} offerte · consigliata ${ic >= 0 ? 'n.' + (ic + 1) : 'nessuna (non giudicato)'} · evidenziata n.${ie + 1} · ${ok ? 'VERDE' : 'ROSSO'}`);
  await ctx.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] offerte-1298: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
