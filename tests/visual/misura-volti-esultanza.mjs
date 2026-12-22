#!/usr/bin/env node
/* [giro highlights credibili] SONDA (non guardiano): volti nell'esultanza dopo il gol, da vicino. Segnalazione PO «volti ustionati
   nell'esultanza». Gol decisivo forzato con esultanza corale (come esultanza-651), corpi accesi, ora congelata (CPM_TOD=day|dusk|night),
   schermo 412x915 a densita' da telefono (CPM_DSF, default 2.6). Un fotogramma ogni 0,7 s di scena in out/volti-esultanza/.
   Uso: CPM_TOD=night node misura-volti-esultanza.mjs (CPM_PICKS=run_to_crowd,badge_tap · CPM_FLAG=interruttori) */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
import fs from 'node:fs';
const TOD = process.env.CPM_TOD || 'night'; const OUT = process.env.CPM_OUT || 'out/volti-esultanza'; fs.mkdirSync(OUT, { recursive: true });
const CASI = (process.env.CPM_PICKS || 'run_to_crowd,badge_tap').split(',');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: +(process.env.CPM_DSF || 2.6) });
const page = await ctx.newPage(); await installCdnRoutes(page);
await page.addInitScript(([tod, f]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_TOD = tod; window.__CPM_G637W = {}; window.__CPM_G651W = {};
  (f || '').split(',').forEach(k => { if (k) window[k] = 1; }); }, [TOD, process.env.CPM_FLAG || '']);
const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 140)));
await openMatch(page, port, { name: 'Volti' + TOD }); await sleep(1400);
await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 60000 }).catch(() => {});
const gi = await page.evaluate(() => { const S = window.__CPM_SITS || []; for (let i = 0; i < S.length; i++) { const s = S[i]; if (s && s.actions && s.actions[0] && s.actions[0].rew === 'goal' && !s.def) return i; } return -1; });
await page.evaluate(() => { const g = window.goalContext; window.goalContext = c => { const r = g(c); return r && r.tier !== 'OWN_GOAL' ? { ...r, heat: 3, tier: 'MATCH_WINNER' } : r; };
  const o = window.pickCelebration; window.pickCelebration = (c, opt) => { const id = window.__G651_PICK; return (id && (window.CELEBRATIONS || []).find(y => y.id === id)) || o(c, opt); }; });
for (const pick of CASI) {
  await page.evaluate(([g, p]) => { window.__CPM_G637W = {}; window.__CPM_G651W = {}; window.__CPM_G2112 = {}; window.__G651_PICK = p; window.__CPM_CELEB = null; window.__CPM_CELDONE84 = 0; window.__CPM_FORCED_MODE = true; window.__CPM_FORCE_SIT(g, true); }, [gi, pick]);
  await sleep(700);
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; try { window.__CPM_RESOLVE(0); } catch (e) {} });
  let i = 0; const t0 = Date.now();
  while (Date.now() - t0 < 240000) {
    const st = await page.evaluate(() => ({ t: window.__CPM_G651W && window.__CPM_G651W.e ? window.__CPM_G651W.e.t : -1, fine: window.__CPM_CELDONE84 === 1 }));
    if (st.t >= i * 0.7 + 0.3) { await page.screenshot({ path: `${OUT}/${TOD}-${pick}-${String(i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 85 }); i++; }
    if (st.fine) break; await sleep(60);
  }
  console.log(pick, 'fotogrammi', i, 'G2112', JSON.stringify(await page.evaluate(() => window.__CPM_G2112)), 'G651', JSON.stringify(await page.evaluate(() => { const e = window.__CPM_G651W.e; return e ? { n: e.n, occ: e.n2 ? +((e.occ | 0) / e.n2).toFixed(2) : null } : null; })));
}
console.log('errori', errors.length, errors[0] || '');
await Promise.race([b.close(), sleep(5000)]); srv.close();
