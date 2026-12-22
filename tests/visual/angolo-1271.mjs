#!/usr/bin/env node
/* [giro 1271 PO-1498] GUARDIANO: «📐 Angolo sul secondo palo!» (gi80) e' un calcio d'angolo con colpo di testa sul secondo palo.
   Misurato prima: niente corner (il testo non diceva «corner»), eroe al limite laterale dell'area (y 22-28), «Taglio sul secondo palo»
   reso come shot_power EDGE_SHOT: passaggio corto e tiro da ~20 u.
   Verde: pallone sulla bandierina dal lato OPPOSTO all'eroe, eroe in area vicino al secondo palo, gesto = colpo di testa (header).
   Rosso (CPM_ROSSO=1 → __CPM_NO_G1271): deve mancare il corner o il colpo di testa. Corpi 3D accesi, 412x915. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let r;
try {
  const prepara = async p => { await p.addInitScript(ros => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day';
    window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_INTRO_MS = 1200; if (ros) window.__CPM_NO_G1271 = 1; }, ROSSO); };
  const { page } = await apriPartita780(b, port, { name: 'Angolo1271' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  await page.evaluate(() => window.__CPM_FORCE_SIT(80, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_intro', null, { timeout: 40000 }).catch(() => {});
  await page.waitForFunction(() => { try { return window.__CPM_CURSIT().gi === 80 && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, null, { timeout: 90000 });
  await sleep(1500);
  const st = await page.evaluate(() => { const S = window.__CPM_STATE(); let sp = null; try { sp = window.__CPM_SPOT073().spot; } catch (e) {} return { hero: S.hero, ball: sp && sp.at === 'corner' ? sp : null }; });
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); });
  await sleep(1500);
  const ev = await page.evaluate(() => (window.__CPM_TIMELINE() || []).filter(e => e.type === 'ActionResolved' && e.gi === 80).pop() || null);
  r = { hero: st.hero && { x: Math.round(st.hero.x), y: Math.round(st.hero.y) }, ball: st.ball && { x: Math.round(st.ball.x), y: Math.round(st.ball.y) }, hlType: ev && ev.hlType, variante: ev && ev.hlVariant };
} finally { await b.close(); srv.close(); }
const corner = !!(r.ball && r.ball.x >= 93 && Math.abs(r.ball.y - 50) >= 40 && r.hero && ((r.ball.y < 50) !== (r.hero.y < 50)));
const secondo = !!(r.hero && r.hero.x >= 84 && Math.abs(r.hero.y - 50) <= 12);
const testa = r.hlType === 'header';
console.log(JSON.stringify({ ...r, corner, secondo, testa }));
if (!r.hlType) { console.log('❌ NON GIUDICATO: la scena non si e\' risolta'); process.exit(1); }
const ok = ROSSO ? !(corner && testa) : (corner && secondo && testa);
console.log(`${ok ? '✅' : '❌'} angolo-1271 braccio ${ROSSO ? 'ROSSO (deve mostrare il difetto)' : 'VERDE'}: corner ${corner} · eroe sul secondo palo ${secondo} · colpo di testa ${testa}`);
process.exit(ok ? 0 : 1);
