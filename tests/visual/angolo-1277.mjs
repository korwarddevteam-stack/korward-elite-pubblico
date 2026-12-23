#!/usr/bin/env node
/* [giro 1277 PO-1504] GUARDIANO: «🏳️ Angolo corto — triangola!» (gi82) e' un calcio d'angolo battuto corto.
   Misurato prima: ballAt non era «corner» (il testo dice «Angolo corto», non «corner»): la scena nasceva come gioco aperto, l'eroe a
   (74,96) col pallone gia' ai piedi, nessuno sulla bandierina e nessuno a batterlo.
   Verde: pallone sulla bandierina dal lato dell'eroe, un compagno battitore, eroe a non piu' di 30 u dalla bandierina, scena risolta.
   Rosso (CPM_ROSSO=1 → __CPM_NO_G1277): niente corner. Corpi 3D accesi, 412x915. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let r;
try {
  const prepara = async p => { await p.addInitScript(ros => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day';
    window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_INTRO_MS = 1200; if (ros) window.__CPM_NO_G1277 = 1; }, ROSSO); };
  const { page } = await apriPartita780(b, port, { name: 'Angolo1277' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  await page.evaluate(() => window.__CPM_FORCE_SIT(82, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_intro', null, { timeout: 40000 }).catch(() => {});
  await page.waitForFunction(() => { try { return window.__CPM_CURSIT().gi === 82 && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, null, { timeout: 90000 });
  await sleep(1500);
  const st = await page.evaluate(() => { const S = window.__CPM_STATE(); let sp = null, tk = 0; try { const q = window.__CPM_SPOT073(); sp = q.spot; tk = (q.takers || []).length; } catch (e) {} return { hero: S.hero, ball: sp && sp.at === 'corner' ? sp : null, tk }; });
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); });
  await sleep(1500);
  const ev = await page.evaluate(() => (window.__CPM_TIMELINE() || []).filter(e => e.type === 'ActionResolved' && e.gi === 82).pop() || null);
  r = { hero: st.hero && { x: Math.round(st.hero.x), y: Math.round(st.hero.y) }, ball: st.ball && { x: Math.round(st.ball.x), y: Math.round(st.ball.y) }, hlType: ev && ev.hlType, variante: ev && ev.hlVariant, battitori: st.tk };
} finally { await b.close(); srv.close(); }
const corner = !!(r.ball && r.ball.x >= 93 && Math.abs(r.ball.y - 50) >= 40);
const lato = !!(r.hero && r.ball && ((r.ball.y < 50) === (r.hero.y < 50)));
const vicino = !!(r.hero && r.ball && Math.hypot(r.hero.x - r.ball.x, r.hero.y - r.ball.y) <= 30);
const battitore = (r.battitori | 0) > 0;
console.log(JSON.stringify({ ...r, corner, lato, vicino, battitore }));
if (!r.hlType) { console.log('❌ NON GIUDICATO: scena non risolta'); process.exit(1); }
const ok = ROSSO ? !corner : (corner && lato && vicino && battitore);
console.log(`${ok ? '✅' : '❌'} angolo-1277 braccio ${ROSSO ? 'ROSSO (deve mostrare il difetto)' : 'VERDE'}: corner ${corner} · stesso lato ${lato} · eroe vicino ${vicino} · battitore ${battitore}`);
process.exit(ok ? 0 : 1);
