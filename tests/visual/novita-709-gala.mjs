/* [giro 2436] galà della stagione (PO-2616): da escluso (nessun premio) e da candidato (premi vinti), tasto «in breve» e «salta», poi il bilancio. */
import { eroe, apri, stato, salvato, diff, testo, BAD } from './novita-709-lib.mjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
const srv = await startServer(), browser = await launchBrowser(); let ko = 0;
const k = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) ko++; };
for (const caso of ['escluso', 'candidato']) for (const via of ['breve', 'salta']) {
  const over = caso === 'candidato' ? { goals: 34, assists: 14, matches: 36, popularity: 92, ovr: 90, form: 95, trophies: [{ season: 6, name: 'Campionato', league: 'Deutsche Liga' }] } : { goals: 0, assists: 0, matches: 4, popularity: 40, ovr: 70 };
  const { page, errors } = await apri(eroe({ age: 27, season: 6, week: 40, ...over }), { srv0: srv, browser0: browser });
  console.log('== ' + caso + ' / ' + via);
  let sc = '', pre = await stato(page);
  for (let i = 0; i < 8 && sc !== 'seasonAwards'; i++) { await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.step(); } catch (e) {} }); await sleep(900); sc = await page.evaluate(() => window.__CPM_CAREER.screen()); }
  k(sc === 'seasonAwards', 'arrivo al galà (' + sc + ')');
  if (sc !== 'seasonAwards') { await page.close(); continue; }
  const intro = await testo(page); console.log('   intro:', intro.replace(/\s+/g, ' ').slice(0, 170)); k(!BAD.test(intro), 'testo dell\'ingresso pulito');
  const sel = via === 'breve' ? '[data-cpm="gala-breve2388"]' : '[data-cpm="salta-gala"]'; const bt0 = await page.$(sel); if (!bt0) { console.log('   tasti:', (await page.$$eval('button', bs => bs.filter(b => b.offsetParent).map(b => (b.dataset.cpm ? '[' + b.dataset.cpm + '] ' : '') + b.innerText.trim().replace(/\s+/g, ' ').slice(0, 36)))).join(' ; ')); k(false, via + ': tasto non presente nel galà da ' + caso); await page.close(); continue; } await bt0.click(); await sleep(1500);
  const dopo = await testo(page); console.log('   dopo:', dopo.replace(/\s+/g, ' ').slice(0, 260)); k(!BAD.test(dopo), 'testo dopo ' + via + ' pulito');
  if (via === 'breve') { const v = await page.$('[data-cpm="gala-vincitori2388"]'); k(!!v, 'riepilogo vincitori visibile'); }
  if (via === 'breve') { const n = await page.$('button:visible:text-matches("ai tuoi numeri", "i")'); if (n) { await n.click(); await sleep(1500); } }
  const vai = await page.$('button:visible:text-matches("vai al bilancio", "i")'); k(!!vai, 'tasto «Vai al bilancio» raggiungibile'); if (vai) { try { await vai.click({ timeout: 4000 }); await sleep(1200); k(true, 'clic su «Vai al bilancio» riuscito'); } catch (e) { k(false, 'tasto «Vai al bilancio» coperto'); await page.screenshot({ path: `/tmp/gala-${caso}-${via}.png` }); } }
  const sc2 = await page.evaluate(() => window.__CPM_CAREER.screen()); console.log('   schermata dopo:', sc2);
  const post = await stato(page); console.log('   diff', diff(pre, post).join(' | ').slice(0, 300)); k(!errors.length, 'nessun errore di pagina ' + errors.join('|')); await page.close();
}
await browser.close(); srv.close(); console.log('novita-709-gala: ko', ko); process.exit(ko ? 1 : 0);
