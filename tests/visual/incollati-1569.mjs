// [giro 1569 PO-1796] «A azione finita nessuno resta attaccato all'eroe». gi14 (punizione, presa alta del portiere), corpi accesi:
// finito l'esito un avversario arrivava sull'eroe e restava a 0,62 u (soglia della separazione D5) per una dozzina di fotogrammi,
// ossa a 0,15 u: un corpo dentro l'altro. Misura per fotogramma (rAF) in hl_result: distanza fra la radice disegnata dell'eroe e la
// piu' vicina degli altri corpi. Verde: al piu' 2 fotogrammi sotto 0,9 u. Rosso (CPM_ROSSO=1 → __CPM_NO_G1569): almeno 6.
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', CASI = (process.env.CPM_CASI || '14:0').split(';').map(c => c.split(':').map(Number));
const srv = await startServer(); const b = await launchBrowser();
const p = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(p);
await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_INTRO_MS = 2500; if (r) window.__CPM_NO_G1569 = 1; }, ROSSO);
await openMatch(p, srv.address().port); await sleep(800);
const R = [];
for (const [gi, az] of CASI) {
  await p.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await p.evaluate(() => { window.__CPM_FROZEN = false; });
  let ok = false; for (let i = 0; i < 150; i++) { await sleep(100); if (await p.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') { ok = true; break; } }
  if (!ok) { console.log('scena', gi, 'non arrivata alla scelta'); continue; }
  await sleep(500);
  await p.evaluate(() => { window.__D69 = []; let go = true; window.__D69STOP = () => { go = false; };
    const loop = () => { if (!go) return; try { if (window.__CPM_PHASE() === 'hl_result') { const A = (window.__CPM_AV1029() || []).filter(a => a && a.root && a.root.visible && a.proc);
      const h = A.find(a => a.proc._isHero); if (h) { let m = 9; for (const a of A) if (a !== h) m = Math.min(m, Math.hypot(a.root.position.x - h.root.position.x, a.root.position.z - h.root.position.z)); window.__D69.push(m); } } } catch (e) { } requestAnimationFrame(loop); };
    requestAnimationFrame(loop); });
  await p.evaluate(a => window.__CPM_RESOLVE(a), az); await sleep(7000);
  const D = await p.evaluate(() => { window.__D69STOP(); return window.__D69; });
  R.push({ gi, az, fot: D.length, sotto: D.filter(d => d < 0.9).length, min: +Math.min(9, ...D).toFixed(2) });
  await sleep(1500);
}
await b.close(); srv.close();
console.log(`braccio ${ROSSO ? 'ROSSO (__CPM_NO_G1569)' : 'verde'}: ${JSON.stringify(R)}`);
const tot = R.reduce((a, r) => a + r.sotto, 0), fot = R.reduce((a, r) => a + r.fot, 0);
if (fot < 20) { console.log('NON GIUDICATO: meno di 20 fotogrammi d\'esito'); process.exit(2); }
const pass = ROSSO ? tot >= 6 : tot <= 2;
console.log(`fotogrammi con un corpo a meno di 0,9 u dall'eroe: ${tot} su ${fot}`); console.log(pass ? 'OK' : 'ROSSO'); process.exit(pass ? 0 : 1);
