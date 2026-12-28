/* SONDA (non guardiano) giro 3326: fotogrammi del campo 2D con CPU 4x, pannello chiuso e aperto, disegno nuovo vs rosso (__CPM_NO_G3326+__CPM_NO_G3327). Uso: node fluidita-3326.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const base = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; base.player.coachPactSeason = base.player.season; base.player.tutorialDone = true;
async function braccio(rosso) {
  const srv = await startServer(), b = await launchBrowser();
  try {
    const page = await b.newPage({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
    await installCdnRoutes(page);
    await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; window.__CPM_SOSP917 = 1; if (r) { window.__CPM_NO_G3326 = true; window.__CPM_NO_G3327 = true; } try { localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-match-speed', '1'); } catch (_e) {} }, [base, rosso]);
    const premi = r => page.evaluate(r => { const x = [...document.querySelectorAll('button')].find(q => q.offsetParent && !q.disabled && new RegExp(r, 'i').test((q.innerText || '').trim())); if (x) x.click(); return !!x; }, r);
    await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
    for (let k = 0; k < 60; k++) { if (await page.evaluate(() => !!document.querySelector('[data-cpm="prepartita23"]'))) break; await premi('^Continua') || await premi('^(Chiudi|Annulla|Salta|Rimanda a dopo|Avanti)') || await page.evaluate(() => { const x = document.querySelector('[data-cpm="gioca2794"]'); if (x) x.click(); }); await sleep(600); }
    await sleep(900); await premi('^Gioca la partita');
    for (let k = 0; k < 120; k++) { const f = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); if (f === 'playing' && await page.evaluate(() => !!document.querySelector('[data-cpm="vista2d"] canvas'))) break; await premi('^(Salta l.ingresso|Salta ingresso|Salta la guida|Scendi in campo|Ho capito|Avanti|Continua)'); await sleep(500); }
    const cdp = await page.context().newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const fin = async () => page.evaluate(() => new Promise(res => { const t = []; let u = 0; const s = performance.now(); const g = n => { if (u) t.push(n - u); u = n; if (n - s < 6000) requestAnimationFrame(g); else { t.sort((a, b) => a - b); res({ n: t.length, med: +t[t.length >> 1].toFixed(1), p95: +t[Math.floor(t.length * .95)].toFixed(1) }); } }; requestAnimationFrame(g); }));
    const out = { chiuso: await fin() };
    await premi('^Pagelle$'); await sleep(400); out.aperto = await fin();
    return out;
  } finally { await b.close(); srv.close(); }
}
for (const r of [false, true, false, true]) console.log(r ? 'rosso' : 'nuovo', JSON.stringify(await braccio(r)));
