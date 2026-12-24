#!/usr/bin/env node
/* [giro 1411 PO-1638] GUARDIANO: nell'esito eroe e portiere non finiscono uno dentro l'altro.
   Misurato prima (corpi accesi, gi0 «1 contro 1» parato): dopo il tiro l'eroe continuava la corsa e si fermava a 0,62 u dal portiere
   (soglia generale del giro 96a D5), coi due corpi compenetrati per tutta la presa (7 campioni di fila a 0,62).
   Misura (indipendente dal codice nuovo): ogni ~80 ms le radici DISEGNATE di eroe e portiere (__CPM_GLBPOSE675 + __CPM_AV1029), distanza in pianta.
   VERDE, su ogni scena: nell'esito, da quando il portiere suona un gesto, la distanza minima e' >= 1,05 u.
   ROSSO window.__CPM_NO_G1411: su almeno 1 scena la distanza minima scende sotto 0,8 u. «Non giudicato» (nessun campione) = rosso.
   Uso: node corpi-portiere-1411.mjs (CPM_BRACCI=verde|rosso, CPM_GI=0,10) */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const BR = (process.env.CPM_BRACCI || 'verde,rosso').split(','); const GIS = (process.env.CPM_GI || '0,10').split(',').map(Number);
const why = []; const ok = (c, m) => { console.log((c ? 'ok   ' : 'NO   ') + m); if (!c) why.push(m); return c; };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const prepara = async p => { await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day'; window.__CPM_FORCE_INTRO = 1; window.__CPM_NO_ESIT2112 = 1; /* giro 1325: il timer di scelta e' di parete, sul runner lento scade prima della sonda (ActionTimeout) */ if (r) window.__CPM_NO_G1411 = 1; }, rosso); };
  const ap = await apriPartita780(b, port, { name: rosso ? 'Corpi1411r' : 'Corpi1411' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  const page = ap.page; const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 140)));
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
  const R = [];
  for (const gi of GIS) {
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    await page.waitForFunction(() => window.__CPM_PHASE() === 'hl_intro', null, { timeout: 40000 }).catch(() => {});
    await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, gi, { timeout: 60000 }).catch(() => {});
    await sleep(600);
    await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved'; window.__CPM_RESOLVE(0); });
    const S = []; const t0 = Date.now();
    while (Date.now() - t0 < 90000) {/* giro 1325: si aspetta la FINE della scena (fase playing), il tetto di parete e solo una sicurezza: a 14 s la scena lenta veniva tagliata col pallone ancora in volo */
      const s = await page.evaluate(() => { try { const P = window.__CPM_GLBPOSE675(); const A = window.__CPM_AV1029(); const g = A[P.gk.i], e = A[P.eroe.i];
        return { ph: window.__CPM_PHASE(), d: +Math.hypot(g.root.position.x - e.root.position.x, g.root.position.z - e.root.position.z).toFixed(2), gg: g._gName || '', kind: (window.__CPM_TIMELINE() || []).filter(x => x.type === 'ActionResolved').slice(-1).map(x => x.key)[0] }; } catch (e) { return null; } });
      if (s) S.push(s); if (s && s.ph === 'playing' && S.length > 5) break; await sleep(80);
    }
    const res = S.filter(s => s.ph === 'hl_result'); const i0 = res.findIndex(s => s.gg); const dopo = i0 >= 0 ? res.slice(i0) : [];
    R.push({ gi, n: dopo.length, kind: res.length ? res[res.length - 1].kind : null, min: dopo.length ? Math.min(...dopo.map(s => s.d)) : null, sotto1: dopo.filter(s => s.d < 1).length });
  }
  await page.close(); return { R, errors };
}
const out = {};
for (const br of BR) out[br] = await braccio(br === 'rosso');
await Promise.race([b.close(), sleep(5000)]); srv.close();
if (out.verde) { for (const r of out.verde.R) { console.log('verde', JSON.stringify(r));
    ok(r.n >= 10, `VERDE gi${r.gi} giudicato: ${r.n} campioni col portiere nel gesto, esito ${r.kind}`);
    ok(r.min != null && r.min >= 1.05, `VERDE gi${r.gi} distanza minima eroe-portiere ${r.min} u (>= 1,05)`); }
  ok(!out.verde.errors.length, `VERDE pageerror ${out.verde.errors.length}`); }
if (out.rosso) { let cade = 0; for (const r of out.rosso.R) { console.log('rosso', JSON.stringify(r)); if (r.n >= 10 && r.min < 0.8) cade++; }
  ok(cade >= 1, `ROSSO cade: ${cade} scene su ${out.rosso.R.length} con eroe e portiere sotto 0,8 u (>= 1)`); }
const tutti = BR.includes('verde') && BR.includes('rosso');
console.log(why.length ? '\n❌ CORPI-PORTIERE-1411: FALLITO' : '\n✅ CORPI-PORTIERE-1411: verde e rosso come attesi');
console.log(`BRACCI ${BR.join('+')} · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}${tutti ? '' : ' · corsa PARZIALE: non vale come verdetto'}`);
process.exit(tutti && !why.length ? 0 : 1);
