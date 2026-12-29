#!/usr/bin/env node
/* [giri 2603-2604 · PO-2830-2831, Antonio 25/12 «Cura tutte le scene 3d»] GUARDIANO delle correzioni della revisione delle scene 3D.
   Monta ogni scena da sola sul banco (?cpmtest=1, corpi accesi), telefono 384×758, pagina nuova, e legge i testimoni:
   A · aereo (Aereo1348): le luci di bordo del raccordo hanno stelo e base (__CPM_G1348.steli2603 = 46) e sul piazzale ci sono le
       quattro persone di terra (giro 2606: G.addetti2606 = 4; rosso __CPM_NO_G2606).
   B · spot (ImpegnoStage863 tipo spot): il marchio sul fondale sta nel quadro (__CPM_IMP863.logo2603[2] = mezza larghezza in NDC <= 0,95,
       misurata dopo 8 s di scena, quando la camera e' arrivata).
   C · fisioterapia (InfermeriaStage1018 tipo fisio, giro 2607 · PO-2834): il fisioterapista siede sullo sgabello accanto alla gamba e
       tiene la sacca del ghiaccio con le due mani (__CPM_INF1018.fis2607: polsi a <= 3 cm dal bersaglio, palmi verso la sacca >= 0,8,
       pelle delle mani fra 6 mm dentro e 2 cm sopra la faccia della sacca, ginocchia a >= 9 cm dall'asse dello stinco: [giro 3395] era 15, ma il giro 2836 ha avvicinato lo sgabello di 7 cm; a 9,7 cm le due stoffe si sfiorano e non si attraversano); rosso __CPM_NO_G2607.
   D · scaletta dell'aereo (giro 2608 · PO-2835): i gradini salgono verso la fusoliera (G.salita2608 > 0) e l'ala non copre mai la pianta
       della scaletta mentre l'aereo frena (G.alaDentro2608 = 0 su tutta la scena, misurata sul riquadro dei pezzi disegnati, che restano nel gruppo della scaletta: almeno 3; scaletta arrivata: scalK2608 = 1); rosso __CPM_NO_G2608.
   Uso: node scene-2603.mjs [--rosso]. Col --rosso arma __CPM_NO_G2603 e pretende di vedere il difetto (steli assenti, marchio senza
   testimone). Uscita 0 = verdetto atteso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.argv.includes('--rosso');
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OPP = { id: 'opp1029', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#ffffff', p: 66, lg: 'ita', nat: '🇮🇹' };
const CASI = [
  ['A', 'Aereo1348', { club: CLUB, opp: OPP, stadio: 'Stadio Valdora' }, 3000, () => { const G = window.__CPM_G1348; return G ? { steli: G.steli2603 || 0, luci: G.luciBlu || 0, addetti: G.addetti2606 || 0 } : null; }],
  ['B', 'ImpegnoStage863', { tipo: 'spot', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }, 8000, () => { const S = window.__CPM_IMP863; return S ? { logo: S.logo2603 || null, pronta: !!S.pronta } : null; }],
  ['C', 'InfermeriaStage1018', { tipo: 'fisio', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }, 4000, () => { const S = window.__CPM_INF1018; return S ? { pronta: !!S.pronta, clip: S.clip && S.clip.medico, fis: S.fis2607 || null } : null; }],
  /* [giro 2610] la citta' oltre il centro sportivo degli autografi: Salerno (collina alta) piu' lontana e con la foschia, Torino (pianura) com'era */
  ['E', 'AutografiStage883', { club: '@sal', avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }, 500, () => { const W = window.__CPM_CITTA2508; return W && W.scena === 'autografi' ? { pronta: true, citta: W.citta, zoom: +W.zoom.toFixed(3), foschia: W.foschia } : null; }],
  ['F', 'AutografiStage883', { club: '@juve', avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }, 500, () => { const W = window.__CPM_CITTA2508; return W && W.scena === 'autografi' ? { pronta: true, citta: W.citta, zoom: +W.zoom.toFixed(3), foschia: W.foschia } : null; }],
  /* [giro 2611] il piano scoperto del pullman della parata ha il suo pavimento */
  ['G', 'ParataBus3D', { club: '@napoli', euroWin: false, avatarId: 3, heroNum: 9 }, 500, () => { const P = window.__CPM_BUS1029; return P ? { pronta: true, ponte: window.__CPM_PONTE2611 || 0 } : null; }],
  ['D', 'Aereo1348', { club: CLUB, opp: OPP, stadio: 'Stadio Valdora' }, 7600, () => { const G = window.__CPM_G1348; return G ? { pronta: !!G.pronta, salita: G.salita2608, dentro: G.alaDentro2608 || 0, primo: G.alaPrimo2608, fot: G.alaFot2608 || 0, k: G.scalK2608, pezzi: G.pezziScal2608 } : null; }],
];
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const esiti = []; let ok = true;
for (const [k, comp, props, att, leggi] of CASI) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G2603 = 1; window.__CPM_NO_G2606 = 1; window.__CPM_NO_G2607 = 1; window.__CPM_NO_G2608 = 1; window.__CPM_NO_G2610 = 1; window.__CPM_NO_G2611 = 1; });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(([comp, props]) => { try { const C = window[comp] || eval(comp); for (const q of Object.keys(props)) if (typeof props[q] === 'string' && props[q][0] === '@') props[q] = CLUBS.find(c => c.id === props[q].slice(1)); document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(C, props)); return true; } catch (e) { return String(e && e.message || e); } }, [comp, props]);
  let m = null;
  if (mont === true) { const t0 = Date.now(); while (Date.now() - t0 < 60000) { m = await page.evaluate(leggi).catch(() => null); if (m && (k === 'A' || m.pronta)) break; await sleep(500); } await sleep(att); m = await page.evaluate(leggi).catch(() => null); }
  let v;
  if (k === 'A') v = ROSSO ? !!m && m.luci > 0 && m.steli === 0 && m.addetti === 0 : !!m && m.steli >= 40 && m.steli === m.luci && m.addetti === 4;
  else if (k === 'B') v = ROSSO ? !!m && m.pronta && !m.logo : !!m && Array.isArray(m.logo) && m.logo[2] <= 0.95;
  else if (k === 'E') v = ROSSO ? !!m && m.citta === 'Salerno' && m.zoom === 1.35 && !m.foschia : !!m && m.citta === 'Salerno' && m.zoom <= 0.95 && m.foschia >= 0.25;
  else if (k === 'F') v = ROSSO ? !!m && m.zoom === 1.35 && !m.foschia : !!m && m.zoom === 1.35 && m.foschia >= 0.25;
  else if (k === 'G') v = ROSSO ? !!m && !m.ponte : !!m && m.ponte === 1;
  else if (k === 'D') v = ROSSO ? !!m && m.salita < 0 && m.dentro > 0 : !!m && m.salita > 0 && m.dentro === 0 && m.fot > 20 && m.k === 1 && m.pezzi >= 3;
  else { const f = m && m.fis, M = f && f.mani; v = ROSSO ? !!m && m.pronta && !f && m.clip === 'idle-fermo'
    : !!M && m.clip === 'seduto-sgabello' && f.sgabello > 0.2 && f.ginocchia >= 0.09 && M.l <= 0.03 && M.r <= 0.03 && M.lpalmo >= 0.8 && M.rpalmo >= 0.8 && !!M.gap && M.gap.min >= -0.006 && M.gap.min <= 0.02 && M.gap.dentro <= 10; }
  esiti.push({ k, mont, m, v }); if (!v) ok = false; await ctx.close();
}
await b.close(); srv.close();
for (const e of esiti) console.log(e.k, e.v ? 'ok' : 'NO', JSON.stringify(e.m), e.mont === true ? '' : e.mont);
console.log(ROSSO ? (ok ? 'SCENE-2603 ROSSO VISTO (atteso)' : 'SCENE-2603 ROSSO NON VISTO') : (ok ? 'SCENE-2603 VERDE' : 'SCENE-2603 ROSSO'));
process.exit(ok ? 0 : 1);
