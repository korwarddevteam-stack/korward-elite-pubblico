#!/usr/bin/env node
/* [giro 2968 · PO-3195] GUARDIANO: IL TUFFO DEL PORTIERE NON SI CHIAMA «CONCLUSIONE CENTRALE». Banco, tiri forzati «parato» (gi di CPM_SCENE, azione 0): riquadro e riga dal testimone
   __CPM_O2112, dove nascono. Verde: almeno 4 righe di tuffo e nessun riquadro «centrale» sopra. Rosso (__CPM_NO_G2968): almeno uno. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const SC = (process.env.CPM_SCENE || '0,2,3,5,8,9,11,12,17,18,40,55,61,62,69,90,98,104,165,166,169,172').split(',').map(Number);
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = false; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; if (r) window.__CPM_NO_G2968 = 1; }, rosso);
  await openMatch(page, port); await sleep(600); const R = [];
  for (const gi of SC) {
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await sleep(400);
    await page.evaluate(() => { window.__CPM_O2112 = []; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved'; window.__CPM_RESOLVE(0); });
    await page.waitForFunction(() => (window.__CPM_O2112 || []).length > 0, null, { timeout: 8000 }).catch(() => {});
    const o = await page.evaluate(() => (window.__CPM_O2112 || [])[0] || null); if (o) R.push({ gi, ...o });
  }
  await page.close(); const T = R.filter(r => /tuffo|si distende|in volo/i.test(r.txt)), C = T.filter(r => /centrale/i.test(r.ovl));
  console.log(`${rosso ? 'rosso' : 'verde'}: esiti ${R.length} · righe di tuffo ${T.length} · riquadro «centrale» sopra ${C.length}` + C.slice(0, 2).map(r => ` · gi${r.gi} «${r.ovl}» / «${r.txt}»`).join('')); return { t: T.length, c: C.length };
}
const [v, r] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
const ko = v.t < 4 || v.c > 0 || r.c < 1;
console.log(ko ? '❌ riquadro-tuffo-2968' : '✅ riquadro-tuffo-2968: il riquadro e la riga raccontano la stessa parata'); process.exit(ko ? 1 : 0);
