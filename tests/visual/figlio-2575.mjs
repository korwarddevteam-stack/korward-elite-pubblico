#!/usr/bin/env node
/* [25/12, seguito dei giri 2569-2575] GUARDIANO: il figlio cresce anche negli eventi, non solo nelle scene.
   A · dopo la nascita arrivano quattro tappe (anni 1, 4, 6, 10), una alla volta, in ordine e mai due volte; ogni stagione ha almeno una settimana buona
   B · un salvataggio vecchio col figlio di 12 anni vede solo la tappa della sua eta', non tutte in fila; mai prima della nascita
   C · nella Home vera, col figlio di 4 anni: si apre «Il primo pallone», si preme, parte la scena 3D, si salta, resta nel diario e non torna
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G2575B) = dopo la nascita la vita privata tace, com'era. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.env.CPM_ROSSO === '1';
const CLUB = { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 70, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' };
const save = { phase: 'career', player: { name: 'Collaudo Figlio', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 3, season: 9, week: 1, age: 29, ovr: 78,
  tutorialDone: true, club: CLUB, coachTrust: 70, stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 79, passaggio: 77, dribbling: 78, posizionamento: 78 },
  form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 9000, expiresAtSeason: 6 }, matches: 0, totalMatches: 60, goals: 0, totalGoals: 20, assists: 0,
  matchHistory: [], bankBalance: 52000, popularity: 60, value: 20, history: [], hasAgent: true, life: { stage: 'genitore', name: 'Giulia', since: { s: 5, w: 11 } } } };

const ko = [];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await page.addInitScript(({ s, r }) => { window.__CPM_GLB = false; window.__CPM_SCENE2569 = 1; if (r) window.__CPM_NO_G2575B = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, { s: save, r: ROSSO });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);

const M = await page.evaluate(() => {
  const C = window.__CPM_CAREER, p = C.snapshot(), sett = [];
  const vis = (life, s) => { const r = []; for (let w = 1; w <= 38; w++) { const v = C.life708({ ...p, season: s, week: w, life }); if (typeof v === 'string') return ['ERRORE ' + v]; if (v) r.push([w, v]); } return r; };
  let life = { ...p.life, since: { s: 5, w: 11 } }; const tappe = [];
  for (let s = 5; s <= 20; s++) { const r = vis(life, s); if (typeof r[0] === 'string') return { err: r[0] }; if (r.length) { const c = r[0][1]; tappe.push([s - 5, c.st, c.c && c.c.k]); sett.push(r.length); if (/undefined|null|NaN/.test(c.t + c.d)) return { err: 'testo rotto: ' + c.d }; life = { ...life, cresc: c.c ? c.c.a : 0 }; if (vis(life, s).length) return { err: 'due tappe nella stessa stagione' }; } }
  const v12 = vis({ ...p.life, since: { s: 1, w: 11 } }, 13), v0 = vis({ stage: 'sposato', name: 'Giulia', since: { s: 13, w: 1 } }, 13);
  return { tappe, sett, v12: [...new Set(v12.map(x => x[1].c && x[1].c.k))], v0: v0.length };
});
console.log('misure', JSON.stringify(M));
if (M.err) ko.push(M.err);
else { const T = M.tappe.map(x => x[0] + ':' + x[2]).join(' '); if (T !== '1:passi 4:pallone 6:scuola 10:partita') ko.push(`A: tappe «${T}»`); if (M.v12.join() !== 'partita') ko.push(`B: figlio di 12 anni in un salvataggio vecchio → «${M.v12}»`); if (M.v0) ko.push('B: tappa prima della nascita'); }

/* C · la Home vera */
const w4 = await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(); for (let w = 1; w <= 38; w++) { const v = C.life708({ ...p, week: w }); if (v && v.st === 'cresce') return w; } return 0; });
if (!w4) ko.push('C: nessuna settimana con «Il primo pallone»');
else {
  await page.evaluate(w => { window.__CPM_CAREER.patch({ week: w }); window.__CPM_CAREER.goTab('dashboard'); }, w4); await sleep(1200);
  await page.evaluate(() => { if ([...document.querySelectorAll('button')].some(b => /Due tiri insieme/.test(b.textContent || ''))) return; const h = [...document.querySelectorAll('button,summary,[role=button],div')].filter(d => /Vita privata/.test(d.textContent || '') && (d.textContent || '').length < 60).pop(); if (h) h.click(); }); await sleep(600);
  const cl = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => /Due tiri insieme/.test(b.textContent || '')); if (!b) return false; b.click(); return true; });
  if (!cl) ko.push('C: il tasto «Due tiri insieme» non c\'e\'');
  else {
    const sc = await page.waitForSelector('[data-cpm="scelta2569"]', { timeout: 30000 }).then(() => true, () => false); if (!sc) ko.push('C: la scena 3D non parte');
    else { await sleep(+(process.env.CPM_POSA || 6000)); if (process.env.CPM_FOTO) await page.screenshot({ path: process.env.CPM_FOTO }); await page.evaluate(() => { const b = document.querySelector('[data-cpm="salta2569"]') || [...document.querySelectorAll('[data-cpm="scelta2569"] button')][0]; if (b) b.click(); });
      if (!await page.waitForFunction(() => !document.querySelector('[data-cpm="scelta2569"]'), null, { timeout: 30000 }).then(() => true, () => false)) ko.push('C: la scena non si chiude'); }
    const F = await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(); return { cresc: p.life.cresc, stage: p.life.stage, nascita: p.life.since.s, diario: (p.diary || []).some(d => /primo pallone/i.test(d.headline || '')), torna: !!C.life708() }; });
    console.log('C', JSON.stringify(F)); if (F.cresc !== 4 || F.stage !== 'genitore' || F.nascita !== 5 || !F.diario || F.torna) ko.push('C: dopo il tocco lo stato non torna: ' + JSON.stringify(F)); }
}
if (errs.length) ko.push('errori di pagina: ' + errs.slice(0, 3).join(' | '));
await b.close(); srv.close();
const tag = ROSSO ? 'ROSSO (__CPM_NO_G2575B)' : 'VERDE';
console.log(`${tag}: ${ko.length ? ko.length + ' cadute\n - ' + ko.join('\n - ') : 'nessuna caduta'}`);
if (ROSSO) { const giusto = ko.some(k => /^A:/.test(k)) && ko.some(k => /^B:/.test(k)) && ko.some(k => /^C:/.test(k));
  console.log(giusto ? '✅ figlio-2575: il rosso si vede (A, B, C cadono)' : '❌ figlio-2575: il rosso NON si vede'); process.exit(giusto ? 0 : 1); }
console.log(ko.length ? '❌ figlio-2575 ROSSO' : '✅ figlio-2575 verde'); process.exit(ko.length ? 1 : 0);
