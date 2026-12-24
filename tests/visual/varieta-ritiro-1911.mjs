#!/usr/bin/env node
/* [giro 1911 · PO-2138] SONDA (non guardiano): VARIETA' DEL RITIRO fra le stagioni. Per lo stesso club elenca localita', clima e paesaggio
   di 20 stagioni (ritiroPlan + _paes1911), poi apre il ritiro vero nelle stagioni CPM_STAG (default 2,3,4,5) e scrive per ciascuna: ora,
   paesaggio, scene del racconto, e due foto (prima pagina e foto di squadra) in /tmp/v1911/<TAG>-s<n>-<k>.png. CPM_ROSSO=1 = __CPM_NO_G1911. */
import fs from 'node:fs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta, clicca, SAVE489 } from './misura-489.mjs';
const OUT = '/tmp/v1911/'; fs.mkdirSync(OUT, { recursive: true });
const TAG = process.env.TAG || 'v', STAG = (process.env.CPM_STAG || '2,3,4,5').split(',').map(Number), ROSSO = !!process.env.CPM_ROSSO;
const srv = await startServer(); const b = await launchBrowser(); const port = srv.address().port;
const save = (sn) => { const s = JSON.parse(JSON.stringify(SAVE489)); const p = s.player; for (const k of ['season', 'mercatoSeen', 'presidentModalSeason', 'jerseyNumSeason', 'presentSeason', 'drawSeen']) p[k] = sn; p.contract.expiresAtSeason = sn + 3; return s; };
{ const { ctx, page } = await apriRitiro(b, port, {}, { viewport: { width: 384, height: 758 } });
  const L = await page.evaluate((c) => { const o = []; for (let sn = 1; sn <= 20; sn++) { const pl = ritiroPlan({ season: sn, club: c }); const h=Math.abs(hashStr(c.id+'|r518|'+sn));o.push(`${sn}:${pl.loc.n}(${pl.loc.clima})=${_paes1911(pl)} · ${sceneRitiro518(['arrivo','staff','vita','amichevole','gerarchie','amichevole','amichevole','foto','risposta'],_g1911()?_mix32(h):h,pl.events).join(',')}`); } return o; }, SAVE489.player.club);
  console.log(L.join('\n')); await ctx.close(); }
for (const sn of STAG) {
  const { ctx, page } = await apriRitiro(b, port, { __CPM_GLB: true, ...(ROSSO ? { __CPM_NO_G1911: true } : {}) }, { viewport: { width: 384, height: 758 } }, save(sn));
  const s = await attendiPronta(page); await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return !v || v.rivelate >= v.velate; }, null, { timeout: 30000 }).catch(() => {});
  const sc = []; let k = 0;
  for (let i = 0; i < 14; i++) { await sleep(1800); const x = await page.evaluate(() => (window.__CPM_R518 || {}).scena || null); if (x && sc[sc.length - 1] !== x) { sc.push(x); if (k < 2 && (sc.length === 1 || x === 'foto')) await page.screenshot({ path: `${OUT}${TAG}-s${sn}-${k++}.png` }); }
    const prima = x; if (!(await clicca(page, '^Avanti'))) break; await page.waitForFunction(p => ((window.__CPM_R518 || {}).scena || null) !== p, prima, { timeout: 5000 }).catch(() => {}); }
  console.log(`stagione ${sn}: ora ${s && s.ora} · paesaggio ${s && s.paes1911} · scene ${sc.join(' > ')}`); await ctx.close();
}
await b.close(); srv.close();
