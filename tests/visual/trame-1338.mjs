/* [giro 1338 PO-1565] GUARDIANO: il giro delle trame ogni 250 ms (src/12, giri 16/219) scorre l'elenco degli oggetti con materiale
   invece di visitare tutta la scena. Partita vera coi corpi accesi, una scena forzata, poi in pagina:
   (1) in 6 momenti l'elenco e' lo STESSO della visita (stessi oggetti, stesso ordine) e la firma dei materiali e' la stessa
       nelle 6 finestre verdi e rosse;
   (2) il giro costa al massimo 0,5 del rosso __CPM_NO_G1338 (testimone __CPM_T1338, finestre alterne da 3 s, migliore di 3).
   Braccio rosso CPM_ROSSO1338=1: anche il «verde» gira col rosso acceso, il rapporto torna ~1 e il guardiano deve uscire rosso. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = !!process.env.CPM_ROSSO1338, TETTO = 0.5;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); let esito = 1;
try {
  const prepara = async p => { await p.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'night';
    const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (sc, c) => { if (sc && sc.isScene && sc.children.length > 20) window.__SC1338 = sc; return R(sc, c); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; }, 5); }); };
  const { page } = await apriPartita780(b, port, { name: 'Trame1338' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  await page.evaluate(() => window.__CPM_FORCE_SIT(14, true));
  await page.waitForFunction(() => { try { return window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, null, { timeout: 90000 }).catch(() => {});
  await sleep(2000);
  let uguali = 0, n = 0, nodi = 0, ogg = 0;
  for (let k = 0; k < 6; k++) {
    const r = await page.evaluate(() => { const sc = window.__SC1338; let tutti = 0; const T = []; sc.traverse(o => { tutti++; if (o.material) T.push(o); });
      const L = _conMateriale1338(sc, {}); return { tutti, t: T.length, ok: T.length === L.length && T.every((o, i) => o === L[i]) }; });
    n++; if (r.ok) uguali++; nodi = r.tutti; ogg = r.t; await sleep(1000);
  }
  await page.evaluate(() => { window.FIRME = []; });
  const fin = async (rosso) => { await page.evaluate(r => { if (r) window.__CPM_NO_G1338 = 1; else delete window.__CPM_NO_G1338; window.__CPM_T1338 = { n: 0, ms: 0 }; }, rosso); await sleep(3000); return page.evaluate(() => { const W = window.__CPM_T1338; delete window.__CPM_NO_G1338; window.FIRME.push(W.sg); return W.n ? W.ms / W.n : null; }); };
  const V = [], R = [];
  for (let k = 0; k < 3; k++) { V.push(await fin(ROSSO)); R.push(await fin(true)); }
  const firme = await page.evaluate(() => window.FIRME); /* [giro 1638] le finestre sono alterne verde/rosso/verde/...: se la firma differisse fra i bracci cambierebbe a OGNI finestra.
     Dal 7.999.67x le teste della fila 470 cambiano materiale anche dentro l'highlight (varianti occhi 1796 / luci 1705): una scena
     che cambia UNA volta nel tempo non e' un'elenco sbagliato. Si accetta al massimo un cambio; CPM_NO_G1638=1 = giudizio di prima. */
  const cambi = firme.reduce((c, x, i) => c + (i && x !== firme[i - 1] ? 1 : 0), 0);
  const firmeUguali = firme.every(x => x > 0) && (process.env.CPM_NO_G1638 === '1' ? cambi === 0 : cambi <= 1);
  const mv = Math.min(...V.filter(x => x != null)), mr = Math.min(...R.filter(x => x != null)), q = mv / mr;
  console.log(`scena ${nodi} nodi, ${ogg} con materiale · elenco uguale alla visita ${uguali}/${n} · giro: verde ${V.map(x => x == null ? '-' : x.toFixed(2)).join('/')} ms · rosso ${R.map(x => x == null ? '-' : x.toFixed(2)).join('/')} ms · rapporto ${q.toFixed(2)} (tetto ${TETTO}) · firma dei materiali ${firmeUguali ? (cambi ? 'cambiata una volta nel tempo (non fra i bracci)' : 'uguale nelle 6 finestre') : 'DIVERSA (' + cambi + ' cambi) ' + firme.join(',')}`);
  const ok = uguali === n && firmeUguali && ogg > 100 && isFinite(q) && q <= TETTO;
  console.log(`${ok ? '✅ PASS' : '❌ FAIL'} trame-1338${ROSSO ? ' (braccio rosso)' : ''}`); esito = ok ? 0 : 1;
} catch (e) { console.log('❌ FAIL trame-1338:', e.message); }
await b.close(); srv.close(); process.exit(esito);
