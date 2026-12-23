#!/usr/bin/env node
/* [giro 1449 PO-1676] GUARDIANO: la targhetta col nome dell'eroe sta sopra la sua testa anche con la camera vicina e bassa.
   Misurato prima (partita vera seme 404, notte, punizione a giro, 412 px): targhetta a quota fissa 2,35 u; con la camera dietro il
   battitore all'altezza della testa il «77» galleggiava ~70 px sopra di lui, fra i giocatori della barriera.
   Banco: punizioni gi13 e gi161 (camera dietro il battitore), corpi 3D accesi, notte, 412x915. Testimone __CPM_G1449 (gap = pixel
   fra la cima della testa e il bordo basso della targhetta dell'eroe), letto per fotogramma in hl_intro/hl_choose.
   Verde: in ogni scena gap mediano fra 0 e 16 px e massimo <= 24 px. Rosso (CPM_ROSSO=1 → __CPM_NO_G1449): almeno una scena con gap
   mediano > 30 px. Meno di 8 letture in una scena = non giudicato. Braccio e motivo per ultimi. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1';
const SCENE = (process.env.CPM_SCENE || '13,161').split(',').map(Number);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const out = {};
try {
  const prepara = async p => { await p.addInitScript(ros => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'night';
    window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_INTRO_MS = 2500; if (ros) window.__CPM_NO_G1449 = 1; }, ROSSO); };
  const { page } = await apriPartita780(b, port, { name: 'Targhetta1449' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  for (const gi of SCENE) {
    await page.evaluate(g => { window.__CPM_G1449 = null; window.__CPM_FORCE_SIT(g, true); }, gi);
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_intro', null, { timeout: 40000 }).catch(() => {});
    await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g; } catch (e) { return false; } }, gi, { timeout: 40000 }).catch(() => {});
    await sleep(1500);
    const gaps = [], ds = [], hys = [];
    for (let k = 0; k < 40 && gaps.length < 16; k++) {
      const w = await page.evaluate(() => { const ph = window.__CPM_PHASE && window.__CPM_PHASE(); const w = window.__CPM_G1449; window.__CPM_G1449 = null; return (w && /hl_(intro|move|choose)/.test(ph)) ? w : null; });
      if (w) { gaps.push(w.gap); ds.push(w.d); hys.push(w.hy); }
      await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    }
    const so = [...gaps].sort((a, c) => a - c);
    out[gi] = { n: gaps.length, med: so.length ? so[so.length >> 1] : null, max: so.length ? so[so.length - 1] : null, dMed: ds.sort((a, c) => a - c)[ds.length >> 1], hy: hys[0] };
  }
} finally { await b.close(); srv.close(); }
console.log(JSON.stringify(out));
const ng = SCENE.filter(g => !out[g] || out[g].n < 8);
let ok, motivo;
if (ng.length) { ok = false; motivo = `non giudicato: poche letture su ${ng.join(',')}`; }
else if (ROSSO) { ok = SCENE.some(g => out[g].med > 30); motivo = ok ? 'il difetto si vede (targhetta lontana dalla testa)' : 'il difetto non si vede'; }
else { const m = SCENE.filter(g => !(out[g].med >= 0 && out[g].med <= 16 && out[g].max <= 24)); ok = !m.length; motivo = ok ? 'targhetta sopra la testa in ogni scena' : `targhetta lontana dalla testa su ${m.join(',')}`; }
console.log(`${ok ? '✅' : '❌'} targhetta-1449 BRACCIO ${ROSSO ? 'rosso' : 'verde'} · MOTIVO ${motivo}`);
process.exit(ok ? 0 : 1);
