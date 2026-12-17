#!/usr/bin/env node
/* [voce nuova: festa composta, collaudo PO 10/12] GUARDIANO della premiazione di squadra (corpi 3D accesi).
   Misura sui compagni, nel riferimento del proprio corpo (mani, polpacci, piedi, testa, bacino):
     A · attesa della consegna (beat captain): escursione mediana delle ossa in 3,2 s — prima l'attesa `idle` (ginocchia piegate,
         peso che si sposta) dava ~0,28; deve restare sotto 0,08;
     B · alzata (beat lift) a posa raggiunta: escursione mediana — prima la clip si rilasciava e si ri-armava ogni ~2 s; sotto 0,05;
     C · saltello del corpo (quota della radice): prima 0,076; sotto 0,02.
   Verde + rosso (window.__CPM_NO_FESTA_COMPOSTA = festa di prima, deve uscire rossa). Uscita 0 solo se il verde passa e il rosso no. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
  await page.addInitScript((r) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CER_HOLD = true; if (r) window.__CPM_NO_FESTA_COMPOSTA = true; }, rosso);
  await openMatch(page, port); await sleep(3000);
  await page.evaluate(() => window.__CPM_FORCE_CEREMONY({ name: 'COPPA NAZIONALE', kind: 'cup' }));
  await page.waitForFunction(() => window.__CPM_CER425 && window.__CPM_CER425.beatsD, null, { timeout: 60000 });
  const out = {};
  for (const [k, T, attesa] of [['A', 4.5, 2500], ['B', 10.5, 5000]]) {
    /* [giro 1050 PO-1253] si aspetta il TEMPO DI SCENA (attesa/1000 s dopo T, orologio __CPM_CERT1050), non la parete: sul runner
       conteso 5 s veri non portavano alla posa dell'alzata (verde 0,107 in CI; riprodotto con la CPU rallentata x14: 0,313). */
    await page.evaluate(t => { window.__CPM_CERT_SET = t; }, T); await sleep(300);
    { const t0 = Date.now(); while (Date.now() - t0 < 120000) { const c = await page.evaluate(() => window.__CPM_CERT1050 ? window.__CPM_CERT1050() : null); if (c == null) { await sleep(attesa); break; } if (c >= T + attesa / 1000) break; await sleep(250); } }
    const S = []; for (let i = 0; i < 8; i++) { S.push(await page.evaluate(() => (window.__CPM_FESTAV ? window.__CPM_FESTAV() : []).filter(x => !x.eroe && x.x > -40 && x.x < 10))); await sleep(400); }
    const n = Math.min(...S.map(s => s.length)); const ex = []; let yb = 0;
    for (let c = 0; c < n; c++) { let m = 0; for (let q = 0; q < S[0][c].os.length; q++) { const v = S.map(s => s[c].os[q]); m = Math.max(m, Math.max(...v) - Math.min(...v)); } ex.push(m); const ys = S.map(s => s[c].y); yb = Math.max(yb, Math.max(...ys) - Math.min(...ys)); }
    ex.sort((a, c) => a - c); out[k] = { corpi: n, med: n ? ex[n >> 1] : null, salto: yb };
  }
  await page.close(); return { out, errs };
}
const V = await braccio(false), R = await braccio(true);
await b.close(); srv.close();
const giudica = o => o.A.corpi >= 6 && o.B.corpi >= 6 && o.A.med < 0.08 && o.B.med < 0.05 && Math.max(o.A.salto, o.B.salto) < 0.02;
const f = o => `attesa ${o.A.med?.toFixed(3)} · alzata ${o.B.med?.toFixed(3)} · saltello ${Math.max(o.A.salto, o.B.salto).toFixed(3)} · corpi ${o.A.corpi}/${o.B.corpi}`;
console.log('VERDE', f(V.out), V.errs.length ? 'pageerror ' + V.errs[0] : '');
console.log('ROSSO', f(R.out));
const ok = giudica(V.out) && !giudica(R.out) && !V.errs.length;
console.log(ok ? '✅ festa-composta: VERDE (e il rosso e\' rosso)' : '❌ festa-composta: ROSSO'); process.exit(ok ? 0 : 1);
