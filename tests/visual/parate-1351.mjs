#!/usr/bin/env node
/* [giro 1120 · PO-1351, richiesta PO 21/12 «i tiri sbagliati sono centralissimi», negli highlight 3D] GUARDIANO verde/rosso.
   Il portiere si tuffa solo se il testo dell'esito lo dice (_tuffoTesto23, giri 23/410); senza tuffo il pallone gli arriva addosso.
   MISURATO in partite vere (_p1348, 12 partite): 8 parate su 12 addosso al portiere, con 1 frase di tuffo su 4.
   Ora il pool «saved» del tiro ha meta' frasi di tuffo (src/05, rosso __CPM_NO_G1351).
   VERDE: almeno meta' delle frasi della parata accendono il tuffo (stessa regola di _tuffoTesto23). ROSSO: meno di meta'.
   Uso: node parate-1351.mjs */
import { startServer, launchBrowser, installCdnRoutes, openMatch } from './lib/harness.mjs';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const out = {};
for (const rosso of [false, true]) {
  const page = await b.newPage({ viewport: { width: 800, height: 800 } }); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1351 = 1; }, rosso);
  await openMatch(page, port, { skipLoadAll: true, name: 'Parate1351' });
  out[rosso ? 'rosso' : 'verde'] = await page.evaluate(() => { const L = (window.__CPM_MISS_TX && window.__CPM_MISS_TX.saved) || []; return { n: L.length, tuffo: L.filter(x => _tuffoTesto23({ hlOutText: x })).length }; });
  await page.close();
}
await b.close(); srv.close();
const { verde: V, rosso: R } = out; console.log('VERDE', JSON.stringify(V), '· ROSSO', JSON.stringify(R));
const g = [];
if (!(V.n >= 4 && V.tuffo * 2 >= V.n)) g.push(`verde: ${V.tuffo} frasi di tuffo su ${V.n}`);
if (!(R.n >= 1 && R.tuffo * 2 < R.n)) g.push(`rosso: il difetto non si vede (${R.tuffo} su ${R.n})`);
if (g.length) { console.log('❌ parate-1351'); g.forEach(x => console.log('  · ' + x)); console.log('BRACCIO ' + [...new Set(g.map(x => x.split(':')[0]))].join('+') + ' · MOTIVO ' + g.join(' · ')); process.exit(1); }
console.log('✅ parate-1351 verde (meta\' delle parate in tuffo) e il rosso si vede');
console.log('BRACCIO verde+rosso · MOTIVO nessuno');
