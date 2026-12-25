#!/usr/bin/env node
/* GUARDIANO stacco-guardalinee-1999 — giro 1999, PO-2226 (coordinatore 24/12: «stacco breve sul guardalinee, circa un secondo, solo dopo il
   fischio del fuorigioco»). Col giro 1998 il guardalinee alza la bandierina, ma la regia seguiva l'eroe e lo mostrava per pochi fotogrammi.
   Banco, corpi accesi, pagina nuova per scena, esito forzato «fail» col tipo «offside»; si legge il testimone __CPM_ST1999 (fase dello
   stacco, fotogrammi della tenuta con la cima della bandierina dentro il quadro sopra il riquadro dell'esito).
   VERDE: in ogni scena lo stacco arriva fino al ritorno (fase 4) e la bandierina e' in quadro in almeno 4 fotogrammi della tenuta.
   ROSSO (__CPM_NO_G1999): nessuno stacco. Scena senza esito di fuorigioco = non giudicato = rosso.
   USO: CPM_CHROME=/opt/pw-browsers/chromium node stacco-guardalinee-1999.mjs */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const LIST = (process.env.LIST || '7,25,71').split(',').map(Number); const SHOT = process.env.SHOT || '';
async function scena(gi, flags) { const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); let err = 0; page.on('pageerror', () => err++);
  await page.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; Object.assign(window, f); }, flags);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const sc = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  { const s0 = await sc(), t0 = Date.now(); while (Date.now() - t0 < 10000 && (await sc()) - s0 < 0.8) await sleep(80); }
  await page.mouse.click(206, 560).catch(() => {});
  await page.evaluate(() => { window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'offside'; window.__CPM_LIN1998 = null; window.__CPM_ST1999 = null; window.__CPM_O2112 = []; window.__CPM_RESOLVE(0); }).catch(() => {});
  let kind = null, W = null, shot = false; const c0 = await sc(), t0 = Date.now();
  while (Date.now() - t0 < 90000 && (await sc()) - c0 < 7) { const o = await page.evaluate(() => ({ W: window.__CPM_ST1999 || null, k: ((window.__CPM_O2112 || []).slice(-1)[0] || {}).ovl || null, t: (document.querySelector('[data-cpm="fg-slot"]') || {}).innerText || '' })).catch(() => ({}));
    if (o.W) W = o.W; if (/fuorigioco|offside|bandierin|irregolare/i.test(o.k || '')) kind = 'offside';
    if (SHOT && !shot && W && W.ph === 2 && W.f > 3 && !(await page.evaluate(() => window.__CPM_CUTLIVE && window.__CPM_CUTLIVE()).catch(() => true))) { await page.screenshot({ path: `${SHOT}-gi${gi}.jpg`, type: 'jpeg', quality: 80 }).catch(() => {}); shot = true; }
    await sleep(150); }
  await page.close().catch(() => {}); return { gi, kind, W, err }; }
const A = [], R = [];
for (const gi of LIST) A.push(await scena(gi, {}));
for (const gi of LIST) R.push(await scena(gi, { __CPM_NO_G1999: 1 }));
await b.close().catch(() => {}); srv.close();
for (const [n, v] of [['A', A], ['ROSSO', R]]) for (const x of v) console.log(`${n} gi${x.gi}: esito ${x.kind} · errori ${x.err} · testimone ${JSON.stringify(x.W)}`);
const cieco = [...A, ...R].some(x => x.kind !== 'offside');
const su = x => x.W && x.W.ph === 4 && x.W.dentro >= 4;
const okA = !cieco && A.every(x => su(x) && x.err === 0), okR = !cieco && R.every(x => !x.W || !x.W.dentro);
console.log(cieco ? 'NON GIUDICATO: esito di fuorigioco non visto' : `A stacco sul guardalinee ${okA} · rosso separa ${okR}`);
const ok = okA && okR; console.log(ok ? '✅ stacco-guardalinee-1999 VERDE (verde col verde, rosso col rosso)' : '❌ stacco-guardalinee-1999 ROSSO'); process.exit(ok ? 0 : 1);
