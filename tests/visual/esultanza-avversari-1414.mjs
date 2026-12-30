/* [giro 1414 PO-1641] Guardiano «chi ha subito il gol non attraversa la festa».
   Gol dell'eroe forzato (intensita' 3, notte, corpi accesi) con tre esultanze (applausi, pugni, corsa larga). Da 0,5 s di esultanza a
   fine esultanza si misura la distanza in pianta fra l'eroe e l'avversario di movimento piu' vicino (letta dalle mesh, __CPM_STATE).
     verde: in ogni caso la distanza minima e' almeno 2,2 u (il cerchio del giro 1414 e' 3,4 u, spinta smorzata).
     rosso (__CPM_NO_G1414, prima del giro): in almeno un caso un avversario passa a meno di 1,5 u dall'eroe.
   Un caso con meno di 15 campioni d'esultanza e' «non giudicato» = rosso. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || 'applause,fists_roar,run_wide').split(',');
const ARMI = (process.env.CPM_ARMI || 'verde,rosso').split(',');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const guasti = []; let fine = 0;
for (const arm of ARMI) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript((r) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'night'; window.__CPM_G651W = {}; if (r) { window.__CPM_NO_G1414 = 1; window.__CPM_NO_G3472 = 1; window.__CPM_NO_G3941 = 1; window.__CPM_NO_G3167 = 1;/* [giro 3943] la regola 3941 gira i corpi attorno al gruppo: copriva anche lei, come la 3167, il difetto del rosso */ /* [giro 3472] tiene libera anche la linea fra camera ed eroe: da sola copriva il difetto del rosso */ } }, arm === 'rosso');
  await openMatch(page, port, { name: 'Cel2312' }); await sleep(1400);
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 60000 }).catch(() => {});
  const gi = await page.evaluate(() => { const S = window.__CPM_SITS || []; for (let i = 0; i < S.length; i++) { const s = S[i]; if (s && s.actions && s.actions[0] && s.actions[0].rew === 'goal' && !s.def) return i; } return -1; });
  await page.evaluate(() => { const g = window.goalContext; window.goalContext = c => { const r = g(c); return r && r.tier !== 'OWN_GOAL' ? { ...r, heat: 3, tier: 'MATCH_WINNER' } : r; };
    const o = window.pickCelebration; window.pickCelebration = (c, opt) => { const id = window.__G1414_PICK; return (id && (window.CELEBRATIONS || []).find(y => y.id === id)) || o(c, opt); }; });
  let vicini = 0;
  for (const pick of CASI) {
    await page.evaluate(([g, p]) => { window.__CPM_G651W = {}; window.__G1414_PICK = p; window.__CPM_CELEB = null; window.__CPM_CELDONE84 = 0; window.__CPM_FORCED_MODE = true; window.__CPM_FORCE_SIT(g, true); }, [gi, pick]);
    await sleep(700);
    await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; try { window.__CPM_RESOLVE(0); } catch (e) {} });
    const D = []; const t0 = Date.now();
    while (Date.now() - t0 < 150000) {
      const q = await page.evaluate(() => { const t = window.__CPM_G651W && window.__CPM_G651W.e ? window.__CPM_G651W.e.t : -1; const fine = window.__CPM_CELDONE84 === 1; if (t < 0.5) return { t, fine };
        const S = window.__CPM_STATE(); const h = S.hero; let m = 99; for (const p of S.players) { if (p.team !== 'away' || p.gk) continue; m = Math.min(m, Math.hypot(p.x - h.x, (p.y - h.y) * 0.68)); } return { t, fine, m }; });
      if (q.m != null) D.push(q.m); if (q.fine) break; await sleep(80);
    }
    const mn = D.length ? Math.min(...D) : null;
    console.log(`  ${arm.padEnd(5)} ${pick.padEnd(10)} campioni ${D.length} · avversario piu' vicino all'eroe ${mn == null ? '—' : mn.toFixed(2)} u`);
    if (D.length < 15) { guasti.push(`${arm} ${pick}: non giudicato (${D.length} campioni)`); continue; }
    if (arm === 'verde' && mn < 2.2) guasti.push(`verde ${pick}: un avversario passa a ${mn.toFixed(2)} u dall'eroe che esulta`);
    if (mn < 1.5) vicini++;
  }
  if (arm === 'rosso' && !vicini) guasti.push('rosso: senza il giro 1414 nessun avversario attraversa la festa (il guardiano non separa)');
  await page.close();
}
await Promise.race([b.close(), sleep(5000)]); srv.close();
if (guasti.length) { console.log('❌ esultanza-avversari-1414\n  ' + guasti.join('\n  ')); process.exit(1); }
console.log(`✅ esultanza-avversari-1414 (${ARMI.join(' + ')})`);
