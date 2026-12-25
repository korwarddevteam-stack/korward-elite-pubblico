// [giro 1293 · PO-1520] Carriera > Profilo leggibile col testo grande: nelle sei caselle delle statistiche la cifra sta su una riga e
// dentro la casella («€45 mln» andava a capo), e la proiezione dei gol e' una frase con la cifra, non tre colonne strette (la sua
// etichetta stava su tre righe). Verde + rosso (__CPM_NO_G1293). Taglie 360x740 al 130% e 412x915 al 100%. CPM_FOTO=1 → out/profilo-1293/.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/profilo-1293'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1293 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }, pc);
  await page.evaluate(() => window.__CPM_CAREER.goTab('profile')); await sleep(1300);
  for (let k = 0; k < 2; k++) { await page.evaluate(() => { for (const x of document.querySelectorAll('[aria-expanded="false"]')) { if (!x.closest('nav')) try { x.click(); } catch (e) {} } }); await sleep(500); }
  const m = await page.evaluate(() => {
    // le sei caselle: la griglia a tre colonne che contiene «Gol carriera»
    // [giro 1385] le caselle si trovano dalla cifra (data-cpm="stat1293"): dal 1385 l'etichetta e' «Gol» sotto il titoletto «In carriera»
    const v0 = document.querySelector('[data-cpm="stat1293"]'); if (!v0) return null;
    const griglia = v0.parentElement.parentElement; const cas = [...griglia.children].filter(c => c.querySelector('[data-cpm="stat1293"]'));
    const cifre = cas.map(c => { const v = c.lastElementChild; const fs = parseFloat(getComputedStyle(v).fontSize); const vr = v.getBoundingClientRect(), cr = c.getBoundingClientRect();
      return { t: v.innerText.trim(), righe: vr.height > fs * 1.6 ? 2 : 1, fuori: v.scrollWidth > c.clientWidth || vr.right > cr.right + 1 }; });
    // la proiezione: la riga con «~N»
    const pr = [...document.querySelectorAll('span')].find(e => /^~\d+$/.test(e.innerText.trim())); let prE = null;
    if (pr) { const riga = pr.parentElement; const et = [...riga.children].filter(x => x !== pr && !/📈/.test(x.innerText)); prE = { righeMax: Math.max(...et.map(x => { const fs = parseFloat(getComputedStyle(x).fontSize); return Math.round(x.getBoundingClientRect().height / (fs * 1.35)); })), colonne: et.length }; }
    return { cifre, pr: prE, oriz: document.documentElement.scrollWidth - document.documentElement.clientWidth };
  });
  if (process.env.CPM_FOTO) { await page.evaluate(() => { const e = [...document.querySelectorAll('div')].find(d => d.dataset && d.dataset.cpm === 'stat1293'); if (e) e.scrollIntoView({ block: 'start' }); }); await sleep(300); await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` }); }
  const male = m ? m.cifre.filter(c => c.righe > 1 || c.fuori) : [];
  const ok = !!m && m.cifre.length === 3/* [giro 2551] solo la stagione in corso */ && !male.length && m.pr && m.pr.righeMax <= 2 && m.pr.colonne === 1 && m.oriz <= 0;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: caselle ${m ? m.cifre.length : '?'}, cifre a capo o fuori ${male.map(c => c.t).join(', ') || 'nessuna'} · proiezione ${m && m.pr ? m.pr.colonne + ' colonna/e di testo, al piu\' ' + m.pr.righeMax + ' righe' : 'non trovata'} · ${ok ? 'VERDE' : 'ROSSO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] profilo-1293: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
