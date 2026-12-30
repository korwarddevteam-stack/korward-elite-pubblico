#!/usr/bin/env node
/* [giro 3967 · PO-4194, collaudo 825] GUARDIANO: NELLA COPERTINA LA SCHEDA DEL SALVATAGGIO NON FINISCE CON UN TRATTINO SOLO.
   Un salvataggio senza data (importato da file o fatto prima che la data si scrivesse) mostrava sotto «stagione 3, sett. 30» una riga con «–» e basta.
   Ora la riga della data compare solo se la data c'e' (src/17, scheda dello slot). Prova a 384x758 su due salvataggi: senza data (Salerno) e con data.
   Verde: senza data nessuna riga con il trattino, con data la riga c'e' e non e' un trattino. Rosso (CPM_ROSSO=1 → __CPM_NO_G3967): il trattino torna. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', guai = [], ok = (c, t) => { console.log((c ? '  ok   ' : '  ROSSO ') + t); if (!c) guai.push(t); };
const d = JSON.parse(fs.readFileSync(new URL('./fixtures/save-3797-salerno.json', import.meta.url), 'utf8'));
const srv = await startServer(), b = await launchBrowser(), pe = [];
for (const conData of [false, true]) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(page);
  page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  const s = conData ? { ...d, savedAt: Date.UTC(2026, 11, 30, 16, 5) } : d;
  await page.addInitScript(([s, r]) => { window.__CPM_G2794 = 1; if (r) window.__CPM_NO_G3967 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [s, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForSelector('[data-cpm="slot-club-182"]', { timeout: 90000 }); await sleep(800);
  const r = await page.evaluate(() => { const c = document.querySelector('[data-cpm="slot-club-182"]').closest('div[style]').parentElement; const righe = (c.innerText || '').split('\n').map(x => x.trim()).filter(Boolean);
    return { righe, sola: righe.some(x => /^[💾\s]*[–-]$/u.test(x)), data: (document.querySelector('[data-cpm="slot-data-3967"]') || {}).innerText || null }; });
  if (!conData) ok(!r.sola, `senza data: nessuna riga col trattino da solo (${JSON.stringify(r.righe)})`);
  else ok(!!r.data && /\d{2}\/\d{2}\/\d{2}/.test(r.data), `con data: la data c'e' (${r.data})`);
  await ctx.close();
}
await b.close(); srv.close();
ok(!pe.length, 'nessun errore in pagina ' + pe.join(' | '));
if (ROSSO) { console.log(guai.length ? `VERDE braccio rosso copertina-3967: ${guai.length} guai trovati` : 'ROSSO braccio rosso copertina-3967: il rosso non si vede'); process.exit(guai.length ? 0 : 1); }
console.log(guai.length ? `ROSSO copertina-3967 (${guai.length}): ${guai.join(' · ')}` : 'VERDE copertina-3967'); process.exit(guai.length ? 1 : 0);
