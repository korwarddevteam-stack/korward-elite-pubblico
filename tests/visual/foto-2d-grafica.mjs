/* SONDA (foto, non guardiano): campo 2D, pagelle, statistiche, intervallo, fischio finale, dettagli.
   Uso: CPM_VP=384x758 CPM_FOTO=<cartella> [CPM_TESTO=30] node foto-2d-grafica.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const vp = (process.env.CPM_VP || '384x758').split('x').map(Number), dir = process.env.CPM_FOTO || '/tmp/f2d', testo = process.env.CPM_TESTO || null;
fs.mkdirSync(dir, { recursive: true });
const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const base = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; base.player.coachPactSeason = base.player.season; base.player.tutorialDone = true;
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), err = [];
try {
  const page = await b.newPage({ viewport: { width: vp[0], height: vp[1] }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, t]) => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; try { localStorage.setItem('cpm-v3', JSON.stringify(s)); if (t) localStorage.setItem('cpm-testo-grande', String(t)); localStorage.setItem('cpm-match-speed', '2'); } catch (_e) {} }, [base, testo]);
  const premi = r => page.evaluate(r => { const x = [...document.querySelectorAll('button')].find(q => q.offsetParent && !q.disabled && new RegExp(r, 'i').test((q.innerText || '').trim())); if (x) x.click(); return !!x; }, r);
  const foto = async n => { await page.screenshot({ path: `${dir}/${n}.jpg`, type: 'jpeg', quality: 82 }); };
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
  for (let k = 0; k < 60; k++) { if (await page.evaluate(() => !!document.querySelector('[data-cpm="prepartita23"]'))) break; await premi('^Continua') || await premi('^(Chiudi|Annulla|Salta|Rimanda a dopo|Avanti)') || await page.evaluate(() => { const x = document.querySelector('[data-cpm="gioca2794"]'); if (x) x.click(); }); await sleep(600); }
  await sleep(900); await foto('00-prepartita'); await premi('^Gioca la partita');
  const t0 = Date.now(); let f = '', m = 0; const fatto = {};
  while (Date.now() - t0 < 480000) {
    [f, m] = await page.evaluate(() => [window.__CPM_PHASE && window.__CPM_PHASE(), window.__CPM_CLOCK ? window.__CPM_CLOCK() | 0 : 0]);
    if (f === 'ended') break;
    if (f === 'playing') {
      for (const q of [12, 30, 70]) if (m >= q && !fatto['c' + q]) { fatto['c' + q] = 1; await foto(`10-campo-${q}`); }
      if (m >= 35 && !fatto.pag) { fatto.pag = 1; await premi('^Pagelle$'); await sleep(500); await foto('20-pagelle'); await premi('^Statistiche$'); await sleep(500); await foto('21-statistiche'); await premi('^Statistiche$'); await sleep(300); }
    }
    if (m >= 45 && m <= 46 && f !== 'playing' && !/^hl_/.test(f) && !fatto.int) { fatto.int = 1; await foto('30-intervallo-' + f); }
    if (!fatto.intb && await page.evaluate(() => /intervallo/i.test(document.body.innerText.slice(0, 4000)) && !!document.querySelector('[data-cpm="vista2d"]') === false)) { fatto.intb = 1; await foto('31-intervallo'); }
    if (/^hl_choose/.test(f) && !fatto.hl) { fatto.hl = 1; await foto('15-azione-scelta'); }
    await premi(f === 'hl_choose' ? 'rischi|sicura' : f === 'hl_result' ? '^(Continua|Avanti)' : '^(Salta l.ingresso|Salta ingresso|Salta la guida|Scendi in campo|Ho capito|Avanti|Continua|Secondo tempo|Riprendi)'); await sleep(250);
  }
  await sleep(1500); await foto('40-fischio');
  await page.evaluate(() => window.scrollTo(0, 99999)); await sleep(300); await foto('41-fischio-giu');
  if (await premi('Tutti i dettagli')) { await sleep(900); await foto('50-dettagli'); for (let i = 1; i < 4; i++) { await page.mouse.wheel(0, vp[1] * 0.8); await page.evaluate(h => { for (const e of document.querySelectorAll('*')) if (e.scrollHeight > e.clientHeight + 20 && /auto|scroll/.test(getComputedStyle(e).overflowY)) e.scrollTop += h; }, vp[1] * 0.8); await sleep(400); await foto('5' + i + '-dettagli'); } }
  console.log('fine', f, m, 'errori', err.join(' | ') || 0);
} finally { await b.close(); srv.close(); }
