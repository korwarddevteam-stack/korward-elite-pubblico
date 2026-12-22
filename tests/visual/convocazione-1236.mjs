/* [giro 1236 · PO-1463 «fermi della pagina oltre 2 s», punto 3 del piano di stabilita'] guardiano della prima convocazione in Nazionale.
   Banco v2 a 412x915, processore x4 (CPM_CPU per cambiarlo), avanzamento a settimane con __CPM_CAREER.step() finche' il CT chiama
   (step che porta alla settimana del torneo). Si misura il compito lungo piu' lungo dentro quello step (PerformanceObserver longtask).
   Verde: compito piu' lungo < 2000 ms. Rosso __CPM_NO_G1236 (le rose dei candidati si portano dietro i numeri di maglia): deve superare
   il verde di almeno 1,6 volte, o il rosso non prova niente. In piu', a pagina ferma, la Nazionale convocata (nomi, ruoli, numeri) e i
   candidati sono IDENTICI nei due bracci: la correzione cambia solo il costo. Ripetizione: nessuna (una misura per braccio). */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriBancoV2 } from './lib/banco-v2.mjs';
const CPU = +(process.env.CPM_CPU || 4), SOGLIA = 2000, RAPPORTO = 1.6, MAXSTEP = 30;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = {};
for (const rosso of [false, true]) {
  const braccio = rosso ? 'rosso' : 'verde';
  const errs = []; const { ctx, page } = await apriBancoV2(b, port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await page.evaluate((r) => { if (r) window.__CPM_NO_G1236 = 1; window.__CPM_SIM_NAT = 1; window.__LT1236 = [];
    new PerformanceObserver(l => { for (const e of l.getEntries()) window.__LT1236.push(Math.round(e.duration)); }).observe({ type: 'longtask' }); }, rosso);
  let preso = null, passi = 0, prec = null;/* lo step che porta la chiamata e' quello PRIMA del primo step che risponde «nat:»/«blocked:» (torneo in corso) */
  for (let k = 0; k < MAXSTEP && !preso; k++) {
    await page.evaluate(() => { window.__LT1236.length = 0; });
    const r = await page.evaluate(() => { const r = window.__CPM_CAREER.step(); try { window.__CPM_CAREER.dismiss(); } catch (e) {} return r; });
    await sleep(1200); passi++;
    const lt = await page.evaluate(() => window.__LT1236.slice());
    if (/^(nat|blocked):/.test(String(r)) && prec) preso = prec; else prec = { r, max: Math.max(0, ...lt), lt };
  }
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  const impronta = preso ? await page.evaluate(() => { const st = JSON.parse(localStorage.getItem('cpm-v3')); const g = st.player || st; const nt = NAT_CLUB_DATA[g.nation || 'Italia'];/* la stessa via di ctListView (src/18) */
    _CAND947.clear(); const ros = generateTeamRoster(nt, g.season); const cand = _candidati947(g.season);
    return { nt: nt && nt.id, ros: JSON.stringify(ros), cand: JSON.stringify(cand).length + ':' + hashStr(JSON.stringify(cand)) }; }) : null;
  esiti[braccio] = { preso, passi, impronta, errs: errs.slice(0, 3) };
  console.log(braccio, 'passi', passi, preso ? `chiamata (${preso.r}): compito piu' lungo ${preso.max} ms, compiti ${JSON.stringify(preso.lt)}` : 'NESSUNA CHIAMATA', errs.length ? 'errori ' + errs.join(' | ') : '');
  await ctx.close();
}
await b.close(); srv.close();
const v = esiti.verde, r = esiti.rosso, fail = [];
if (!v.preso || !r.preso) fail.push('non giudicato: la chiamata del CT non e\' arrivata in ' + MAXSTEP + ' settimane');
else {
  if (v.preso.max >= SOGLIA) fail.push(`verde: compito piu' lungo ${v.preso.max} ms >= ${SOGLIA}`);
  if (r.preso.max < RAPPORTO * v.preso.max) fail.push(`rosso non separa: ${r.preso.max} ms < ${RAPPORTO} x ${v.preso.max}`);
  if (!v.impronta.nt || JSON.parse(v.impronta.ros).length < 11) fail.push('impronta vuota: Nazionale non trovata');
  if (v.impronta.ros !== r.impronta.ros) fail.push('la Nazionale convocata cambia fra i due bracci');
  if (v.impronta.cand !== r.impronta.cand) fail.push('i candidati cambiano fra i due bracci');
  if (v.errs.length || r.errs.length) fail.push('errori di pagina');
}
console.log(`impronta Nazionale ${v.impronta && v.impronta.nt}: ${v.impronta && r.impronta && v.impronta.ros === r.impronta.ros ? 'identica' : 'DIVERSA'} · candidati ${v.impronta && r.impronta && v.impronta.cand === r.impronta.cand ? 'identici' : 'DIVERSI'}`);
console.log(fail.length ? '❌ convocazione-1236 ROSSO: ' + fail.join(' · ') : `✅ convocazione-1236 VERDE: prima convocazione ${v.preso.max} ms (rosso ${r.preso.max} ms, CPU x${CPU})`);
process.exit(fail.length ? 1 : 0);
