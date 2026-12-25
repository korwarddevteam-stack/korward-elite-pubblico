/* giro 2420 (PO-2647): il testo dell'esito, registrato quando il gioco lo genera, contro il pallone della STESSA azione.
   Forza scene diverse, esito riuscito e fallito, e confronta cio' che la frase afferma con dove finisce il pallone. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const process_kind0 = process.env.CPM_KIND || ''; const N = +(process.env.CPM_N || 36);
const srv = await startServer(); const port = srv.address().port;
const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } });
await installCdnRoutes(page);
await page.addInitScript(() => { window.__CPM_GLB = false; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; setInterval(() => { try { if (window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_move') { document.dispatchEvent(new KeyboardEvent('keydown', { key: '0', bubbles: true })); } } catch (e) {} }, 300); });
await openMatch(page, port); await sleep(700);
const all = await page.evaluate(() => SITUATIONS.length);
const rows = [];
const gis = process.env.CPM_GIS ? process.env.CPM_GIS.split(',').map(Number) : []; if (!gis.length) for (let i = 0; i < all && gis.length < N; i += Math.max(1, Math.floor(all / N))) gis.push(i);
for (const gi of gis) for (const modo of ['success', 'fail']) {
  await page.waitForFunction(() => { try { const a = window.__CPM_ARC; return !a || (!a.pa && !(a.arc && a.arc.length)); } catch (e) { return true; } }, { timeout: 6000 }).catch(() => {});
  let ok = false; try { ok = await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); } catch (e) {}
  if (!ok) continue; await sleep(500);
  const acts = await page.evaluate(() => (window.__CPM_ACTSO && window.__CPM_ACTSO()) || null);
  if (!acts || !acts.length) continue;
  const k = (acts[+(process.env.CPM_OPT||0)]||acts[0]).i; await page.evaluate(g => { window.__CPM_LASTGI = g; }, gi);
  await page.evaluate(([m, process_kind]) => { window.__CPM_FROZEN = false; window.__CPM_PA457 = []; window.__CPM_OUTLOG2420 = []; window.__CPM_FORCE_OUTCOME = m; if (process_kind) window.__CPM_FORCE_KIND = process_kind; }, [modo, process_kind0]);
  try { await page.evaluate(k => window.__CPM_RESOLVE(k), k); } catch (e) { continue; }
  await sleep(1200);
  for (let i = 0; i < 40; i++) { const ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null); if (ph !== 'hl_result') break; await sleep(400); }
  const r = await page.evaluate(() => { const l = (window.__CPM_OUTLOG2420 || [])[0]; const pa = (window.__CPM_PA457 || []);
    const hlt = (window.__CPM_STATE && window.__CPM_STATE()) || {};
    return { sit: (SITUATIONS[window.__CPM_LASTGI]||{}).text, ty: (SITUATIONS[window.__CPM_LASTGI]||{}).type, bxEnd: pa.length ? pa[pa.length-1].bx : null, bzEnd: pa.length ? pa[pa.length-1].bz : null, out: l ? { text: l.text, ok: l.ok, key: l.key, kind: l.kind, label: l.label, wood: l.wood } : null,
      bxMax: pa.length ? Math.max(...pa.map(r => r.bx)) : null, bxMin: pa.length ? Math.min(...pa.map(r => r.bx)) : null,
      zAtLine: pa.filter(r => Math.abs(r.bx) >= 48.6).map(r => r.bz), by: pa.length ? Math.max(...pa.map(r => r.by)) : null,
      post: [...new Set(pa.map(r => r.pt).filter(Boolean))].join('>') || null }; });
  rows.push({ gi, modo, ...r }); { const r2=rows[rows.length-1]; console.log(`gi${r2.gi} [${r2.ty}] «${String(r2.sit).slice(0,45)}» ${r2.modo} | ${r2.out ? `${r2.out.key}/${r2.out.kind}/${r2.out.ok} «${String(r2.out.text).slice(0, 90)}»` : 'NESSUN TESTO'} | fine x${r2.bxEnd} z${r2.bzEnd} max ${r2.bxMax} post ${r2.post}`); }
}
await b.close(); srv.close();
import('node:fs').then(fs => fs.writeFileSync('/tmp/esiti2420.json', JSON.stringify(rows, null, 1)));
