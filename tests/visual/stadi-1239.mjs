#!/usr/bin/env node
/* [giro 1239 PO-1466 — Antonio 22/12 «nuovi template di stadi, molto spesso sono tutti uguali»] GUARDIANO delle tre sagome nuove
   (quattro tribune · ferro di cavallo · stadio dell'arco · stadio sulla collina, parte 2 con rosso proprio __CPM_NO_G1239B). Tre misure per braccio:
   (1) CENSIMENTO su tutti i club professionistici: la quota del modello piu' frequente in ciascun campionato (prima: 15 su 18 in
       Germania, 14 su 18 in Premier), ogni sagoma nuova assegnata ad almeno 5 club, stessa scheda due volte (deterministica).
   (2) COSTRUZIONE: ogni sagoma forzata si costruisce senza errori, col suo segno (arco · tabellone · frontone sulla Sud), e non costa
       piu' mesh dello stesso impianto nel braccio rosso (+10): misurato quattro 227/253 · ferro 298/318 · vela 310/345.
   (3) PULLMAN: un club con lo stadio dell'arco mostra l'arco anche all'arrivo del pullman.
   [parte 3] Fondali (rosso __CPM_NO_G1239D) e seggiolini (rosso __CPM_NO_G1239C), [parte 4] tinta di struttura e copertura (rosso __CPM_NO_G1239E, 5 tinte, nessuna oltre il 30%): almeno 5 fondali e 4 schemi, nessuno oltre il 45%/40%.
   Verde: quota massima <= 45%, sagome e segni presenti. Rosso (__CPM_NO_G1239): quota massima >= 75%, nessun segno. Uscita 0 solo
   con verde VERDE e rosso ROSSO. Uso: node stadi-1239.mjs */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
