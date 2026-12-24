#!/usr/bin/env node
/* GUARDIANO scivolata-1996 — giro 1996, PO-2223 (segnalato dal lavoro sulla camera dei contrasti, giro 1978, 24/12: «con la scivolata
   mx-soccer-tackle-2 il corpo dell'eroe si allontana fino a 5 u dal suo punto logico e, siccome la radice intanto ruota, gira in cerchio e a
   fine clip torna indietro di 5 u in mezzo secondo»). Le clip mx-soccer-tackle-2 (4,8 m) e mx-soccer-tackle (4,2 m) portano il bacino
   avanti in pianta e ci finiscono; la regola del giro 650 girava il corpo steso verso il pallone. Banco, corpi accesi, pagina nuova per
   clip (forzata con __CPM_VAR23_FORZA): gi168 azione 0 riuscita. Misura sul corpo dell'eroe: distanza in pianta bacino-punto del giocatore
   (massimo dal montaggio a 0,6 s dopo il rilascio) e rotazione della radice mentre la clip e' oltre 0,15 s. VERDE: distanza <= 1 u e
   rotazione <= 0,15 rad su ogni clip; ROSSO (__CPM_NO_G1996): distanza > 3 u o rotazione > 0,6 rad su almeno una. Clip mai montata =
   non giudicato = rosso.  USO: CPM_CHROME=/opt/pw-browsers/chromium node scivolata-1996.mjs */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const CLIP = (process.env.CLIP || 'mx-soccer-tackle-2,mx-soccer-tackle').split(','), GI = +(process.env.GI || 168), K = +(process.env.K || 0);
async function prova(rosso, clip) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(([r, c]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_VAR23_FORZA = { tackle: c }; if (r) window.__CPM_NO_G1996 = 1; }, [rosso, clip]);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  await page.evaluate(c => { const R = window.__R96 = { visto: 0, dist: 0, r0: null, rmin: 9, rmax: -9, fine: null }; let pv = null;
    const f = () => { try { const a = window.__CPM_AV1029()[0], t = window.__CPM_SCENET || 0; if (a && a.visualRoot) { if (!pv) a.visualRoot.traverse(x => { if (!pv && x.isBone && x.name === 'pelvis') pv = x; });
      const cl = a._gAct && a._gAct.getClip ? a._gAct.getClip() : null, on = a._gName === 'tackle' && cl && cl.name.startsWith(c);
      if (on) { R.visto++; R.fine = null; if (a._gAct.time > 0.15) { const y = a.root.rotation.y; R.rmin = Math.min(R.rmin, y); R.rmax = Math.max(R.rmax, y); } } else if (R.visto && R.fine == null) R.fine = t;
      if (R.visto && (R.fine == null || t - R.fine < 0.6) && pv) { const p = pv.getWorldPosition(new THREE.Vector3()), q = a.proc.position; R.dist = Math.max(R.dist, Math.hypot(p.x - q.x, p.z - q.z)); } } } catch (e) {} requestAnimationFrame(f); };
    requestAnimationFrame(f); }, clip);
  const sc = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), GI).catch(() => {});
  { const s0 = await sc(), t0 = Date.now(); while (Date.now() - t0 < 10000 && (await sc()) - s0 < 0.8) await sleep(80); }
  await page.mouse.click(206, 560).catch(() => {}); await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; });
  await page.evaluate(k => window.__CPM_RESOLVE(k), K).catch(() => {});
  { const s0 = await sc(), t0 = Date.now(); while (Date.now() - t0 < 120000 && (await sc()) - s0 < 5) await sleep(120); }
  const R = await page.evaluate(() => window.__R96); await page.close();
  return { visto: R.visto, dist: +R.dist.toFixed(2), rot: R.rmax >= R.rmin ? +(R.rmax - R.rmin).toFixed(2) : 0 }; }
async function braccio(rosso) { const nome = rosso ? 'ROSSO' : 'VERDE'; const res = {};
  for (const c of CLIP) { res[c] = await prova(rosso, c); console.log(nome, c, JSON.stringify(res[c])); }
  const v = Object.values(res); if (v.some(x => !x.visto)) { console.log(nome + ': NON GIUDICATO, clip mai montata'); return false; }
  const ok = rosso ? v.some(x => x.dist > 3 || x.rot > 0.6) : v.every(x => x.dist <= 1 && x.rot <= 0.15);
  console.log(`${nome}: ${ok ? 'come atteso' : (rosso ? 'il rosso non si vede' : 'la scivolata si allontana o gira')}`); return ok; }
let ok = true;
if (!process.env.CPM_SOLO_ROSSO) ok = (await braccio(false)) && ok;
if (!process.env.CPM_SOLO_VERDE) ok = (await braccio(true)) && ok;
await b.close().catch(() => {}); srv.close();
console.log(ok ? '✅ scivolata-1996 VERDE (verde col verde, rosso col rosso)' : '❌ scivolata-1996 ROSSO'); process.exit(ok ? 0 : 1);
