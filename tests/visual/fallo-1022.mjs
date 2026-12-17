#!/usr/bin/env node
/* [giro 1022 PO-1211, difetto 3 del censimento] GUARDIANO «il fallo dell'eroe si vede»: riquadro e cronaca dicevano FALLO e
   cartellino mentre in 3D l'avversario restava in piedi e ripartiva palla al piede. Corpi accesi, teatro e costruzione accesi, pagina
   nuova per scena: scene difensive con un'azione che, fallita, vale «foul» (Scivolata netta…), esito forzato «fail».
   Verde: in ogni scena un avversario di campo vicino al pallone suona la caduta (trip/fallen/standUp) e resta dove e' stato toccato
   (spostamento a terra <= 0,3 u) e a 4,5 s di scena il pallone e' entro 2 u da lui (giro 1050). Rosso (__CPM_NO_G1022H = il descrittore di prima): nessuna caduta. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const N = +(process.env.CPM_SCENE || 3);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(flag) {
  const out = [];
  let page = null;
  const apri = async () => { if (page) await page.close().catch(() => {}); page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
    await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; if (f) window[f] = 1; }, flag);
    await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600); };
  await apri();
  const cat = await page.evaluate(() => SITUATIONS.map((s, gi) => ({ gi, def: s.type === 'def', k: (s.actions || []).findIndex(a => a.fail === 'foul') })).filter(c => c.def && c.k >= 0));
  const scelte = []; for (let i = 0; i < Math.min(N, cat.length); i++) scelte.push(cat[Math.floor(i * cat.length / Math.min(N, cat.length))]);
  const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  for (let i = 0; i < scelte.length; i++) {
    const { gi, k } = scelte[i]; if (i > 0) await apri();
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
    { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 10000 && (await scena()) - s0 < 0.8) await sleep(80); }
    await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; });
    await page.evaluate(kk => window.__CPM_RESOLVE(kk), k).catch(() => {});
    const c0 = await scena(), tR = Date.now(); const cad = {}; let pos0 = null, sposta = 0, dFin = null;
    while (Date.now() - tR < 60000) {
      const o = await page.evaluate(() => { const G = window.__CPM_GESTI1022 && window.__CPM_GESTI1022(30); const s = window.__CPM_STATE && window.__CPM_STATE(); return { G, t: window.__CPM_SCENET || 0, pl: s && s.ok ? s.players.map(p => [p.x, p.y]) : null }; }).catch(() => null);
      if (o && o.G) { for (const p of o.G.p) if (p.d <= 8 && /^(trip|fallen|standUp)$/.test(p.g || '')) { cad[p.i] = (cad[p.i] || new Set()).add(p.g); if (o.pl) { const q = o.pl[p.i]; if (!pos0) pos0 = { i: p.i, q }; else if (pos0.i === p.i) sposta = Math.max(sposta, Math.hypot(q[0] - pos0.q[0], (q[1] - pos0.q[1]) * 0.68)); } } }
      if (o && o.G && pos0) { const v = o.G.p.find(p => p.i === pos0.i); dFin = v ? v.d : 99; }
      if (o && o.t - c0 >= 4.5) break; await sleep(120);
    }
    const chi = Object.keys(cad); out.push({ gi, cade: chi.length > 0, fasi: chi.length ? [...cad[chi[0]]].join('>') : '', sposta: +sposta.toFixed(2), dPalla: dFin });
    console.log(`  ${flag || 'verde'} gi${gi}: ${JSON.stringify(out[out.length - 1])}`);
  }
  await page.close().catch(() => {}); return out;
}
/* [giro 1050 PO-1253] terzo braccio: col post-arco `deflect` di prima (__CPM_NO_G1050F) il pallone rotolava di lato 3-4,5 u a caso
   (rosso sul runner 4,01-4,26 contro la soglia 4); ora resta a 1,2 u da chi subisce il fallo in ogni corsa, la soglia scende a 2 e
   il braccio 1050F deve superarla in almeno una scena. */
const V = await braccio(''), R = await braccio('__CPM_NO_G1022H'), F = await braccio('__CPM_NO_G1050F');
await b.close(); srv.close();
const okV = V.length > 0 && V.every(x => x.cade && x.sposta <= 0.3 && x.dPalla != null && x.dPalla <= 2), okR = R.length > 0 && R.every(x => !x.cade);
const okF = F.length > 0 && F.some(x => x.dPalla == null || x.dPalla > 2);
console.log(okV && okR && okF ? 'FALLO-1022 VERDE' : `FALLO-1022 ROSSO (verde ${okV} · rosso separa ${okR} · respinta di prima separa ${okF})`);
process.exit(okV && okR && okF ? 0 : 1);
