#!/usr/bin/env node
/* [giro 2401 · PO-2628] GUARDIANO «sul gol subito in una scena difensiva la curva avversaria esulta quando il pallone e' entrato, non prima».
   Sonda per fotogramma in hl_result: tempo di scena, x del pallone, reazione al gol (__CPM_G2398), punteggio. Due scene (gi44, gi133), azione col
   fallo «goal_against», esito fallito. VERDE: il boato c'e', non parte mai prima che il pallone passi la linea e arriva entro 2,5 s dall'ingresso.
   CPM_ROSSO=1 gira con __CPM_NO_G2401 (il boato parte alla scelta) e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const R = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), guai = [];
const scena = async gi => {
  const p = await b.newPage({ viewport: { width: 384, height: 758 } }), errs = []; await installCdnRoutes(p); p.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await p.addInitScript(r => { window.__CPM_GLB = false; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_FOLLA129_ANIM = 1; if (r) window.__CPM_NO_G2401 = 1;
    window.__W = []; const f = () => { requestAnimationFrame(f); try { if (window.__CPM_PHASE() !== 'hl_result') return; const q = window.__CPM_G96(), bx = q && q.bw ? q.bw[0] : 0, g = window.__CPM_G2398; window.__W.push([+window.__CPM_SCENET || 0, bx, g ? g.t : -1, g ? g.s : 0]); } catch (e) {} }; requestAnimationFrame(f); }, R);
  await openMatch(p, srv.address().port, { skipLoadAll: true, name: 'Boato2401' }); await sleep(600);
  await p.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await p.waitForFunction(() => window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 });
  const ok = await p.evaluate(g => window.__CPM_SITS[g].actions.findIndex(a => a.fail === 'goal_against'), gi);
  await p.evaluate(i => { window.__W = []; window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_RESOLVE(Math.max(0, i)); }, ok);
  await p.waitForFunction(() => window.__W.some(x => x[2] > 0.3) && window.__W.some(x => x[1] < -48.4), null, { timeout: 90000 }).catch(() => {}); await sleep(300);
  const W = await p.evaluate(() => window.__W), s0 = W[0] ? W[0][0] : 0, rete = W.find(x => x[1] < -48.4), boato = W.find(x => x[2] >= 0);
  const tr = rete ? +(rete[0] - s0).toFixed(2) : null, tb = boato ? +(boato[0] - boato[2] - s0).toFixed(2) : null;
  console.log(`gi${gi} azione ${ok}: pallone in rete a ${tr} s, boato a ${tb} s, lato ${boato && boato[3]}, fotogrammi ${W.length}`);
  if (tr == null) guai.push(`gi${gi}: il pallone non entra (non giudicato)`); else if (tb == null) guai.push(`gi${gi}: nessun boato`);
  else { if (tb < tr - 0.12) guai.push(`gi${gi}: la curva esulta ${(tr - tb).toFixed(1)} s prima che il pallone entri`); if (tb > tr + 2.5) guai.push(`gi${gi}: boato in ritardo di ${(tb - tr).toFixed(1)} s`); }
  if (errs.length) guai.push(`gi${gi}: ${errs[0]}`); await p.close();
};
await Promise.all([scena(44), scena(133)]);
await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
