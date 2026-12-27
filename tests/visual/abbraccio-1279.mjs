#!/usr/bin/env node
/* [giro 1279 PO-1506] GUARDIANO abbraccio-1279 — `npm run abbraccio-1279`. Corpi accesi, 412x915, notte. Stesse due esultanze corali
   di abbraccio-2112 (run_to_crowd, badge_tap), gol decisivo forzato.
   Difetto (foto a 412 px): il marcatore alza le braccia al cielo e la destra di chi lo abbraccia va sulla sua scapola, dove parte il
   braccio alzato: avambraccio dentro il suo braccio. Testimone __CPM_G1279: distanza minima fra mano / meta' avambraccio di chi
   abbraccia e le ossa delle braccia del marcatore (dentro = sotto 0,12 u), e fotogrammi con le mani abbassate (bs).
   Misurato: con le braccia del marcatore sopra la testa, braccia «dentro» 75% e 96% dei fotogrammi (rosso), 0% e 13,5% (verde); su tutta
   l'esultanza 76%/91% contro 24%/24%. Il residuo verde sta nei fotogrammi a braccia BASSE (abbraccio del giro 2112 com'era: l'avambraccio
   che cinge passa sul suo braccio lungo il fianco), dichiarato, non curato qui.
   VERDE: mani abbassate attive (bs >= 10), braccia dentro a braccia alzate (qsu) <= 0,20 e su tutta l'esultanza (q) <= 0,35.
   ROSSO window.__CPM_NO_G1279 (abbraccio di prima): qsu >= 0,50 su entrambe. «Non giudicato» = rosso.
   Uso: node abbraccio-1279.mjs (CPM_BRACCI=verde|rosso) */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep, ROOT } = await import('./lib/harness.mjs');
