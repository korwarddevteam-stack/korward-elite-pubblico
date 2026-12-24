#!/usr/bin/env node
/* [giri 1874 e 1915] GUARDIANO testi-1874 — le due voci aperte del blocco estero/Nazionale.
   (1874) trasferimento a girone europeo gia' cominciato: il registro diceva «il club ha superato il girone — entri agli Ottavi», ma il club
   nuovo il girone non l'ha giocato (si entra dagli Ottavi per regola, giro 287): ora «il girone è già cominciato senza di te». Frase nel codice.
   (1915) Home di una carriera vera (fixtures/argentina-s5-1868.json: campione del mondo, «Beniamino della curva», valore sceso da 87,5 a
   80,9 mln dall'inizio della stagione): la curva parla da beniamino (non «Ti osservano ancora») e il procuratore dice che la valutazione
   e' scesa (non «ferma»). Rossi window.__CPM_NO_G1874 / __CPM_NO_G1915. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const AR = JSON.parse(fs.readFileSync(new URL('./fixtures/argentina-s5-1868.json', import.meta.url)));
const S = fs.readFileSync(new URL('../../src/18-career-app.jsx', import.meta.url), 'utf8');
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function home(rosso) {
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([P, r]) => { window.__CPM_GLB = false; window.__CPM_NO_G1916 = 1;/* [giro 1916] senza i trofei di club il campione resta «Beniamino» (58): e' la fascia che questo guardiano misura */ if (r) { window.__CPM_NO_G1874 = 1; window.__CPM_NO_G1915 = 1; } localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: P })); }, [AR, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(600);
  await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); await sleep(1000);
  for (let k = 0; k < 3; k++) { await page.evaluate(() => { for (const b of [...document.querySelectorAll('button,[role=button]')]) if (/›\s*$/.test((b.textContent || '').trim()) && b.getAttribute('aria-expanded') !== 'true') b.click(); }); await sleep(500); }
  const T = await page.evaluate(() => document.body.innerText || ''); await page.close();
  const r = re => (T.split('\n').find(l => re.test(l)) || '').trim().slice(0, 120) || null;
  return { curva: r(/🔥 .*beniamino|🧣 .*Ti osservano ancora/), proc: r(/Il procuratore: .*valutazione/), err };
}
const V = await home(false), R = await home(true); const dif = [];
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
if (!/girone è già cominciato senza di te/.test(S) || !/giro 1874/.test(S)) dif.push('1874: torna «il club ha superato il girone» sul trasferimento');
if (!/beniamino/.test(V.curva || '')) dif.push(`verde 1915 curva: ${V.curva}`); if (!/Ti osservano ancora/.test(R.curva || '')) dif.push('rosso 1915 curva: il guardiano non vede');
if (!/è scesa/.test(V.proc || '')) dif.push(`verde 1915 procuratore: ${V.proc}`); if (!/è ferma/.test(R.proc || '')) dif.push('rosso 1915 procuratore: il guardiano non vede');
if (V.err.length) dif.push('errori di pagina: ' + V.err[0]);
await br.close(); srv.close();
if (dif.length) { console.log('ROSSO testi-1874:\n- ' + dif.join('\n- ')); process.exit(1); }
console.log('VERDE testi-1874 (trasferimento a girone cominciato, curva e procuratore di un campione del mondo)'); process.exit(0);
