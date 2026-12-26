#!/usr/bin/env node
/* [giro 1029 · PO-1219 «scene 3D di qualità alta, badando a prestazioni e memoria»] GUARDIANO: NELLA PARATA I TIFOSI FUORI QUADRO NON
   AGGIORNANO LO SCHELETRO. La parata (la scena piu' pesante: 72 tifosi CGTrader) si monta da sola sul banco (?cpmtest=1, corpi accesi,
   412x915), pagina nuova per braccio. Testimone window.__CPM_PAR1029 {agg, salt, fot}: aggiornamenti di tifosi fatti e saltati.
   VERDE: (A) tifosi caricati (>= 60, testimone __CPM_PARATA.g705); (B) almeno il 30% degli aggiornamenti saltati (fuori quadro) e almeno uno
   fatto (chi si vede si muove); (C) nessun errore di pagina. ROSSO window.__CPM_NO_G1029F: nessun aggiornamento saltato.
   Stampa anche i fotogrammi al secondo dei due bracci (solo confronto: sul banco software non e' un numero da telefono). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_G1029F = 1; }, rosso);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(CLUB => { try { const W = window.__R1029 = { n: 0 }, O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, c) => { W.n++; return R(s, c); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(ParataBus3D, { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 })); return true; } catch (e) { return String(e && e.message || e); } }, CLUB);
  const R = { rosso, mont };
  if (mont === true) {
    await page.waitForFunction(() => window.__CPM_PARATA && window.__CPM_PARATA.g705 && window.__CPM_PARATA.g705.pronta, null, { timeout: 120000 }).catch(() => {});
    await sleep(2000); await page.evaluate(() => { window.__CPM_PAR1029 = { agg: 0, salt: 0, fot: 0 }; window.__R1029.n0 = window.__R1029.n; });
    await sleep(6000);
    /* [giro 2831] la prima inquadratura e' tutta sul tetto del pullman: dal marciapiede in poi si vedono i tifosi. Si aspetta quella, non un tempo fisso */
    await page.waitForFunction(() => window.__CPM_PAR1029.agg > 200, null, { timeout: 45000 }).catch(() => {});
    try { const fs = await import('node:fs'); fs.mkdirSync('out/parata-1029', { recursive: true }); await page.screenshot({ path: `out/parata-1029/${rosso ? 'prima' : 'dopo'}.jpg`, type: 'jpeg', quality: 80 }); } catch (_e) {}
    R.m = await page.evaluate(() => ({ par: window.__CPM_PAR1029, fps: +((window.__R1029.n - window.__R1029.n0) / 6).toFixed(1), tifosi: window.__CPM_PARATA && window.__CPM_PARATA.g705 && window.__CPM_PARATA.g705.tifosi }));
  }
  R.pageerror = pe; await ctx.close(); return R;
}
const V = await braccio(false), Rr = await braccio(true);
await b.close(); srv.close();
const p = (V.m && V.m.par) || {}, pr = (Rr.m && Rr.m.par) || {};
const quota = p.agg + p.salt > 0 ? p.salt / (p.agg + p.salt) : 0;
const ok = { A: (V.m && V.m.tifosi) >= 60, B: quota >= 0.30 && p.agg > 0, C: V.pageerror.length === 0 };
const rossoOk = Rr.mont === true && (pr.agg || 0) > 0 && (pr.salt || 0) === 0;
console.log(JSON.stringify({ verde: V, rosso: Rr }));
console.log('esiti', JSON.stringify(ok), 'rosso', rossoOk ? 'ok' : 'NON ROSSO');
const tutti = Object.values(ok).every(Boolean) && rossoOk;
console.log(tutti ? `✅ parata-1029 VERDE: saltati ${(quota * 100).toFixed(0)}% degli aggiornamenti dei tifosi; fps banco ${V.m.fps} contro ${Rr.m.fps}` : '❌ parata-1029 ROSSO');
process.exit(tutti ? 0 : 1);
