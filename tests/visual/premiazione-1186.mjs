#!/usr/bin/env node
/* [giro 1186 · PO-1412, Antonio 21/12 14:27 «alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici»;
   coordinatore 21/12 16:44 «tieni il costo di ogni scena sotto circa il 15%»]
   GUARDIANO: LA PREMIAZIONE COME IN TV. Premiazione di campionato forzata (corpi accesi, 412 x 915), due bracci su pagine nuove: verde e rosso
   (window.__CPM_NO_G1186 = premiazione di prima). Al sollevamento:
   (A) testimone __CPM_PREM1186: fascia LED disegnata col nome della competizione, 360 scintille accese (su=true), 520 nastrini; rosso: assente;
   (C) COSTO: fotogrammi della pagina (il migliore di quattro finestre da 2 s, sempre al sollevamento) verde >= 0,85 x rosso; errori di pagina = rosso.
   Foto in out/premiazione-1186/{verde,rosso}.jpg. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/premiazione-1186/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const p = await ctx.newPage(); await installCdnRoutes(p);
  const pe = []; p.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; if (r) window.__CPM_NO_G1186 = 1; window.__F1186 = 0; const f = () => { window.__F1186++; requestAnimationFrame(f); }; requestAnimationFrame(f); }, rosso);
  await openMatch(p, port, { skipLoadAll: true, name: 'Premio1186' });
  await p.waitForFunction(() => window.__CPM_GLB_READY, null, { timeout: 60000 }).catch(() => {}); await sleep(1500);
  await p.evaluate(() => window.__CPM_FORCE_CEREMONY({ name: 'CAMPIONI PREMIER DIVISION', kind: 'league' }));
  await p.waitForFunction(() => !!window.__CPM_CER425, null, { timeout: 60000 }).catch(() => {});
  const info = await p.evaluate(() => window.__CPM_CER425 || null);
  const i = info ? info.beats.indexOf('lift') : -1; const tL = i > 0 ? info.beatsD.slice(0, i).reduce((a, x) => a + x, 0) + 1.0 : 10;
  await p.evaluate(t => { window.__CPM_CERT_SET = t; }, tL); await sleep(2500);
  await p.screenshot({ path: new URL(rosso ? 'rosso.jpg' : 'verde.jpg', OUT).pathname, type: 'jpeg', quality: 80 });
  const W = await p.evaluate(() => window.__CPM_PREM1186 ? JSON.parse(JSON.stringify(window.__CPM_PREM1186)) : null);
  const fin = []; for (let k = 0; k < 4; k++) { await p.evaluate(t => { window.__CPM_CERT_SET = t; }, tL); await sleep(300); const a = await p.evaluate(() => window.__F1186); await sleep(2000); fin.push(((await p.evaluate(() => window.__F1186)) - a) / 2); }
  const R = { rosso, W, fps: Math.max(...fin), fin, pe }; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false), Rr = await braccio(true);
  if (V.pe.length || Rr.pe.length) no('errori di pagina: ' + (V.pe[0] || Rr.pe[0]));
  const w = V.W; if (!(w && w.led === 1 && /PREMIER/.test(w.chiave || '') && w.scintille >= 300 && w.su === true && w.nastrini >= 500 && w.disegni > 0)) no('A verde: ' + JSON.stringify(w));
  if (Rr.W) no('A rosso: ' + JSON.stringify(Rr.W) + ' (atteso assente)');
  if (!(V.fps >= 0.85 * Rr.fps)) no(`C fotogrammi: verde ${V.fps} < 0,85 x rosso ${Rr.fps}`);
  console.log(`C costo: fotogrammi/s ${V.fps} vs ${Rr.fps} (${JSON.stringify(V.fin)} / ${JSON.stringify(Rr.fin)})`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'premiazione-1186: VERDE' : 'premiazione-1186: ROSSO'); process.exit(ok ? 0 : 1);
