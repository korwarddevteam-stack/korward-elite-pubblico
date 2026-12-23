// [giro 1296 · PO-1523] Fine stagione col telefono: (A) il piede fisso «Inizia stagione» tocca il fondo dello schermo (prima si
// fermava 90 px sopra e sotto il tasto scorreva la schermata), (B) il riquadro del contratto ha i toni del tema scuro (era un
// riquadro chiaro crema/verde pallido). Verde + rosso (__CPM_NO_G1296). Taglie 360x740 al 130% e 412x915 al 100%.
// Apre la fine stagione col gancio di collaudo apriFine302 (stessi dati della classifica corrente). CPM_FOTO=1 → out/fine-1296/.
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/fine-1296'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
const lum = c => { const m = (c || '').match(/\d+(\.\d+)?/g); if (!m) return 1; const [r, g, bb] = m.map(Number); return (0.2126 * r + 0.7152 * g + 0.0722 * bb) / 255; };
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1296 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  const dentro = await entraInCarriera(page, errori);
  const aperta = dentro && await page.evaluate(() => window.__CPM_CAREER.apriFine302('stagione')) === true;
  await page.waitForSelector('[data-cpm="fine155-piede"]', { timeout: 20000 }).catch(() => {}); await sleep(1200);
  const misure = [];
  for (const frac of [0, 0.5, 1]) {
    await page.evaluate(f => { const sc = document.querySelector('.cpm-scroll'); if (sc) sc.scrollTop = Math.round((sc.scrollHeight - sc.clientHeight) * f); }, frac); await sleep(400);
    misure.push(await page.evaluate(() => { const p = document.querySelector('[data-cpm="fine155-piede"]'), sc = document.querySelector('.cpm-scroll'); if (!p || !sc) return null; const fondo = Math.min(innerHeight, sc.getBoundingClientRect().bottom); return Math.round(fondo - p.getBoundingClientRect().bottom); }));
    if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-${frac}.png` });
  }
  const sfondo = await page.evaluate(() => { const t = document.querySelector('[data-cpm="contratto1296"]') || [...document.querySelectorAll('div')].find(d => /^(Ultimo anno di contratto|Contratto attivo|Contratto scaduto|Contratto in scadenza|Ultima stagione)/.test(d.innerText || '') && !d.children.length); if (!t) return null; let a = t; while (a && /rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(a).backgroundColor)) a = a.parentElement; return a ? getComputedStyle(a).backgroundColor : null; });
  const gapMax = Math.max(...misure.map(x => x == null ? 999 : x));
  const okA = aperta && gapMax <= 2, okB = sfondo != null && lum(sfondo) < 0.25, ok = okA && okB;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: fine stagione ${aperta ? 'aperta' : 'NON aperta'} · A spazio sotto il piede ${misure.join('/')} px ${okA ? 'ok' : 'NO'} · B contratto ${sfondo} (luce ${sfondo ? lum(sfondo).toFixed(2) : '?'}) ${okB ? 'scuro' : 'chiaro'} · ${ok ? 'VERDE' : 'ROSSO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] fine-1296: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
