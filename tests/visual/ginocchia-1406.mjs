#!/usr/bin/env node
/* [giro 1406 PO-1633] GUARDIANO: l'esultanza «scivolata sulle ginocchia» (knee_slide) si vede col corpo acceso.
   Misurato prima (foto a 412 px, corpi accesi, notte, gol decisivo con l'esultanza imposta): l'eroe correva e restava in piedi fermo per
   tutta l'esultanza: ginocchia a 0,52 u dal prato, nessuna scivolata (la voce non aveva clip; la quota -0,35 del corpo procedurale non
   arriva al corpo, la cui radice non scende sotto zero).
   Misura (indipendente dal codice nuovo): altezza dal prato delle due ginocchia (osso calf) e posizione della radice dell'eroe ogni 80 ms.
   VERDE: ginocchia sotto 0,15 u per almeno 8 campioni; scivolata: nei 0,6 s dopo che le ginocchia scendono sotto 0,2 u la radice avanza
   di almeno 1,2 u; rincorsa: prima di scendere l'eroe ha percorso almeno 3 u; poi si rialza (ginocchia sopra 0,4 u a fine esultanza).
   ROSSO window.__CPM_NO_G1406: ginocchia mai sotto 0,35 u. «Non giudicato» (esultanza non arrivata o meno di 20 campioni) = rosso.
   Uso: node ginocchia-1406.mjs (CPM_BRACCI=verde|rosso) */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const BR = (process.env.CPM_BRACCI || 'verde,rosso').split(',');
const why = []; const ok = (c, m) => { console.log((c ? 'ok   ' : 'NO   ') + m); if (!c) why.push(m); return c; };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'night'; window.__CPM_G651W = {}; if (r) window.__CPM_NO_G1406 = 1; }, rosso);
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 140)));
  await openMatch(page, port, { name: rosso ? 'Gin1406r' : 'Gin1406' }); await sleep(1400);
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 60000 }).catch(() => {});
  const gi = await page.evaluate(() => { const S = window.__CPM_SITS || []; for (let i = 0; i < S.length; i++) { const s = S[i]; if (s && s.actions && s.actions[0] && s.actions[0].rew === 'goal' && !s.def) return i; } return -1; });
  await page.evaluate(() => { const g = window.goalContext; window.goalContext = c => { const r = g(c); return r && r.tier !== 'OWN_GOAL' ? { ...r, heat: 3, tier: 'MATCH_WINNER' } : r; };
    const o = window.pickCelebration; window.pickCelebration = (c, opt) => (window.CELEBRATIONS || []).find(y => y.id === 'knee_slide') || o(c, opt); });
  const C = [];
  if (gi >= 0) {
    await page.evaluate(g => { window.__CPM_G651W = {}; window.__CPM_CELEB = null; window.__CPM_CELDONE84 = 0; window.__CPM_FORCED_MODE = true; window.__CPM_FORCE_SIT(g, true); }, gi);
    await sleep(700);
    await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; try { window.__CPM_RESOLVE(0); } catch (e) {} });
    const t0 = Date.now();
    while (Date.now() - t0 < 150000) {
      const st = await page.evaluate(() => { const t = window.__CPM_G651W && window.__CPM_G651W.e ? window.__CPM_G651W.e.t : -1; let k = null, x = null, z = null;
        try { const a = window.__CPM_AV1029()[0]; const v = new a.root.position.constructor(); let m = 1e9; (a.visualRoot || a.root).traverse(o => { if (o.isBone && /^calf_[lr]$/i.test(o.name)) { o.getWorldPosition(v); m = Math.min(m, v.y); } }); k = m < 1e8 ? +m.toFixed(3) : null; x = +a.root.position.x.toFixed(2); z = +a.root.position.z.toFixed(2); } catch (e) {}
        return { t, k, x, z, fine: window.__CPM_CELDONE84 === 1 }; });
      if (st.t >= 0) C.push(st);
      if (st.fine) break; await sleep(80);
    }
  }
  await page.close(); return { C, errors };
}
const out = {};
for (const br of BR) out[br] = await braccio(br === 'rosso');
await Promise.race([b.close(), sleep(5000)]); srv.close();
const leggi = C => { const k = C.filter(c => c.k != null); const giu = k.filter(c => c.k < 0.15).length; const kmin = k.length ? Math.min(...k.map(c => c.k)) : null;
  const i0 = k.findIndex(c => c.k < 0.2); let scivola = null, rincorsa = null;
  if (i0 >= 0) { const a = k[i0]; const j = k.filter(c => c.t >= a.t && c.t <= a.t + 0.6); const e = j[j.length - 1]; scivola = +Math.hypot(e.x - a.x, e.z - a.z).toFixed(2); rincorsa = +Math.hypot(a.x - k[0].x, a.z - k[0].z).toFixed(2); }
  const fineK = k.length ? k[k.length - 1].k : null; return { n: k.length, giu, kmin, scivola, rincorsa, fineK }; };
if (out.verde) { const r = leggi(out.verde.C); console.log('verde', JSON.stringify(r));
  ok(r.n >= 20, `VERDE giudicato: ${r.n} campioni`);
  ok(r.giu >= 8, `VERDE ginocchia a terra: ${r.giu} campioni sotto 0,15 u (min ${r.kmin})`);
  ok(r.scivola != null && r.scivola >= 1.2, `VERDE scivolata: ${r.scivola} u nei 0,6 s dopo la caduta (>= 1,2)`);
  ok(r.rincorsa != null && r.rincorsa >= 3, `VERDE rincorsa: ${r.rincorsa} u prima di cadere (>= 3)`);
  ok(r.fineK != null && r.fineK > 0.4, `VERDE si rialza: ginocchia a ${r.fineK} u a fine esultanza (> 0,4)`);
  ok(!out.verde.errors.length, `VERDE pageerror ${out.verde.errors.length}${out.verde.errors.length ? ': ' + out.verde.errors[0] : ''}`); }
if (out.rosso) { const r = leggi(out.rosso.C); console.log('rosso', JSON.stringify(r));
  ok(r.n >= 20 && r.kmin != null && r.kmin >= 0.35, `ROSSO cade: ginocchia mai sotto 0,35 u (min ${r.kmin}) su ${r.n} campioni`); }
const tutti = BR.includes('verde') && BR.includes('rosso');
console.log(why.length ? '\n❌ GINOCCHIA-1406: FALLITO' : '\n✅ GINOCCHIA-1406: verde e rosso come attesi');
console.log(`BRACCI ${BR.join('+')} · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}${tutti ? '' : ' · corsa PARZIALE: non vale come verdetto'}`);
process.exit(tutti && !why.length ? 0 : 1);