const NUOVE = ['quattro', 'ferro', 'vela', 'collina'], CAP = { quattro: 20000, ferro: 30000, vela: 45000, collina: 12000 };
async function apri(o) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await page.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_TOD = 'day'; if (o.tpl) { window.__CPM_STADIUM_TPL_FORCE = o.tpl; window.__CPM_STADIUM_CAP_FORCE = o.cap; } window.__CPM_NO_G3528 = 1;/* [giro 3528] ora ogni club ha lo stadio vero (guardiano stadi-veri-3528): qui si misura la regola di assegnazione, che resta per un club senza riga, quindi nei due bracci senza la tabella */ if (o.r) { window.__CPM_NO_G1239 = 1; window.__CPM_NO_G1239C = 1; window.__CPM_NO_G1239D = 1; window.__CPM_NO_G1239E = 1; } }, o);
  await openMatch(page, port, { skipLoadAll: true, name: 'Xstadi' }); await sleep(600);
  return { page, errs };
}
async function braccio(rosso) {
  const out = { rosso, errori: [] };
  const { page, errs } = await apri({ r: rosso });
  out.cens = await page.evaluate(() => {
    const cl = (window.__CPM_CLUBS || []).filter(c => c.lg !== 'Nazionale'); const perLg = {}, tot = {}, fondi = {}, sedili = {}, tinte = {}; let det = true, velaId = null;
    for (const c of cl) { const a = window.stadiumConfigFor(c), a2 = window.stadiumConfigFor(c); if (a.template !== a2.template) det = false;
      (perLg[c.lg] = perLg[c.lg] || {})[a.template] = (perLg[c.lg][a.template] || 0) + 1; tot[a.template] = (tot[a.template] || 0) + 1;
      if (a.template === 'vela' && !velaId) velaId = c;
      const paese = /provincia|comunale|borgo/.test(a.template) || a.capacity < 12000, f = window.__CPM_FONDO_DI1239 ? window.__CPM_FONDO_DI1239(a.name, paese, a.kind) : '?'; fondi[f] = (fondi[f] || 0) + 1; sedili[a.seatScheme] = (sedili[a.seatScheme] || 0) + 1; tinte[a.tinta1239] = (tinte[a.tinta1239] || 0) + 1; }
    let quota = 0, dove = ''; for (const [lg, m] of Object.entries(perLg)) { const n = Object.values(m).reduce((s, x) => s + x, 0), mx = Math.max(...Object.values(m)); if (mx / n > quota) { quota = mx / n; dove = lg; } }
    return { n: cl.length, det, quota: +quota.toFixed(3), dove, tot, vela: velaId, fondi, sedili, tinte };
  });
  out.errori.push(...errs); await page.close();
  out.build = {};
  for (const k of NUOVE) { const { page: p, errs: e } = await apri({ tpl: k, cap: CAP[k], r: rosso });
    await p.evaluate(() => window.__CPM_FORCE_SIT(13, true)); await p.waitForFunction(() => !!window.__CPM_X1239, null, { timeout: 30000 }).catch(() => {});
    out.build[k] = await p.evaluate(() => { const x = window.__CPM_X1239 || {}, s = window.__CPM_STADI246 || {}; return { kind: x.kind || null, arco: x.arco || null, tab: x.tabellone || null, collina: x.collina || null, seat: x.seat, tinta: window.__CPM_TINTA_X1239, fondo: (window.__CPM_FONDALE70 || {}).fondo1239 || null, gable: !!s.gable, mesh: s.meshes || null, fail: window.__CPM_STADFAIL || null }; });
    out.errori.push(...e); await p.close(); }
  if (out.cens.vela || rosso) { const club = out.cens.vela || (await (async () => null)());
    const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(ctx); const p = await ctx.newPage();
    await p.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_NO_G3528 = 1; if (o.r) window.__CPM_NO_G1239 = 1; }, { r: rosso });
    await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
    await p.waitForFunction(() => typeof window.__CPM_APRI1020 === 'function', null, { timeout: 60000 }).catch(() => {});
    const opp = club || (await p.evaluate(() => (window.__CPM_CLUBS || []).find(c => { try { return window.stadiumConfigFor(c).template === 'vela'; } catch (e) { return false; } }) || null));
    if (opp) { await p.evaluate(o => { window.__CPM_G1020 = null; window.__CPM_FERMA1020 = 3; window.__CPM_APRI1020(o); }, { club: { id: 'parm', n: 'FC Parmense', a: 'PAR', c: '#1d4ed8', c2: '#f8fafc' }, opp, stadio: 'Stadio' });
      await p.waitForFunction(() => window.__CPM_G1020 && window.__CPM_G1020.facciata1315, null, { timeout: 60000 }).catch(() => {});
      out.pullman = await p.evaluate(() => { const G = window.__CPM_G1020 || {}; return { stile: G.facciata1315 && G.facciata1315.stile, arco: G.arco1315 || null }; }); }
    await ctx.close(); }
  return out;
}
const V = await braccio(false), R = await braccio(true);
await b.close(); srv.close();
const mx = o => { const v = Object.values(o), n = v.reduce((a, b) => a + b, 0); return n ? Math.max(...v) / n : 1; };
const vOk = V.cens.det && Object.keys(V.cens.fondi).length >= 5 && mx(V.cens.fondi) <= 0.45 && Object.keys(V.cens.sedili).length === 4 && mx(V.cens.sedili) <= 0.4 && Object.keys(V.cens.tinte).length === 5 && mx(V.cens.tinte) <= 0.3 && V.cens.quota <= 0.45 && NUOVE.every(k => (V.cens.tot[k] || 0) >= 5) && !V.errori.length
  && V.build.vela.arco > 0 && V.build.ferro.tab > 0 && V.build.collina.collina > 0 && V.build.quattro.gable && NUOVE.every(k => V.build[k].kind === k && !V.build[k].fail && V.build[k].mesh <= R.build[k].mesh + 10)
  && V.pullman && V.pullman.arco > 0;
const rOk = R.cens.quota >= 0.75 && Object.keys(R.cens.fondi).every(f => f === 'citta' || f === 'paese') && NUOVE.every(k => R.build[k].seat === 0 && R.build[k].tinta === 0 && /citta|paese/.test(R.build[k].fondo || '')) && NUOVE.every(k => !(R.cens.tot[k] || 0)) && NUOVE.every(k => !R.build[k].arco && !R.build[k].tab && !R.build[k].collina) && !(R.pullman && R.pullman.arco);
for (const x of [V, R]) console.log(`${x.rosso ? 'ROSSO' : 'VERDE'} · quota max ${x.cens.quota} (${x.cens.dove}) · deterministico ${x.cens.det} · nuove ${NUOVE.map(k => k + ' ' + (x.cens.tot[k] || 0)).join(', ')} · fondali ${JSON.stringify(x.cens.fondi)} · seggiolini ${JSON.stringify(x.cens.sedili)} · tinte ${JSON.stringify(x.cens.tinte)} · costruzione ${JSON.stringify(x.build)} · pullman ${JSON.stringify(x.pullman || null)} · errori ${x.errori.length}`);
console.log(`verde ${vOk ? 'VERDE' : 'ROSSO'} · rosso ${rOk ? 'ROSSO' : 'VERDE (cieco)'}`);
process.exit(vOk && rOk ? 0 : 1);
