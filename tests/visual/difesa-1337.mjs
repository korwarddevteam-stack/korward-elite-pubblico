/* [giro 1337 PO-1564] GUARDIANO: l'autodifesa delle teste (difesa520, src/16, ogni 1,5 s in partita) trova le teste dal registro
   scritto in testa470 invece di visitare tutta la scena. Partita vera coi corpi accesi, una scena forzata, poi in pagina:
   (1) in 6 momenti la lista del registro e' la STESSA della visita (stessi corpi, stesso ordine) e ha almeno 3 teste;
   (2) difesa520 costa al massimo 0,5 del rosso __CPM_NO_G1337 (migliore di 8 chiamate per braccio, alterne).
   Braccio rosso CPM_ROSSO1337=1: anche il «verde» gira col rosso acceso, il rapporto torna ~1 e il guardiano deve uscire rosso. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = !!process.env.CPM_ROSSO1337, TETTO = 0.5;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); let esito = 1;
try {
  const prepara = async p => { await p.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'night'; }); };
  const { page } = await apriPartita780(b, port, { name: 'Difesa1337' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  await page.evaluate(() => window.__CPM_FORCE_SIT(14, true));
  await page.waitForFunction(() => { try { return window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, null, { timeout: 90000 }).catch(() => {});
  await page.waitForFunction(() => { try { return _V520 && _V520.sc && (_lista1337(_V520.sc) || []).length >= 3; } catch (e) { return false; } }, null, { timeout: 120000 }).catch(() => {});
  let uguali = 0, n = 0, minimo = 1e9;
  for (let k = 0; k < 6; k++) {
    const r = await page.evaluate(() => { const sc = _V520.sc, T = []; sc.traverse(o => { const U = o.userData && o.userData.testa470; if (U && U.tex && U.pronta) T.push(o); });
      const R = (_lista1337(sc) || []).map(e => e[0]); return { t: T.length, r: R.length, ok: T.length === R.length && T.every((o, i) => o === R[i]) }; });
    n++; if (r.ok) uguali++; minimo = Math.min(minimo, r.r); console.log(`momento ${k}: visita ${r.t} · registro ${r.r} · ${r.ok ? 'uguali' : 'DIVERSE'}`); await sleep(1500);
  }
  const t = await page.evaluate(({ ROSSO }) => { const V = _V520, G = [], R = []; const una = (rosso) => { if (rosso) window.__CPM_NO_G1337 = 1; else delete window.__CPM_NO_G1337; const a = performance.now(); difesa520(V.rn, V.sc, V.cam); const d = performance.now() - a; delete window.__CPM_NO_G1337; return d; };
    for (let i = 0; i < 8; i++) { G.push(una(ROSSO)); R.push(una(true)); } return { g: Math.min(...G), r: Math.min(...R) }; }, { ROSSO });
  const q = t.g / t.r;
  console.log(`difesa520: verde ${t.g.toFixed(2)} ms · rosso ${t.r.toFixed(2)} ms · rapporto ${q.toFixed(2)} (tetto ${TETTO}) · liste uguali ${uguali}/${n}, teste ${minimo}`);
  const ok = uguali === n && minimo >= 3 && q <= TETTO;
  console.log(`${ok ? '✅ PASS' : '❌ FAIL'} difesa-1337${ROSSO ? ' (braccio rosso)' : ''}`); esito = ok ? 0 : 1;
} catch (e) { console.log('❌ FAIL difesa-1337:', e.message); }
await b.close(); srv.close(); process.exit(esito);
