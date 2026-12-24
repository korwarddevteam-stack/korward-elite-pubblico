/* [giro 1579 · PO-1806] Settimana della chiamata in prima squadra (Primavera, stagione 1, settimana 8, settimana gia' vissuta):
   il tasto della card «Prossima» deve dire dove porta — «Gioca con la prima squadra» e l'avversario DEI GRANDI — non
   «Gioca vs <avversario della Primavera>». A 384x758 (telefono di Antonio), percorso vero senza ?cpmtest=1.
   Verde + rosso (CPM_ROSSO=1 → __CPM_NO_G1579: il tasto di prima deve cadere). CPM_FOTO=1 → out/tasto-1579.png. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const ROSSO = !!process.env.CPM_ROSSO;
const ls0 = JSON.parse(fs.readFileSync(new URL('./fixtures/chiamata-1579.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: 'block' });
const page = await ctx.newPage(); await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
await page.addInitScript(([ls, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1579 = 1; localStorage.setItem('cpm-intro-seen', '1'); for (const k in ls) localStorage.setItem(k, ls[k]); }, [ls0, ROSSO]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 }).catch(() => {});
await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(3500);
const m = await page.evaluate(() => {
  const card = document.querySelector('[data-cpm="prossima-v2"]'); if (!card) return null;
  const riga = (card.querySelector('[data-cpm="chiamata912-prossima"]') || {}).innerText || '';
  const tasti = [...card.querySelectorAll('button')].map(x => (x.innerText || '').replace(/\s+/g, ' ').trim()).filter(Boolean);
  return { riga, tasti };
});
if (process.env.CPM_FOTO) { await page.locator('[data-cpm="prossima-v2"]').scrollIntoViewIfNeeded().catch(() => {}); await sleep(500); await page.screenshot({ path: 'out/tasto-1579' + (ROSSO ? '-rosso' : '') + '.png' }); }
const mot = [];
if (!m) mot.push('card «Prossima» non trovata');
else {
  const avv = (m.riga.match(/:\s*([^,]+?)\s*-\s*([^,]+?),/) || []);
  if (!/convocato in prima squadra/i.test(m.riga)) mot.push('la settimana della fixture non e\' piu\' una chiamata: ' + m.riga.slice(0, 80));
  const gioca = m.tasti.find(t => /^⚽?\s*Gioca/i.test(t)) || '';
  if (!/prima squadra/i.test(gioca)) mot.push('tasto «' + gioca.slice(0, 60) + '» non dice «prima squadra»');
  if (/Primavera/i.test(gioca)) mot.push('tasto con l\'avversario della Primavera: «' + gioca.slice(0, 60) + '»');
  const grandi = [avv[1], avv[2]].filter(Boolean).find(x => !/Lariano/i.test(x));
  if (grandi && !gioca.toLowerCase().includes(grandi.toLowerCase())) mot.push('tasto senza l\'avversario dei grandi (' + grandi + ')');
}
if (err.length) mot.push('errori: ' + err.slice(0, 2).join(' | '));
await b.close(); srv.close();
console.log(JSON.stringify(m)); console.log(`[${ROSSO ? 'rosso' : 'verde'}] tasto-1579: ${mot.length ? 'ROSSO — ' + mot.join(' · ') : 'VERDE'}`);
process.exit(ROSSO ? (mot.length ? 0 : 1) : (mot.length ? 1 : 0));
