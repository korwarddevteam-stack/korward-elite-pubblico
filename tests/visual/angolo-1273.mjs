#!/usr/bin/env node
/* [giro 1273 PO-1500] GUARDIANO: «🏳️ Corner sul primo palo!» (gi76) e' un calcio d'angolo con l'eroe davanti al PRIMO palo.
   Misurato prima: l'eroe nasceva a (88,88), fuori dall'area disegnata (|y-50|<=29,65), vicino alla linea laterale a due passi dalla
   bandierina (97, 97,5); «Tiro di prima all'angolino» partiva da li' ed era murato a bordo campo, con l'area fuori dal quadro.
   Verde: pallone sulla bandierina, eroe in area (x>=86, |y-50|<=14) dallo STESSO lato della bandierina (primo palo), la scena si risolve.
   Rosso (CPM_ROSSO=1 → __CPM_NO_G1273): l'eroe deve stare fuori dall'area. Corpi 3D accesi, 412x915. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let r;
try {
  const prepara = async p => { await p.addInitScript(ros => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day';
    window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_INTRO_MS = 1200; if (ros) window.__CPM_NO_G1273 = 1; }, ROSSO); };
  const { page } = await apriPartita780(b, port, { name: 'Angolo1273' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  await page.evaluate(() => window.__CPM_FORCE_SIT(76, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_intro', null, { timeout: 40000 }).catch(() => {});
  await page.waitForFunction(() => { try { return window.__CPM_CURSIT().gi === 76 && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, null, { timeout: 90000 });
  await sleep(1500);
  const st = await page.evaluate(() => { const S = window.__CPM_STATE(); let sp = null; try { sp = window.__CPM_SPOT073().spot; } catch (e) {} return { hero: S.hero, ball: sp && sp.at === 'corner' ? sp : null }; });
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(2); });
  await sleep(1500);
  const ev = await page.evaluate(() => (window.__CPM_TIMELINE() || []).filter(e => e.type === 'ActionResolved' && e.gi === 76).pop() || null);
  r = { hero: st.hero && { x: Math.round(st.hero.x), y: Math.round(st.hero.y) }, ball: st.ball && { x: Math.round(st.ball.x), y: Math.round(st.ball.y) }, hlType: ev && ev.hlType, variante: ev && ev.hlVariant };
} finally { await b.close(); srv.close(); }
const corner = !!(r.ball && r.ball.x >= 93 && Math.abs(r.ball.y - 50) >= 40);
const inArea = !!(r.hero && r.hero.x >= 86 && Math.abs(r.hero.y - 50) <= 14);
const primo = !!(r.hero && r.ball && ((r.ball.y < 50) === (r.hero.y < 50)));
console.log(JSON.stringify({ ...r, corner, inArea, primo }));
if (!r.hlType || !corner) { console.log('❌ NON GIUDICATO: niente corner o scena non risolta'); process.exit(1); }
const ok = ROSSO ? !inArea : (inArea && primo);
console.log(`${ok ? '✅' : '❌'} angolo-1273 braccio ${ROSSO ? 'ROSSO (deve mostrare il difetto)' : 'VERDE'}: corner ${corner} · eroe in area ${inArea} · lato del primo palo ${primo}`);
process.exit(ok ? 0 : 1);
