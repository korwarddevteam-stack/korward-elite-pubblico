#!/usr/bin/env node
/* [giro 3081 · PO-3308] GUARDIANO `npm run folla-2d-3081`: sui telefoni lenti il pubblico passa da corpi 3D a sagome mentre si vede il campo 2D,
   mai dentro un'azione. Soglia di prova impossibile (1000 fps), il campo 2D si provoca con __CPM_SOSP917.
     VERDE   dopo due finestre lente la folla e' ancora 3D (la scelta e' solo decisa); al 2D diventa sagome; all'azione dopo nessun programma nuovo della folla
     PRESTO  una finestra buttata + 2 s lentissimi, poi il 2D: si cambia subito, senza aspettare la terza finestra
     ROSSO   __CPM_NO_G3081: la folla cambia dentro la scena
   Uscita 0 solo se verde e presto passano e il rosso cade. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const CROWD = { tier: 'big', fill: 0.85, awayFill: 0.6, intensity: 0.85, passion: 75, loyalty: 70, capacity: 50000, attendance: 42500, seed: 129, meteo23: '',
  profile: { market: 70, passion: 75, history: 70, loyalty: 70, econ: 60 } };
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
const leggi = (p) => p.evaluate(() => { const f = window.__CPM_FOLLA129 || {}, d = window.__CPM_FOLLA499_D || {}; let L = 0; try { L = window.__LINK3081 | 0; } catch (e) {}
  return { forma: f.forma, fin: d.fin | 0, bassi: d.bassi | 0, dove: (window.__CPM_W3081 || []).join(), link: L }; });
async function braccio(nome, o) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await p.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_TOD = 'night'; window.__CPM_STADIUM_TPL_FORCE = 'moderno_it'; window.__CPM_STADIUM_CAP_FORCE = o.crowd.capacity; window.__CPM_CROWD_OVERRIDE = o.crowd;
    window.__CPM_FOLLA499_SOGLIA = 1000; window.__CPM_TETTO3081 = 600; if (o.no) window[o.no] = 1;
    /* si contano i programmi istanziati ritagliati (alphaTest) collegati: sono le sagome */
    const P = WebGL2RenderingContext.prototype, ss = P.shaderSource, at = P.attachShader, lp = P.linkProgram; P.shaderSource = function (h, t) { h.__s = t; return ss.call(this, h, t); };
    P.attachShader = function (g, h) { g.__s = (g.__s || '') + h.__s; return at.call(this, g, h); }; P.linkProgram = function (g) { if (/uniform sampler2D uMask/.test(g.__s || '') && /attribute vec4 iA/.test(g.__s || '')) window.__LINK3081 = (window.__LINK3081 | 0) + 1; return lp.call(this, g); }; }, { crowd: CROWD, no: o.no });
  await openMatch(p, port, { skipLoadAll: true, name: 'Folla3081' }); await sleep(800); await p.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  const t0 = Date.now(); let a; while (Date.now() - t0 < 90000) { a = await leggi(p); if (o.presto ? a.fin >= 1 : a.bassi >= 2) break; await sleep(200); }
  await sleep(o.presto ? 2700 : 2000); const scena = await leggi(p);
  await p.evaluate(() => { window.__CPM_SOSP917 = true; }); await sleep(4500); const due = await leggi(p);
  await p.evaluate(() => { window.__CPM_SOSP917 = false; window.__CPM_FORCE_SIT(13, true); }); await sleep(3000); const poi = await leggi(p); await ctx.close();
  console.log(`  [${nome}] in scena ${JSON.stringify(scena)}\n     al 2D ${JSON.stringify(due)}\n     azione dopo ${JSON.stringify(poi)}${errs.length ? ' · ERRORE ' + errs[0] : ''}`);
  return { scena, due, poi, errs };
}
const [v, q] = await Promise.all([braccio('verde', {}), braccio('presto', { presto: 1 })]); const r = await braccio('rosso', { no: '__CPM_NO_G3081' });
await b.close(); srv.close();
const giusto = x => x.scena.forma === '3d' && x.due.forma === 'sagome' && x.due.dove === '2d' && x.due.link >= 1 && x.poi.link === x.due.link && !x.errs.length;
const V = giusto(v) && v.scena.bassi >= 2, Q = giusto(q) && q.scena.bassi < 2, R = r.scena.forma === 'sagome' && r.scena.dove === 'scena' && !giusto(r);
console.log(`${V ? '✅' : '❌'} verde: la folla cambia al campo 2D e l'azione dopo non compila niente\n${Q ? '✅' : '❌'} presto: telefono molto lento, cambio al primo 2D\n${R ? '✅' : '❌'} rosso: senza il giro cambia dentro la scena`);
process.exit(V && Q && R ? 0 : 1);
