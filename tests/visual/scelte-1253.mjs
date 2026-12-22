// [giro 1253 · PO-1480] «Da decidere» in Home come elenco: con piu' scelte in sospeso il tasto principale sta a schermo senza scorrere,
// si apre una scelta alla volta e la scelta aperta sta tutta a schermo. Verde + rosso (__CPM_NO_G1253: le scelte tornano tutte aperte).
// Taglie: 360x740 col testo al 130% e 412x915 al 100%. CPM_FOTO=1 scrive le foto in out/scelte-1253/.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const TAGLIE = [[360, 740, 130], [412, 915, 100]];
const OUT = 'out/scelte-1253'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = []; const righe = [];
const misura = (page) => page.evaluate(() => {
  const fix = [...document.querySelectorAll('body *')].filter(e => { const s = getComputedStyle(e); if (s.position !== 'fixed') return false; const r = e.getBoundingClientRect(); return r.width > innerWidth * 0.6 && r.top > innerHeight * 0.5 && r.height > 20 && r.height < innerHeight * 0.4; });
  const piega = Math.min(innerHeight, ...fix.map(e => e.getBoundingClientRect().top));
  const sez = document.querySelector('[data-cpm="scelte199"]'); const el = document.querySelector('[data-cpm="elenco1253"]');
  const cta = document.querySelector('[data-cpm="avanza23"]'); const cr = cta && cta.getBoundingClientRect();
  const righe = [...document.querySelectorAll('[data-cpm^="dec1253-"]')];
  const aperta = document.querySelector('[data-dec1253-corpo]'); const ar = aperta && aperta.getBoundingClientRect();
  const riga = aperta && aperta.previousElementSibling && aperta.previousElementSibling.getBoundingClientRect();
  return { n: sez ? +sez.dataset.n : 0, elenco: !!el, righe: righe.length, piega: Math.round(piega), cta: cr ? [Math.round(cr.top), Math.round(cr.bottom)] : null,
    aperta: ar ? [Math.round(riga.top), Math.round(ar.bottom)] : null, aperte: document.querySelectorAll('[data-dec1253-corpo]').length,
    oriz: document.documentElement.scrollWidth - document.documentElement.clientWidth };
});
for (const [w, h, pc] of TAGLIE) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  await page.addInitScript((r) => { window.__CPM_G1253 = 1; if (r) window.__CPM_NO_G1253 = 1; }, ROSSO);
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }, pc);
  await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); await sleep(900);
  const m0 = await misura(page); const tag = `${w}/${pc}%`;
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-chiuse.png` });
  if (m0.n < 2) { righe.push(`${tag}: NON GIUDICATO, ${m0.n} scelte sul banco (servono almeno 2)`); errori.push('banco senza scelte'); await page.close(); continue; }
  const ok1 = m0.elenco && m0.righe === m0.n && m0.aperte === 0;
  const ok2 = m0.cta && m0.cta[1] <= m0.piega;
  righe.push(`${tag}: ${m0.n} scelte · elenco ${m0.elenco ? 'si' : 'no'} (${m0.righe} righe, ${m0.aperte} aperte) ${ok1 ? '✓' : '✗'} · tasto principale ${m0.cta ? m0.cta.join('-') : 'assente'} px, piega ${m0.piega} ${ok2 ? '✓' : '✗'}`);
  let ok3 = false, ok4 = false;
  if (m0.elenco) {
    // si apre la scelta piu' lunga (la prima, lo sponsor dello scarpino sul banco) e poi la seconda: una sola aperta, tutta a schermo
    const chiavi = await page.evaluate(() => [...document.querySelectorAll('[data-cpm^="dec1253-"]')].map(e => e.dataset.cpm));
    let tutte = true; const dett = [];
    for (const c of chiavi) {
      await page.click(`[data-cpm="${c}"]`); await sleep(900);
      const m1 = await misura(page);
      const sta = m1.aperte === 1 && m1.aperta && m1.aperta[0] >= 0 && m1.aperta[1] <= m1.piega;
      dett.push(`${c.replace("dec1253-", "")} ${m1.aperta ? m1.aperta.join("-") : "-"}${sta ? "" : " ✗(" + m1.aperte + ")"}`); if (!sta) tutte = false;
      if (process.env.CPM_FOTO && c === chiavi[0]) await page.screenshot({ path: `${OUT}/verde-${w}-aperta.png` });
    }
    ok3 = tutte; righe.push(`${tag}: ogni scelta aperta da sola e tutta a schermo (fino a ${m0.piega} px): ${dett.join(' · ')} ${ok3 ? '✓' : '✗'}`);
    // una scelta fatta toglie la riga
    const prima = (await misura(page)).n;
    const ok = await page.evaluate(() => { const b = [...document.querySelectorAll('[data-dec1253-corpo] button')].find(x => x.offsetParent && /Non ora|No, grazie|Non prometto|Continua|Oggi no/i.test(x.innerText)); if (!b) return false; b.click(); return true; });
    await sleep(900); const dopo = (await misura(page)).n;
    ok4 = ok && dopo === prima - 1; righe.push(`${tag}: scelta fatta dall'elenco: ${prima} → ${dopo} ${ok4 ? '✓' : '✗'}`);
  }
  if (m0.oriz > 0) errori.push(tag + ' scorrimento orizzontale ' + m0.oriz);
  righe.push(`${tag}: ${ok1 && ok2 && ok3 && ok4 ? 'VERDE' : 'ROSSO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r);
if (errori.length) console.log('errori: ' + errori.slice(0, 4).join(' | '));
const verde = righe.filter(r => /: (VERDE|ROSSO)$/.test(r)).every(r => r.endsWith('VERDE')) && righe.some(r => r.endsWith('VERDE')) && !errori.length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] scelte-1253: ${verde ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (verde ? 1 : 0) : (verde ? 0 : 1));
