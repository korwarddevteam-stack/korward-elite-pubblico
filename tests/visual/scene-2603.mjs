#!/usr/bin/env node
/* [giri 2603-2604 · PO-2830-2831, Antonio 25/12 «Cura tutte le scene 3d»] GUARDIANO delle correzioni della revisione delle scene 3D.
   Monta ogni scena da sola sul banco (?cpmtest=1, corpi accesi), telefono 384×758, pagina nuova, e legge i testimoni:
   A · aereo (Aereo1348): le luci di bordo del raccordo hanno stelo e base (__CPM_G1348.steli2603 = 46) e sul piazzale ci sono le
       quattro persone di terra (giro 2606: G.addetti2606 = 4; rosso __CPM_NO_G2606).
   B · spot (ImpegnoStage863 tipo spot): il marchio sul fondale sta nel quadro (__CPM_IMP863.logo2603[2] = mezza larghezza in NDC <= 0,95,
       misurata dopo 8 s di scena, quando la camera e' arrivata).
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
];
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const esiti = []; let ok = true;
for (const [k, comp, props, att, leggi] of CASI) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G2603 = 1; window.__CPM_NO_G2606 = 1; });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(([comp, props]) => { try { const C = window[comp] || eval(comp); document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(C, props)); return true; } catch (e) { return String(e && e.message || e); } }, [comp, props]);
  let m = null;
  if (mont === true) { const t0 = Date.now(); while (Date.now() - t0 < 60000) { m = await page.evaluate(leggi).catch(() => null); if (m && (k !== 'B' || m.pronta)) break; await sleep(500); } await sleep(att); m = await page.evaluate(leggi).catch(() => null); }
  let v;
  if (k === 'A') v = ROSSO ? !!m && m.luci > 0 && m.steli === 0 && m.addetti === 0 : !!m && m.steli >= 40 && m.steli === m.luci && m.addetti === 4;
  else v = ROSSO ? !!m && m.pronta && !m.logo : !!m && Array.isArray(m.logo) && m.logo[2] <= 0.95;
  esiti.push({ k, mont, m, v }); if (!v) ok = false; await ctx.close();
}
await b.close(); srv.close();
for (const e of esiti) console.log(e.k, e.v ? 'ok' : 'NO', JSON.stringify(e.m), e.mont === true ? '' : e.mont);
console.log(ROSSO ? (ok ? 'SCENE-2603 ROSSO VISTO (atteso)' : 'SCENE-2603 ROSSO NON VISTO') : (ok ? 'SCENE-2603 VERDE' : 'SCENE-2603 ROSSO'));
process.exit(ok ? 0 : 1);
