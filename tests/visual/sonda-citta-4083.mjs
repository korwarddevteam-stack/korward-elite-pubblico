#!/usr/bin/env node
/* [giro 4083] SONDA (non guardiano): foto delle scene con la citta' (parata, pullman, autografi) come le vede il telefono, corpi accesi.
   CPM_CLUBS=sal,roma · CPM_SCENE=parata,pullman · CPM_TOD=day|dusk|night · CPM_USCITA=cartella · CPM_T=secondi fra le foto,... */
import fs from 'node:fs'; import path from 'node:path';
process.env.CPM_CHROME ||= '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const E = process.env, OUT = E.CPM_USCITA || '/tmp/cens/citta'; fs.mkdirSync(OUT, { recursive: true });
const SCENE = { parata: ['ParataBus3D', 'club'], pullman: ['Pullman1020', 'opp'], autografi: ['AutografiStage883', 'club'], aereo: ['Aereo1348', 'opp'] };
const srv = await startServer(), b = await launchBrowser(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
const [W, H] = (E.CPM_VP || '412x915').split('x').map(Number);
for (const id of (E.CPM_CLUBS || 'sal').split(',')) for (const sc of (E.CPM_SCENE || 'parata').split(',')) {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: +(E.CPM_DSF || 1.5), isMobile: true, hasTouch: true }), page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = true; if (o.tod) window.__CPM_TOD = o.tod; for (const f of o.no) window[f] = 1; }, { tod: E.CPM_TOD || '', no: (E.CPM_NO || '').split(',').filter(Boolean) });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(400);
  const [comp, chi] = SCENE[sc];
  await page.evaluate(({ comp, chi, id }) => { document.getElementById('root').style.display = 'none';
    const club = eval('CLUBS').find(c => c.id === id), altro = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
    const props = chi === 'opp' ? { club: altro, opp: club, stadio: 'Stadio' } : { club, avatarId: 3, heroNum: 9, euroWin: false };
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(eval(comp), props)); }, { comp, chi, id });
  await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return !!document.querySelector('canvas') && (!v || v.rivelate >= v.velate); }, null, { timeout: 90000 }).catch(() => {});
  let t0 = 0; for (const t of (E.CPM_T || '4,10,18').split(',').map(Number)) { await sleep((t - t0) * 1000); t0 = t; const f = path.join(OUT, `${id}-${sc}-${E.CPM_TOD || 'auto'}-${t}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 88, timeout: 90000 }); }
  console.log(id, sc, pe.length ? 'ERRORI ' + pe.join(' | ') : 'ok'); await ctx.close();
}
await b.close(); srv.close();
