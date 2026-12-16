/* [giro 1029] sonda: il viso dell'eroe nella festa dello spogliatoio, nei primi secondi */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'parm', n: 'FC Parmense', a: 'PAR', p: 62, c: '#1d4ed8', c2: '#f8fafc', nat: '🇮🇹', lg: 'Lega A' };
const COMP = [['Luca Ferri', 1], ['Marco Bassi', 2], ['Davide Conti', 4], ['Paolo Greco', 5], ['Andrea Riva', 3], ['Simone Leone', 8], ['Matteo Sala', 6], ['Nicola Testa', 7], ['Fabio Neri', 11], ['Enrico Villa', 10]].map(([name, num]) => ({ name, num }));
const HERO = 'Giro Prova';
const festa = { io: 2, lo: 1, tipo: 'coppa', etichetta: 'Coppa', marcEroe: true, marcNome: HERO, marcNum: null, marcInRosa: true, minuto: 78, misterNome: 'Carlo Bruni', risata: 'x', avv: 'AC Lombarda', seme: 1 };
const P = { club: CLUB, avatarId: 2, heroNum: 9, heroName: HERO, compagni: COMP, tipo: 'festa', festa, mister: { name: 'Carlo Bruni', style: 'Offensivo' } };
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2 }), page = await ctx.newPage();
await installCdnRoutes(page);
await page.addInitScript(nov => { window.__CPM_GLB = true; window.__CPM_T502 = []; localStorage.setItem('cpm-intro-seen', '1'); if (nov === true) window.__CPM_NO_G1029V = 1; if (nov === 'W' || nov === 'w') window.__CPM_NO_G1029W = 1; }, process.env.NOW ? 'W' : !!process.env.NOV);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => document.readyState === 'complete');
await page.evaluate(p => window.__CPM_APRI854(p), P);
const t0 = Date.now(); const fatte = {};
while (Date.now() - t0 < 60000) {
  const c = await page.evaluate(() => { const G = window.__CPM_G854 || {}, D = window.__CPM_G854_DBG; let e = null;
    if (D && D.S && D.S.eroe) { const u = D.S.eroe.av.userData; const T = u.testa470 || u.testa467; e = { pronta: !!(T && T.pronta), tex: !!(T && T.tex) }; }
    const U = (D && D.uomini) || []; const np = U.filter(x => { const T = x.av.userData.testa470 || x.av.userData.testa467; return T && !T.pronta; }).length; const cq = window.__CPM_COTTURA496 || {};
    return { np, tot: U.length, coda: cq.inCoda, fette: cq.fette, ms: cq.ms, s: G.tScena, b: G.beat, e, v: window.__CPM_VELO1029 || null, filt: (document.querySelector('canvas') || {}).style ? document.querySelector('canvas').style.filter : null }; });
  console.log(JSON.stringify(c));
  if (c.v && c.v.rivelate && !fatte.riv) { fatte.riv = 1; await sleep(400); await page.screenshot({ path: '/tmp/festa/riv.jpg', type: 'jpeg', quality: 80 }); }
  for (const t of [0.3, 1.0, 1.6, 2.4, 3.6]) if (!fatte[t] && c.s >= t) { fatte[t] = 1; await page.screenshot({ path: `/tmp/festa/s${t}.jpg`, type: 'jpeg', quality: 80, clip: { x: 80, y: 360, width: 260, height: 260 } }); }
  if (c.s > 4) break; await sleep(300);
}
console.log('T502', JSON.stringify(await page.evaluate(() => window.__CPM_T502)), JSON.stringify(await page.evaluate(() => window.__CPM_COTTURA496)));
await ctx.close(); await browser.close(); srv.close();
