/* [giro 1336 PO-1563] GUARDIANO: la simulazione rapida (simulaPartitaMotore, src/14) legge gli interruttori di prova una volta
   per partita e la separazione dei compagni salta le coppie lontane senza Math.hypot. Giudica, nella stessa pagina e a blocchi
   alterni verde/rosso (__CPM_NO_G1336), che (1) le 40 partite diano lo STESSO risultato completo (tabellino, pagelle, scelte:
   JSON identico) e (2) il verde costi al massimo 0,85 del rosso (migliore di 3 blocchi per braccio: il banco balla del 15 %).
   Misurato al giro: 90 partite 7,5 s -> 5,4 s (-28 %). Braccio rosso CPM_ROSSO1336=1: il «verde» gira anche lui col rosso
   acceso, il rapporto torna ~1 e il guardiano deve uscire rosso. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = !!process.env.CPM_ROSSO1336, N = 40, TETTO = 0.85;
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
const b = await launchBrowser(); let esito = 1;
try {
  const page = await (await b.newContext()).newPage(); await installCdnRoutes(page);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => typeof simulaPartitaMotore === 'function', null, { timeout: 120000 }); await sleep(1500);
  const blocco = (rosso) => page.evaluate(({ rosso, N }) => {
    if (rosso) window.__CPM_NO_G1336 = 1; else delete window.__CPM_NO_G1336;
    const out = []; const t = performance.now();
    for (let i = 0; i < N; i++) out.push(JSON.stringify(simulaPartitaMotore({ seed: (i * 7919 + 13) >>> 0, forzaH: 55 + (i * 7) % 40, forzaA: 55 + (i * 13) % 40, stadio: i % 2 ? 'away' : 'home', ovr: 60 + i % 30, dettaglio: true })));
    const ms = performance.now() - t; delete window.__CPM_NO_G1336; return { ms, out };
  }, { rosso, N });
  await blocco(false); await blocco(true); /* riscaldamento */
  const V = [], R = []; let ref = null, uguali = true;
  for (let k = 0; k < 3; k++) {
    const v = await blocco(ROSSO), r = await blocco(true); V.push(v.ms); R.push(r.ms);
    for (const x of [v, r]) { if (!ref) ref = x.out; else if (x.out.some((s, i) => s !== ref[i])) uguali = false; }
  }
  const mv = Math.min(...V), mr = Math.min(...R), q = mv / mr;
  console.log(`verde ${V.map(Math.round).join('/')} ms · rosso ${R.map(Math.round).join('/')} ms · rapporto ${q.toFixed(2)} (tetto ${TETTO}) · risultati ${uguali ? 'identici' : 'DIVERSI'} su ${N} partite`);
  const ok = uguali && q <= TETTO && ref && ref.length === N;
  console.log(`${ok ? '✅ PASS' : '❌ FAIL'} motore-1336${ROSSO ? ' (braccio rosso)' : ''}`); esito = ok ? 0 : 1;
} catch (e) { console.log('❌ FAIL motore-1336:', e.message); }
await b.close(); srv.close(); process.exit(esito);
