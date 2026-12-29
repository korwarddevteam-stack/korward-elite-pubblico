#!/usr/bin/env node
/* [giri 3619-3620 · PO-3846/3847] GUARDIANO: chi firma subito e chi avanza da infortunato non trovano la pagina ferma.
   FIRMA: salvataggio S12 alla settimana 22, offerta di un club della stessa lega, «Accetta» toccato appena compare (doppio tocco). Verde = tasto in
   attesa, giornate finite a pezzi, blocco sotto un terzo del rosso (__CPM_NO_G3619), una sola firma. Offerta chiusa durante l'attesa = nessuna firma.
   AVANZA: stesso salvataggio, giocatore infortunato con la gara della settimana non giocata, avanzamento chiesto due volte. Verde = partita giocata a
   pezzi prima e trovata pronta, nessuna partita intera dentro l'avanzamento, una settimana sola; rosso (__CPM_NO_G3620) = partita intera. I ms si
   stampano e non si giudicano: sul banco sono pochi e ballano.
   UGUALE NEI DUE BRACCI: calendario e classifica. CPU x4, due pagine per volta. Uso: node attesa-3619.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer();
async function apri(fl, ritocca) {
  const b = await launchBrowser(); const page = await (await b.newContext({ viewport: { width: 412, height: 915 } })).newPage(); await installCdnRoutes(page);
  page.on('pageerror', e => console.log('ERRORE', String(e.message).slice(0, 300)));
  const s = JSON.parse(JSON.stringify(save)); s.player.week = 22; if (ritocca) ritocca(s.player);
  await page.addInitScript(({ s, fl }) => { window.__CPM_GLB = false; window.__CPM_REC = true; window.__CPM_SI3619 = 1; window.__CPM_SI1520 = 1; fl.forEach(f => { window[f] = 1; }); window.__L = [];
    new PerformanceObserver(l => l.getEntries().forEach(e => window.__L.push(Math.round(e.duration)))).observe({ entryTypes: ['longtask'] });
    localStorage.setItem('cpm-v3', JSON.stringify(s)); }, { s, fl });
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 }); await sleep(1500);
  await page.getByText('Continua').first().click(); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(2500);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(500);
  await (await page.context().newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: 4 });
  return { b, page };
}
const P = page => page.evaluate(() => { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; const imp = x => hashStr(JSON.stringify(x));
  const g = (p.calendar || []).filter(e => e.week === 22).map(e => [e.matchday, !!e.played, e.result && [e.result.homeScore, e.result.awayScore]]);
  return { club: p.club.id, week: p.week, giocate: p.calendar.filter(e => e.played).length, cal: imp(p.calendar), cl: imp(p.standings), g }; });
async function firma(fl, chiudi) {
  const { b, page } = await apri(fl); try {
    const r = await page.evaluate(async chiudi => { const g = window.__CPM_CAREER.get(); const mio = (g.standings || []).map(r => r.id); const P = JSON.parse(localStorage.getItem('cpm-v3')).player; const ov = P.leagueOverrides || {}; const lg = x => ov[x.id] || x.lg;
      const c = CLUBS.find(x => !x.isU18 && lg(x) === lg(CLUBS.find(c => c.id === mio[0])) && x.id !== P.club.id && mio.includes(x.id));
      window.__CPM_CAREER.setOffer({ club: c, type: 'trasferimento', wage: 900, duration: 2, fee: 1 });
      const di = () => [...document.querySelectorAll('[data-cpm="offerta1247-azioni"] button')][1];
      while (!di()) await new Promise(r => setTimeout(r, 5)); window.__L.length = 0; const b = di(); b.click(); b.click(); await new Promise(r => setTimeout(r, 60));
      const att = !!(di() && di().disabled); if (chiudi) window.__CPM_CAREER.setOffer(null); return { id: c.id, att, w: window.__CPM_W3477 || null }; }, chiudi);
    if (chiudi) await sleep(9000); else await page.waitForFunction(id => { try { return JSON.parse(localStorage.getItem('cpm-v3')).player.club.id === id; } catch (e) { return false; } }, r.id, { timeout: 60000 }).catch(() => {});
    await sleep(1200); return { ...r, max: await page.evaluate(() => Math.max(0, ...window.__L)), pz: await page.evaluate(() => window.__CPM_W3477 || null), ...(await P(page)) };
  } finally { await b.close(); }
}
async function avanza(fl) {
  const { b, page } = await apri(fl, p => { p.injured = true; p.injuryWeeks = 3; p.weekLived = true; p.injury = { type: 'muscolare', severity: 'lieve', weeksRemaining: 3 };
    p.matchHistory = p.matchHistory.filter(m => (m.week || 0) < 22);/* o la riparazione 418 le rimette giocate */ const da = p.calendar.filter(e => e.week >= 22).map(e => e.matchday); p.playedMd = { ...p.playedMd, md: p.playedMd.md.filter(m => !da.includes(m)) };
    p.calendar = p.calendar.map(e => e.week >= 22 ? { ...e, played: false, result: null } : e);
    const n = p.calendar.filter(e => e.played && !e.type).length; p.standings = p.standings.map(r => ({ ...r, played: Math.min(r.played || 0, n) })); }); try {
    await page.evaluate(() => { window.__L.length = 0; window.__CPM_P1520 = window.__CPM_I1520 = 0; window.__CPM_CAREER.avanza912(); window.__CPM_CAREER.avanza912(); });
    await page.waitForFunction(() => { try { return JSON.parse(localStorage.getItem('cpm-v3')).player.week > 22; } catch (e) { return false; } }, null, { timeout: 40000 }).catch(() => {}); await sleep(2500);
    return { max: await page.evaluate(() => Math.max(0, ...window.__L)), pz: await page.evaluate(() => window.__CPM_W1520 || null), pronte: await page.evaluate(() => window.__CPM_P1520 || 0), intere: await page.evaluate(() => window.__CPM_I1520 || 0), ...(await P(page)) };
  } finally { await b.close(); }
}
const g = [];
const [FV, FR] = await Promise.all([firma([]), firma(['__CPM_NO_G3619'])]); const [AV, AR] = await Promise.all([avanza([]), avanza(['__CPM_NO_G3620'])]); const C = await firma([], true); srv.close();
for (const [n, x] of [['firma verde', FV], ['firma rosso', FR], ['avanza verde', AV], ['avanza rosso', AR], ['offerta chiusa', C]]) console.log(n, JSON.stringify(x));
if (!FV.att) g.push('firma: il tasto non e\' in attesa'); if (FR.att) g.push('firma rosso: non doveva aspettare');
if (FV.club !== FV.id || FR.club !== FR.id) g.push('la firma non e\' arrivata');
if (!(FV.max * 3 < FR.max)) g.push(`firma: blocco ${FV.max} ms contro ${FR.max}`);
if (FV.cal !== FR.cal || FV.cl !== FR.cl) g.push('firma: calendario o classifica diversi nei due bracci');
if (C.club === C.id) g.push('offerta chiusa durante l\'attesa: ha firmato lo stesso');
if (AV.week !== 23 || AR.week !== 23) g.push(`avanza: settimana ${AV.week} / ${AR.week}, attesa 23`);
if (!AV.g.length || !AV.g.every(x => x[1])) g.push('avanza: la gara della settimana non risulta giocata');
if (AV.cl !== AR.cl || JSON.stringify(AV.g) !== JSON.stringify(AR.g)) g.push('avanza: risultato o classifica diversi nei due bracci');
if (!(AV.pz && AV.pz.n === 1 && AV.pz.pezzi > 3) || AR.pz) g.push('avanza: la partita non e\' stata giocata a pezzi una volta sola');
if (AV.pronte !== 1 || AV.intere !== 0 || AR.intere < 1) g.push(`avanza: partite pronte ${AV.pronte}, giocate intere ${AV.intere} (rosso ${AR.intere})`);
if (g.length) { console.log('❌ attesa-3619'); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ attesa-3619 verde (e il rosso si vede)');
