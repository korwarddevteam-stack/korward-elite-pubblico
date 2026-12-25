#!/usr/bin/env node
/* [giro 2692 · PO-2919] GUARDIANO estate-2692 — `npm run estate-2692`. Alla settimana 39 (club finito) con un torneo della Nazionale aperto:
   · il comando della Home nomina l'avversario del torneo, non «Chiudi la stagione»;
   · toccandolo si entra nella partita della Nazionale e la stagione NON si chiude;
   · senza tornei aperti il comando torna «Chiudi la stagione» (giro 2163).
   Rosso --rosso (__CPM_NO_G2692): il comando dice «Chiudi la stagione» e il tocco chiude la stagione col torneo mai giocato. */
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
const ROSSO = process.argv.includes('--rosso'); const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); let ko = 0;
const ok = (v, t) => { if (!v) ko++; console.log(`  ${v ? '✓' : '✗'} ${t}`); };
const S = SAVE.player.season || 1;
const CASI = [
  { id: 'Coppa Nazioni', opp: 'Inghilterra', patch: { euroMondiale: null, nationsCupQueue: { active: true, done: false, opponents: ['Francia', 'Germania', 'Olanda', 'Inghilterra'], isFinal: true, matchIdx: 3, pts: 9, matches: [], season: S } } },
  { id: 'Europeo', opp: 'Spagna', patch: { nationsCupQueue: null, euroMondiale: { active: true, done: false, type: 'Europeo', phase: 'group', qualDone: true, groupOpponents: ['Spagna', 'Croazia', 'Svezia'], groupMatchIdx: 0, groupPts: 0, season: S } } },
  { id: 'nessun torneo', opp: null, patch: { nationsCupQueue: null, euroMondiale: null } } ];
for (const c of CASI) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); const page = await ctx.newPage(); await installCdnRoutes(page); const errs = [];
  page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await page.addInitScript(INIT, { seme: 4242, tema: 'chiaro', rossi: ROSSO ? ['__CPM_NO_G2692'] : [], save: SAVE });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  if (!(await entraInCarriera(page, errs))) { ok(false, `${c.id}: non giudicato, carriera non aperta`); await ctx.close(); continue; }
  await page.evaluate(pt => { const C = window.__CPM_CAREER; C.dismiss(); const p = C.snapshot();
    C.patch({ ...pt, momentsFired: CAREER_MOMENTS.map(m => m.id)/* i momenti della carriera non sono di questa prova */, week: 39, weekLived: false, calendar: (p.calendar || []).map(m => ({ ...m, played: true, result: m.result || { homeScore: 1, awayScore: 1, won: false, drew: true } })) }); C.goTab('dashboard'); }, c.patch);
  await sleep(1200);
  /* le finestre della settimana si chiudono come farebbe il giocatore, poi si legge il comando */
  const libera = async () => { for (let i = 0, pulite = 0; i < 20 && pulite < 3; i++) { const v = await page.evaluate(() => { const C = window.__CPM_CAREER; try { C.scegli(0); } catch (e) {} C.dismiss(); const b = document.querySelector('button[data-cpm="avanza23"]'); if (!b) return false; const q = b.getBoundingClientRect(); const e = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return !!e && b.contains(e); }); pulite = v ? pulite + 1 : 0; await sleep(400); } return true; };
  await libera();
  const cmd = await page.evaluate(() => (document.querySelector('button[data-cpm="avanza23"]') || {}).textContent || '');
  if (!c.opp) { ok(/Chiudi la stagione/i.test(cmd), `${c.id}: comando «${cmd}»`); ok(!errs.length, `${c.id}: nessun errore di pagina ${errs[0] || ''}`); await ctx.close(); continue; }
  ok(cmd.includes(c.opp) && !/Chiudi la stagione/i.test(cmd), `${c.id}: il comando nomina ${c.opp} («${cmd}»)`);
  const tocca = () => page.evaluate(() => { const x = document.querySelector('button[data-cpm="avanza23"]'); if (x) x.click(); }); await tocca(); let d = null;
  for (let i = 0; i < 20; i++) { await sleep(500); d = await page.evaluate(opp => { const t = document.body.innerText || ''; let s = {}; try { s = window.__CPM_CAREER.snapshot(); } catch (e) {} return { home: !!document.querySelector('button[data-cpm="avanza23"]'), opp: t.toLowerCase().includes(opp.toLowerCase()), chiusa: (s.seasonClosedAt || 0) === (s.season || 1) || /notte del gal/i.test(t), testo: t.replace(/\s+/g, ' ').slice(0, 110) }; }, c.opp); if (!d.home) break; if (i === 8 && !d.chiusa) { await libera(); await tocca(); }/* un momento della carriera s'e' messo in mezzo: si risponde e si ritocca */ }
  ok(!d.home && (d.opp || /convocato per/i.test(d.testo)/* la scena della convocazione apre il torneo */) && !d.chiusa, `${c.id}: il tocco apre la partita con ${c.opp} (Home chiusa ${!d.home}, avversario a vista ${d.opp}, stagione chiusa ${d.chiusa}) «${d.testo}»`);
  ok(!errs.length, `${c.id}: nessun errore di pagina ${errs[0] || ''}`); await ctx.close();
}
await b.close(); srv.close();
const bene = ROSSO ? ko >= 4 : ko === 0;
console.log(`estate-2692 [${ROSSO ? 'rosso atteso' : 'verde atteso'}]: ${ko} rossi → ${bene ? 'OK' : 'FALLISCE'}`); process.exit(bene ? 0 : 1);
