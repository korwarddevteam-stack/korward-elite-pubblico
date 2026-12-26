/* [giro 3054 PO-3281] LE SCHEDE DI RISERVA DI UN'AZIONE NON DIPENDONO DALLA VELOCITA' DEL TELEFONO. La stessa partita aperta due volte, una col pallone messo in scena
   spostato di 25 (__CPM_OST3054, il caso che un telefono lento produce da solo): le schede pescate nelle prime due azioni devono essere le stesse. Rosso __CPM_NO_G3054: diverse. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const srv = await startServer(), port = srv.address().port;
async function giro(rosso, ost) {
  const b = await launchBrowser();
  try {
    const page = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page);
    await page.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_OST3054 = o.ost; if (o.rosso) window.__CPM_NO_G3054 = 1; try { localStorage.setItem('cpm-match-speed', '2'); } catch (e) {} }, { rosso, ost });
    await openMatch(page, port, { skipLoadAll: true, name: 'Gb162' });
    await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 7300, policy: 'seeded', tickMs: 300 }));
    let L = [];
    for (let k = 0; k < 150 && L.length < 2; k++) { await sleep(1000); L = await page.evaluate(() => (window.__CPM_EV() || []).filter(e => e.ev === 'candidate' && e.schede).slice(0, 2).map(e => e.min + ':' + e.schede)); }
    return L;
  } finally { await b.close(); }
}
const [v0, v1] = await Promise.all([giro(false, 0), giro(false, 25)]);
const [r0, r1] = await Promise.all([giro(true, 0), giro(true, 25)]); srv.close();
const uguali = (a, b) => a.filter((x, i) => x === b[i]).length;
const giudicato = [v0, v1, r0, r1].every(l => l.length === 2);
const verde = giudicato && uguali(v0, v1) === 2, rosso = giudicato && uguali(r0, r1) < 2;
console.log(`azioni lette ${[v0, v1, r0, r1].map(l => l.length).join('/')}${giudicato ? '' : ' · NON GIUDICATO'}`);
console.log(`VERDE: liste uguali ${uguali(v0, v1)} su 2 ${verde ? 'PASSA' : 'NON PASSA'}`);
console.log(`ROSSO: liste uguali ${uguali(r0, r1)} su 2 ${rosso ? 'CADE (come deve)' : 'NON CADE'}`);
process.exit(verde && rosso ? 0 : 1);
