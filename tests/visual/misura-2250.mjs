// Sonda giro 2250: energia dell'eroe minuto per minuto fino al 60' e scene aperte; CPM_ROSSO=1 = __CPM_NO_G2250 (come prima). CPM_NOME = seme di partita.
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.env.CPM_ROSSO === '1', NOME = process.env.CPM_NOME || 'Validator';
const srv = await startServer(); const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const p = await ctx.newPage(); await installCdnRoutes(p);
await p.addInitScript((r) => { window.__CPM_GLB = false; localStorage.setItem('cpm-match-speed', '2'); if (r) window.__CPM_NO_G2250 = 1; }, ROSSO);
await openMatch(p, srv.address().port, { skipLoadAll: true, name: NOME }); await sleep(800);
const t0 = Date.now(), rig = []; let s30 = 0, ult = -1, scene = 0, faseP = null;
while (Date.now() - t0 < 270000) {
  const r = await p.evaluate(() => { return { min: window.__CPM_CLOCK && window.__CPM_CLOCK(), fase: window.__CPM_PHASE && window.__CPM_PHASE(), en: window.__CPM_ENERGIA2250 ? window.__CPM_ENERGIA2250() : null, ht: /recuperi un po' di fiato/.test(document.body.innerText) }; }).catch(() => ({}));
  if (r.min >= 30 && !s30) { s30 = 1; await p.evaluate(() => window.__CPM_ENERGIA2250(20)); }
  if (r.fase === 'hl_intro' && faseP !== 'hl_intro') scene++; faseP = r.fase;
  if (r.min != null && r.min !== ult) { ult = r.min; rig.push([r.min, r.en, scene, r.ht ? 'riga' : '']); }
  if (r.min >= 60) break; await sleep(500);
}
console.log((ROSSO ? 'ROSSO' : 'VERDE'), NOME, 'scene fino a', ult + "':", scene);
console.log(rig.filter(x => x[0] % 5 === 0 || (x[0] >= 44 && x[0] <= 47)).map(x => x.join(' ')).join(' | '));
await b.close(); srv.close();
