/* [giro 3587 · PO-3814] guardiano: IL MONTAGGIO DELLA SCENA 3D NASCOSTA SI FA A PEZZI.
   Banco v2 412x915, corpi accesi, __CPM_COMEVERO703, processore x4 (CPM_CPU). Si apre la partita (__CPM_CAREER.playMatch) e
   si aspetta la fine del montaggio di ThreeMatchView (testimone __CPM_W3587); un anello rAF misura i fotogrammi in quel tratto.
   VERDE: montaggio finito in almeno 5 pezzi; il pezzo piu' lungo sta sotto il 60% del montaggio intero; il fotogramma piu'
   lungo del tratto sta sotto il 70% del montaggio intero (la pagina respira fra i pezzi); nessun errore di pagina.
   ROSSO __CPM_NO_G3587: un pezzo solo, il guardiano deve vederlo (pezzi 1, fotogramma ~ montaggio intero). */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriBancoV2 } from './lib/banco-v2.mjs';
const CPU = +(process.env.CPM_CPU || 4);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = {};
for (const rosso of [false, true]) {
  const br = rosso ? 'rosso' : 'verde';
  const errs = []; const { ctx, page } = await apriBancoV2(b, port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  await page.evaluate((R0) => { window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_SI_G3587 = 1;/* [seguito 29/12] spento di default dopo il blocco della 799 */ if (R0) window.__CPM_NO_G3587 = 1;
    const G = window.__G3587 = []; let l = performance.now(); const f = () => { const n = performance.now(); if (n - l > 100) G.push([Math.round(l), Math.round(n - l)]); l = n; requestAnimationFrame(f); }; requestAnimationFrame(f); }, rosso);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  let r = null; for (let k = 0; k < 10 && r !== true; k++) { r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); await sleep(800); }
  const t0 = Date.now(); let W = null;
  while (Date.now() - t0 < 90000) { await sleep(500); W = await page.evaluate(() => window.__CPM_W3587 || null); if (W && W.fine) break; }
  await sleep(1500);
  const D = await page.evaluate(() => { const W = window.__CPM_W3587 || null; if (!W || !W.fine) return { W }; const a = W.t0, z = W.t0 + W.dur;
    const F = (window.__G3587 || []).filter(([s, d]) => s + d > a && s < z); return { W, fot: Math.max(0, ...F.map(g => g[1])) }; });
  esiti[br] = { D, errs: errs.filter(e => !/version\.json|Failed to load resource/.test(e)) };
  const W2 = D.W || {};
  console.log(br, `montaggio ${W2.fine ? W2.dur + ' ms' : 'mai finito'} · pezzi ${W2.pezzi} · pezzo piu' lungo ${W2.max} ms · fotogramma piu' lungo nel tratto ${D.fot} ms · errori ${esiti[br].errs.length}`);
  await ctx.close();
}
await b.close(); srv.close();
const fail = []; const v = esiti.verde, ro = esiti.rosso;
const ok = (e) => e.D.W && e.D.W.fine;
if (!ok(v)) fail.push('verde: il montaggio non e\' finito'); else {
  if (v.D.W.pezzi < 5) fail.push(`verde: montaggio in ${v.D.W.pezzi} pezzi (attesi almeno 5)`);
  if (!(v.D.W.max < 0.6 * v.D.W.dur)) fail.push(`verde: il pezzo piu' lungo (${v.D.W.max} ms) supera il 60% del montaggio (${v.D.W.dur} ms)`);
  if (!(v.D.fot < 0.7 * v.D.W.dur)) fail.push(`verde: un fotogramma di ${v.D.fot} ms su un montaggio di ${v.D.W.dur} ms: la pagina non respira`);
}
if (v.errs.length) fail.push('verde: errori di pagina ' + v.errs.slice(0, 3).join(' | '));
if (!ok(ro)) fail.push('rosso: il montaggio non e\' finito'); else if (ro.D.W.pezzi !== 1) fail.push(`rosso: attesi 1 pezzo, visti ${ro.D.W.pezzi}: il guardiano non separa`);
console.log(fail.length ? '❌ montaggio-3587 ROSSO: ' + fail.join(' · ') : `✅ montaggio-3587 VERDE: montaggio in ${v.D.W.pezzi} pezzi, il piu' lungo ${v.D.W.max} ms su ${v.D.W.dur}; col rosso un pezzo solo`);
process.exit(fail.length ? 1 : 0);
