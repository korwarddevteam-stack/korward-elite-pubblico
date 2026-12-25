#!/usr/bin/env node
/* [giro 2592] SONDA (non guardiano): tre carriere (club piccolo, medio, grande) giocate settimana per settimana con gli handler veri.
   A ogni settimana: l'invito del presidente c'e'? che altro c'e' sullo schermo? Quando c'e' lo apre, legge le frasi, chiude con «Salta»
   e ricalcola da solo posto, punti, vittorie e serie dal calendario e dalla classifica (nessuna funzione del giro 2588).
   Uso: cd tests/visual && CPM_CHROME=... node misura-carriere-2588.mjs [piccolo|medio|grande]   (CPM_STAG=2, CPM_NOME=…, CPM_CLUB=id) */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const T = { piccolo: ['chav', 57], medio: ['fri', 65], grande: ['roma', 84] }[process.argv[2] || 'piccolo'];
const ID = process.env.CPM_CLUB || (process.argv[2] === 'medio' ? 'udi' : T[0]), STAG = +(process.env.CPM_STAG || 2), NOME = process.env.CPM_NOME || 'Marco Prova';
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page);
const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => typeof CLUBS !== 'undefined', null, { timeout: 60000 });
const club = await page.evaluate(id => JSON.parse(JSON.stringify(CLUBS.find(c => c.id === id) || null)), ID); if (!club) throw new Error('club ' + ID);
const s = Math.max(58, Math.min(80, club.p - 2));
const save = { phase: 'career', player: { name: NOME, nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 2, week: 1, age: 21, ovr: s, tutorialDone: true, position: 'ATT', club,
  stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s }, form: 68, morale: 68, fatigue: 10, coachTrust: 65, contract: { duration: 4, wage: 5000, expiresAtSeason: 6 } } };
await page.addInitScript(sv => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; window.__CPM_G2588_ON = 1; localStorage.setItem('cpm-v3', JSON.stringify(sv)); }, save);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 25000 }); await sleep(1000);
/* il censimento dello schermo: scene, finestre, riquadri della Home */
const vedi = () => page.evaluate(() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const scene = [...document.querySelectorAll('[data-cpm]')].filter(e => vis(e) && getComputedStyle(e).position === 'fixed').map(e => e.getAttribute('data-cpm'));
  const c = document.querySelector('[data-cpm="pres2588-card"]');
  return { scene: [...new Set(scene)], modali: typeof modaleAperto256 === 'function' && modaleAperto256(), veli: [...document.querySelectorAll('.cpm-velo150')].map(v => v.innerText.replace(/\s+/g, ' ').slice(0, 70)),
    riq: [...document.querySelectorAll('[data-cpm$="-card"]')].filter(vis).map(e => e.getAttribute('data-cpm')), invito: c ? { t: c.getAttribute('data-tipo'), a: c.getAttribute('data-anno'), txt: c.innerText.replace(/\s+/g, ' ') } : null, scr: window.__CPM_CAREER.screen() }; });
const fatti = () => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(), id = p.club.id, st = [...(p.standings || [])].sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf), i = st.findIndex(r => r.id === id);
  const g = (p.calendar || []).filter(m => (!m.type || m.type === 'league') && m.played && m.result).sort((a, b) => a.week - b.week), rs = g.map(m => m.result.won ? 'V' : m.result.drew ? 'N' : 'P').join('');
  return { s: p.season, w: p.week, posto: i + 1, su: st.length, pt: (st[i] || {}).pts, v: (st[i] || {}).wins, g: (st[i] || {}).played, serie: rs.slice(-8), Vcal: (rs.match(/V/g) || []).length, Gcal: rs.length, ultimo: (g[g.length - 1] || {}).opponentName, resta: (p.calendar || []).filter(m => (!m.type || m.type === 'league') && !m.played).length,
    pt4: (st[st.length - 4] || {}).pts, ptUlt3: st.slice(-3).map(r => r.pts), gol: p.goals, ass: p.assists, rap: p.pres870 && p.pres870.v, ob: ((p.seasonObjectives || []).find(o => o.type === 'standing') || {}).target, lega: p.club.lg, cl: p.club.n }; });
const chiudi = async () => { for (let k = 0; k < 4; k++) { await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.chiudi163(); } catch (e) {} }); await sleep(250);
  const b = await page.$('.cpm-velo150 button'); if (!b) break; try { await b.click({ timeout: 1500 }); } catch (e) {} await sleep(250); } };
