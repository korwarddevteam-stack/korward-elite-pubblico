// [giro 1939 · PO-2166, scelta di Antonio 24/12 «Barra Gioca fissa in basso»] con «Da decidere» aperto, a 360x640 col testo grande, il
// tasto principale della Home finiva sotto la piega. Ora sopra le strisce compare una barra sottile con lo stesso comando quando nessun
// tasto principale e' a vista, e sparisce quando il tasto torna sullo schermo.
// VERDE: (1) scelte chiuse, tasto principale sotto la piega → barra a vista, stessa etichetta, sopra le strisce, dentro lo schermo
// (col tasto a vista: nessuna barra); (2) una scelta aperta: la barra non ne copre il fondo; (3) tasto a vista → nessuna barra;
// (4) il tocco sulla barra fa lo stesso del tasto (la Home cambia).
// ROSSO (--rosso, __CPM_NO_G1939): nessuna barra e il tasto resta sotto la piega → CADE. Taglie 360x640 +30% e 384x758 +30%.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
const ROSSO = process.argv.includes('--rosso');
const TAGLIE = [[360, 640], [384, 758]];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = []; const guasti = []; let giudicati = 0;
for (const [w, h] of TAGLIE) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  await page.addInitScript((r) => { window.__CPM_G1253 = 1; window.__CPM_GLB = false; if (r) window.__CPM_NO_G1939 = 1; try { localStorage.setItem('cpm-testo-grande', '30'); } catch (e) {} }, ROSSO);
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => { const st = document.createElement('style'); st.textContent = '*{transition:none!important;animation:none!important}'; document.head.appendChild(st); });
  await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); await sleep(900);
  const tag = `${w}x${h}`;
  const misura = () => page.evaluate(() => {
    const nav = document.querySelector('.cpm-nav-bar'); const strisce = document.querySelector('.cpm-nav-strisce');
    const cima = (strisce || nav).getBoundingClientRect().top; const barra = document.querySelector('[data-cpm="barra1939"]');
    const tt = [...document.querySelectorAll('.cpm-scroll [data-cpm="avanza23"]')];
    const vis = tt.some(t => { const r = t.getBoundingClientRect(); return r.height > 0 && r.top >= 0 && r.bottom <= cima + 1; });/* a vista senza la barra: tutto il tasto sopra le strisce */
    const coperto = !!barra && tt.some(t => { const r = t.getBoundingClientRect(), q = barra.getBoundingClientRect(); return r.bottom > q.top && r.top < q.bottom; });
    const bt = barra && barra.querySelector('button'); const br = bt && bt.getBoundingClientRect();
    const sopra = bt && (() => { const e = document.elementFromPoint(br.left + br.width / 2, br.top + br.height / 2); return !!e && (e === bt || bt.contains(e)); })();
    return { tasti: tt.length, vis, coperto, tr: tt[0] ? [Math.round(tt[0].getBoundingClientRect().top), Math.round(tt[0].getBoundingClientRect().bottom), Math.round(cima)] : null, etTasto: tt[0] ? (tt[0].querySelector('[data-p263="titolo"]') || tt[0]).innerText.replace(/\s+/g, ' ').trim() : null,
      barra: !!barra, etBarra: bt ? bt.innerText.replace(/\s+/g, ' ').trim() : null, br: br ? [Math.round(br.top), Math.round(br.bottom)] : null,
      sottoStrisce: br && strisce ? br.bottom <= strisce.getBoundingClientRect().top + 1 : null, inSchermo: br ? br.top >= 0 && br.bottom <= innerHeight : null, sopra,
      testo: (document.querySelector('.cpm-scroll') || document.body).innerText.length };
  });
  // (0) pagina scorsa in fondo: il tasto principale e' uscito in alto
  await page.evaluate(() => { const sc = document.querySelector('.cpm-scroll'); if (sc) sc.scrollTop = sc.scrollHeight; }); await sleep(900);
  const mf = await misura(); console.log(tag, 'in fondo', JSON.stringify(mf));
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/barra-1939-fondo-${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  if (mf.tasti && !mf.vis) { giudicati++; if (!mf.barra) guasti.push(`${tag}: in fondo alla Home il tasto principale e' fuori vista e non c'e' la barra`); else if (!mf.sottoStrisce || !mf.inSchermo || !mf.sopra) guasti.push(`${tag}: in fondo la barra e' fuori posto ${JSON.stringify(mf.br)}`); }
  await page.evaluate(() => { const sc = document.querySelector('.cpm-scroll'); if (sc) sc.scrollTop = 0; }); await sleep(900);
  // (1) scelte chiuse in elenco: se il tasto principale e' sotto la piega, la barra lo porta
  const m0 = await misura(); console.log(tag, 'scelte chiuse', JSON.stringify(m0));
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/barra-1939-${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  if (m0.tasti === 0) { console.log(tag, 'NON GIUDICATO: nessun tasto principale'); await page.close(); continue; }
  if (!m0.vis) {
    giudicati++;
    if (!m0.barra) guasti.push(`${tag}: tasto principale sotto la piega e nessuna barra`);
    else {
      if (m0.etBarra !== m0.etTasto && !(m0.etTasto || '').startsWith(m0.etBarra.replace(/…$/, ''))) guasti.push(`${tag}: etichetta diversa «${m0.etBarra}» ≠ «${m0.etTasto}»`);
      if (!m0.sottoStrisce || !m0.inSchermo || !m0.sopra) guasti.push(`${tag}: barra non sopra le strisce, fuori schermo o coperta ${JSON.stringify(m0.br)}`);
    }
  } else if (m0.barra) guasti.push(`${tag}: barra a vista col tasto principale sullo schermo`);
  if (m0.coperto && m0.vis) guasti.push(`${tag}: la barra copre il tasto principale a vista`);
  if (ROSSO) { await page.close(); continue; }
  // (2) una scelta aperta: la barra non ne copre il fondo
  const aperta = await page.evaluate(() => { const r = document.querySelector('[data-cpm^="dec1253-"]'); if (!r) return null; r.click(); return r.dataset.cpm; });
  await sleep(900);
  const m1 = await page.evaluate(() => { const c = document.querySelector('[data-dec1253-corpo]'); const bb = document.querySelector('[data-cpm="barra1939"]'); const cr = c && c.getBoundingClientRect(); const br = bb && bb.getBoundingClientRect();
    return { corpo: cr ? [Math.round(cr.top), Math.round(cr.bottom)] : null, barra: br ? [Math.round(br.top), Math.round(br.bottom)] : null, copre: !!(cr && br && cr.bottom > br.top && cr.top < br.bottom) }; });
  console.log(tag, 'scelta aperta', aperta, JSON.stringify(m1));
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/barra-1939-aperta-${w}.png` });
  if (m1.copre) guasti.push(`${tag}: la barra copre il fondo della scelta aperta ${JSON.stringify(m1)}`);
  if (aperta) { await page.click(`[data-cpm="${aperta}"]`); await sleep(700); }
  // (3) tasto principale a vista → niente barra
  await page.evaluate(() => { const t = document.querySelector('.cpm-scroll [data-cpm="avanza23"]'); if (t) t.scrollIntoView({ block: 'center' }); }); await sleep(900);
  const m2 = await misura(); console.log(tag, 'tasto a vista', JSON.stringify({ vis: m2.vis, barra: m2.barra }));
  if (m2.vis && m2.barra) guasti.push(`${tag}: barra a vista anche col tasto principale sullo schermo`);
  // (4) il tocco sulla barra fa lo stesso del tasto
  if (!m0.vis && m0.barra) {
    await page.evaluate(() => { const sc = document.querySelector('.cpm-scroll'); if (sc) sc.scrollTop = 0; }); await sleep(900);
    const p0 = await page.evaluate(() => (document.body.innerText || '').slice(0, 600));
    const ok = await page.evaluate(() => { const bt = document.querySelector('[data-cpm="gioca1939"]'); if (!bt) return false; bt.click(); return true; });
    await sleep(2500);
    const p1 = await page.evaluate(() => (document.body.innerText || '').slice(0, 600));
    console.log(tag, 'tocco barra', ok, p0 !== p1 ? 'la Home e\' cambiata' : 'nessun cambiamento');
    if (!ok || p0 === p1) guasti.push(`${tag}: il tocco sulla barra non fa niente`);
  }
  await page.close();
}
await b.close(); srv.close();
if (errori.length) guasti.push('errori di pagina: ' + errori.slice(0, 3).join(' | '));
const braccio = ROSSO ? 'rosso' : 'verde';
if (giudicati < 1) { console.log(`NON GIUDICATO [${braccio}]: nessuna taglia col tasto principale sotto la piega`); process.exit(1); }
if (ROSSO) { if (guasti.length) { console.log(`✅ barra-1939 [rosso] CADE come deve: ${guasti[0]}`); process.exit(0); } console.log('❌ barra-1939 [rosso]: il difetto non si vede'); process.exit(1); }
if (guasti.length) { console.log('❌ barra-1939 [verde]:\n  · ' + guasti.join('\n  · ')); process.exit(1); }
console.log('✅ barra-1939 [verde]: col tasto principale fuori vista la barra lo porta, non copre la scelta aperta, sparisce col tasto a vista, il tocco funziona');
