#!/usr/bin/env node
/* [giro 1118 · PO-1349, richiesta PO 21/12 «i tiri sbagliati sono davvero sbilenchi o centralissimi», negli highlight 3D]
   GUARDIANO verde/rosso del TIRO MURATO. Il bersaglio del muro (7.197) nasce dalla posizione LOGICA dell'eroe: in partite vere
   (_p1348, 12 partite, 9 tiri murati) due conclusioni murate volavano INDIETRO (gi33: 27,6 -> 23,9 con 5 u di lato).
   Il giro 1118 riattacca lo stesso spostamento al pallone vero, sempre in avanti (src/12, rosso __CPM_NO_G1349).
   Sul banco pallone e punto logico coincidono: la sonda PROVOCA il pallone 9 u di lato (__CPM_SPOSTA1349, solo ?cpmtest=1; giro 3762: con 7 u il rosso stava a 60-64 gradi su 65).
   Scene: gi0/0 tiro e gi7/0 testa, tipo forzato «blocked». Testimone __CPM_G1349 (pallone e bersaglio all'armo, entrambi i bracci).
   VERDE: su ogni scena il volo va avanti (>= 1,6 u verso la porta) e non piu' di 65 gradi di lato. ROSSO: almeno una scena storta.
   Uso: node tiro-murato-1349.mjs */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const SCENE = [[0, 0], [7, 0]]; const out = {};
for (const rosso of [false, true]) {
  const R = [];
  for (const [gi, k] of SCENE) {
    let r = null;
    for (let tent = 1; tent <= 2 && !r; tent++) {
      const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
      await page.addInitScript(x => { window.__CPM_GLB = false; window.__CPM_PRESENT = 1; window.__CPM_SPOSTA1349 = 9; if (x) window.__CPM_NO_G1349 = 1; }, rosso);
      await openMatch(page, port, { skipLoadAll: true, name: 'Murato1349' });
      await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 7, policy: 'seeded', tickMs: 300 }));
      await page.waitForFunction(() => window.__CPM_MOTORE_OBJ && window.__CPM_MOTORE_OBJ() && typeof window.__CPM_FORCE_SIT === 'function', null, { timeout: 90000 }).catch(() => {});
      await page.evaluate(() => window.__CPM_AUTOPLAY(false));
      await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await sleep(2500);
      await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'blocked'; window.__CPM_G1349 = []; });
      await page.evaluate(kk => window.__CPM_RESOLVE(kk), k);
      const t0 = Date.now(); let w = [];
      while (Date.now() - t0 < 30000) { await sleep(500); w = await page.evaluate(() => window.__CPM_G1349 || []).catch(() => []); if (w.length) break; }
      if (w.length) { const x = w[w.length - 1]; const vx = x.dopo[0] - x.bx, vz = x.dopo[1] - x.bz; r = { gi, t: x.t, b: [x.bx, x.bz], dopo: x.dopo, prima: x.prima, vx: +vx.toFixed(2), ang: Math.round(Math.atan2(Math.abs(vz), vx) * 180 / Math.PI) }; }
      await page.close();
    }
    R.push(r || { gi, nonGiud: true });
  }
  out[rosso ? 'rosso' : 'verde'] = R;
  console.log(`${rosso ? 'ROSSO' : 'VERDE'}`); R.forEach(x => console.log('  ' + JSON.stringify(x)));
}
await b.close(); srv.close();
const storto = x => !x.nonGiud && (x.vx < 1.6 || x.ang > 65);
const g = [];
if (out.verde.some(x => x.nonGiud)) g.push('verde: scena non giudicata ' + out.verde.filter(x => x.nonGiud).map(x => 'gi' + x.gi).join(','));
if (out.verde.some(storto)) g.push('verde: tiro murato storto ' + out.verde.filter(storto).map(x => `gi${x.gi} avanti ${x.vx} angolo ${x.ang}`).join(' · '));
if (out.rosso.some(x => x.nonGiud)) g.push('rosso: scena non giudicata');
if (!out.rosso.some(storto)) g.push('rosso: il difetto non si vede (nessun tiro storto con la correzione spenta)');
if (g.length) { console.log('❌ tiro-murato-1349'); g.forEach(x => console.log('  · ' + x)); console.log('BRACCIO ' + [...new Set(g.map(x => x.split(':')[0]))].join('+') + ' · MOTIVO ' + g.join(' · ')); process.exit(1); }
console.log('✅ tiro-murato-1349 verde (il tiro murato vola avanti dal pallone vero) e il rosso si vede');
console.log('BRACCIO verde+rosso · MOTIVO nessuno');
