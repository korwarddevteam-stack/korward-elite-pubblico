#!/usr/bin/env node
/* [giro 1274 PO-1501] GUARDIANO: «🏳️ Corner! Attacca il secondo palo.» (gi6) si gioca sul SECONDO palo.
   Misurato prima: l'eroe nasceva in y 30-70 e la bandierina si metteva dal suo lato (eroe a y 30, corner da y 2,5): la scena
   era un attacco al primo palo.
   Verde: pallone sulla bandierina, eroe in area (x>=86, |y-50|<=14) dal lato OPPOSTO alla bandierina, colpo di testa.
   Rosso (CPM_ROSSO=1 → __CPM_NO_G1274): l'eroe deve stare dal lato della bandierina o fuori dal secondo palo. Corpi 3D accesi, 412x915. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let r;
try {
  const prepara = async p => { await p.addInitScript(ros => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day';
    window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_INTRO_MS = 1200; if (ros) window.__CPM_NO_G1274 = 1; }, ROSSO); };
  const { page } = await apriPartita780(b, port, { name: 'Angolo1274' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  await page.evaluate(() => window.__CPM_FORCE_SIT(6, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_intro', null, { timeout: 40000 }).catch(() => {});
  await page.waitForFunction(() => { try { return window.__CPM_CURSIT().gi === 6 && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, null, { timeout: 90000 });
  await sleep(1500);
  const st = await page.evaluate(() => { const S = window.__CPM_STATE(); let sp = null; try { sp = window.__CPM_SPOT073().spot; } catch (e) {} return { hero: S.hero, ball: sp && sp.at === 'corner' ? sp : null }; });
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); });
  await sleep(1500);
  const ev = await page.evaluate(() => (window.__CPM_TIMELINE() || []).filter(e => e.type === 'ActionResolved' && e.gi === 6).pop() || null);
  r = { hero: st.hero && { x: Math.round(st.hero.x), y: Math.round(st.hero.y) }, ball: st.ball && { x: Math.round(st.ball.x), y: Math.round(st.ball.y) }, hlType: ev && ev.hlType, variante: ev && ev.hlVariant };
} finally { await b.close(); srv.close(); }
const corner = !!(r.ball && r.ball.x >= 93 && Math.abs(r.ball.y - 50) >= 40);
const inArea = !!(r.hero && r.hero.x >= 86 && Math.abs(r.hero.y - 50) <= 14);
const secondo = !!(r.hero && r.ball && ((r.ball.y < 50) !== (r.hero.y < 50)));
const testa = r.hlType === 'header';
console.log(JSON.stringify({ ...r, corner, inArea, secondo, testa }));
if (!r.hlType || !corner) { console.log('❌ NON GIUDICATO: niente corner o scena non risolta'); process.exit(1); }
const ok = ROSSO ? !(inArea && secondo) : (inArea && secondo && testa);
console.log(`${ok ? '✅' : '❌'} angolo-1274 braccio ${ROSSO ? 'ROSSO (deve mostrare il difetto)' : 'VERDE'}: corner ${corner} · eroe in area ${inArea} · lato del secondo palo ${secondo} · colpo di testa ${testa}`);
process.exit(ok ? 0 : 1);
