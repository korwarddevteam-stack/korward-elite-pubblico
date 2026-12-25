/* giro 2420 (PO-2647): «Dribbling stretto e tiro» fallito: il 3D gioca il tiro e il portiere para, la frase non deve parlare di palla persa nel tunnel.
   Due bracci: verde (frase da conclusione) e rosso __CPM_NO_G2420 (frase vecchia, deve essere rilevata). */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = false; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; if (r) window.__CPM_NO_G2420 = 1; }, rosso);
  await openMatch(page, port); await sleep(600);
  const res = [];
  for (const gi of [40, 18]) {
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await sleep(500);
    await page.evaluate(() => { window.__CPM_OUTLOG2420 = []; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_RESOLVE(0); }); await sleep(1500);
    res.push(await page.evaluate(() => (window.__CPM_OUTLOG2420 || [])[0]).then(o => o ? { text: o.text, key: o.key, kind: o.kind } : null));
  }
  await page.close(); return res;
}
const v = await braccio(false), r = await braccio(true); await b.close(); srv.close();
console.log('verde:', JSON.stringify(v)); console.log('rosso:', JSON.stringify(r));
const gen = t => /non sfruttata|Poteva fare molto|momento perso/.test(String(t));
const bad = t => /sfugge|tunnel non passa|scappa via|palla persa|Perde il pallone/.test(String(t));
const okV = v[1] && v[1].key === 'nothing' && !gen(v[1].text) && v[0] && v[0].key === 'loose' && /saved|blocked|wide|post/.test(v[0].kind) && !bad(v[0].text);
const okR = r[0] && bad(r[0].text) && r[1] && gen(r[1].text);
if (!okV) { console.log('❌ verde: la frase contraddice la conclusione mostrata'); process.exit(1); }
if (!okR) { console.log('❌ rosso: la prova non rileva la frase vecchia'); process.exit(1); }
console.log('✅ PASS esito-testo-2420'); process.exit(0);
