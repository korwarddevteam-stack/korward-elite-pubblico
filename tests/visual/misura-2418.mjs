// Sonda giro 2418: quanto si ripetono TITOLO mostrato e ETICHETTE delle opzioni sulle situazioni (pesate uguale) e se il titolo conosce il momento.
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const srv = await startServer(); const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
const p = await ctx.newPage(); await installCdnRoutes(p); await p.addInitScript(() => { window.__CPM_GLB = false; });
await openMatch(p, srv.address().port, { skipLoadAll: true }); await sleep(800);
const r = await p.evaluate(() => {
  const T = {}, L = {}, n = SITUATIONS.length; let senzaIntento = 0;
  for (const s of SITUATIONS) {
    let it = null; try { it = deriveIntent(s, null); } catch (e) {}
    const t = intentTitle(s.text, (it && (it.intent || it)) || s.intent, 0);
    T[t] = (T[t] || 0) + 1;
    for (const a of (s.actions || [])) { const l = intentLabel(a.label); L[l] = (L[l] || 0) + 1; }
  }
  const top = o => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 12);
  return { n, titoliDistinti: Object.keys(T).length, topTitoli: top(T), etichetteDistinte: Object.keys(L).length, topEtichette: top(L), nEtichette: Object.values(L).reduce((a, c) => a + c, 0) };
});
console.log(JSON.stringify(r, null, 1));
await b.close(); srv.close();
