#!/usr/bin/env node
/* [giro 3477 · PO-3704] GUARDIANO: un'offerta non ferma la pagina. Le giornate passate del club nuovo si giocavano TUTTE col motore: dentro il
   disegno (club di un'altra lega) o dentro il tocco «Accetta» (club della tua lega). Salvataggio S12 alla settimana 22, CPU x4, quattro pagine
   (due per volta): altra lega e stessa lega, verde e rosso (__CPM_NO_G3477).
   VERDE: altra lega = nessuna giornata giocata dal motore e blocco piu' lungo sotto un terzo del rosso; stessa lega = giornate preparate a pezzi
   mentre l'offerta e' aperta, nessuna nuova alla firma, blocco della firma sotto un terzo del rosso.
   UGUALE NEI DUE BRACCI: classifica d'anteprima, calendario e classifica dopo la firma (stessa impronta).
   Uso: node offerta-3477.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer();
async function pagina(rosso, stessa) {
  const b = await launchBrowser(); try {
    const page = await (await b.newContext({ viewport: { width: 412, height: 915 } })).newPage(); await installCdnRoutes(page);
    await page.addInitScript(s => { window.__CPM_GLB = false; window.__CPM_REC = true; if (s.r) window.__CPM_NO_G3477 = 1; window.__L = [];
      new PerformanceObserver(l => l.getEntries().forEach(e => window.__L.push(Math.round(e.duration)))).observe({ entryTypes: ['longtask'] });
      localStorage.setItem('cpm-v3', JSON.stringify({ ...s.s, player: { ...s.s.player, week: 22 } })); }, { s: save, r: rosso });
    await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 }); await sleep(1500);
    await page.getByText('Continua').first().click(); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(2500);
    await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(500);
    await (await page.context().newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const club = await page.evaluate(st => { const g = window.__CPM_CAREER.get(); const mio = (g.standings || []).map(r => r.id); const P = JSON.parse(localStorage.getItem('cpm-v3')).player;
      const ov = P.leagueOverrides || {}; const lg = x => ov[x.id] || x.lg; const lgM = lg(CLUBS.find(c => c.id === mio[0]));
      const c = CLUBS.find(x => !x.isU18 && (st ? lg(x) === lgM && x.id !== P.club.id && mio.includes(x.id) : lg(x) !== lgM && CLUBS.filter(y => lg(y) === lg(x) && !y.isU18).length >= 10));
      window.__L.length = 0; window.__CPM_CAREER.setOffer({ club: c, type: 'trasferimento', wage: 900, duration: 2, fee: 1 }); return c.id; }, stessa);
    await page.waitForSelector('[data-cpm="club-situazione23"]', { timeout: 30000 });
    if (stessa && !rosso) await page.waitForFunction(() => window.__CPM_W3477 && window.__CPM_W3477.giornate === window.__CPM_W3477.di, null, { timeout: 60000 }).catch(() => {});
    await sleep(1500);
    const a = await page.evaluate(() => ({ max: Math.max(0, ...window.__L), n: window.__CPM_N3477 || 0, w: window.__CPM_W3477 || null, tab: (window.__CPM_ANTE212 || {}).tab || '' }));
    await page.evaluate(() => { window.__L.length = 0; });
    await page.getByRole('button', { name: 'Accetta', exact: true }).first().click({ timeout: 30000 });
    await page.waitForFunction(id => { try { return JSON.parse(localStorage.getItem('cpm-v3')).player.club.id === id; } catch (e) { return false; } }, club, { timeout: 40000 }).catch(() => {}); await sleep(800);
    const f = await page.evaluate(() => { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; return { club: p.club.id, max: Math.max(0, ...window.__L), n: window.__CPM_N3477 || 0, giocate: p.calendar.filter(e => e.played).length, imp: hashStr(JSON.stringify([p.calendar, p.standings])) }; });
    return { club, a, f };
  } finally { await b.close(); }
}
const [AV, AR] = await Promise.all([pagina(false, false), pagina(true, false)]); const [SV, SR] = await Promise.all([pagina(false, true), pagina(true, true)]); srv.close();
const g = [];
for (const [n, V, R] of [['altra lega', AV, AR], ['stessa lega', SV, SR]]) {
  console.log(`${n} (${V.club}) · offerta: blocco ${V.a.max} ms (rosso ${R.a.max}), giornate giocate ${V.a.n} (rosso ${R.a.n}) · firma: blocco ${V.f.max} ms (rosso ${R.f.max}), giornate nuove ${V.f.n - V.a.n} (rosso ${R.f.n - R.a.n}) · pezzi ${JSON.stringify(V.a.w)}`);
  for (const [q, x] of [['verde', V], ['rosso', R]]) { if (x.f.club !== x.club) g.push(`${n} ${q}: la firma non e' arrivata`); if (x.f.giocate < 15) g.push(`${n} ${q}: calendario senza giornate passate`); }
  if (!V.a.tab || V.a.tab !== R.a.tab) g.push(`${n}: classifica d'anteprima diversa nei due bracci`);
  if (V.f.imp !== R.f.imp) g.push(`${n}: calendario o classifica dopo la firma diversi nei due bracci`);
}
if (AV.a.n !== 0) g.push(`altra lega verde: ${AV.a.n} giornate giocate per niente`);
if (!(AR.a.n >= 15)) g.push('altra lega rosso: il difetto non si vede');
if (!(AV.a.max * 3 < AR.a.max)) g.push(`altra lega: blocco all'offerta ${AV.a.max} ms contro ${AR.a.max}`);
if (!(SV.a.w && SV.a.w.giornate === SV.a.w.di && SV.a.w.pezzi > SV.a.w.di)) g.push('stessa lega verde: giornate non preparate a pezzi');
if (SV.f.n !== SV.a.n) g.push(`stessa lega verde: ${SV.f.n - SV.a.n} giornate giocate dentro la firma`);
if (!(SR.f.n >= 15)) g.push('stessa lega rosso: il difetto non si vede');
if (!(SV.f.max * 3 < SR.f.max)) g.push(`stessa lega: blocco alla firma ${SV.f.max} ms contro ${SR.f.max}`);
if (g.length) { console.log('❌ offerta-3477'); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ offerta-3477 verde (e il rosso si vede)');