const giocato = [], insieme = []; let stag = 0, it = 0, fermo = 0, prec = '';
await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); await sleep(500); await chiudi();
while (stag < STAG && it++ < 420) {
  let v = await vedi();
  if (v.invito) { /* cosa c'e' insieme all'invito, prima di chiudere niente */ const f = await fatti();
    if (v.modali || v.scene.filter(x => !/nav|barra|toast|nota|salta163/.test(x)).length || v.veli.length) insieme.push(`S${f.s}W${f.w} ${v.invito.t}: ` + JSON.stringify({ modali: v.modali, scene: v.scene, veli: v.veli }));
    for (let k = 0; k < 20; k++) { /* un'altra cerimonia copre la Home (es. la coppa vinta): la si chiude come il giocatore, poi si va dal presidente */
      const co = await page.evaluate(() => { const b = document.querySelector('[data-cpm="pres2588-vai"]'); if (!b) return null; b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (!e || b.contains(e)) return null;
        let q = e; while (q.parentElement && getComputedStyle(q).position !== 'fixed') q = q.parentElement; const t = q.innerText.replace(/\s+/g, ' ').slice(0, 90), T = [...q.querySelectorAll('button')].pop(); if (T) T.click(); else q.click(); return t; }); if (!co) break; if (!k) insieme.push(`S${f.s}W${f.w} ${v.invito.t}: coperto da «${co}»`); await sleep(700); }
    await chiudi(); v = await vedi(); const tasto = v.invito && await page.$('[data-cpm="pres2588-vai"]');
    if (tasto) { const d = await page.evaluate(() => { const P = __CPM_2588, p = window.__CPM_CAREER.snapshot(), m = P.momento(p), x = m && P.dati(p, m); return x && { l: x.luogo, chi: x.chi, a: x.frase1, b: x.frase2, br: x.brindisi, sc: (x.scelte || []).map(y => y.dici), cat: x.ids[0], zona: m.F.zona, dist: m.F.dist, sp: !!x.f2588 }; });
      await tasto.click(); await sleep(1500); const dopo = await vedi(); console.log(`\n● S${f.s} W${f.w} ${v.invito.t}/${v.invito.a} · ${JSON.stringify(f)}\n  INVITO ${v.invito.txt}\n  FRASI ${JSON.stringify(d)}\n  schermo: ${dopo.scene.join(',')} · altri riquadri: ${v.riq.filter(x => x !== 'pres2588-card').join(',')}`);
      giocato.push(`S${f.s}W${f.w}:${v.invito.t}${+v.invito.a ? '/' + v.invito.a : ''}@${d && d.l}`);
      for (let k = 0; k < 12; k++) { const ok = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(b => /^\s*(⏭️?\s*)?Salta/i.test(b.innerText || '') && b.closest('[data-cpm="discorso2588"],[data-cpm="spogliatoio854"]')); if (b[0]) b[0].click(); return !document.querySelector('[data-cpm="discorso2588"],[data-cpm="spogliatoio854"]'); }); if (ok) break; await sleep(500); }
      const fin = await vedi(); if (fin.scene.some(x => /discorso2588|spogliatoio854/.test(x))) console.log('  ✗ scena non chiusa'); if (fin.invito) console.log('  ✗ invito ancora li dopo la scena: ' + fin.invito.t);
      if (fin.modali) insieme.push(`S${f.s}W${f.w} ${v.invito.t}: finestra aperta SUBITO DOPO la scena ` + JSON.stringify(fin.veli)); } }
  const r = await page.evaluate(() => { const C = window.__CPM_CAREER, a = C.step(); return { a, s: C.snapshot().season, w: C.snapshot().week, l: C.snapshot().weekLived }; });
  await sleep(450);
  if (r.a === 'seasonEnd') { const f = await fatti(), v2 = await vedi(); console.log(`— fine S${f.s}: ${f.posto}° su ${f.su}, ${f.pt} punti, obiettivo ${f.ob} · invito a fine stagione: ${v2.invito ? v2.invito.t : 'no'} (${v2.scr})`); await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); stag++; await sleep(1200); await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); await chiudi(); continue; }
  if (/^blocked/.test(String(r.a))) { await page.evaluate(() => window.__CPM_CAREER.clearTournaments()); continue; }
  const k = r.s + '/' + r.w + '/' + r.l; fermo = k === prec ? fermo + 1 : 0; prec = k; if (fermo > 8) { console.log('BLOCCO ' + k + ' ' + r.a); break; }
  if (!(await vedi()).invito) await chiudi();
}
console.log(`\n══ ${process.argv[2] || 'piccolo'} · ${club.n} (${club.p}) · ${stag} stagioni in ${it} passi · scene ${giocato.length}: ${giocato.join(' ')}\n   insieme ad altro: ${insieme.length}\n   ${insieme.join('\n   ')}\n   errori di pagina: ${err.length} ${err[0] || ''}`);
await browser.close(); srv.close();
