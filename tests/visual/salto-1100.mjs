#!/usr/bin/env node
/* [giro 1100 · PO-1330] GUARDIANO salto-1100 — «Vai al prossimo momento» sceglie da sola le finestre della Home e «Il mister ti cerca»
   (Antonio 20/12 «Ottimizza / migliora il vai al prossimo momento!», 19/12 «deve fare tutto da solo»).
   Sul telefono i riquadri della Home con una scelta (vita privata, spogliatoio, «La tua storia», esonero, sponsor) diventano finestre
   (_pop224): sul banco restano riquadri, quindi qui si arma __CPM_POP224 come sul telefono.
   Caso A: da W2 (FC Alanya, stagione 3) la corsa arriva alla prima finestra della Home (W3, «Vita privata»): verde = la sceglie da sola
   (__CPM_G1100) e la prima fermata non e' una finestra pop224; rosso = si ferma su «finestra pop224».
   Caso B: «Il mister ti cerca» aperto durante la corsa: verde = risposta da sola, rosso = fermata «finestra-corpo».
   Rosso window.__CPM_NO_G1100. Uscita 0 solo se il verde passa E il rosso viene bocciato.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node salto-1100.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const fails = []; const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const ALA = { id: 'ala', n: 'FC Alanya', a: 'ALA', p: 62, c: '#f97316', c2: '#15803d', nat: '🇹🇷', lg: 'Liga Anatolica' };
/* [giro 2164] prima della corsa la Home apre UNA finestra da sola: le altre restano riquadri. Prima i tre clic qui sotto rispondevano
   anche al procuratore («boutique o global?», scelta vera che ferma la corsa per decisione PO): la sua risposta sta nel salvataggio. */
const AP = { campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3, agentStyle: 'boutique' };
const salva = (w) => { const s = 64; return { name: 'Marco Sonda', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 3, week: w, weekLived: false, age: 21, ovr: s, tutorialDone: true, position: 'ATT',
  club: ALA, stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s },
  form: 65, morale: 65, fatigue: 10, coachTrust: 65, popularity: 30, contract: { duration: 3, wage: 3000, expiresAtSeason: 6 }, matchHistory: [], bankBalance: 20000, u18Seasons: 1,
  history: [], worldMemory: [], rival: null, totalMatches: 50, totalGoals: 12, log: [], hasAgent: true, agent: { name: 'Agente Prova', skill: 60 },
  /* [giro 1375] mercato di questa stagione gia' chiuso: nella finestra estiva (W1-5) un'offerta spontanea esce dal dado (_rnd745) e apre la saga di mercato,
     una fermata giusta della corsa ma estranea a questa prova. Ogni giro che aggiunge un sorteggio sposta la sequenza: sul treno del 23/12 la saga e' uscita
     alla W3 prima della finestra pop224 (verde A rosso). Una saga gia' consegnata non ha card e non ferma (condizione della home, giro 163). */
  transferSaga: { season: 3, week: 1, club: 'FC Prova', delivered: true, tone: null }, ...AP }; };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function corsa(w, apri, flag) {
  const page = await browser.newPage({ viewport: { width: 412, height: 900 } }); await installCdnRoutes(page);
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([pl, f]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; window.__CPM_POP224 = 1; if (f) window[f] = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, [salva(w), flag]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 25000 }); await sleep(800);
  await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_SALTA153 = []; window.__CPM_G1100 = []; }); await sleep(700);
  await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.chiudi163(); } catch (e) {} }); await sleep(500);
  for (let k = 0; k < 3; k++) { const b = await page.$('.cpm-velo150 button'); if (!b) break; try { await b.click({ timeout: 2000 }); } catch (e) { break; } await sleep(400); }
  const t = await page.$('[data-cpm="salta163-tasto"]'); let premuto = false;
  if (t && !(await t.isDisabled().catch(() => true))) { try { await t.click({ timeout: 5000 }); await sleep(450); await page.click('[data-cpm="salta163-vai"]', { timeout: 5000 }); premuto = true; } catch (e) {} }
  if (!premuto) { await page.close(); return { premuto }; }
  if (apri) await page.evaluate((js) => { try { (0, eval)(js); } catch (e) {} }, apri);
  const t0 = Date.now(); await sleep(400);
  while (Date.now() - t0 < 150000) { const st = await page.evaluate(() => { const e = document.querySelector('[data-cpm="salta163"]'); return e ? e.getAttribute('data-salta163') : 'x'; }); if (st !== 'corsa') break; await sleep(300); }
  const r = await page.evaluate(() => { const L = window.__CPM_SALTA153 || []; const f = L[0] || null; return { f, prima: f ? [f.motivo, f.chi].filter(Boolean).join(' · ') : '', g: window.__CPM_G1100 || [], riep: String((document.querySelector('[data-cpm="salta163"]') || {}).innerText || '') }; });
  await page.close(); return { premuto, errors, ...r };
}
try {
  for (const [braccio, flag] of [['verde', null], ['rosso', '__CPM_NO_G1100']]) {
    console.log(`${braccio.toUpperCase()}${flag ? ' (' + flag + ')' : ''}`);
    let boc = 0;
    /* A: finestra della Home */
    const a = await corsa(2, null, flag);
    if (!a.premuto) ok(false, `${braccio} A: tasto non premibile — non giudicato`);
    else { console.log(`    A: prima fermata «${a.prima}» (w${a.f && a.f.w}) · scelte da sola ${JSON.stringify(a.g.map(x => x.c.slice(0, 30) + ' → ' + x.t))} · errori ${a.errors.length}`);
      if (a.errors.length) ok(false, `${braccio} A: errori di pagina (${a.errors[0]})`);
      const fermaPop = /finestra pop224/.test(a.prima);
      if (braccio === 'verde') { ok(!fermaPop && a.g.some(x => /^pop224/.test(x.c)), 'verde A: la finestra della Home la sceglie la corsa (registrata) e non ferma'); ok(a.f && a.f.w > 3, `verde A: la corsa va oltre la W3 (prima fermata w${a.f && a.f.w})`); }
      else if (fermaPop && a.f.w <= 4) boc++; }
    /* B: «Il mister ti cerca» */
    const b = await corsa(5, 'window.__CPM_CAREER.misterCerca249()', flag);
    if (!b.premuto) ok(false, `${braccio} B: tasto non premibile — non giudicato`);
    else { console.log(`    B: prima fermata «${b.prima}» (w${b.f && b.f.w}) · scelte da sola ${JSON.stringify(b.g.map(x => x.c.slice(0, 30) + ' → ' + x.t))} · errori ${b.errors.length}`);
      if (b.errors.length) ok(false, `${braccio} B: errori di pagina (${b.errors[0]})`);
      const fermaM = /finestra-corpo.*MISTER/i.test(b.prima);
      if (braccio === 'verde') ok(!fermaM && b.g.some(x => /mister/i.test(x.c)), 'verde B: «Il mister ti cerca» risposto dalla corsa, nessuna fermata');
      else if (fermaM) boc++; }
    if (braccio === 'rosso') ok(boc === 2, `rosso bocciato: ${boc}/2 finestre fermano la corsa come prima`);
  }
} finally { await browser.close(); srv.close(); }
console.log(fails.length ? `❌ ROSSO — salto-1100: ${fails.join(' · ')}` : '✅ VERDE — salto-1100 (finestre della Home e «Il mister ti cerca» scelte dalla corsa, rosso bocciato)');
process.exit(fails.length ? 1 : 0);
