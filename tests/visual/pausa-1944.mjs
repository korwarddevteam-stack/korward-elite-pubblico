#!/usr/bin/env node
/* [giro 1944 · PO-2171] GUARDIANO: PARTITA IN PAUSA = DISEGNO FERMO. Partita aperta col banco (corpi accesi), scena delle scelte forzata,
   pausa col tasto P: per 8 s si contano i disegni WebGL (render) della scena 3D e il lavoro della pagina (CDP TaskDuration); poi ripresa
   e altri 3 s. Prima, sotto il velo PAUSA, la scena continuava a disegnarsi a ogni fotogramma.
   VERDE: in pausa 0 disegni e lavoro <= 0,4 x quello del rosso; dopo la ripresa la scena torna a disegnare (>= 3 disegni in 3 s) e
   la scelta in corso c'e' ancora (fase hl_choose). ROSSO (__CPM_NO_G1944): in pausa >= 10 disegni. «Non giudicato» (scena delle scelte
   mai raggiunta, pausa non presa) = rosso. CPM_ROSSO1944=1 giudica solo il rosso. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SOLO_ROSSO = process.env.CPM_ROSSO1944 === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G1944 = 1; window.__G1944 = 0;
    const iw = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__g1944) return; const O = T.WebGLRenderer;
      const N = function (...a) { const r = new O(...a); const f = r.render; r.render = function (...q) { window.__G1944++; return f.apply(r, q); }; return r; };
      N.prototype = O.prototype; Object.assign(N, O); N.__g1944 = 1; T.WebGLRenderer = N; clearInterval(iw); }, 2);
  }, rosso);
  const o = { rosso };
  try {
    await openMatch(page, port, { skipLoadAll: true }); await sleep(800);
    const fase = () => page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
    const inPausa = () => page.evaluate(() => /per riprendere/i.test(document.body.innerText)).catch(() => false);
    const pausa = async voglio => { for (let t = 0; t < 3; t++) { if ((await inPausa()) === voglio) return true; await page.keyboard.press('p'); for (let i = 0; i < 20; i++) { await sleep(120); if ((await inPausa()) === voglio) return true; } } return false; };
    const gi = await page.evaluate(() => { for (let i = 0; i < SITUATIONS.length; i++) { const s = SITUATIONS[i]; if (s.type !== 'def' && !(typeof isAimSit === 'function' && isAimSit(s)) && (s.actions || []).length >= 2) return i; } return 0; });
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    let ph = null; for (let i = 0; i < 100 && (ph = await fase()) !== 'hl_choose'; i++) await sleep(150);
    if (ph !== 'hl_choose') { o.err = 'scena delle scelte mai raggiunta (' + ph + ')'; return o; }
    await sleep(1500); const g0 = await page.evaluate(() => window.__G1944); await sleep(2000); o.primaDisegni = (await page.evaluate(() => window.__G1944)) - g0;
    if (!(await pausa(true))) { o.err = 'pausa non presa'; return o; }
    await sleep(1000);
    const cdp = await ctx.newCDPSession(page); await cdp.send('Performance.enable');
    const td = async () => (await cdp.send('Performance.getMetrics')).metrics.find(m => m.name === 'TaskDuration').value;
    const a = await td(), d0 = await page.evaluate(() => window.__G1944); await sleep(8000);
    o.pausaDisegni = (await page.evaluate(() => window.__G1944)) - d0; o.pausaMsS = Math.round((await td() - a) * 1000 / 8);
    o.faseInPausa = await fase();
    if (!(await pausa(false))) { o.err = 'ripresa non presa'; return o; }
    const d1 = await page.evaluate(() => window.__G1944); await sleep(3000); o.dopoDisegni = (await page.evaluate(() => window.__G1944)) - d1; o.faseDopo = await fase();
    return o;
  } finally { await ctx.close(); }
}
const rosso = await braccio(true); console.log('[rosso]', JSON.stringify(rosso));
const verde = SOLO_ROSSO ? null : await braccio(false); if (verde) console.log('[verde]', JSON.stringify(verde));
await b.close(); srv.close();
let ok = true;
if (rosso.err) { console.log('❌ rosso non giudicato: ' + rosso.err); ok = false; }
else if (!(rosso.primaDisegni >= 3)) { console.log(`❌ rosso non giudicato: la scena non disegna nemmeno prima della pausa (${rosso.primaDisegni})`); ok = false; }
else if (rosso.pausaDisegni < 10) { console.log(`❌ il rosso non separa: ${rosso.pausaDisegni} disegni in pausa`); ok = false; }
else console.log(`✅ rosso 1944: in pausa la scena 3D disegna ancora (${rosso.pausaDisegni} disegni in 8 s, ${rosso.pausaMsS} ms/s)`);
if (verde) {
  if (verde.err) { console.log('❌ FAIL pausa-1944: non giudicato, ' + verde.err); ok = false; }
  else {
    const ko = [];
    if (verde.pausaDisegni > 0) ko.push(`${verde.pausaDisegni} disegni in pausa`);
    if (!rosso.err && verde.pausaMsS > 0.4 * rosso.pausaMsS) ko.push(`lavoro in pausa ${verde.pausaMsS} ms/s > 0,4 x rosso ${rosso.pausaMsS}`);
    if (verde.faseInPausa !== 'hl_choose') ko.push(`in pausa la scena e' andata avanti (${verde.faseInPausa})`);
    if (verde.dopoDisegni < 3) ko.push(`dopo la ripresa la scena non torna a disegnare (${verde.dopoDisegni} disegni in 3 s)`);
    if (verde.faseDopo !== 'hl_choose') ko.push(`dopo la ripresa la scelta e' persa (${verde.faseDopo})`);
    if (ko.length) { console.log('❌ FAIL pausa-1944: ' + ko.join(' · ')); ok = false; }
    else console.log(`✅ PASS pausa-1944: in pausa 0 disegni e ${verde.pausaMsS} ms/s (rosso ${rosso.pausaDisegni} disegni, ${rosso.pausaMsS} ms/s); ripresa con ${verde.dopoDisegni} disegni in 3 s, scelta ancora aperta`);
  }
}
process.exit(ok ? 0 : 1);
