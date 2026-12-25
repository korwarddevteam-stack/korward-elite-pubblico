/* [giro 2385 · PO-2612] SONDA (non guardiano): quante stagioni resta senza giocare un giovane professionista? Handler veri, 4 stagioni,
   scelte della settimana a caso, nessuna offerta accettata. Uso: CPM_CASI=0,1,2 CPM_STAG=4 node misura-2385.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CASI = [['grande club, fiducia 60', 'min-top', 64, 60, 4], ['club da 80, fiducia 60', 80, 62, 60, 3], ['grande club, fiducia 30', 'min-top', 64, 30, 4], ['club da 70, fiducia 30', 70, 60, 30, 3]];
const STAG = +(process.env.CPM_STAG || 4), srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
async function caso([nome, pr, ovr, trust, dur]) {
  const ctx = await browser.newContext({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  await page.addInitScript(() => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; });
  const apri = async () => { await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 }); await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200); };
  await apri();
  await page.evaluate(([pr, ovr, trust, dur, nome]) => { const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = ovr);
    const t = pr === 'min-top' ? 93 : pr, club = CLUBS.filter(c => !c.isU18 && c.lg === 'Lega A').sort((a, b) => Math.abs(a.p - t) - Math.abs(b.p - t))[0];
    localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Sonda ' + nome, nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: 19, ovr, position: 'ATT', tutorialDone: true, club, stats: st, form: 70, morale: 70, fatigue: 10, coachTrust: trust, squadRole: 'riserva', hasAgent: true, contract: { duration: dur, wage: 4000, expiresAtSeason: dur } } })); }, [pr, ovr, trust, dur, nome]);
  await apri(); try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {} await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  let off = 0, passi = 0, conf = 0; const righe = [];
  while (righe.length < STAG && passi++ < 600) {
    const r = await page.evaluate((n) => { const C = window.__CPM_CAREER, s = C.step(); try { C.scegli(n % 3); } catch (e) {} return String(s); }, passi); await sleep(130);
    const o = await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(), t = !!document.querySelector('[data-cpm="offerta23"]'); C.dismiss(); if (p.agentCheckin && p.agentCheckin.due) { C.patch({ agentCheckin: { due: false, s: p.season, w: p.week }, agent: { ...p.agent, lastCheckin: { s: p.season, w: p.week } } }); } return { t, c: !!(p.agentCheckin && p.agentCheckin.due) }; });
    if (o.t) off++; if (o.c) conf++;
    if (r.startsWith('seasonEnd') || await page.evaluate(() => /season/.test(window.__CPM_CAREER.screen()))) {
      righe.push(await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(), m = (p.matchHistory || []).filter(x => x.season === p.season && !x.national); return { s: p.season, eta: p.age, club: p.club.n, pres: p.matches, voti: m.filter(x => x.rating != null).length, nc: m.filter(x => x.nonConvocato).length, dnp: m.filter(x => x.rating == null).length, gare: m.length, trust: Math.round(p.coachTrust), ruolo: p.squadRole, ovr: p.ovr, dur: p.contract && p.contract.duration, svinc: !!p.contractExpired }; }));
      await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(900); }
    if (r.startsWith('error')) { console.log(nome, r); break; } }
  console.log('\n' + nome + ` · finestre d'offerta ${off} · confronti ${conf} · passi ${passi}`); righe.forEach(x => console.log('  ' + JSON.stringify(x))); await ctx.close();
}
const q = (process.env.CPM_CASI || '0,1,2,3').split(',').map(i => CASI[+i]); await Promise.all(q.map(caso)); await browser.close(); srv.close();
