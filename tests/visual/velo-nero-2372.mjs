#!/usr/bin/env node
/* [giro 2372 · PO-2599] GUARDIANO «nella presentazione il pallone cambia posto solo a schermo nero» — `npm run velo-nero-2372`.
   MISURATO (aperture-748, partita vera, terza scena): sotto il velo della domanda il pallone lontano andava al suo punto d'un colpo un
   fotogramma dopo la fine dello stacco nero: 25,5 u in vista. Capita una corsa su due, quindi qui si provoca (__CPM_OST2372, nei due
   bracci): a stacco finito il pallone viene portato a 25 u dal suo punto. Si legge a che punto dello stacco cade il colpo (__CPM_G1565.u:
   0,18-0,52 della durata = nero pieno, -1 = nessuno stacco).
   VERDE: ogni colpo cade a nero pieno. ROSSO (__CPM_NO_G2372): almeno uno cade fuori. Colpo non visto o provocazione mancata = rosso. */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const srv = await startServer(), port = srv.address().port, GI = (process.env.CPM_GI || '0,55').split(',').map(Number);
let ok = true; const fin = [];
for (const br of process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']) {
  const b = await launchBrowser(); let u = [], pr = 0, err = null;
  try {
    const { page } = await apriPartita780(b, port, { name: 'Velo2372' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara: async p => { await p.addInitScript(r => { if (r) window.__CPM_NO_G2372 = 1; window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_INTRO_MS = 6000; window.__CPM_OST2372 = 1; }, br === 'rosso'); } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 });
    for (const gi of GI) { const n0 = await page.evaluate(() => (window.__CPM_G1565 && window.__CPM_G1565.n) || 0);
      await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
      await page.waitForFunction(n => ((window.__CPM_G1565 && window.__CPM_G1565.n) || 0) > n, n0, { timeout: 60000 }).catch(() => {}); await sleep(3000); }
    ({ u, pr } = await page.evaluate(() => ({ u: (window.__CPM_G1565 && window.__CPM_G1565.u) || [], pr: window.__CPM_PR2372 | 0 })));
  } catch (e) { err = String(e.message).slice(0, 140); }
  await b.close();
  const fuori = u.filter(x => x < 0.17 || x > 0.6).length, giud = !err && pr >= 1 && u.length >= 1, v = giud && (br === 'verde' ? fuori === 0 : fuori >= 1); ok = ok && v;
  fin.push(`${br.toUpperCase()} ${v ? 'ok' : giud ? 'KO' : 'NON GIUDICATO ' + (err || '')}: ${fuori} colpi fuori dal nero su ${u.length} (punto dello stacco: ${u.join(' ')}) \u00b7 provocazioni ${pr}`);
}
srv.close(); console.log(fin.join('\n')); console.log(ok ? '\u2705 velo-nero-2372 VERDE' : '\u274c velo-nero-2372 ROSSO'); process.exit(ok ? 0 : 1);
