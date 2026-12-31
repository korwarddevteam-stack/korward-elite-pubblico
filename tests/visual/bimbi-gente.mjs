#!/usr/bin/env node
/* SONDA (non guardiano): fotografie a tempo fermo dei bambini nelle scene StaffStage2576. node bimbi-gente.mjs <etichetta> "accademia.1@6,10;campetto.0@4,20" [bandiere,...]  (tipo.livello, secondi di scena) */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs'; import fs from 'node:fs';
const [, , eti, cosa, fl] = process.argv, OUT = 'out/bimbi-gente/'; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), b = await launchBrowser();
for (const x of cosa.split(';')) { const [k, tt] = x.split('@'), [tipo, liv, variante] = k.split('.');
  const p = await (await b.newContext({ viewport: { width: 480, height: 854 }, deviceScaleFactor: 2 })).newPage(); await installCdnRoutes(p); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && /3460/.test(m.text()) && console.log(m.text()));
  await p.addInitScript(f => { Object.assign(window, { __CPM_GLB: true, __CPM_TIENI1095: 1, __CPM_TETTO1050: 90000, __CPM_S2576_T: 0 }); for (const k of f) window[k] = 1; }, (fl || '').split(',').filter(Boolean));
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  await p.evaluate(P => { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); const C = CLUBS.filter(c => c.lg === CLUBS[0].lg), club = { ...C[0], c: '#b3202c', c2: '#f5d060' };
    ReactDOM.createRoot(el).render(React.createElement(StaffStage2576, { tipo: P.tipo, liv: P.liv, variante: P.variante, avatarId: 3, club, nome: 'Marco Ferrante', heroNum: 9, val: { insegna: 'Accademia', inv: { amt: 200000, gain: 58400 } } })); }, { tipo, liv: +(liv || 1), variante: +(variante || 0) });
  await p.waitForFunction(() => { const v = window.__CPM_VELO1029, s = window.__CPM_S2576; return s && s.pronta && v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 60000 }).catch(() => console.log('non pronta', k)); await sleep(400);
  for (const t of tt.split(',')) { await p.evaluate(t => { window.__CPM_S2576_T = t; }, +t); await sleep(1300); await p.screenshot({ path: `${OUT}${k}-${t}-${eti}.jpg`, quality: 92, type: 'jpeg' }); } await p.context().close(); console.log(k, 'ok'); }
await b.close(); srv.close();
