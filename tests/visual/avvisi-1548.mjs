#!/usr/bin/env node
/* [giro 1548 · PO-1775, scelta di Antonio 23/12 17:30 «Avvisi in un riquadro solo»] GUARDIANO: sul bilancio di fine stagione gli
   avvisi escono tutti insieme in un riquadro sopra il tasto e «Inizia Stagione» si attiva circa 4 s dopo, quanti che siano gli avvisi.
   Prima uscivano uno alla volta (4,9 s con uno, 15,9 s con sei, sonda del giro 1529) e il toast su quella schermata non si vedeva.
   Salvataggio vero fine st. 3 (fixtures/save-1533-fine-st3.json): «Chiudi la stagione», salta il galà, avvisi di prova, «Vai al bilancio».
   Casi (avvisi di prova; quelli del gioco si sommano, il riquadro ne tiene 8): A 412x915 testo normale, 1 · B 360x640 testo grande, 6 · C 360x640 testo grande, 8.
   VERDE per ogni caso: il riquadro c'e' con tutti gli avvisi di prova · tasto pronto 3,5-5,0 s dopo il riquadro · a tasto pronto riquadro e
   tasto dentro lo schermo, il tasto scoperto e il riquadro sopra di lui · toccato «Inizia Stagione» il riquadro sparisce e nessun
   avviso della stagione chiusa compare nella nuova. Senza riquadro o senza tasto = non giudicato (rosso).
   ROSSO CPM_ROSSO=1 (__CPM_NO_G1548, la coda di prima): il caso B deve aspettare piu' di 8 s o non avere il riquadro.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node avvisi-1548.mjs   (CPM_FOTO=<cartella> per le foto) */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', FOTO = process.env.CPM_FOTO || null;
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1533-fine-st3.json', import.meta.url)));
const PROVE = ['🏆 Premio «Miglior giovane» della Ligue Nationale!', '📈 Crescita di fine stagione: +2 OVR', '💰 Premio partita: +€120.000 sul conto',
  '🔁 Mercato: il club cede il terzino titolare', '🎂 Compi gli anni: un anno in più', '📰 La stampa ti mette fra i migliori dieci', '🤝 Intesa con la squadra in crescita', '🧤 Il portiere rinnova fino al 2030'];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function caso(nome, W, H, tg, extra) {
  const page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: FOTO ? 2 : 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); const errori = []; page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, tg, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1548 = 1;
    try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); if (tg) localStorage.setItem('cpm-testo-grande', tg); sessionStorage.setItem('g', '1'); } } catch (e) {}
    window.__L = { riq: null, pronto: null, n: 0 }; const f = () => { const t = performance.now(); const L = window.__L;
      const q = document.querySelectorAll('[data-cpm="avviso1548"]').length; if (q && L.riq == null) L.riq = t; L.n = Math.max(L.n, q);
      const bt = [...document.querySelectorAll('button')].find(x => /Inizia Stagione|Riepilogo in corso/.test(x.textContent || ''));
      if (bt && !bt.disabled && L.pronto == null) L.pronto = t; requestAnimationFrame(f); }; requestAnimationFrame(f); }, [SAVE, tg, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(1500);
  const clic = (re) => page.evaluate((src) => { const R = new RegExp(src, 'i'); const x = [...document.querySelectorAll('button')].reverse().find(q => R.test((q.innerText || '').trim()) && q.offsetParent); if (x) { x.click(); return true; } return false; }, re);
  await clic('chiudi la stagione'); await sleep(2500);
  for (let k = 0; k < 10 && (await page.evaluate(() => !!document.querySelector('[data-cpm="salta-gala"]') || !/Premi della stagione/.test(document.body.innerText))); k++) { await page.evaluate(() => { const x = document.querySelector('[data-cpm="salta-gala"]'); if (x) x.click(); }); await sleep(1500); }
  await sleep(800);
  if (extra) await page.evaluate((m) => { for (const x of m) window.__CPM_CAREER.notify(x); }, PROVE.slice(0, extra));
  const T1 = await page.evaluate(() => performance.now()); await clic('vai al bilancio della stagione');
  await page.waitForFunction(() => window.__L.pronto != null, null, { timeout: 40000, polling: 200 }).catch(() => {});
  await sleep(300);
  const M = await page.evaluate(() => { const L = window.__L; const bt = [...document.querySelectorAll('button')].find(x => /Inizia Stagione|Riepilogo in corso/.test(x.textContent || ''));
    const rq = document.querySelector('[data-cpm="avvisi1548"]'); const txt = rq ? rq.innerText : ''; const r = bt && bt.getBoundingClientRect(), q = rq && rq.getBoundingClientRect();
    const e = r && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return { txt, riq: L.riq, pronto: L.pronto, n: L.n, tasto: r ? { top: Math.round(r.top), bottom: Math.round(r.bottom), scoperto: !!(e && bt.contains(e)) } : null, box: q ? { top: Math.round(q.top), bottom: Math.round(q.bottom) } : null, H: innerHeight }; });
  if (FOTO) await page.screenshot({ path: `${FOTO}/avvisi-1548-${nome}-${W}x${H}${tg ? '-t' + tg : ''}-${ROSSO ? 'rosso' : 'verde'}.png` });
  let dopo = null;
  if (M.pronto != null) { await page.evaluate(() => { window.__CPM_TOAST223 = []; }); await clic('inizia stagione'); await sleep(3500);
    dopo = await page.evaluate((m) => ({ riq: !!document.querySelector('[data-cpm="avvisi1548"]'), vecchi: (window.__CPM_TOAST223 || []).filter(x => m.includes(x)).length }), PROVE); }
  await page.close();
  return { ...M, attesa: M.pronto != null && M.riq != null ? (M.pronto - M.riq) / 1000 : null, dalTocco: M.pronto != null ? (M.pronto - T1) / 1000 : null, dopo, errori };
}
const C = [['A', 412, 915, '', 1], ['B', 360, 640, '30', 6], ['C', 360, 640, '30', 8]];
const R = {}; for (const [n, W, H, tg, ex] of C) R[n] = await caso(n, W, H, tg, ex);
await b.close(); srv.close();
let verde = true, giud = true;
for (const [n, , , , att] of C) { const r = R[n]; const tutti = PROVE.slice(0, att).every(m => r.txt.includes(m.replace(/^\S+\s/, '')));
  const g = r.riq != null && r.tasto; giud = giud && !!g;
  const ok = g && r.n >= att && r.n <= 8 && tutti && r.attesa >= 3.5 && r.attesa <= 5.0 && r.tasto.scoperto && r.tasto.top >= 0 && r.tasto.bottom <= r.H && r.box && r.box.top >= 0 && r.box.bottom <= r.tasto.top + 1 && r.dopo && !r.dopo.riq && !r.dopo.vecchi && !r.errori.length;
  verde = verde && !!ok;
  console.log(`  ${n}: avvisi ${r.n} (prova ${att}${tutti ? ', tutte' : ', NON tutte'}) · tasto pronto ${r.attesa == null ? '—' : r.attesa.toFixed(2) + ' s dopo il riquadro'} (${r.dalTocco == null ? 'mai' : r.dalTocco.toFixed(2) + ' s dal tocco'}) · tasto ${r.tasto ? `${r.tasto.top}-${r.tasto.bottom}/${r.H} ${r.tasto.scoperto ? 'scoperto' : 'COPERTO'}` : '—'} · riquadro ${r.box ? r.box.top + '-' + r.box.bottom : '—'} · stagione nuova ${r.dopo ? (r.dopo.riq ? 'riquadro rimasto' : 'pulita') + ', avvisi vecchi ' + r.dopo.vecchi : '—'}${r.errori.length ? ' · errori ' + r.errori.join(' | ') : ''} → ${ok ? 'ok' : 'NO'}`); }
if (ROSSO) { const r = R.B; const cade = r.riq == null || r.dalTocco == null || r.dalTocco > 8;
  console.log(`[rosso] avvisi-1548: caso B ${cade ? 'cade (coda di prima: ' + (r.dalTocco == null ? 'tasto mai pronto' : r.dalTocco.toFixed(1) + ' s') + (r.riq == null ? ', nessun riquadro' : '') + ')' : 'NON cade'} → ${cade ? 'ROSSO come atteso' : 'il guardiano non vede'}`); process.exit(cade ? 0 : 1); }
console.log(`[verde] avvisi-1548: ${giud ? '' : 'NON GIUDICATO · '}→ ${verde ? 'VERDE' : 'ROSSO'}`); process.exit(verde ? 0 : 1);
