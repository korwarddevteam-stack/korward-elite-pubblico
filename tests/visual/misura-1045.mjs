#!/usr/bin/env node
/* [giro 1045 PO-1247] SONDA: in partite vere (corpi accesi, autoplay) dice per ogni scena dell'eroe a che minuto del calendario era
   promessa e a che minuto si e' aperta, e se una scena promessa fra il 43' e il 47' e' sparita (promessa e mai aperta).
   Uso: CPM_PARTITE=4 node misura-1045.mjs */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const N = +(process.env.CPM_PARTITE || 3), TETTO = +(process.env.CPM_TETTO || 420000);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const out = [];
for (let i = 0; i < N; i++) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(() => { window.__CPM_GLB = false; window.__CPM_REC = true; });
  await openMatch(page, port, { skipLoadAll: true, name: 'M1045_' + i });
  const cal0 = await page.evaluate(() => (window.__CPM_HLTIMES ? window.__CPM_HLTIMES() : []));
  await page.evaluate(s => window.__CPM_AUTOPLAY(true, { seed: s, policy: 'seeded', tickMs: 300 }), 700 + i * 31);
  const t0 = Date.now(); let ph = '';
  while (Date.now() - t0 < TETTO) { await sleep(500); ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); if (ph === 'ended' || ph === 'ceremony') break; }
  const d = await page.evaluate(() => { const ev = window.__CPM_EV ? window.__CPM_EV() : [];
    return { cal: window.__CPM_HLTIMES ? window.__CPM_HLTIMES() : [], sc: ev.filter(e => e.ev === 'scena').map(e => ({ min: e.min, src: e.src || null, nessuna: !!e.nessuna })), tipi: [...new Set(ev.map(e => e.ev))], r716: window.__CPM_R716 || [] }; });
  out.push({ i, fine: ph, cal0, ...d }); await page.close().catch(() => {});
}
await b.close(); srv.close();
let tot = 0, rinvTot = 0, meta = [];
for (const o of out) { const r = o.r716.filter(x => !x.ang); tot += r.length; rinvTot += r.filter(x => x.rinv).length;
  const m = r.filter(x => x.min >= 43 && x.min <= 47); meta.push(...m.map(x => ({ p: o.i, ...x })));
  console.log(`partita ${o.i} fine=${o.fine} · scene aperte ${o.sc.filter(e => !e.nessuna).length} · scene pronte al battito di ripresa ${r.length} (rinviate ${r.filter(x => x.rinv).length}) · a cavallo dell'intervallo ${m.length}`);
  console.log('  scene: ' + o.sc.map(e => e.min + (e.src === 'secondo-tempo' ? 'S' : '')).join(' ')); }
console.log(`\nTOTALE pronte-al-battito ${tot} · rinviate ${rinvTot} · a cavallo 43-47: ${JSON.stringify(meta)}`);
