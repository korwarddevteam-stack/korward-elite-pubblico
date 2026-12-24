#!/usr/bin/env node
/* [giro 1636] GUARDIANO: I RIFLESSI A CUBO NON PASSANO DA initTexture. Partita sul percorso vero (banco v2 412x915, corpi accesi,
   __CPM_COMEVERO703), dal pre-partita al fischio d'inizio. Ogni texImage2D/texSubImage2D che lancia viene annotata (argomenti e pila),
   e si contano gli errori «THREE.WebGLState» in console.
   VERDE: zero chiamate fallite, zero errori WebGLState, almeno una texture non piana saltata (__CPM_SALTA1636 > 0, cioe' il cubo c'era).
   ROSSO (__CPM_NO_G1636, comportamento della 7.999.678): almeno una chiamata fallita. CPM_ROSSO1636=1 giudica solo il rosso. */
import { apriBancoV2 } from './lib/banco-v2.mjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
const SOLO_ROSSO = process.env.CPM_ROSSO1636 === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const clic = (page, re) => page.evaluate((s) => { const re = new RegExp(s); const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && re.test(b.textContent || '')); if (x) { x.click(); return true; } return false; }, re.source);
async function braccio(rosso) {
  const errs = []; const { ctx, page } = await apriBancoV2(b, port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  if (!page) return { nonGiudicato: 'carriera non aperta' };
  const cons = []; page.on('console', m => { const t = m.text(); if (/THREE\.WebGLState/.test(t)) cons.push(t.slice(0, 160)); });
  await page.evaluate((rosso) => { window.__TX = []; window.__CPM_SALTA1636 = 0; if (rosso) window.__CPM_NO_G1636 = 1;
    for (const C of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) { if (!C) continue; for (const nm of ['texImage2D', 'texSubImage2D']) { const o = C.prototype[nm]; C.prototype[nm] = function (...a) { try { return o.apply(this, a); } catch (e) { window.__TX.push({ nm, ult: a.length ? (a[a.length - 1] && a[a.length - 1].constructor ? a[a.length - 1].constructor.name : String(a[a.length - 1])) : '', e: String(e.message).slice(0, 100), f: window.__CPM_PHASE && window.__CPM_PHASE() }); throw e; } }; } }
    window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_PRESENT = 1; window.__CPM_SIM_NAT = 1; window.__CPM_WALKTEST74 = 1; }, rosso);
  const w = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('cpm-v3')); const p = s.player || s; const m = (p.calendar || []).filter(m => !m.played && !m.type).sort((a, b) => a.week - b.week)[0]; return m && m.week; });
  if (w) { await page.evaluate((w) => window.__CPM_CAREER.patch({ week: w, weekLived: false, playedMd: null }), w); await sleep(1500); }
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  for (let k = 0; k < 12; k++) { const r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === true) break; if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); else await page.evaluate(() => { window.__CPM_CAREER.step(); try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(1500); }
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 30000, polling: 100 }).catch(() => {});
  await sleep(6000);
  for (let k = 0; k < 40; k++) { const f = await page.evaluate(() => window.__CPM_PHASE()).catch(() => null); if (f === 'formations') break; await clic(page, /Gioca la partita|Vedi le formazioni/); await sleep(300); }
  await sleep(3000); await clic(page, /Ingresso in campo/);
  const arr = await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 180000, polling: 300 }).then(() => true).catch(() => false);
  await sleep(2000);
  const r = await page.evaluate(() => ({ tx: window.__TX, salta: window.__CPM_SALTA1636 | 0 }));
  await ctx.close(); return { arrivata: arr, ...r, console: cons, pageerror: errs };
}
let ok = true;
if (!SOLO_ROSSO) { const v = await braccio(false); console.log('verde: ' + JSON.stringify(v));
  const bene = v.arrivata && v.tx && v.tx.length === 0 && v.console.length === 0 && v.salta > 0 && !v.pageerror.length;
  console.log(bene ? '  verde ok' : '  ✗ verde: ' + (!v.arrivata ? 'fischio non arrivato (non giudicato)' : v.salta === 0 ? 'nessun cubo saltato (non giudicato)' : 'chiamate fallite ' + v.tx.length + ', errori WebGLState ' + v.console.length)); ok = ok && bene; }
const r = await braccio(true); console.log('rosso: ' + JSON.stringify(r));
const rok = r.arrivata && r.tx && r.tx.length > 0; console.log(rok ? '  rosso ok: senza il giro 1636 il cubo fallisce' : '  ✗ rosso: nessuna chiamata fallita (il guardiano non vede il difetto)'); ok = ok && rok;
await b.close(); srv.close();
console.log(ok ? '✅ PASS riflessi-1636' : '❌ FAIL riflessi-1636'); process.exit(ok ? 0 : 1);
