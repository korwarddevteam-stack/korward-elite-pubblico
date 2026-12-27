#!/usr/bin/env node
/* GUARDIANO presa-1597 — giro 1597, PO-1824 (Antonio 23/12: «le chiusure dei difensori sembrano irreali e sbilenche»).
   Contrasto dell'eroe perso (esito beaten): il pallone schizza via di lato e chi ha vinto il duello lo raggiunge a 1,3-1,4 u e si ferma li'
   ~0,35 s prima di prenderlo, perche' il suo punto (0,6 u dietro il pallone nel suo verso) gli resta a piu' di 0,8 u e la presa del giro 1593
   non scatta. Ora la presa scatta anche mentre frena sul suo punto (src/12, blocco _post31). Partita vera: salvataggio S12 come difensore,
   notte, pilota automatico «first», semi CPM_SEMI, primo highlight. Misura in tempo di scena durante l'esito: tempo con il
   vincitore (l'avversario che a fine finestra ha il pallone) fra 0,9 e 2,2 u dal pallone e quasi fermo (sotto 1,5 u/s), dopo che il pallone si
   e' mosso e allontanato oltre 2,2 u, e prima che lo prenda (entro 0,9 u).
   VERDE: fermo <= 0,15 s. ROSSO (window.__CPM_NO_G1597): fermo >= 0,25 s. Esce 0 solo con verde verde E rosso rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
/* [giro 3031] un seme solo invecchia a ogni modifica del motore (col 145 il duello non lascia piu' il pallone lontano): si prova il rosso sui semi in ordine
   finche' il difetto si vede, poi si giudica il verde su QUELLA partita. Nessun seme che lo mostri = prova cieca = rosso. */
const SEMI = String(process.env.CPM_SEMI || '149,145,152,153,154,155').split(',').map(Number); let SD = SEMI[0];
const srv = await startServer(); const b = await launchBrowser();
async function gioca(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 0.5 /* [giro 3031] si misurano posizioni: piu' fotogrammi */ });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 160)));
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + SD; pl.position = 'Difensore';
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = 'night';
    window.__CPM_REC = 1; if (r) window.__CPM_NO_G1597 = 1; localStorage.setItem('cpm-match-speed', '1');
    if (!sessionStorage.getItem('__p1597')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1597', '1'); } }, [sv, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 90000 }).catch(() => {});
  await page.evaluate(([s]) => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: s, policy: 'first', tickMs: 150 }), [SD]);
  const t0 = Date.now(); const R = []; let visto = false, kind = null;
  while (Date.now() - t0 < 300000) {
    let o = null; try { o = await page.evaluate(() => { const ph = window.__CPM_PHASE && window.__CPM_PHASE(); if (ph !== 'hl_result') return { ph };
      const S = window.__CPM_STATE(); const B = window.__CPM_BALL();
      return { ph, t: window.__CPM_SCENET || 0, b: [B.x, B.y], P: S.players.map(q => [q.x, q.y, q.team === 'away' && !q.gk ? 1 : 0]), k: window.__CPM_LASTKIND || null }; }); } catch (e) { break; }
    if (!o) break;
    if (o.ph === 'hl_result') { visto = true; R.push(o); if (o.k) kind = o.k; }
    else if (visto || o.ph === 'ended') break;
    await sleep(30);
  }
  await ctx.close().catch(() => {});
  // vincitore: l'avversario piu' vicino al pallone all'ultimo campione
  let fermo = 0, presa = null, mosso = null, win = -1, lontano = false;
  if (R.length > 5) { const L = R[R.length - 1]; let bd = 1e9; L.P.forEach((p, i) => { if (!p[2]) return; const d = Math.hypot(p[0] - L.b[0], (p[1] - L.b[1]) * 0.68); if (d < bd) { bd = d; win = i; } });
    for (let j = 1; j < R.length; j++) { const o = R[j], q = R[j - 1], p = o.P[win], pq = q.P[win]; if (!p || !pq) continue; const dt = o.t - q.t; if (dt <= 0) continue;
      if (mosso == null && Math.hypot(o.b[0] - q.b[0], o.b[1] - q.b[1]) > 0.05) mosso = o.t;
      const dd = Math.hypot(p[0] - o.b[0], (p[1] - o.b[1]) * 0.68), v = Math.hypot(p[0] - pq[0], (p[1] - pq[1]) * 0.68) / dt;
      if (mosso != null && dd > 2.2) lontano = true;
      if (lontano && presa == null && dd < 0.9) presa = o.t;
      if (lontano && presa == null && dd > 0.9 && dd < 2.2 && v < 1.5) fermo += dt; } }
  const r = { campioni: R.length, vincitore: win, fermo: +fermo.toFixed(2), presa: presa != null, errori: errori.length };
  console.log(`  ${rosso ? 'ROSSO' : 'VERDE'}: ${JSON.stringify(r)}`); return r;
}
let Rr = null;
for (const x of SEMI) { SD = x; Rr = await gioca(true); if (Rr.fermo >= 0.25) break; console.log(`  seme ${x}: il difetto non si presenta`); }
const V = await gioca(false);
await b.close(); srv.close();
const okV = V.campioni > 20 && V.presa && V.fermo <= 0.15, okR = Rr.campioni > 20 && Rr.presa && Rr.fermo >= 0.25;
console.log(okV && okR ? '✅ presa-1597 VERDE (verde col verde, rosso col rosso)' : `❌ presa-1597 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
