// [giro 1413 PO-1640] L'ESULTANZA DA FERMO SI VEDE DI FRONTE.
// Gol forzato con l'esultanza imposta (batte lo stemma, braccia al cielo, orecchie), corpi accesi, 412 px, di notte.
// Misura, dalla meta' dell'esultanza in poi, l'angolo fra il verso del corpo disegnato dell'eroe e la direzione eroe -> camera.
// Verde: mediana <= 75 gradi in ogni esultanza. Rosso (__CPM_NO_G1413): mediana >= 110 gradi in almeno 2 esultanze su 3.
// Prima del giro 1413 l'eroe esultava girato verso la porta, con la camera alle spalle: lo si vedeva di schiena.
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || 'badge_tap,arms_up,cup_ears').split(',');
const T0 = +(process.env.CPM_T0 || 2.4);
async function braccio(rosso) {
  const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript((r) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'night'; window.__CPM_G651W = {}; window.__CPM_G1413 = {}; if (r) window.__CPM_NO_G1413 = 1; }, rosso);
  const esiti = {};
  try {
    await openMatch(page, port, { name: 'Fronte1413' }); await sleep(1400);
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 60000 }).catch(() => {});
    const gi = await page.evaluate(() => { const S = window.__CPM_SITS || []; for (let i = 0; i < S.length; i++) { const s = S[i]; if (s && s.actions && s.actions[0] && s.actions[0].rew === 'goal' && !s.def) return i; } return -1; });
    await page.evaluate(() => { const g = window.goalContext; window.goalContext = c => { const r = g(c); return r && r.tier !== 'OWN_GOAL' ? { ...r, heat: 3, tier: 'MATCH_WINNER' } : r; };
      const o = window.pickCelebration; window.pickCelebration = (c, opt) => { const id = window.__G1413_PICK; return (id && (window.CELEBRATIONS || []).find(y => y.id === id)) || o(c, opt); }; });
    for (const pick of CASI) {
      await page.evaluate(([g, p]) => { window.__CPM_G651W = {}; window.__G1413_PICK = p; window.__CPM_CELEB = null; window.__CPM_CELDONE84 = 0; window.__CPM_FORCED_MODE = true; window.__CPM_FORCE_SIT(g, true); }, [gi, pick]);
      await sleep(700);
      await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; try { window.__CPM_RESOLVE(0); } catch (e) {} });
      const ang = []; const t0 = Date.now(); let tmax = -1;
      while (Date.now() - t0 < 150000) {
        const st = await page.evaluate((T0) => {
          const e = window.__CPM_G651W && window.__CPM_G651W.e; const t = e ? e.t : -1; const fine = window.__CPM_CELDONE84 === 1;
          if (t < T0 || fine) return { t, fine };
          try {
            const A = window.__CPM_AV1029() || []; const h = A.find(a => a._isHero || (a.proc && a.proc._isHero)); if (!h) return { t, fine };
            const R = h.root; const V = R.position.constructor; const d = new V(), w = new V(); R.getWorldDirection(d); R.getWorldPosition(w);
            const c = window.__CPM_CAM1413 ? window.__CPM_CAM1413() : null; if (!c) return { t, fine };
            const cx = c.x - w.x, cz = c.z - w.z; const a = Math.abs(Math.atan2(d.x * cz - d.z * cx, d.x * cx + d.z * cz)) * 180 / Math.PI;
            return { t, fine, a };
          } catch (er) { return { t, fine, err: String(er).slice(0, 60) }; }
        }, T0);
        tmax = Math.max(tmax, st.t); if (st.a != null) ang.push(st.a);
        if (st.fine) break; await sleep(120);
      }
      ang.sort((x, y) => x - y); const med = ang.length ? ang[ang.length >> 1] : null;
      esiti[pick] = { n: ang.length, med: med == null ? null : +med.toFixed(0), tmax: +tmax.toFixed(2) };
      console.log(`  ${rosso ? 'rosso' : 'verde'} ${pick}: campioni ${ang.length}, angolo corpo-camera mediano ${med == null ? '—' : med.toFixed(0)}°, esultanza fino a ${tmax.toFixed(1)} s`);
    }
  } finally { await Promise.race([b.close(), sleep(5000)]); srv.close(); }
  return esiti;
}
const soloRosso = process.env.CPM_ARMI === 'rosso', soloVerde = process.env.CPM_ARMI === 'verde';
let ok = true;
if (!soloRosso) {
  const v = await braccio(false);
  for (const k of CASI) { const e = v[k]; if (!e || e.n < 5 || e.med == null) { console.log(`✗ verde ${k}: non giudicato (${e ? e.n : 0} campioni)`); ok = false; } else if (e.med > 75) { console.log(`✗ verde ${k}: ${e.med}° > 75°`); ok = false; } }
}
if (!soloVerde) {
  const r = await braccio(true); let nb = 0;
  for (const k of CASI) { const e = r[k]; if (e && e.n >= 5 && e.med >= 110) nb++; }
  if (nb < 2) { console.log(`✗ rosso: di schiena solo in ${nb} esultanze su ${CASI.length} (attese almeno 2): il guardiano non separa`); ok = false; }
}
console.log(ok ? '✅ esultanza-fronte-1413 verde' : '❌ esultanza-fronte-1413 ROSSO');
process.exit(ok ? 0 : 1);
