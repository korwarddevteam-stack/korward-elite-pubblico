#!/usr/bin/env node
/* [giro hl-credibili 21/12, numero dal treno · Antonio 21/12 «credibilita' degli highlights e scene 3D»] GUARDIANO abbraccio-2112 —
   `npm run abbraccio-2112`. Corpi accesi, 412x915, notte. Due gol decisivi forzati con esultanza corale (run_to_crowd, badge_tap).
   Difetto (misurato con misura-volti-esultanza): i compagni del coro si fermavano a 2,6 u dal marcatore a braccia tese in avanti.
   VERDE: per ogni esultanza almeno 20 fotogrammi con due compagni entro 0,7 u dal marcatore (testimone __CPM_G2112.v2) e almeno 20 con
     due abbracci IK attivi (f2), nessun compagno sotto 0,4 u (dmin: corpi uno dentro l'altro), compagno sulla linea camera-eroe <= 0,30
     (testimone del 651), nessun errore di pagina.
   ROSSO window.__CPM_NO_G2112A (abbraccio di prima): v2 <= 5 su entrambe. «Non giudicato» = rosso. Braccio e motivo stampati per ultimi.
   Uso: node abbraccio-2112.mjs (CPM_BRACCI=verde|rosso · CPM_FOTO=1: fotogrammi in docs/sviluppo/giro-hl2112/) */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep, ROOT } = await import('./lib/harness.mjs');
import fs from 'node:fs'; import path from 'node:path';
const BR = (process.env.CPM_BRACCI || 'verde,rosso').split(','); const CASI = ['run_to_crowd', 'badge_tap'];
const FOTO = process.env.CPM_FOTO ? path.join(ROOT, 'docs', 'sviluppo', 'giro-hl2112') : null; if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const why = []; const ok = (c, m) => { console.log((c ? 'ok   ' : 'NO   ') + m); if (!c) why.push(m); return c; };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'night'; window.__CPM_G637W = {}; window.__CPM_G651W = {}; if (r) window.__CPM_NO_G2112A = 1; }, rosso);
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 140)));
  await openMatch(page, port, { name: rosso ? 'Abbr2112r' : 'Abbr2112' }); await sleep(1400);
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 60000 }).catch(() => {});
  const gi = await page.evaluate(() => { const S = window.__CPM_SITS || []; for (let i = 0; i < S.length; i++) { const s = S[i]; if (s && s.actions && s.actions[0] && s.actions[0].rew === 'goal' && !s.def) return i; } return -1; });
  await page.evaluate(() => { const g = window.goalContext; window.goalContext = c => { const r = g(c); return r && r.tier !== 'OWN_GOAL' ? { ...r, heat: 3, tier: 'MATCH_WINNER' } : r; };
    const o = window.pickCelebration; window.pickCelebration = (c, opt) => { const id = window.__G2112_PICK; return (id && (window.CELEBRATIONS || []).find(y => y.id === id)) || o(c, opt); }; });
  const ris = [];
  for (const pick of CASI) {
    if (gi < 0) break;
    await page.evaluate(([g, p]) => { window.__CPM_G637W = {}; window.__CPM_G651W = {}; window.__CPM_G2112 = {}; window.__G2112_PICK = p; window.__CPM_CELEB = null; window.__CPM_CELDONE84 = 0; window.__CPM_FORCED_MODE = true; window.__CPM_FORCE_SIT(g, true); }, [gi, pick]);
    await sleep(700);
    await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; try { window.__CPM_RESOLVE(0); } catch (e) {} });
    let i = 0; const t0 = Date.now();
    while (Date.now() - t0 < 200000) {
      const st = await page.evaluate(() => ({ t: window.__CPM_G651W && window.__CPM_G651W.e ? window.__CPM_G651W.e.t : -1, fine: window.__CPM_CELDONE84 === 1 }));
      if (FOTO && st.t >= 4.2 + i * 0.8 && i < 3) { await page.screenshot({ path: path.join(FOTO, `${rosso ? 'prima' : 'dopo'}-${pick}-${i}.jpg`), type: 'jpeg', quality: 80 }); i++; }
      if (st.fine) break; await sleep(80);
    }
    const W = await page.evaluate(() => { const g = window.__CPM_G2112 || {}, e = window.__CPM_G651W.e; return { v2: g.v2 | 0, f2: g.f2 | 0, f: g.f | 0, dmin: g.dmin == null ? null : +g.dmin.toFixed(2), occ: e && e.n2 ? +((e.occ | 0) / e.n2).toFixed(2) : null, fine: window.__CPM_CELDONE84 === 1 }; });
    ris.push({ pick, ...W }); console.log(`  ${rosso ? 'rosso' : 'verde'} ${pick} ${JSON.stringify(W)}`);
  }
  await page.close(); return { ris, errors };
}
const out = {};
for (const br of BR) { const rosso = br === 'rosso'; console.log(`\n── ${rosso ? 'ROSSO __CPM_NO_G2112A' : 'VERDE'} ──`); out[br] = await braccio(rosso); }
await Promise.race([b.close(), sleep(5000)]); srv.close(); console.log('');
if (out.verde) { const v = out.verde.ris;
  ok(v.length === 2 && v.every(r => r.fine && r.f > 0), `VERDE giudicato: ${v.map(r => `${r.pick} fine ${r.fine} fotogrammi ${r.f}`).join(' · ')}`);
  ok(v.length === 2 && v.every(r => r.v2 >= 20 && r.f2 >= 20), `VERDE abbraccio stretto: due compagni entro 0,7 u ${v.map(r => r.v2).join(', ')} · due abbracci IK ${v.map(r => r.f2).join(', ')} (>= 20)`);
  ok(v.length === 2 && v.every(r => r.dmin != null && r.dmin >= 0.4), `VERDE nessun corpo dentro il marcatore: distanza minima ${v.map(r => r.dmin).join(', ')} (>= 0,4)`);
  ok(v.length === 2 && v.every(r => r.occ != null && r.occ <= 0.30), `VERDE compagno davanti all'eroe: ${v.map(r => r.occ).join(', ')} (<= 0,30)`);
  ok(!out.verde.errors.length, `VERDE pageerror ${out.verde.errors.length}${out.verde.errors.length ? ': ' + out.verde.errors[0] : ''}`); }
if (out.rosso) { const r = out.rosso.ris;
  ok(r.length === 2 && r.every(x => x.fine && x.f > 0 && x.v2 <= 5), `ROSSO cade: due compagni entro 0,7 u ${r.map(x => x.v2).join(', ')} (<= 5) su ${r.map(x => x.f).join(', ')} fotogrammi`); }
const tutti = BR.includes('verde') && BR.includes('rosso');
console.log(why.length ? '\n❌ ABBRACCIO-2112: FALLITO' : '\n✅ ABBRACCIO-2112: verde e rosso come attesi');
console.log(`BRACCI ${BR.join('+')} · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}${tutti ? '' : ' · corsa PARZIALE: non vale come verdetto'}`);
process.exit(tutti && !why.length ? 0 : 1);
