#!/usr/bin/env node
/* [giro 3966 · PO-4193, collaudo 825] GUARDIANO: NELLA SCELTA DEL NUMERO DI MAGLIA «CONFERMA» E' IN VISTA ANCHE SUL TELEFONO.
   Sotto i 900 px i tasti stavano in fondo alla griglia dei numeri, fuori dallo schermo (solo su PC restavano attaccati al fondo).
   Prova a 384x758 e 360x640 (filo acceso e spento): la finestra si apre dal banco (__CPM_MAGLIA3966), si tocca un numero,
   «Conferma» deve stare dentro lo schermo, essere il primo elemento sotto il dito e confermare davvero (jerseyNum salvato).
   Rosso (CPM_ROSSO=1 → __CPM_NO_G3966): Conferma torna fuori dallo schermo. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', guai = [], ok = (c, t) => { console.log((c ? '  ok   ' : '  ROSSO ') + t); if (!c) guai.push(t); };
const d = JSON.parse(fs.readFileSync(new URL('./fixtures/save-3797-salerno.json', import.meta.url), 'utf8'));
const srv = await startServer(), b = await launchBrowser(), pe = [];
for (const [w, h, filo] of [[384, 758, 1], [360, 640, 1], [384, 758, 0]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(page);
  page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r, f]) => { window.__CPM_G2794 = f; if (r) window.__CPM_NO_G3966 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [d, ROSSO, filo]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.getByText('Continua', { exact: false }).first().click(); await page.waitForFunction(() => typeof window.__CPM_MAGLIA3966 === 'function', null, { timeout: 90000 });
  await sleep(1500); await page.evaluate(() => window.__CPM_MAGLIA3966());
  await page.waitForSelector('[data-cpm="maglia-piede-3966"]', { timeout: 20000 }); await sleep(800);
  const num = await page.evaluate(() => { const bs = [...document.querySelectorAll('[role="dialog"] button')].filter(x => /^\d+$/.test(x.innerText.trim())); const x = bs[bs.length - 1]; x.click(); return +x.innerText.trim(); });
  await sleep(600);
  const r = await page.evaluate(() => { const c = [...document.querySelectorAll('[data-cpm="maglia-piede-3966"] button')].find(x => /Conferma/i.test(x.innerText)); if (!c) return null; const q = c.getBoundingClientRect(), cx = q.left + q.width / 2, cy = q.top + q.height / 2; const e = document.elementFromPoint(cx, Math.min(cy, innerHeight - 1));
    return { top: Math.round(q.top), bot: Math.round(q.bottom), H: innerHeight, sopra: !!e && (e === c || c.contains(e)) }; });
  const tag = `${w}x${h} filo ${filo}`;
  if (process.env.CPM_FOTO) await page.screenshot({ path: `/tmp/m3966-${w}-${filo}${ROSSO?'-r':''}.png` });
  ok(!!r && r.bot <= r.H && r.top >= 0 && r.sopra, `${tag}: Conferma in vista e toccabile ${JSON.stringify(r)}`);
  if (r && r.bot <= r.H && r.sopra) { const q = await page.locator('[data-cpm="maglia-piede-3966"] button', { hasText: 'Conferma' }).boundingBox(); await page.mouse.click(q.x + q.width / 2, q.y + q.height / 2); await sleep(1200);
    const j = await page.evaluate(() => { try { const p = JSON.parse(localStorage.getItem('cpm-v3')); return (p.player || p).jerseyNum; } catch (e) { return null; } });
    ok(j === num, `${tag}: numero confermato e salvato (${j} = ${num})`); }
  await ctx.close();
}
await b.close(); srv.close();
ok(!pe.length, 'nessun errore in pagina ' + pe.join(' | '));
if (ROSSO) { console.log(guai.length ? `VERDE braccio rosso maglia-3966: ${guai.length} guai trovati` : 'ROSSO braccio rosso maglia-3966: il rosso non si vede'); process.exit(guai.length ? 0 : 1); }
console.log(guai.length ? `ROSSO maglia-3966 (${guai.length}): ${guai.join(' · ')}` : 'VERDE maglia-3966'); process.exit(guai.length ? 1 : 0);