import fs from 'node:fs'; import path from 'node:path';
const BR = (process.env.CPM_BRACCI || 'verde,rosso').split(','); const CASI = ['run_to_crowd', 'badge_tap'];
const FOTO = process.env.CPM_FOTO || null; if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const why = []; const ok = (c, m) => { console.log((c ? 'ok   ' : 'NO   ') + m); if (!c) why.push(m); return c; };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'night'; window.__CPM_G637W = {}; window.__CPM_G651W = {}; if (r) { window.__CPM_NO_G1279 = 1; window.__CPM_NO_G2676 = 1; window.__CPM_NO_G2679 = 1; window.__CPM_NO_G2981 = 1; window.__CPM_NO_G3153 = 1; } }, rosso);/* [giro 3153] e chi abbraccia ora scansa le braccia del marcatore (_scansa3153): il difetto torna solo spegnendolo *//* [giro 2679] nel coro l'eroe ora alza un pugno solo (pugni577) e non le due braccia: il difetto delle braccia dentro a braccia alzate torna solo col coro di prima *//* [giro 2676] chi sta di fianco all'eroe ora gli passa il braccio dietro la schiena (_cingi2676) e non entra piu' nell'abbraccio petto contro petto: il difetto di prima si riproduce solo spegnendo anche quello */
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 140)));
  await openMatch(page, port, { name: rosso ? 'Abbr1279r' : 'Abbr1279' }); await sleep(1400);
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 60000 }).catch(() => {});
  const gi = await page.evaluate(() => { const S = window.__CPM_SITS || []; for (let i = 0; i < S.length; i++) { const s = S[i]; if (s && s.actions && s.actions[0] && s.actions[0].rew === 'goal' && !s.def) return i; } return -1; });
  await page.evaluate(() => { const g = window.goalContext; window.goalContext = c => { const r = g(c); return r && r.tier !== 'OWN_GOAL' ? { ...r, heat: 3, tier: 'MATCH_WINNER' } : r; };
    const o = window.pickCelebration; window.pickCelebration = (c, opt) => { const id = window.__G2112_PICK; return (id && (window.CELEBRATIONS || []).find(y => y.id === id)) || o(c, opt); }; });
  const ris = [];
  for (const pick of CASI) {
    if (gi < 0) break;
    await page.evaluate(([g, p]) => { window.__CPM_G637W = {}; window.__CPM_G651W = {}; window.__CPM_G2112 = {}; window.__CPM_G1279 = {}; window.__G2112_PICK = p; window.__CPM_CELEB = null; window.__CPM_CELDONE84 = 0; window.__CPM_FORCED_MODE = true; window.__CPM_FORCE_SIT(g, true); }, [gi, pick]);
    await sleep(700);
    await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; try { window.__CPM_RESOLVE(0); } catch (e) {} });
    let i = 0; const t0 = Date.now();
    while (Date.now() - t0 < 200000) {
      const st = await page.evaluate(() => ({ t: window.__CPM_G651W && window.__CPM_G651W.e ? window.__CPM_G651W.e.t : -1, fine: window.__CPM_CELDONE84 === 1 }));
      if (FOTO && st.t >= 4.2 + i * 0.8 && i < 3) { await page.screenshot({ path: path.join(FOTO, `${rosso ? 'prima' : 'dopo'}-1279-${pick}-${i}.jpg`), type: 'jpeg', quality: 80 }); i++; }
      if (st.fine) break; await sleep(80);
    }
    const W = await page.evaluate(() => { const g = window.__CPM_G1279 || {}; return { n: g.n | 0, bs: g.bs | 0, dentro: g.dentro | 0, q: g.n ? +((g.dentro | 0) / g.n).toFixed(3) : null, dmin: g.dmin == null ? null : g.dmin, k: g.k || null, nsu: g.nsu | 0, dsu: g.dsu | 0, qsu: g.nsu ? +((g.dsu | 0) / g.nsu).toFixed(3) : null, fine: window.__CPM_CELDONE84 === 1 }; });
    ris.push({ pick, ...W }); console.log(`  ${rosso ? 'rosso' : 'verde'} ${pick} ${JSON.stringify(W)}`);
  }
  await page.close(); return { ris, errors };
}
const out = {};
for (const br of BR) { const rosso = br === 'rosso'; console.log(`\n── ${rosso ? 'ROSSO __CPM_NO_G1279' : 'VERDE'} ──`); out[br] = await braccio(rosso); }
await Promise.race([b.close(), sleep(5000)]); srv.close(); console.log('');
if (out.verde) { const v = out.verde.ris;
  ok(v.length === 2 && v.every(r => r.fine && r.n >= 20 && (r.nsu >= 10 || r.pick === 'run_to_crowd'))/* [giro 2981] qui il marcatore urla coi pugni raccolti: non alza piu' le braccia */, `VERDE giudicato: ${v.map(r => `${r.pick} fine ${r.fine} fotogrammi ${r.n} a braccia alzate ${r.nsu}`).join(' · ')}`);
  ok(v.length === 2 && v.every(r => r.bs >= 10 || r.nsu === 0), `VERDE mani abbassate attive: ${v.map(r => r.bs).join(', ')} (>= 10)`);
  ok(v.length === 2 && v.every(r => (r.nsu === 0 || (r.qsu != null && r.qsu <= 0.20)) && r.q <= 0.35), `VERDE braccia dentro le braccia del marcatore: alzate ${v.map(r => r.qsu).join(', ')} (<= 0,20) · tutta l'esultanza ${v.map(r => r.q).join(', ')} (<= 0,35)`);
  ok(!out.verde.errors.length, `VERDE pageerror ${out.verde.errors.length}${out.verde.errors.length ? ': ' + out.verde.errors[0] : ''}`); }
if (out.rosso) { const r = out.rosso.ris;
  ok(r.length === 2 && r.every(x => x.fine && x.nsu >= 10 && x.qsu >= 0.5), `ROSSO cade: braccia dentro a braccia alzate ${r.map(x => x.qsu).join(', ')} (>= 0,50) su ${r.map(x => x.nsu).join(', ')} fotogrammi`); }
const tutti = BR.includes('verde') && BR.includes('rosso');
console.log(why.length ? '\n❌ ABBRACCIO-1279: FALLITO' : '\n✅ ABBRACCIO-1279: verde e rosso come attesi');
console.log(`BRACCI ${BR.join('+')} · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}${tutti ? '' : ' · corsa PARZIALE: non vale come verdetto'}`);
process.exit(tutti && !why.length ? 0 : 1);
