#!/usr/bin/env node
/* [giri 1865-1867] GUARDIANO testi-1865 — Nazionale e finali contro i fatti, su una carriera VERA (fixtures/estero-1865.json: Italia,
   da FC Felsineo a FC Islington in Premier, stagione 2 settimana 25, salvata da misura-racconti-1480).
   (1865) qualificazione persa: la card «Verso l'Europeo» in Home dice che l'Italia e' fuori (prima era nascosta dalla regola 1666).
   (1866) l'intervista dopo l'ultima giornata di qualificazione che lascia fuori parla della qualificazione mancata, non del pareggio.
   (1867) la finale persa e' «finale persa», non «eliminato» (Mondiale simulato coi gestori veri; Coppa e KCC: le sei frasi nel codice).
   Rossi window.__CPM_NO_G1865 / 1866 / 1867. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const P = JSON.parse(fs.readFileSync(new URL('./fixtures/estero-1865.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function apri(rosso) {
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([P, r]) => { window.__CPM_GLB = false; if (r) { for (const n of [1865, 1866, 1867]) window['__CPM_NO_G' + n] = 1; } localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: P })); }, [P, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(600);
  return { page, err };
}
async function braccio(rosso) {
  const { page, err } = await apri(rosso);
  /* (1865) il girone chiuso fuori: stesse avversarie del salvataggio, risultati simulati finche' l'Italia non e' fuori */
  const A = await page.evaluate((p) => { const c0 = p.cammino440; let x = null;
    for (let sa = 1; sa < 400; sa++) { const y = riempi440({ ...c0, sale: sa, turni: c0.turni.map(t => ({ ...t, ris: null, altraRis: null, altreRis: null })) }); if (y.esito && !y.esito.q) { x = y; break; } }
    if (!x) return { nessuno: true };
    window.__CPM_CAREER.patch({ week: 36, cammino440: x, euroMondiale: { ...p.euroMondiale, qualMatchIdx: 4, qualDone: true, qualQualified: false, phase: 'done', done: true, eliminated: true, active: false } });
    return { pos: x.esito.pos, pt: x.esito.pt };
  }, P);
  await sleep(1200);
  const card = await page.evaluate(() => { const c = document.querySelector('[data-cpm="cammino-440"]'); return c ? { esito: c.getAttribute('data-esito440'), t: (c.innerText || '').split('\n')[1] || '' } : null; });
  /* (1866) ultima giornata di qualificazione persa: le sette gare prima perse, l'ottava pareggiata */
  const B = await page.evaluate((p) => { let c = { ...p.cammino440, fatto: false, esito: null, turni: p.cammino440.turni.map(t => ({ ...t, ris: null, altraRis: null, altreRis: null })) };
    for (const t of c.turni.slice(0, 7)) c = registra440(c, t.r, 0, 3, true);
    const q = { ...p, season: c.sT, week: 35, cammino440: c, euroMondiale: { ...p.euroMondiale, type: c.tipo, season: c.sT, phase: 'qualificazioni', qualMatchIdx: 3, done: false, active: true } };
    const r = { context: 'euroMondiale_qualif', won: false, drew: true, homeScore: 1, awayScore: 1, isHome: true, opponent: c.turni[7].avv, goals: 0, assists: 0, rating: 6.4 };
    const es = esitoTurno211(q, r); const pp = poolPost183(q, r); const d = scegliPost183(q, r);
    return { es: es && es.turno, q: d && d.q, pool: (pp.pool || []).map(x => x.q).slice(0, 4) };
  }, P);
  /* (1867) finale di Mondiale simulata e persa coi gestori veri */
  const C = await page.evaluate(async (p) => { const out = [];
    for (const avv of ['Brasile', 'Francia', 'Argentina', 'Spagna', 'Germania', 'Inghilterra', 'Portogallo', 'Belgio']) {
      window.__CPM_TOAST223 = []; window.__CPM_CAREER.patch({ euroMondiale: { active: true, type: 'Mondiale', season: p.season, phase: 'ko', koPhase: 'final', koOpponent: avv, groupOpponents: ['Messico', 'Giappone', 'Ghana'], groupMatchIdx: 3, groupPts: 7, done: false, eliminated: false, champion: false, koResults: [] } });
      await new Promise(r => setTimeout(r, 700)); window.__CPM_CAREER.simEM713(); await new Promise(r => setTimeout(r, 1600));
      const t = (window.__CPM_TOAST223 || []).filter(x => /Mondiale/.test(x)); out.push(...t);
      if (t.some(x => /finale persa|eliminato · Finale/i.test(x))) break; }
    return out;
  }, P);
  const T = await page.evaluate(() => document.body.innerText || ''); await page.close();
  return { A, card, B, C, err, T };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) console.log(`${n}: 1865 girone ${JSON.stringify(x.A)} card ${JSON.stringify(x.card)} · 1866 esito ${x.B.es} domanda «${x.B.q}» · 1867 avvisi ${JSON.stringify(x.C.slice(-2))}`);
if (V.A.nessuno) dif.push('non giudicato 1865: nessun girone fuori');
if (!V.card || V.card.esito !== 'fuori' || !/si guarda da casa/.test(V.card.t)) dif.push('verde 1865: in Home nessuna card della qualificazione persa'); if (R.card) dif.push('rosso 1865: il guardiano non vede');
if (V.B.es !== 'eliminato' || !/Fuori dalle qualificazioni/.test(V.B.q || '')) dif.push(`verde 1866: esito ${V.B.es}, domanda «${V.B.q}»`); if (/Fuori dalle qualificazioni/.test(R.B.q || '')) dif.push('rosso 1866: il guardiano non vede');
const fin = x => x.C.some(t => /finale persa/i.test(t)), eli = x => x.C.some(t => /eliminato · Finale/i.test(t));
if (!fin(V) && !eli(V)) dif.push('non giudicato 1867: nessuna finale persa in otto prove'); else if (!fin(V) || eli(V)) dif.push('verde 1867: finale persa scritta «eliminato»');
if (!eli(R)) dif.push('rosso 1867: il guardiano non vede');
const H = fs.readFileSync(new URL('../../CARRIER-MANAGER-AV.html', import.meta.url), 'utf8'); const n1867 = (H.match(/perso1867\(/g) || []).length;
if (n1867 < 7) dif.push(`1867: perso1867 usato ${n1867} volte (attese le sei frasi di KCC/Coppa + definizione)`);
if (V.err.length || R.err.length) dif.push('errori ' + (V.err[0] || R.err[0]));
await br.close(); srv.close();
if (dif.length) { for (const x of dif) console.log('✗ ' + x); console.log('❌ testi-1865'); process.exit(1); }
console.log('✅ testi-1865 VERDE (e il rosso torna ai testi di prima)'); process.exit(0);
