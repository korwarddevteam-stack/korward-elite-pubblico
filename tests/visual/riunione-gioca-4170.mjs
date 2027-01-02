#!/usr/bin/env node
/* GUARDIANO riunione-gioca-4170 — `npm run riunione-gioca-4170`. Antonio 02/01/2027: «Prima i progressi con il preparatore atletico, poi subito dopo la riunione
   tecnica pre-partita, ma io non avevo cliccato gioca la partita, ma vai al prossimo momento».
   Professionista sintetico a 412x915, corpi spenti, tocchi veri: «Vai al prossimo momento» fino a una fermata con una gara di campionato e il compito del
   mister di quella settimana (il big match: se il banco non lo giudica tale si assegna col gancio bordoCampo876). Verde: la riunione NON si apre da sola
   (55 s di attesa) e si apre toccando «Gioca vs». Rosso: CPM_ROSSO=1 arma __CPM_NO_GRIU4170 e la riunione deve aprirsi da sola. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const base = (o) => ({ phase: 'career', player: { name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 3, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 11,
  squadRole: 'titolare', coachTrust: 70, value: 30, popularity: 45, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 }, ...o } });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const G = { A: [], B: [], C: [], D: [] }; const righe = []; const err = []; const finestre = [];
async function apri(save) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
  await page.addInitScript(o => { if (!sessionStorage.getItem('gsp')) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); sessionStorage.setItem('gsp', '1'); } localStorage.setItem('cpm-intro-seen', '1'); window.__CPM_GLB = false; window.__CPM_AUTOGRAFI883 = 1; window.__CPM_G8SETT = 1; window.__CPM_BC876 = 1; window.__CPM_R2789 = 1; if (o.r) window.__CPM_NO_GRIU4170 = 1; }, { s: save, r: ROSSO });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await pronta(page); return { ctx, page };
}
async function pronta(page) {
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800);
  await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(600);
}
/* tocco robusto sotto carico: si aspetta che il tasto sia fermo (stesso rettangolo per 3 letture di fila a 150 ms), poi click normale;
   se nel frattempo la pagina lo ridisegna («not stable» / staccato) si riprova, fino a 8 volte. Mai click forzato. */
const tocca = async (page, sel) => {
  for (let k = 0; k < 8; k++) {
    const t = await page.$(sel); if (!t || !(await t.isVisible().catch(() => false))) { if (k === 0) return false; await sleep(300); continue; }
    try {
      await t.scrollIntoViewIfNeeded({ timeout: 5000 });
      let prima = null, fermo = 0;
      for (let i = 0; i < 60 && fermo < 3; i++) { const r = await t.boundingBox(); const k2 = r ? [r.x, r.y, r.width, r.height].map(Math.round).join(',') : null; fermo = k2 && k2 === prima ? fermo + 1 : 0; prima = k2; await sleep(150); }
      await t.click({ timeout: 8000 }); return true;
    } catch (e) { await sleep(400); }
  }
  return false; };
const stato = page => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { s: p.season || 1, w: p.week || 1 }; });
/* una corsa: tocco, conferma, attesa della fermata. interrompi = numero di settimane dopo cui si ricarica la pagina (app chiusa a meta'). */
async function corsa(page, nome, interrompi) {
  await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(400);
  /* fermata su una partita da giocare (chiave, prima squadra): la si simula coi passi del collaudo, poi si riparte */
  for (let k = 0; k < 8; k++) { const m = await page.evaluate(() => ((document.querySelector('[data-cpm="salta163-motivo"]') || {}).innerText || '').trim());
    if (/finestra/i.test(m)) { /* una finestra rimasta aperta: si risponde col primo tasto, come farebbe il giocatore */
      const t = await page.evaluate(() => { const v = document.querySelector('.cpm-velo150'); if (!v) return null; const b = [...v.querySelectorAll('button')].find(x => !x.disabled && x.offsetParent); const tx = (v.innerText || '').replace(/\s+/g, ' ').slice(0, 60); if (b) b.click(); return tx; });
      finestre.push(t); await sleep(700); continue; }
    if (!/questa settimana|prima gioca/i.test(m)) break;
    const w = (await stato(page)).w; for (let j = 0; j < 8 && (await stato(page)).w === w; j++) { await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); try { C.step(); } catch (e) {} }); await sleep(500); }
    await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(500); }
  const p0 = await stato(page);
  const dove = await page.evaluate(() => ((document.querySelector('[data-cpm="salta163-dove"]') || {}).innerText || '').trim());
  if (!(await tocca(page, '[data-cpm="salta163-tasto"]'))) return { nome, p0, salta: 'tasto spento: ' + (await page.evaluate(() => ((document.querySelector('[data-cpm="salta163-motivo"]') || {}).innerText || '?').trim())) };
  await page.waitForSelector('[data-cpm="salta163-vai"]', { timeout: 5000 }).catch(() => {});
  const vai = await page.evaluate(() => { const v = document.querySelector('[data-cpm="salta163-vai"]'); return v ? { t: v.innerText.trim(), off: v.disabled } : null; });
  if (!vai || vai.off) return { nome, salta: 'conferma assente o spenta ' + JSON.stringify(vai), dove };
  const n0 = await page.evaluate(() => (window.__CPM_SALTA153 || []).length);
  await tocca(page, '[data-cpm="salta163-vai"]');
  let fine = null;
  for (let i = 0; i < 900; i++) {
    const x = await page.evaluate(n0 => { const a = window.__CPM_SALTA153 || []; const p = window.__CPM_CAREER.snapshot(); return { f: a.length > n0 ? a[a.length - 1] : null, w: p.week || 1, s: p.season || 1 }; }, n0);
    if (x.f) { fine = x.f; break; }
    if (interrompi && x.s === p0.s && x.w - p0.w >= interrompi) { await page.reload({ waitUntil: 'load' }); await pronta(page); return { nome, p0, interrotta: await stato(page), dove, vai: vai.t }; }
    await sleep(150); }
  await sleep(600);
  const perche = await page.evaluate(() => ((document.querySelector('[data-cpm="riepilogo1243-perche"]') || document.querySelector('[data-cpm="salta163-riepilogo"]') || {}).innerText || '').replace(/\s+/g, ' ').trim().slice(0, 160));
  return { nome, p0, fine, dove, vai: vai.t, perche };
}

