// [giro 1720 PO-1947] «Il retropassaggio va indietro, rasoterra». Ogni azione dal nome «retropassaggio» (riuscita: si ripete la scena finche' esce riuscita, fino a 5 volte)
// deve servire un compagno DIETRO il pallone con l'arco basso (rasoterra fino a 16 u, poi fino a 0,9 u): prima passava dalla regola «il passaggio va sempre in avanti»
// e partiva in avanti con l'arco alto di base (gi40 «Retropassaggio sicuro» 2,4 u avanti, 1,80 u d'arco).
// Verde: tutti i retropassaggi misurati vanno indietro di almeno 3 u con l'arco sotto 0,95 u (almeno 4 misurati).
// Rosso (CPM_ROSSO=1 → __CPM_NO_G1720): almeno meta' in avanti o con l'arco sopra 1 u.
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 360, height: 260 } }); await installCdnRoutes(page); if (process.env.DBG) { page.on('pageerror', e => console.log('PE', String(e).slice(0, 300))); page.on('console', m => { if (/error|warn/i.test(m.type())) console.log('CON', m.text().slice(0, 300)); }); }
await page.addInitScript(r => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1720 = 1; }, ROSSO);
await openMatch(page, srv.address().port); await sleep(800);
const casi = await page.evaluate(() => { const R = []; (window.__CPM_SITS || []).forEach((s, g) => (s.actions || []).forEach((a, k) => { const l = String(a.label || a.l || ''); if (/retropass/i.test(l) && !/intercett/i.test(l) && k < 3) R.push([g, k, l]); })); return R; });
const R = [];
for (const [gi, k, lbl] of casi) {
  for (let t = 0; t < 5; t++) {
    if (!await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi)) break;
    await sleep(240); await page.evaluate(() => { window.__CPM_DISPATCH = null; window.__CPM_G1720S = null; });
    if (!await page.evaluate(kk => window.__CPM_RESOLVE(kk), k)) continue;
    let d = null; for (let w = 0; w < 30 && !d; w++) { await sleep(200); d = await page.evaluate(() => window.__CPM_DISPATCH || null); }
    if (process.env.DBG) console.log('d', gi, k, t, JSON.stringify(d && {ht: d.ht, kind: d.kind, tgt: !!d.tgt}));
    if (!d || d.ht !== 'pass' || !d.tgt || (d.kind && d.kind !== 'chance')) continue;
    const o = d.src || d.hero; if (!o) continue;
    const sel = await page.evaluate(() => window.__CPM_G1720S || null);
    R.push({ gi, k, lbl: lbl.slice(0, 30), compagno: sel && sel.d, avanti: +(d.tgt.x - o.x).toFixed(1), arco: d.h385 == null ? null : +(+d.h385).toFixed(2) }); break;
  }
}
await b.close(); srv.close();
R.forEach(r => console.log(JSON.stringify(r)));
if (R.length < 4) { console.log(`NON GIUDICATO: ${R.length} retropassaggi misurati su ${casi.length}`); process.exit(2); }
const male = R.filter(r => r.avanti > -3 || r.arco == null || r.arco > 0.95).length, malissimo = R.filter(r => r.avanti > 0 || (r.arco != null && r.arco > 1)).length;
const pass = ROSSO ? malissimo * 2 >= R.length : male === 0;
console.log(`braccio ${ROSSO ? 'ROSSO (__CPM_NO_G1720)' : 'verde'}: ${R.length} retropassaggi · fuori regola ${male} · in avanti o alti ${malissimo}`);
console.log(pass ? 'OK' : 'ROSSO'); process.exit(pass ? 0 : 1);
