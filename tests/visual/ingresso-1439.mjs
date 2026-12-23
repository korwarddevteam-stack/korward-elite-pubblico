// [giro 1439 · PO-1666] Scheda d'ingresso in campo a 360x640 col testo al 130%: la striscia «DIRETTA · stadio» finiva sotto il tasto
// «Salta ingresso», l'etichetta della barra «INGRESSO IN …» era tagliata e «Forma · ultime 5» andava su due righe. Misura, a 360x640/130%
// e 412x915/100%: la scheda finisce sopra il tasto, l'etichetta della barra sotto il risultato entra intera, l'etichetta della forma sta
// su una riga. Partita vera dal salvataggio 194, corpi spenti. Verde + rosso (__CPM_NO_G1439).
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const S194 = JSON.parse(fs.readFileSync(new URL('./fixtures/save-194-primavera-w38.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 640, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page);
  page.on('pageerror', e => errori.push(w + ': ' + String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1439 = 1; try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-match-speed', '1'); } catch (e) {} }, [S194, ROSSO]);
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/.test(x.textContent || '')).click());
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(2000);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.playMatch(); });
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE(), null, { timeout: 30000 }); await sleep(1500);
  for (let i = 0; i < 60; i++) { const ph = await page.evaluate(() => window.__CPM_PHASE()); if (ph === 'walkout') break;
    if (ph === 'matchday' || ph === 'formations') await page.keyboard.press('Enter'); await sleep(700); }
  await page.waitForSelector('[data-cpm="tv225"]', { timeout: 20000 }); await sleep(1000);
  const d = await page.evaluate(() => { const k = document.querySelector('[data-cpm="tv225"]').firstElementChild; const r = k.getBoundingClientRect();
    const salta = [...document.querySelectorAll('button')].find(q => q.offsetParent && /Salta ingresso/.test(q.textContent || '')); const sr = salta.getBoundingClientRect();
    const foglie = [...k.querySelectorAll('div')].filter(e => !e.children.length);
    const forma = foglie.find(e => /ultime 5/i.test(e.textContent || '')); const lh = forma ? parseFloat(getComputedStyle(forma).lineHeight) || parseFloat(getComputedStyle(forma).fontSize) * 1.3 : 0;
    const tag = [...document.querySelectorAll('div,span')].filter(e => !e.children.length && e.offsetParent && /^(Ingresso in campo|In campo)$/.test((e.textContent || '').trim()))[0];
    return { fondo: Math.round(r.bottom), salta: Math.round(sr.top), forma: forma ? Math.round(forma.getBoundingClientRect().height) : -1, lh: Math.round(lh), tag: tag ? [tag.textContent, tag.scrollWidth, tag.clientWidth] : null }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/ingresso-1439-${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  const ok = d.fondo <= d.salta - 4 && d.forma > 0 && d.forma <= d.lh * 1.5 && d.tag && d.tag[1] <= d.tag[2] + 1;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}x${h}/${pc}%: scheda fino a ${d.fondo}, tasto da ${d.salta} · «Ultime 5» alta ${d.forma} (riga ${d.lh}) · etichetta ${JSON.stringify(d.tag)} → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] ingresso-1439: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