const riu = page => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const c = p.compito876; return { w: p.week, riu: !!document.querySelector('[data-cpm="riunione2789"]') || !!window.__CPM_R2789W, bc: !!document.querySelector('[data-cpm="bordocampo876"]'), comp: c ? { s: c.s, w: c.w, visto: !!c.visto } : null }; });
const esiti = [];
for (const club of [null, { id: 'mid8', n: 'Riviera Calcio', a: 'RIV', p: 62, c: '#1d4ed8', c2: '#f5f5f5', nat: '🇮🇹', lg: 'Lega A' }]) {
  const { ctx, page } = await apri(base(club ? { club, ovr: 66 } : {}));
  for (let k = 0; k < 5; k++) {
    const r = await corsa(page, 'corsa ' + k); if (!r.fine) { console.log('  ·', r.nome, r.salta || 'nessuna fermata'); break; }
    /* la fermata cade sul big match: se il banco non l'ha giudicato tale, il compito del mister si assegna col gancio del collaudo (stessa settimana) */
    const lega = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return (p.calendar || []).some(m => m && m.week === p.week && !m.played && (!m.type || m.type === 'league')); });
    if (!lega || !(await page.evaluate(() => [...document.querySelectorAll('button')].some(x => x.offsetParent && /Gioca vs/i.test(x.innerText || ''))))) { console.log('  ·', r.nome, 'sett.', r.fine.w, 'senza gara di campionato, avanti'); await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); try { C.step(); } catch (e) {} }); await sleep(800); continue; }
    const forz = await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(); if (p.compito876 && p.compito876.w === p.week) return 'vero'; const r = C.bordoCampo876(true); return r && r.w ? 'forzato' : String(r); });
    let vista = false, st = null; for (let i = 0; i < 110; i++) { if (i % 6 === 3) await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); st = await riu(page); if (st.riu || st.bc) { vista = true; break; } await sleep(500); }
    console.log('  ·', r.nome, 'sett.', r.p0.w, '->', r.fine.w, r.fine.motivo, '| compito', JSON.stringify(st.comp), '| compito:', forz, '| riunione da sola:', vista);
    if (st.comp && !st.comp.visto && st.comp.w === st.w) { esiti.push({ vista });
      /* «Gioca»: la riunione deve arrivare qui */
      if (!vista) { const t = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => x.offsetParent && !x.disabled && /Gioca vs|Gioca la partita/i.test(x.innerText || '')); if (b) { b.click(); return b.innerText.trim().slice(0, 40); } return null; });
        let g = false, dopo = []; for (let i = 0; i < 60; i++) { const z = await riu(page); if (z.riu) { g = true; break; }
          /* dopo «Gioca» il prepartita chiede come giocarla: si tocca il tasto che entra in partita, come farebbe il giocatore */
          if (i % 4 === 3) { const x = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => x.offsetParent && !x.disabled && /^[^A-Za-z]*(Gioca|Entra|Inizia|Avanti|Continua)/i.test((x.innerText || '').trim())); if (b) { b.click(); return (b.innerText || '').trim().slice(0, 30); } return null; }); if (x) dopo.push(x); }
          await sleep(500); }
        if (dopo.length) console.log('    tocchi dopo Gioca:', dopo.join(' | ')); esiti[esiti.length - 1].gioca = { tasto: t, riu: g }; console.log('    Gioca:', t, '-> riunione', g); }
      break; }
    await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); try { C.step(); } catch (e) {} }); await sleep(800);
  }
  await ctx.close(); if (esiti.length) break; }
await b.close(); srv.close();
if (err.length) console.log('  errori di pagina:', [...new Set(err)].slice(0, 3));
if (!esiti.length) { console.log('❌ riunione-gioca-4170 non giudicato: nessuna corsa si e\' fermata su un big match col compito'); process.exit(1); }
const da = esiti.some(e => e.vista), gioca = esiti.every(e => e.vista || (e.gioca && e.gioca.riu));
if (ROSSO) { console.log(da ? '✅ ROSSO: senza la correzione la riunione parte da sola dopo la corsa' : '❌ ROSSO: anche senza la correzione la riunione non parte'); process.exit(da ? 0 : 1); }
const ok = !da && gioca; console.log(ok ? '✅ riunione-gioca-4170 verde: dopo «Vai al prossimo momento» la riunione aspetta «Gioca» e si apre li\'' : '❌ riunione-gioca-4170 rosso ' + JSON.stringify(esiti)); process.exit(ok ? 0 : 1);
