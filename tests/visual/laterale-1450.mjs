// [giri 1450-1451 · PO-1677/1678] Telefono in orizzontale. 1450: a 915x412 la barra laterale (>= 900 px) non entrava in altezza e
// «Ufficio» finiva sotto «Sostieni il progetto». 1451: sotto i 900 px (844x390) la barra stava in basso e, con strisce e testata,
// lasciava al contenuto un terzo dello schermo; ora in orizzontale basso si usa la barra laterale. Misura: a 844x390 e 915x412 le sei
// voci sono in una colonna a sinistra, tutte dentro lo schermo e sopra le due strisce, e il contenuto comincia a destra della barra;
// a 412x915 (verticale) e 1280x720 la barra resta com'era. Banco della carriera (banco-g0). Verde + rosso (__CPM_NO_G1450 + __CPM_NO_G1451).
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; let tutte = true; const errori = [];
for (const [w, h, attesa] of [[844, 390, 'lato'], [915, 412, 'lato'], [412, 915, 'basso'], [1280, 720, 'lato']]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 1000, hasTouch: w < 1000 });
  await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 120)));
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1450 = 1; window.__CPM_NO_G1451 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.goTab('agente')); await sleep(800);
  const m = await page.evaluate(() => { const R = e => { const q = e.getBoundingClientRect(); return { l: q.left, r: q.right, t: q.top, b: q.bottom }; };
    const tabs = [...document.querySelectorAll('.cpm-nav-tabs button')].map(R); const st = [...document.querySelectorAll('.cpm-nav-strisce button')].map(R);
    const sc = document.querySelector('.cpm-scroll'); const pr = sc && sc.firstElementChild ? R(sc.firstElementChild) : null; return { tabs, st, pr, W: innerWidth, H: innerHeight }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/laterale-1450-${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  let ok, det;
  if (attesa === 'lato') {
    const colonna = m.tabs.length === 6 && m.tabs.every(t => t.r < 300) && m.tabs.every((t, i) => !i || t.t >= m.tabs[i - 1].b - 0.5);
    const dentro = m.tabs.every(t => t.b <= m.H + 0.5); const sopra = m.st.length ? m.tabs.every(t => t.b <= Math.min(...m.st.map(s => s.t)) + 0.5) : true;
    const fuoriBarra = m.pr ? m.pr.l >= Math.max(...m.tabs.map(t => t.r)) : false;
    ok = colonna && dentro && sopra && fuoriBarra; det = `colonna ${colonna} · ultima voce fino a ${Math.round(m.tabs.at(-1)?.b)} · strisce da ${m.st.length ? Math.round(Math.min(...m.st.map(s => s.t))) : '-'} · contenuto da x ${m.pr ? Math.round(m.pr.l) : '-'}`;
  } else {
    ok = m.tabs.length === 6 && m.tabs.every(t => t.t > m.H - 120); det = `barra in basso da y ${Math.round(Math.min(...m.tabs.map(t => t.t)))}`;
  }
  if (!ok) tutte = false; righe.push(`${w}x${h} (${attesa}): ${det} → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) console.log('errori pagina:', errori.slice(0, 3).join(' | '));
const verde = tutte && !errori.length;
if (ROSSO) { console.log(verde ? '[rosso] laterale-1450: il rosso NON si vede' : '[rosso] laterale-1450: ROSSO'); process.exit(verde ? 1 : 0); }
console.log(verde ? '[verde] laterale-1450: VERDE' : '[verde] laterale-1450: NO'); process.exit(verde ? 0 : 1);
