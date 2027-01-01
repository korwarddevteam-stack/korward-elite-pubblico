#!/usr/bin/env node
/* GUARDIANO salto-8sett — `npm run salto-8sett`. Antonio 01/01/2027: «il vai al prossimo momento deve essere limitato a 8 settimane alla volta».
   Professionista sintetico a 412x915, corpi spenti, tocchi veri sui tasti, limite acceso nel banco con __CPM_G8SETT.
     A · ogni tocco porta avanti il calendario di 8 settimane al massimo (settimana di fermata - settimana di partenza <= 8), in piu' corse di fila
         dalla stessa carriera, anche dopo aver chiuso e riaperto la pagina a meta' corsa e da infortunato (infortunio lungo 14 settimane).
     B · quando si ferma per il limite si ferma proprio alla settimana di partenza + 8, col motivo «otto settimane» e il riepilogo che lo dice.
     C · anteprima e conferma dicono la verita': la settimana scritta sul tasto e su «Simula fino alla sett. N» non e' oltre partenza + 8, e la corsa
         non va oltre la settimana promessa.
     D · vicino a fine stagione (partenza alla sett. 33) la corsa arriva a fine stagione e il tasto lo dice.
   Rosso: CPM_ROSSO=1 arma __CPM_NO_G8SETT (senza limite): A deve cadere. */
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
  await page.addInitScript(o => { if (!sessionStorage.getItem('gsp')) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); sessionStorage.setItem('gsp', '1'); } localStorage.setItem('cpm-intro-seen', '1'); window.__CPM_GLB = false; window.__CPM_AUTOGRAFI883 = 1; window.__CPM_G8SETT = 1; if (o.r) window.__CPM_NO_G8SETT = 1; }, { s: save, r: ROSSO });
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
const num = t => { const m = /sett\. (\d+)/i.exec(t || ''); return m ? +m[1] : null; };
function giudica(r, { ultima } = {}) {
  righe.push(r);
  if (r.salta) { G.A.push(`${r.nome}: ${r.salta}`); return; }
  if (r.interrotta) return;
  if (!r.fine) { G.A.push(`${r.nome}: la corsa non si e' fermata`); return; }
  const d = (r.fine.s - r.p0.s) * 38 + r.fine.w - r.p0.w;
  if (d > 8) G.A.push(`${r.nome}: ${d} settimane in un tocco (sett. ${r.p0.w} → ${r.fine.w}, ${r.fine.motivo})`);
  if (r.fine.motivo === 'otto settimane') {
    if (d !== 8) G.B.push(`${r.nome}: fermata «otto settimane» dopo ${d}`);
    if (!/8 settimane/.test(r.perche)) G.B.push(`${r.nome}: il riepilogo non dice le 8 settimane: «${r.perche}»`);
  }
  for (const [k, t] of [['tasto', r.dove], ['conferma', r.vai]]) { const n = num(t);
    if (n != null && n > r.p0.w + 8) G.C.push(`${r.nome}: il ${k} promette la sett. ${n} (partenza ${r.p0.w})`);
    if (n != null && r.fine.s === r.p0.s && r.fine.w > n) G.C.push(`${r.nome}: il ${k} diceva sett. ${n}, fermata alla ${r.fine.w}`);
    if (n == null && r.p0.w + 8 <= 38 && !/partita chiave|che conta/i.test(t || '')) G.C.push(`${r.nome}: il ${k} non dice dove si ferma: «${t}»`); }
}
{ /* A, B, C: quattro corse di fila dalla sett. 3, la terza interrotta da un ricaricamento */
  const { ctx, page } = await apri(base({}));
  giudica(await corsa(page, 'corsa 1'));
  giudica(await corsa(page, 'corsa 2'));
  giudica(await corsa(page, 'corsa 3 (pagina riaperta dopo 3 settimane)', 3));
  giudica(await corsa(page, 'corsa 4 (dopo la riapertura)'));
  giudica(await corsa(page, 'corsa 5'));
  await ctx.close(); }
{ /* club di meta' classifica: meno partite chiave, il limite lavora di piu' */
  const { ctx, page } = await apri(base({ club: { id: 'mid8', n: 'Riviera Calcio', a: 'RIV', p: 62, c: '#1d4ed8', c2: '#f5f5f5', nat: '🇮🇹', lg: 'Lega A' }, ovr: 66 }));
  for (let i = 1; i <= 4; i++) giudica(await corsa(page, 'meta\' classifica ' + i));
  await ctx.close(); }
{ /* infortunio lungo */
  const { ctx, page } = await apri(base({ week: 5, injured: true, injuryWeeks: 14, originalInjuryWeeks: 14, injuryType: 'Rottura del crociato', injurySeverity: 'grave' }));
  giudica(await corsa(page, 'da infortunato'));
  await ctx.close(); }
{ /* D: fine stagione */
  const { ctx, page } = await apri(base({ week: 33 }));
  const r = await corsa(page, 'dalla sett. 33'); giudica(r);
  if (r.fine && r.fine.motivo !== 'fine stagione' && !ROSSO && r.fine.motivo === 'otto settimane') G.D.push('a fine stagione si e\' fermata per le 8 settimane');
  if (r.dove && !/fine stagione|partita chiave/i.test(r.dove)) G.D.push(`il tasto dalla sett. 33 dice «${r.dove}»`);
  await ctx.close(); }
for (const r of righe) console.log('  ·', r.nome, '|', r.p0 ? 'sett. ' + r.p0.w : '', '→', r.fine ? `sett. ${r.fine.w} (${r.fine.motivo})` : r.interrotta ? `riaperta a sett. ${r.interrotta.w}` : r.salta, '| tasto:', r.dove, '| conferma:', r.vai);
if (finestre.length) console.log('  finestre chiuse dal robot:', finestre);
if (err.length) console.log('  errori di pagina:', [...new Set(err)].slice(0, 3));
await b.close(); srv.close();
const rossi = Object.entries(G).filter(([, v]) => v.length);
for (const [k, v] of rossi) console.log(`  ✗ ${k}: ${v.slice(0, 4).join(' · ')}`);
if (ROSSO) { const ok = G.A.length > 0; console.log(ok ? '✅ ROSSO: senza il limite il guardiano cade (A)' : '❌ ROSSO: senza il limite il guardiano resta verde'); process.exit(ok ? 0 : 1); }
console.log(rossi.length ? '❌ salto-8sett rosso' : '✅ salto-8sett verde (A B C D)'); process.exit(rossi.length ? 1 : 0);
