#!/usr/bin/env node
/* GUARDIANO giro 1878 PO-2105 — il polso non si spezza nei gesti veloci. Due parate vere (tuffo a sinistra gi12, tuffo a destra gi11), corpi accesi.
   Misura, per ogni corpo e fotogramma d'esito, l'angolo fra avambraccio e mano (polso dritto = 0, riferimento la posa di riposo dello scheletro).
   VERDE: nessun polso oltre 77 gradi. ROSSO (__CPM_NO_G1878): almeno un polso oltre 90. CPM_SOLO=verde|rosso · CPM_FL=altre bandiere · CPM_FOTO=1 */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const SC = (process.env.CPM_SCENE || '12:1:saved,11:0:goal').split(',').map(q => { const [gi, ai, k] = q.split(':'); return { gi: +gi, ai: +ai, k }; });
const FL = (process.env.CPM_FL || '').split(',').filter(Boolean);
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
async function scena(sc, rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(([r, fl]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_NO_ESIT2112 = 1; window.__CPM_CINE = 1; if (r) { window.__CPM_NO_G2977 = 1; window.__CPM_NO_G1878 = 1; window.__CPM_NO_G2018 = 1; /* il giro 2018 ha tolto a monte la causa dei polsi oltre 90 a corpo steso */ } for (const f of fl) window[f] = 1; }, [rosso, FL]);
  const o = { gi: sc.gi };
  try {
    await openMatch(page, port); await sleep(800);
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), sc.gi);
    await page.waitForFunction(g => { const c = window.__CPM_CURSIT && window.__CPM_CURSIT(); return !!c && c.gi === g && window.__CPM_PHASE() === 'hl_choose'; }, sc.gi, { timeout: 60000, polling: 100 });
    await sleep(1200);
    await page.evaluate(([ai, k]) => { window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = k === 'goal' ? 'success' : 'fail'; window.__CPM_FORCE_KIND = k;
      const M = window.__M1878 = { n: 0, mx: 0, h: {}, chi: new Map() };
      window.__CPM_W1878 = B => { if (window.__CPM_PHASE() !== 'hl_result') return; const T = window.THREE;
        for (const s of ['l', 'r']) { const L = B['lowerarm_' + s], H = B['hand_' + s]; if (!L || !H) continue; const R = H.userData.r1875; if (!R || !R[s]) continue;
          const e = L.getWorldPosition(new T.Vector3()), h = H.getWorldPosition(new T.Vector3()), q = H.getWorldQuaternion(new T.Quaternion()).normalize().multiply(R[s].hI);
          const a = R[s].aF.clone().applyQuaternion(q).angleTo(h.sub(e)) * 57.29578; M.n++; let r = H; while (r.parent && r.parent.type !== 'Scene') r = r.parent;
          const id = r.uuid.slice(0, 4) + s; M.chi.set(id, Math.max(M.chi.get(id) || 0, a)); M.mx = Math.max(M.mx, a); } };
      window.__CPM_RESOLVE(ai); }, [sc.ai, sc.k]);
    const t0 = Date.now(); let i = 0; while (Date.now() - t0 < 25000) { await sleep(500); if (process.env.CPM_FOTO) await page.screenshot({ path: `out/polso-${sc.gi}-${rosso ? 'r' : 'v'}-${i++}.png` }); if (await page.evaluate(() => window.__CPM_PHASE() !== 'hl_result' && window.__M1878.n > 50)) break; }
    Object.assign(o, await page.evaluate(() => ({ n: window.__M1878.n, mx: +window.__M1878.mx.toFixed(1), peggiori: [...window.__M1878.chi].sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0] + ':' + x[1].toFixed(0)) })));
  } catch (e) { o.err = String(e).slice(0, 200); }
  await page.close(); return o;
}
const out = {}; for (const c of ['verde', 'rosso']) { if (process.env.CPM_SOLO && process.env.CPM_SOLO !== c) continue; out[c] = await Promise.all(SC.map(s => scena(s, c === 'rosso'))); console.log(c, JSON.stringify(out[c])); }
await b.close(); srv.close();
const giud = o => o.every(x => x.n > 500), mv = o => Math.max(...o.map(x => x.mx || 0)), er = [];
if (out.verde) { if (!giud(out.verde)) er.push('verde non giudicato'); else if (mv(out.verde) > 77) er.push('verde: polso a ' + mv(out.verde)); }
if (out.rosso) { if (!giud(out.rosso)) er.push('rosso non giudicato'); else if (mv(out.rosso) < 90) er.push('rosso: il difetto non si rivede (' + mv(out.rosso) + ')'); }
console.log(er.length ? '❌ polso-1878: ' + er.join(' · ') : '✅ polso-1878: nessun polso oltre il tetto nei tuffi (rosso confermato)'); process.exit(er.length ? 1 : 0);
